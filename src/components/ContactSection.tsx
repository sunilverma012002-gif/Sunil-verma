import { useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  Check,
  Copy,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  Send,
  User,
} from 'lucide-react';
import { ASSETS, CONTACT_INFO } from '../data/portfolioData';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../utils/portfolioLogic';
import { SectionHeading } from './SectionHeading';

const INITIAL_FORM: ContactFormValues = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [formValues, setFormValues] = useState<ContactFormValues>(INITIAL_FORM);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_INFO.email);
      } else {
        const temp = document.createElement('textarea');
        temp.value = CONTACT_INFO.email;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2600);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleFieldChange = (field: keyof ContactFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (preparedMailto) {
      setPreparedMailto(null);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateContactForm(formValues);
    if (!result.isValid) {
      setErrors(result.errors);
      setPreparedMailto(null);
      return;
    }

    setErrors({});
    const href = buildMailtoHref(formValues, CONTACT_INFO.email);
    setPreparedMailto(href);
  };

  const handleCopyFormattedMessage = async () => {
    const text = [
      `To: ${CONTACT_INFO.email}`,
      `Subject: ${formValues.subject.trim()}`,
      `From: ${formValues.fullName.trim()} (${formValues.email.trim()})`,
      '',
      formValues.message.trim(),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedDraft(true);
      window.setTimeout(() => setCopiedDraft(false), 2600);
    } catch {
      setCopiedDraft(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-[#F5FAFF] py-20 sm:py-24 border-t border-[#DBEAFE]"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
        <SectionHeading
          id="contact-heading"
          title="Let's Connect"
          subtitle="Open to professional opportunities, media collaborations and meaningful conversations in journalism, digital media and content creation."
        />

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact Details & Quick Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="bg-white rounded-xl border border-[#DBEAFE] p-6 sm:p-7 shadow-[0_4px_18px_rgba(49,133,219,0.05)]">
              <h3 className="text-lg font-bold text-[#21243D]">Direct Information</h3>

              <dl className="mt-5 space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#E3F2FD] text-[#3185DB] flex items-center justify-center shrink-0">
                    <User className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#64748B] uppercase tracking-wider">
                      Name
                    </dt>
                    <dd className="mt-0.5 text-[15px] font-semibold text-[#21243D]">
                      {CONTACT_INFO.name}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#E3F2FD] text-[#3185DB] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <dt className="text-xs font-semibold text-[#64748B] uppercase tracking-wider">
                      Email
                    </dt>
                    <dd className="mt-0.5 text-[15px] font-semibold text-[#21243D] break-all">
                      <a
                        href={`mailto:${CONTACT_INFO.email}`}
                        className="hover:text-[#3185DB] transition-colors"
                      >
                        {CONTACT_INFO.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-[#E3F2FD] text-[#3185DB] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <dt className="text-xs font-semibold text-[#64748B] uppercase tracking-wider">
                      Location
                    </dt>
                    <dd className="mt-0.5 text-[15px] font-semibold text-[#21243D]">
                      {CONTACT_INFO.location}
                    </dd>
                  </div>
                </div>
              </dl>

              {/* Action Buttons */}
              <div className="mt-6 pt-6 border-t border-[#DBEAFE] flex flex-col gap-3">
                <motion.a
                  href={`mailto:${CONTACT_INFO.email}`}
                  whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-[#3185DB] text-white text-sm font-semibold shadow-[0_4px_14px_rgba(49,133,219,0.22)] hover:bg-[#256EB8] transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Send Email</span>
                </motion.a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-[#F5FAFF] border border-[#DBEAFE] text-sm font-semibold text-[#21243D] hover:border-[#3185DB] hover:text-[#3185DB] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="w-4 h-4 text-[#3185DB]" aria-hidden="true" />
                        <span>Email Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>Copy Email</span>
                      </>
                    )}
                  </button>

                  <a
                    href={ASSETS.resumePdf}
                    download={ASSETS.resumeFilename}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-white border border-[#DBEAFE] text-sm font-semibold text-[#21243D] hover:border-[#3185DB] hover:text-[#3185DB] hover:bg-[#F5FAFF] transition-colors whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Validated Email-Client Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-white rounded-xl border border-[#DBEAFE] p-6 sm:p-8 shadow-[0_4px_18px_rgba(49,133,219,0.05)]"
          >
            <h3 className="text-lg font-bold text-[#21243D]">Send a Message</h3>
            <p className="mt-1 text-sm text-[#64748B]">
              Fill out the form below to compose a pre-addressed email in your default mail app.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-full-name"
                    className="block text-sm font-semibold text-[#21243D] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-full-name"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={formValues.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-full-name' : undefined}
                    placeholder="Your full name"
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-[15px] text-[#21243D] placeholder:text-[#94A3B8] bg-white transition-colors ${
                      errors.fullName
                        ? 'border-[#3185DB] ring-1 ring-[#3185DB]/40'
                        : 'border-[#DBEAFE] hover:border-[#3185DB]/60 focus:border-[#3185DB]'
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      id="error-full-name"
                      role="alert"
                      className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#256EB8]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-semibold text-[#21243D] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={formValues.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    placeholder="you@example.com"
                    className={`w-full rounded-lg border px-3.5 py-2.5 text-[15px] text-[#21243D] placeholder:text-[#94A3B8] bg-white transition-colors ${
                      errors.email
                        ? 'border-[#3185DB] ring-1 ring-[#3185DB]/40'
                        : 'border-[#DBEAFE] hover:border-[#3185DB]/60 focus:border-[#3185DB]'
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="error-email"
                      role="alert"
                      className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#256EB8]"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-semibold text-[#21243D] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={formValues.subject}
                  onChange={(e) => handleFieldChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  placeholder="Newsroom role, collaboration, or media inquiry"
                  className={`w-full rounded-lg border px-3.5 py-2.5 text-[15px] text-[#21243D] placeholder:text-[#94A3B8] bg-white transition-colors ${
                    errors.subject
                      ? 'border-[#3185DB] ring-1 ring-[#3185DB]/40'
                      : 'border-[#DBEAFE] hover:border-[#3185DB]/60 focus:border-[#3185DB]'
                  }`}
                />
                {errors.subject && (
                  <p
                    id="error-subject"
                    role="alert"
                    className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#256EB8]"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-semibold text-[#21243D] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formValues.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  placeholder="Share details about the opportunity or collaboration..."
                  className={`w-full rounded-lg border px-3.5 py-2.5 text-[15px] text-[#21243D] placeholder:text-[#94A3B8] bg-white transition-colors resize-y ${
                    errors.message
                      ? 'border-[#3185DB] ring-1 ring-[#3185DB]/40'
                      : 'border-[#DBEAFE] hover:border-[#3185DB]/60 focus:border-[#3185DB]'
                  }`}
                />
                {errors.message && (
                  <p
                    id="error-message"
                    role="alert"
                    className="mt-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#256EB8]"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <motion.button
                  type="submit"
                  whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#3185DB] text-white text-sm font-semibold shadow-[0_6px_16px_rgba(49,133,219,0.22)] hover:bg-[#256EB8] transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Prepare Email in Mail App</span>
                </motion.button>

                <span className="text-xs text-[#64748B]">
                  Opens via your device&apos;s email client (no server storage).
                </span>
              </div>
            </form>

            {/* Transparent Email-Client Action Panel (Honest — No Fake Submission Toast) */}
            {preparedMailto && (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-lg bg-[#E3F2FD] border border-[#3185DB]/30 p-4 sm:p-5"
              >
                <p className="text-sm font-bold text-[#21243D]">
                  Email Draft Ready for Your Mail Client
                </p>
                <p className="mt-1 text-xs sm:text-sm text-[#21243D]/80 leading-relaxed">
                  Click below to open your email application addressed to{' '}
                  <span className="font-semibold">{CONTACT_INFO.email}</span>, or copy your
                  formatted message to paste into Gmail or Outlook.
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <a
                    href={preparedMailto}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#3185DB] text-white text-xs sm:text-sm font-semibold hover:bg-[#256EB8] transition-colors"
                  >
                    <span>Open Email Client</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyFormattedMessage}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-white border border-[#DBEAFE] text-xs sm:text-sm font-semibold text-[#21243D] hover:border-[#3185DB] hover:text-[#3185DB] transition-colors cursor-pointer"
                  >
                    {copiedDraft ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#3185DB]" aria-hidden="true" />
                        <span>Draft Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Message Draft</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
