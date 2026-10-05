import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react';
import { type FormEvent, lazy, Suspense, useState } from 'react';
import { siteConfig } from '../../config/site';
import { useDeviceCapabilities } from '../../hooks/useDeviceCapabilities';
import { SectionHeading } from '../ui/SectionHeading';
import { SpotlightCard } from '../ui/SpotlightCard';
import { WebGLErrorBoundary } from '../ui/WebGLErrorBoundary';

const ClosingCanvas = lazy(() => import('../three/ClosingCanvas'));

type SubmitState = 'idle' | 'submitting' | 'sent' | 'mailto-opened' | 'error';

export function ContactSection() {
  const { canRender3D } = useDeviceCapabilities();
  const [copied, setCopied] = useState(false);
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setSubmitState('error');
      setErrorMsg('Please fill in your name, email address, and message.');
      return;
    }

    setSubmitState('submitting');

    // Support Web3Forms when VITE_WEB3FORMS_ACCESS_KEY is configured
    const web3formsKey = siteConfig.web3formsKey.trim();
    if (web3formsKey) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: web3formsKey,
            from_name: 'Eyob Tamiru Portfolio',
            name: formData.name.trim(),
            email: formData.email.trim(),
            subject: formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`,
            message: formData.message.trim(),
          }),
        });
        const data = (await res.json()) as { success?: boolean; message?: string };
        if (!res.ok || !data.success) {
          throw new Error(data.message || 'Submission failed');
        }
        setSubmitState('sent');
        setFormData({ name: '', email: '', subject: '', message: '' });
        return;
      } catch (err) {
        const reason = err instanceof Error && err.message ? ` (${err.message})` : '';
        setSubmitState('error');
        setErrorMsg(
          `Direct submission failed${reason}. You can email me directly at ${siteConfig.email}.`
        );
        return;
      }
    }

    // Support Formspree when VITE_FORMSPREE_ENDPOINT is configured
    if (siteConfig.formEndpoint) {
      try {
        const res = await fetch(siteConfig.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(formData),
        });
        if (!res.ok) throw new Error('Submission failed');
        setSubmitState('sent');
        setFormData({ name: '', email: '', subject: '', message: '' });
        return;
      } catch {
        setSubmitState('error');
        setErrorMsg(
          `Direct submission encountered an issue. You can email me directly at ${siteConfig.email}.`
        );
        return;
      }
    }

    // Graceful mailto composition fallback when no endpoint/key is configured
    const mailSubject = encodeURIComponent(
      formData.subject.trim() || `Portfolio Inquiry from ${formData.name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Hi Eyob,\n\n${formData.message.trim()}\n\n— ${formData.name.trim()} (${formData.email.trim()})`
    );
    window.location.href = `mailto:${siteConfig.email}?subject=${mailSubject}&body=${mailBody}`;
    setSubmitState('mailto-opened');
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-slate-900/80 py-24 sm:py-32"
    >
      {/* Lightweight Closing 3D Halo */}
      {canRender3D && (
        <WebGLErrorBoundary fallback={null}>
          <Suspense fallback={null}>
            <ClosingCanvas />
          </Suspense>
        </WebGLErrorBoundary>
      )}

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="06"
          eyebrow="Get In Touch"
          title="Have an idea? Let's build something meaningful."
          subtitle="Open to impactful engineering collaborations, backend & AI systems projects, internships, and ambitious product discussions."
          align="center"
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Direct Channels Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5"
          >
            <SpotlightCard className="flex h-full flex-col justify-between p-7 sm:p-8">
              <div>
                <span className="font-mono text-xs tracking-wider text-cobalt-400 uppercase">
                  Direct Channels
                </span>
                <h3 className="mt-3 font-display text-2xl font-semibold text-slate-50">
                  Let&apos;s connect
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                  Whether you&apos;re building an AI product, scaling a backend service, or looking
                  for an engineer who cares deeply about craft—reach out anytime.
                </p>

                {/* Email Block */}
                <div className="mt-6 rounded-xl border border-slate-800 bg-obsidian-950/80 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-slate-500 uppercase">Email</span>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-800 bg-obsidian-900 px-2 py-1 font-mono text-[10px] text-slate-300 transition-colors hover:border-cobalt-400/50 hover:text-cobalt-400"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="mt-2 flex items-center gap-2 text-sm font-medium text-slate-100 transition-colors hover:text-cobalt-400"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-cobalt-400" />
                    <span className="truncate">{siteConfig.email}</span>
                  </a>
                </div>

                {/* Social & CV Placeholder */}
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-obsidian-950/60 px-4 py-3 text-sm text-slate-200 transition-all hover:border-cobalt-400/50 hover:text-white"
                  >
                    <span className="flex items-center gap-2.5">
                      <Linkedin className="h-4 w-4 text-cobalt-400" />
                      <span>LinkedIn</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-500" />
                  </a>

                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-obsidian-950/60 px-4 py-3 text-sm text-slate-200 transition-all hover:border-cobalt-400/50 hover:text-white"
                  >
                    <span className="flex items-center gap-2.5">
                      <Github className="h-4 w-4 text-slate-300" />
                      <span>GitHub</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-slate-500" />
                  </a>

                  {siteConfig.resumeUrl ? (
                    <a
                      href={siteConfig.resumeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-obsidian-950/60 px-4 py-3 text-sm text-slate-200 transition-all hover:border-violet-400/50 hover:text-white"
                    >
                      <span className="flex items-center gap-2.5">
                        <FileText className="h-4 w-4 text-violet-400" />
                        <span>Resume / CV (PDF)</span>
                      </span>
                      <ArrowUpRight className="h-4 w-4 text-slate-500" />
                    </a>
                  ) : (
                    <div className="flex items-center justify-between rounded-xl border border-dashed border-slate-800 bg-obsidian-950/40 px-4 py-3 text-sm text-slate-400">
                      <span className="flex items-center gap-2.5">
                        <FileText className="h-4 w-4 text-slate-500" />
                        <span>Resume / CV (PDF)</span>
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">Placeholder</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2 border-t border-slate-800/70 pt-5 font-mono text-xs text-slate-400">
                <Sparkles className="h-3.5 w-3.5 text-violet-400" />
                <span>Based in {siteConfig.location} · EAT (UTC+3)</span>
              </div>
            </SpotlightCard>
          </motion.div>

          {/* Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="lg:col-span-7"
          >
            <SpotlightCard
              className="p-7 sm:p-8"
              spotlightColor="rgba(139, 92, 246, 0.12)"
            >
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-mono text-xs text-slate-300"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full rounded-xl border border-slate-800 bg-obsidian-950/85 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 transition-colors focus:border-cobalt-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-mono text-xs text-slate-300"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-slate-800 bg-obsidian-950/85 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 transition-colors focus:border-cobalt-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block font-mono text-xs text-slate-300"
                  >
                    Subject <span className="text-slate-500">(optional)</span>
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Collaboration, engineering role, or project idea"
                    className="w-full rounded-xl border border-slate-800 bg-obsidian-950/85 px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-600 transition-colors focus:border-cobalt-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-xs text-slate-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about what you're building or how we can work together..."
                    className="w-full resize-y rounded-xl border border-slate-800 bg-obsidian-950/85 px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 transition-colors focus:border-cobalt-400 focus:outline-none"
                  />
                </div>

                {submitState === 'error' && errorMsg && (
                  <p
                    role="alert"
                    className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs text-rose-300"
                  >
                    {errorMsg}
                  </p>
                )}

                {submitState === 'sent' && (
                  <p
                    role="status"
                    className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-xs text-emerald-300"
                  >
                    Message sent successfully! Thank you for reaching out—I&apos;ll respond soon.
                  </p>
                )}

                {submitState === 'mailto-opened' && (
                  <p
                    role="status"
                    className="rounded-xl border border-cobalt-400/30 bg-cobalt-500/10 px-4 py-2.5 text-xs text-cobalt-300"
                  >
                    Your email client has been opened with a pre-filled draft to{' '}
                    <span className="font-mono">{siteConfig.email}</span>.
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <button
                    type="submit"
                    disabled={submitState === 'submitting'}
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-50 px-6 py-3 text-sm font-semibold text-obsidian-950 transition-all hover:bg-cobalt-400 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    <span>{submitState === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                  </button>

                  <span className="font-mono text-[11px] text-slate-500">
                    Replies typically within 24–48h
                  </span>
                </div>
              </form>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
