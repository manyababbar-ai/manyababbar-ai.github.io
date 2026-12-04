import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAskSystemInstruction,
  buildVerifiedProfileContext,
  countWords,
  generateGroundedFallbackAnswer,
  resolveRelatedLinks,
} from './askHelpers';
import { currentGoal, portfolioContent, resolveContactPhone } from '../content';

test('verified profile context includes updated contributions, deep-dive, currentGoal, and excludes phone & cross-validation', () => {
  const context = buildVerifiedProfileContext();
  const phone = resolveContactPhone();

  assert.ok(context.includes('93.59%'));
  assert.ok(context.includes('0.970'));
  assert.ok(context.includes('0.901'));
  assert.ok(context.includes('202611113788'));
  assert.ok(context.includes('class-stratified 80/20 train/validation split'));
  assert.ok(context.includes('Anatomical Region Attention'));
  assert.ok(context.includes('MSTAF-2D Research Team'));
  assert.ok(context.includes(currentGoal));
  assert.ok(!context.toLowerCase().includes('cross-validation'), 'Must not contain cross-validation wording');
  assert.ok(!context.includes(phone.display), 'Phone display must not leak into AI context');
  assert.ok(!context.includes('6283041247'), 'Raw phone digits must not leak into AI context');
});

test('patent applicationNumber is digits-only and experience order places MSTAF-2D between ECSoC and Appen', () => {
  assert.equal(portfolioContent.patent.applicationNumber, '202611113788');
  const ids = portfolioContent.experience.map((e) => e.id);
  assert.deepEqual(ids, ['uptoskills', 'ecsoc-26', 'mstaf-2d-research-team', 'appen']);
});

test('system instruction enforces third-person voice, direct answers, 120-word cap, currentGoal, and out-of-profile fallback', () => {
  const instruction = buildAskSystemInstruction();
  assert.ok(instruction.includes('third person'));
  assert.ok(instruction.includes('NEVER start responses with a biographical introduction'));
  assert.ok(instruction.includes('120 words'));
  assert.ok(instruction.includes(currentGoal));
  assert.ok(instruction.includes("That isn't in Manya's profile, you can ask her directly."));
});

test('fallback answers start directly without repeating biographical intro unless asked who Manya is', () => {
  const strongest = generateGroundedFallbackAnswer('What is her strongest project?');
  assert.ok(!strongest.answer.startsWith('Manya Babbar is'));
  assert.ok(strongest.answer.includes('MSTAF-2D'));

  const certs = generateGroundedFallbackAnswer('What certifications does she have?');
  assert.ok(!certs.answer.startsWith('Manya Babbar is'));
  assert.ok(certs.answer.includes('AI-103'));

  const bio = generateGroundedFallbackAnswer('Who is Manya?');
  assert.ok(bio.answer.startsWith('Manya Babbar is'));
});

test('resolveRelatedLinks maps out-of-profile replies exclusively to Contact', () => {
  const links = resolveRelatedLinks(
    'What is her favorite movie?',
    "That isn't in Manya's profile, you can ask her directly."
  );
  assert.deepEqual(links, [{ label: 'Contact Manya', to: '/contact' }]);
});

test('resolveRelatedLinks returns targeted internal pages for attention mechanism, leadership, and Lifeline queries', () => {
  const attentionLinks = resolveRelatedLinks(
    'Explain the attention mechanism in MSTAF-2D',
    'Anatomical Region Attention uses 1x1 convolutions and a learnable gamma initialised at zero.'
  );
  assert.ok(attentionLinks.some((l) => l.to === '/research'));

  const teamLinks = resolveRelatedLinks(
    'Has she led a team?',
    'Yes, at Uptoskills she was promoted to Team Lead and coordinated about 110 interns.'
  );
  assert.ok(teamLinks.some((l) => l.to === '/experience'));

  const lifelineLinks = resolveRelatedLinks(
    'Tell me about Lifeline',
    'Lifeline reduces simulated bed-miss rate to 0.00% across 50 Tricity hospitals.'
  );
  assert.ok(lifelineLinks.some((l) => l.to === '/projects/lifeline'));
});

test('countWords handles normal prose and empty strings', () => {
  assert.equal(countWords(''), 0);
  assert.equal(countWords('   '), 0);
  assert.equal(countWords('Manya Babbar is an undergraduate AI researcher.'), 7);
});
