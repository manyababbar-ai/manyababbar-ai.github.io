import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Check, Copy, Download, ExternalLink, Send, Mail } from 'lucide-react';
import { portfolioContent, resolveContactPhone } from '../content';
import { usePageMeta } from '../hooks/usePageMeta';

export function ContactPage() {
  const prefersReducedMotion = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Quick message form state
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [senderAffiliation, setSenderAffiliation] = useState('');
  const [senderMessage, setSenderMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const { profile } = portfolioContent;
  // Assembled exclusively on the Contact page for the tel: link.
  const phone = resolveContactPhone();

  usePageMeta({
    title: 'Contact — Manya Babbar',
    description: `Contact Manya Babbar. ${profile.currentGoal}`,
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !senderMessage.trim()) {
      setFormError('Please fill in your name, email, and message.');
      return;
    }
    setFormError(null);
    setIsSubmitting(true);

    try {
      const subject = `Research Inquiry from ${senderName}${senderAffiliation ? ` (${senderAffiliation})` : ''}`;
      const body = `Name: ${senderName}\nEmail: ${senderEmail}\nAffiliation / Organization: ${senderAffiliation || 'N/A'}\n\nMessage:\n${senderMessage}`;
      const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      window.setTimeout(() => {
        setIsSubmitting(false);
        setSubmitted(true);
        window.location.href = mailtoUrl;
      }, 400);
    } catch {
      setIsSubmitting(false);
      setFormError('Unable to launch mail client. Please use the copy button or email directly.');
    }
  };

  const handleCopyFormattedMessage = async () => {
    try {
      const formatted = `To: ${profile.email}\nSubject: Research Inquiry from ${senderName}${senderAffiliation ? ` (${senderAffiliation})` : ''}\n\nName: ${senderName}\nEmail: ${senderEmail}\nAffiliation: ${senderAffiliation || 'N/A'}\n\nMessage:\n${senderMessage}`;
      await navigator.clipboard.writeText(formatted);
      setCopiedMessage(true);
      window.setTimeout(() => setCopiedMessage(false), 2500);
    } catch {
      // Fallback
    }
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="mx-auto max-w-3xl px-5 sm:px-8 pt-12 sm:pt-16 pb-16"
    >
      <header className="pb-8 border-b border-line">
        <p className="text-sm font-medium text-ink-secondary">Direct Channels</p>
        <h1 className="mt-2 font-serif text-3xl sm:text-5xl font-medium tracking-tight text-ink">
          Contact
        </h1>

        <div className="mt-5 flex items-center gap-3.5">
          <img
            src={profile.portraitUrl}
            alt={profile.portraitAlt}
            width={40}
            height={40}
            loading="eager"
            decoding="async"
            className="h-10 w-10 rounded-full object-cover object-top border border-line shrink-0"
          />
          <div>
            <p className="font-serif text-lg font-medium text-ink leading-tight">
              {profile.name}
            </p>
            <p className="text-xs text-ink-secondary">
              {profile.degreeAffiliation}
            </p>
          </div>
        </div>

        <p className="mt-5 text-base sm:text-lg text-ink leading-relaxed max-w-[62ch]">
          {profile.currentGoal}
        </p>
        <p className="mt-2 text-sm text-ink-secondary">
          Spoken languages: {profile.spokenLanguages.join(', ')}.
        </p>
      </header>

      {/* Quick Message Card */}
      <section aria-labelledby="quick-message-title" className="mt-10">
        <div className="rounded-[12px] border border-line bg-surface p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 text-ink">
            <Mail className="h-5 w-5 text-accent" aria-hidden="true" />
            <h2 id="quick-message-title" className="font-serif text-xl font-medium text-ink">
              Let’s Connect
            </h2>
          </div>
          <p className="mt-1 text-sm text-ink-secondary">
            Send a direct note for AI/ML research collaborations, AI engineering roles, or recruiter inquiries. Opens your mail client instantly with a pre-filled draft.
          </p>

          {submitted ? (
            <div className="mt-6 rounded-[12px] border border-line bg-background p-6 text-center">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-accent/10 text-accent mb-3">
                <Check className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-lg font-medium text-ink">Message Prepared</h3>
              <p className="mt-1 text-sm text-ink-secondary max-w-md mx-auto">
                Your email client has been triggered to send this note to <span className="font-mono text-ink">{profile.email}</span>. If your client didn’t open automatically, you can copy the message below.
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => void handleCopyFormattedMessage()}
                  className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-transparent px-4 py-2 text-xs font-medium text-ink hover:border-accent hover:text-accent transition-colors cursor-pointer"
                >
                  {copiedMessage ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      Copied formatted note
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy message
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setSenderMessage('');
                  }}
                  className="inline-flex items-center gap-1.5 rounded-md bg-ink text-background px-4 py-2 text-xs font-medium hover:bg-ink/90 transition-colors cursor-pointer"
                >
                  Send another message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSendMessage} className="mt-6 space-y-4">
              {formError && (
                <div className="rounded-md bg-red-500/10 border border-red-500/20 p-3 text-xs text-red-600 dark:text-red-400">
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="senderName" className="block text-xs font-mono text-ink-secondary mb-1">
                    Name <span className="text-accent">*</span>
                  </label>
                  <input
                    type="text"
                    id="senderName"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Dr. Jane Smith"
                    className="w-full rounded-md border border-line bg-background px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-secondary/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>
                <div>
                  <label htmlFor="senderEmail" className="block text-xs font-mono text-ink-secondary mb-1">
                    Email <span className="text-accent">*</span>
                  </label>
                  <input
                    type="email"
                    id="senderEmail"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="jane.smith@university.edu"
                    className="w-full rounded-md border border-line bg-background px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-secondary/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="senderAffiliation" className="block text-xs font-mono text-ink-secondary mb-1">
                  Affiliation / Organization <span className="text-ink-secondary/60">(Optional)</span>
                </label>
                <input
                  type="text"
                  id="senderAffiliation"
                  value={senderAffiliation}
                  onChange={(e) => setSenderAffiliation(e.target.value)}
                  placeholder="University Lab, Research Group, or Company"
                  className="w-full rounded-md border border-line bg-background px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-secondary/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                />
              </div>

              <div>
                <label htmlFor="senderMessage" className="block text-xs font-mono text-ink-secondary mb-1">
                  Message <span className="text-accent">*</span>
                </label>
                <textarea
                  id="senderMessage"
                  required
                  rows={4}
                  value={senderMessage}
                  onChange={(e) => setSenderMessage(e.target.value)}
                  placeholder="Inquiry regarding AI/ML research, AI engineering opportunities, or project collaboration..."
                  className="w-full rounded-md border border-line bg-background px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-secondary/50 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent resize-y"
                />
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-2 rounded-md bg-[#0F172A] text-[#F8FAFC] dark:bg-[#F1F5F9] dark:text-[#0F172A] px-5 py-2.5 text-sm font-medium hover:opacity-95 transition-opacity disabled:opacity-50 cursor-pointer shadow-sm"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {isSubmitting ? 'Preparing draft...' : 'Open Email Draft'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      <section aria-label="Contact details" className="mt-10">
        <dl className="divide-y divide-line rounded-[12px] border border-line bg-surface">
          {/* Email */}
          <div className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <dt className="text-xs font-mono text-ink-secondary">Email</dt>
              <dd className="mt-1">
                <a
                  href={`mailto:${profile.email}`}
                  className="text-base font-medium text-accent hover:text-accent-hover transition-colors break-all"
                >
                  {profile.email}
                </a>
              </dd>
            </div>
            <button
              type="button"
              onClick={() => void handleCopyEmail()}
              className="inline-flex items-center justify-center gap-1.5 rounded-md border border-line-strong bg-transparent px-3.5 py-2 text-xs font-medium text-ink hover:border-accent hover:text-accent transition-colors whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy email
                </>
              )}
            </button>
          </div>

          {/* Phone (rendered exclusively on Contact page as a tel: link) */}
          <div className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <dt className="text-xs font-mono text-ink-secondary">Phone</dt>
              <dd className="mt-1">
                <a
                  href={phone.href}
                  className="font-mono tabular-nums text-base font-medium text-accent hover:text-accent-hover transition-colors"
                >
                  {phone.display}
                </a>
              </dd>
            </div>
            <span className="text-xs text-ink-secondary">Direct call or message</span>
          </div>

          {/* LinkedIn */}
          <div className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <dt className="text-xs font-mono text-ink-secondary">LinkedIn</dt>
              <dd className="mt-1">
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-base font-medium text-accent hover:text-accent-hover transition-colors break-all"
                >
                  {profile.linkedinDisplay}
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </dd>
            </div>
          </div>

          {/* GitHub */}
          <div className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <dt className="text-xs font-mono text-ink-secondary">GitHub</dt>
              <dd className="mt-1">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-base font-medium text-accent hover:text-accent-hover transition-colors break-all"
                >
                  {profile.githubDisplay}
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </dd>
            </div>
          </div>

          {/* Google Scholar */}
          <div className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <dt className="text-xs font-mono text-ink-secondary">Google Scholar</dt>
              <dd className="mt-1">
                <a
                  href={profile.scholarUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-base font-medium text-accent hover:text-accent-hover transition-colors break-all"
                >
                  {profile.scholarDisplay}
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </dd>
            </div>
          </div>

          {/* CV Download */}
          <div className="p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <dt className="text-xs font-mono text-ink-secondary">Curriculum Vitae</dt>
              <dd className="mt-1 text-sm text-ink-secondary">
                One-page research and engineering summary (PDF).
              </dd>
            </div>
            <a
              href={profile.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-md border border-line-strong bg-transparent px-4 py-2 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors whitespace-nowrap shrink-0 self-start sm:self-center"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV
            </a>
          </div>
        </dl>
      </section>
    </motion.div>
  );
}
