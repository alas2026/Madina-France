import { useState, type FormEvent } from 'react';
import { Check, CheckCircle2, Copy, Mail, Info } from 'lucide-react';
import { validateEnquiryPayload } from '../utils/siteLogic';
import { useLanguage } from '../i18n/LanguageContext';
import { UI_COPY } from '../i18n/ui';

interface EnquiryFormProps {
  enquiryType: 'contact' | 'clean_water' | 'partnership';
  defaultSubject?: string;
  heading?: string;
  description?: string;
  showOrganization?: boolean;
  submitLabel?: string;
  publicEmail?: string;
}

export function EnquiryForm({
  enquiryType,
  defaultSubject = '',
  heading,
  description,
  showOrganization = false,
  submitLabel,
  publicEmail = '',
}: EnquiryFormProps) {
  const { lang } = useLanguage();
  const f = UI_COPY[lang].form;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [subject, setSubject] = useState(defaultSubject);
  const [message, setMessage] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [preparedText, setPreparedText] = useState('');
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setCopied(false);

    const validation = validateEnquiryPayload({ fullName, email, subject, message });
    const localizedErrors: Record<string, string> = {};
    if (validation.errors.fullName) localizedErrors.fullName = f.errors.fullName;
    if (validation.errors.email) localizedErrors.email = f.errors.email;
    if (validation.errors.subject) localizedErrors.subject = f.errors.subject;
    if (validation.errors.message) localizedErrors.message = f.errors.message;

    setFieldErrors(localizedErrors);
    if (!validation.valid) {
      setPreparedText('');
      return;
    }

    const lines = [
      `${f.draftLabels.subject}: ${subject.trim()}`,
      `${f.draftLabels.name}: ${fullName.trim()}`,
      `${f.draftLabels.email}: ${email.trim()}`,
      ...(organization.trim() ? [`${f.draftLabels.org}: ${organization.trim()}`] : []),
      '',
      message.trim(),
    ];
    setPreparedText(lines.join('\n'));
  };

  const handleCopy = async () => {
    if (!preparedText) return;
    try {
      await navigator.clipboard.writeText(preparedText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref =
    publicEmail && preparedText
      ? `mailto:${encodeURIComponent(publicEmail)}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(preparedText)}`
      : null;

  const idPrefix = `enquiry-${enquiryType}`;

  return (
    <div className="bg-white border border-[#E4DDD0] p-6 sm:p-8">
      {heading ? (
        <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#143326]">
          {heading}
        </h3>
      ) : null}
      {description ? (
        <p className="mt-2 text-sm text-[#5A615C] leading-relaxed">{description}</p>
      ) : null}

      <div className="mt-4 p-3.5 bg-[#EFEAE0] border border-[#D7CFC0] text-xs text-[#4A524C] flex items-start gap-2.5 leading-relaxed">
        <Info className="w-4 h-4 text-[#8B681F] shrink-0 mt-0.5" aria-hidden="true" />
        <span>
          {f.staticNotice}
          {publicEmail ? f.staticNoticeEmail : '.'}
        </span>
      </div>

      {preparedText ? (
        <div
          role="status"
          className="mt-5 p-4 bg-[#EEF4F0] border border-[#2B5D47]/30 text-[#143326] space-y-3 text-sm"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="w-5 h-5 text-[#143326] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="font-medium">{f.draftReady}</p>
              <p className="mt-0.5 text-xs text-[#2D4036]">
                {f.draftDesc}
                {publicEmail ? f.draftDescEmail : f.draftDescRep}
              </p>
            </div>
          </div>

          <pre className="p-3 bg-white border border-[#D7CFC0] text-xs text-[#1F2420] whitespace-pre-wrap font-sans leading-relaxed">
            {preparedText}
          </pre>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#143326] text-[#F8F5EE] text-xs font-medium hover:bg-[#1D4635] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  {f.copied}
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  {f.copyMessage}
                </>
              )}
            </button>

            {mailtoHref ? (
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-1.5 px-4 py-2 border border-[#143326] text-[#143326] text-xs font-medium hover:bg-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                {f.openEmailApp}
              </a>
            ) : null}
          </div>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor={`${idPrefix}-name`}
              className="block text-xs font-medium tracking-wide uppercase text-[#4A524C] mb-1.5"
            >
              {f.fullName}
            </label>
            <input
              id={`${idPrefix}-name`}
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={f.fullNamePlaceholder}
              className="w-full px-3.5 py-2.5 bg-[#F8F5EE] border border-[#D7CFC0] text-sm text-[#1F2420] focus:border-[#143326] outline-none"
              required
            />
            {fieldErrors.fullName ? (
              <p className="mt-1 text-xs text-[#8C2D19]">{fieldErrors.fullName}</p>
            ) : null}
          </div>

          <div>
            <label
              htmlFor={`${idPrefix}-email`}
              className="block text-xs font-medium tracking-wide uppercase text-[#4A524C] mb-1.5"
            >
              {f.email}
            </label>
            <input
              id={`${idPrefix}-email`}
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={f.emailPlaceholder}
              className="w-full px-3.5 py-2.5 bg-[#F8F5EE] border border-[#D7CFC0] text-sm text-[#1F2420] focus:border-[#143326] outline-none"
              required
            />
            {fieldErrors.email ? (
              <p className="mt-1 text-xs text-[#8C2D19]">{fieldErrors.email}</p>
            ) : null}
          </div>
        </div>

        {showOrganization ? (
          <div>
            <label
              htmlFor={`${idPrefix}-org`}
              className="block text-xs font-medium tracking-wide uppercase text-[#4A524C] mb-1.5"
            >
              {f.org}
            </label>
            <input
              id={`${idPrefix}-org`}
              type="text"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              placeholder={f.orgPlaceholder}
              className="w-full px-3.5 py-2.5 bg-[#F8F5EE] border border-[#D7CFC0] text-sm text-[#1F2420] focus:border-[#143326] outline-none"
            />
          </div>
        ) : null}

        <div>
          <label
            htmlFor={`${idPrefix}-subject`}
            className="block text-xs font-medium tracking-wide uppercase text-[#4A524C] mb-1.5"
          >
            {f.subject}
          </label>
          <input
            id={`${idPrefix}-subject`}
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder={f.subjectPlaceholder}
            className="w-full px-3.5 py-2.5 bg-[#F8F5EE] border border-[#D7CFC0] text-sm text-[#1F2420] focus:border-[#143326] outline-none"
            required
          />
          {fieldErrors.subject ? (
            <p className="mt-1 text-xs text-[#8C2D19]">{fieldErrors.subject}</p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-message`}
            className="block text-xs font-medium tracking-wide uppercase text-[#4A524C] mb-1.5"
          >
            {f.message}
          </label>
          <textarea
            id={`${idPrefix}-message`}
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={f.messagePlaceholder}
            className="w-full px-3.5 py-2.5 bg-[#F8F5EE] border border-[#D7CFC0] text-sm text-[#1F2420] focus:border-[#143326] outline-none resize-y"
            required
          />
          {fieldErrors.message ? (
            <p className="mt-1 text-xs text-[#8C2D19]">{fieldErrors.message}</p>
          ) : null}
        </div>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#143326] text-[#F8F5EE] text-sm font-medium hover:bg-[#1D4635] transition-colors cursor-pointer"
        >
          {submitLabel || UI_COPY[lang].contact.formSubmit}
        </button>
      </form>
    </div>
  );
}
