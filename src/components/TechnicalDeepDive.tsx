import { useMemo, useState } from 'react';
import katex from 'katex';
import { ChevronDown } from 'lucide-react';
import type { DeepDiveFormula, DeepDiveSection } from '../content';

interface TechnicalDeepDiveProps {
  note: string;
  sections: DeepDiveSection[];
}

function FormulaCard({ formula }: { formula: DeepDiveFormula }) {
  const renderedHtml = useMemo(
    () =>
      katex.renderToString(formula.latex, {
        displayMode: true,
        throwOnError: false,
        strict: 'ignore',
      }),
    [formula.latex]
  );

  return (
    <div className="rounded-[12px] border border-line bg-paper p-4 sm:p-5">
      <div
        className="overflow-x-auto py-1 text-center"
        // Safe static LaTeX strings authored in src/content.ts rendered via KaTeX
        dangerouslySetInnerHTML={{ __html: renderedHtml }}
      />
      <p className="mt-3 pt-3 border-t border-line text-xs sm:text-[13px] text-ink-secondary leading-relaxed">
        {formula.caption}
      </p>
    </div>
  );
}

export function TechnicalDeepDive({ note, sections }: TechnicalDeepDiveProps) {
  // First accordion open by default
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() =>
    sections[0] ? { [sections[0].id]: true } : {}
  );

  const toggleSection = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section aria-labelledby="deep-dive-heading" className="mt-12">
      <h2
        id="deep-dive-heading"
        className="font-serif text-2xl font-medium text-ink"
      >
        Technical deep-dive
      </h2>
      <p className="mt-2 text-sm text-ink-secondary max-w-[66ch]">
        {note}
      </p>

      <div className="mt-5 space-y-3">
        {sections.map((section, idx) => {
          const isOpen = Boolean(openIds[section.id]);
          const panelId = `deep-dive-panel-${section.id}`;
          const buttonId = `deep-dive-trigger-${section.id}`;

          return (
            <div
              key={section.id}
              className="rounded-[12px] border border-line bg-surface transition-colors hover:border-accent"
            >
              <h3 className="font-sans">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleSection(section.id)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-accent tabular-nums">
                      0{idx + 1}
                    </span>
                    <span className="font-serif text-lg font-medium text-ink">
                      {section.title}
                    </span>
                  </span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 text-ink-secondary shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-accent' : ''
                    }`}
                  />
                </button>
              </h3>

              {isOpen && (
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className="px-5 pb-5 pt-1 border-t border-line space-y-4"
                >
                  {section.paragraphs?.map((para) => (
                    <p
                      key={para}
                      className="text-[15px] text-ink-secondary leading-relaxed max-w-[68ch] pt-3 first:pt-3"
                    >
                      {para}
                    </p>
                  ))}

                  {section.formulas && section.formulas.length > 0 && (
                    <div className="space-y-3 pt-1">
                      {section.formulas.map((formula) => (
                        <FormulaCard key={formula.latex} formula={formula} />
                      ))}
                    </div>
                  )}

                  {section.trailingParagraph && (
                    <p className="text-[15px] text-ink-secondary leading-relaxed max-w-[68ch]">
                      {section.trailingParagraph}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
