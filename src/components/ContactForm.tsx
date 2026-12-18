import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, Mail, Paperclip, Send, X } from 'lucide-react';
import { CONTACT_INFO } from '../data/defaultContent';
import type { ServiceCategory } from '../types/site';
import {
  ALLOWED_ATTACHMENT_EXTENSIONS,
  type EnquiryFormValues,
  MAX_ATTACHMENT_BYTES,
  validateAttachmentMetadata,
  validateEnquiryForm,
} from '../utils/validation';

interface ContactFormProps {
  services: ServiceCategory[];
  initialService?: string;
  compact?: boolean;
  darkSurface?: boolean;
  idPrefix?: string;
}

export function ContactForm({
  services,
  initialService = '',
  compact = false,
  darkSurface = false,
  idPrefix = 'enquiry',
}: ContactFormProps) {
  const [values, setValues] = useState<EnquiryFormValues>({
    name: '',
    company: '',
    phone: '',
    email: '',
    serviceInterest: initialService || services[0]?.title || '',
    projectLocation: '',
    message: '',
    websiteUrl: '',
  });
  const [attachment, setAttachment] = useState<{
    name: string;
    size: number;
    base64: string;
  } | null>(null);
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (initialService) {
      setValues((prev) => ({ ...prev, serviceInterest: initialService }));
    }
  }, [initialService]);

  const handleFieldChange = (
    field: keyof EnquiryFormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setAttachment(null);
      return;
    }

    const check = validateAttachmentMetadata(file.name, file.size);
    if (!check.valid) {
      setErrors((prev) => ({ ...prev, attachment: check.error }));
      setAttachment(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      setAttachment({
        name: file.name,
        size: file.size,
        base64: result,
      });
      setErrors((prev) => {
        const next = { ...prev };
        delete next.attachment;
        return next;
      });
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validation = validateEnquiryForm(
      values,
      attachment ? { name: attachment.name, size: attachment.size } : null
    );
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          attachment,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setSubmitError(data.error || 'Could not submit your enquiry. Please try again.');
        return;
      }

      setSubmittedRef(data.referenceId || 'SH-ENQUIRY');
      setValues({
        name: '',
        company: '',
        phone: '',
        email: '',
        serviceInterest: initialService || services[0]?.title || '',
        projectLocation: '',
        message: '',
        websiteUrl: '',
      });
      setAttachment(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch {
      setSubmitError('Network error while sending enquiry. Please call 7987478279 directly.');
    } finally {
      setSubmitting(false);
    }
  };

  const labelClass = darkSurface
    ? 'block text-xs font-semibold text-slate-200 mb-1.5'
    : 'block text-xs font-semibold text-[#0B1F4B] mb-1.5';

  const inputClass = darkSurface
    ? 'w-full rounded-lg border border-white/20 bg-white/10 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-300 focus:border-[#F26A1B] focus:bg-white/15 focus:outline-none'
    : 'w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1F4B] placeholder:text-slate-400 focus:border-[#F26A1B] focus:outline-none focus:ring-2 focus:ring-[#F26A1B]/20';

  if (submittedRef) {
    const mailtoSubject = encodeURIComponent(`Project Enquiry (${submittedRef}) - Solution Hub Consulting`);
    const mailtoLink = `mailto:${CONTACT_INFO.email}?subject=${mailtoSubject}`;

    return (
      <div
        role="status"
        className={`rounded-xl border p-6 sm:p-8 ${
          darkSurface
            ? 'border-white/20 bg-white/10 text-white'
            : 'border-emerald-200 bg-emerald-50/70 text-[#0B1F4B]'
        }`}
      >
        <div className="flex items-start gap-4">
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-white">
            <CheckCircle2 className="h-6 w-6" />
          </span>
          <div className="flex-1">
            <h3 className="font-display text-lg font-bold">
              Enquiry Received — Reference {submittedRef}
            </h3>
            <p className={`mt-1.5 text-sm leading-relaxed ${darkSurface ? 'text-slate-200' : 'text-slate-700'}`}>
              Thank you for contacting Solution Hub Consulting. Your project brief has been queued for{' '}
              <span className="font-semibold">{CONTACT_INFO.email}</span> and our engineering team will respond promptly.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setSubmittedRef(null)}
                className="rounded-lg bg-[#F26A1B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#D9570D]"
              >
                Send Another Enquiry
              </button>
              <a
                href={mailtoLink}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold ${
                  darkSurface
                    ? 'border-white/30 text-white hover:bg-white/10'
                    : 'border-slate-300 bg-white text-[#0B1F4B] hover:bg-slate-50'
                }`}
              >
                <Mail className="h-3.5 w-3.5" />
                Open in Email Client
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Honeypot field for bot protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`${idPrefix}-website`}>Website</label>
        <input
          id={`${idPrefix}-website`}
          name="websiteUrl"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={values.websiteUrl}
          onChange={(e) => handleFieldChange('websiteUrl', e.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${idPrefix}-name`} className={labelClass}>
            Full Name *
          </label>
          <input
            id={`${idPrefix}-name`}
            type="text"
            required
            placeholder="Your full name"
            value={values.name}
            onChange={(e) => handleFieldChange('name', e.target.value)}
            className={inputClass}
          />
          {errors.name && (
            <p className="mt-1 text-xs font-medium text-amber-400 sm:text-red-600" style={!darkSurface ? { color: '#DC2626' } : { color: '#FDE68A' }}>
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-company`} className={labelClass}>
            Company / Organisation
          </label>
          <input
            id={`${idPrefix}-company`}
            type="text"
            placeholder="Company or agency name"
            value={values.company}
            onChange={(e) => handleFieldChange('company', e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${idPrefix}-phone`} className={labelClass}>
            Phone Number *
          </label>
          <input
            id={`${idPrefix}-phone`}
            type="tel"
            required
            placeholder="10-digit mobile number"
            value={values.phone}
            onChange={(e) => handleFieldChange('phone', e.target.value)}
            className={inputClass}
          />
          {errors.phone && (
            <p className="mt-1 text-xs font-medium" style={!darkSurface ? { color: '#DC2626' } : { color: '#FDE68A' }}>
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-email`} className={labelClass}>
            Email Address *
          </label>
          <input
            id={`${idPrefix}-email`}
            type="email"
            required
            placeholder="name@company.com"
            value={values.email}
            onChange={(e) => handleFieldChange('email', e.target.value)}
            className={inputClass}
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium" style={!darkSurface ? { color: '#DC2626' } : { color: '#FDE68A' }}>
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${idPrefix}-service`} className={labelClass}>
            Service of Interest *
          </label>
          <select
            id={`${idPrefix}-service`}
            value={values.serviceInterest}
            onChange={(e) => handleFieldChange('serviceInterest', e.target.value)}
            className={darkSurface ? 'w-full rounded-lg border border-white/20 bg-[#0B1F4B] px-3.5 py-2.5 text-sm text-white focus:border-[#F26A1B] focus:outline-none' : inputClass}
          >
            {services.map((cat) => (
              <optgroup key={cat.id} label={`${cat.code}. ${cat.title}`}>
                <option value={cat.title}>{cat.title} (Full Category)</option>
                {cat.items.map((item) => (
                  <option key={item} value={`${cat.title} — ${item}`}>
                    {item}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
          {errors.serviceInterest && (
            <p className="mt-1 text-xs font-medium" style={!darkSurface ? { color: '#DC2626' } : { color: '#FDE68A' }}>
              {errors.serviceInterest}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={`${idPrefix}-location`} className={labelClass}>
            Project Location
          </label>
          <input
            id={`${idPrefix}-location`}
            type="text"
            placeholder="Highway / District / State"
            value={values.projectLocation}
            onChange={(e) => handleFieldChange('projectLocation', e.target.value)}
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${idPrefix}-message`} className={labelClass}>
          Project Scope / Message *
        </label>
        <textarea
          id={`${idPrefix}-message`}
          rows={compact ? 3 : 4}
          required
          placeholder="Describe your NOC, survey, engineering, or construction requirements..."
          value={values.message}
          onChange={(e) => handleFieldChange('message', e.target.value)}
          className={inputClass}
        />
        {errors.message && (
          <p className="mt-1 text-xs font-medium" style={!darkSurface ? { color: '#DC2626' } : { color: '#FDE68A' }}>
            {errors.message}
          </p>
        )}
      </div>

      {!compact && (
        <div>
          <label htmlFor={`${idPrefix}-attachment`} className={labelClass}>
            Optional Site Layout / Drawing ({ALLOWED_ATTACHMENT_EXTENSIONS.join(', ').toUpperCase()}, max {Math.round(MAX_ATTACHMENT_BYTES / (1024 * 1024))} MB)
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <label
              htmlFor={`${idPrefix}-attachment`}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-slate-300 bg-slate-50 px-4 py-2 text-xs font-semibold text-[#0B1F4B] transition-colors hover:bg-slate-100"
            >
              <Paperclip className="h-4 w-4 text-[#F26A1B]" />
              <span>{attachment ? 'Change File' : 'Attach File'}</span>
            </label>
            <input
              ref={fileInputRef}
              id={`${idPrefix}-attachment`}
              type="file"
              accept=".pdf,.dwg,.jpg,.jpeg"
              onChange={handleFileChange}
              className="sr-only"
            />
            {attachment && (
              <span className="inline-flex items-center gap-2 text-xs text-slate-700">
                <span className="font-medium">{attachment.name}</span>
                <span className="text-slate-500 tabular-nums">
                  ({(attachment.size / 1024).toFixed(0)} KB)
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setAttachment(null);
                    if (fileInputRef.current) fileInputRef.current.value = '';
                  }}
                  aria-label="Remove attached file"
                  className="rounded p-0.5 text-slate-500 hover:bg-slate-200 hover:text-slate-800"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </span>
            )}
          </div>
          {errors.attachment && (
            <p className="mt-1 text-xs font-medium text-red-600">{errors.attachment}</p>
          )}
        </div>
      )}

      {submitError && (
        <div role="alert" className="rounded-lg border border-red-300 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-800">
          {submitError}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-2 rounded-lg bg-[#F26A1B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#D9570D] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B1F4B]"
        >
          <Send className="h-4 w-4" />
          <span>{submitting ? 'Sending Enquiry...' : 'Submit Enquiry'}</span>
        </button>

        <span className={`text-xs ${darkSurface ? 'text-slate-300' : 'text-slate-500'}`}>
          Direct delivery to {CONTACT_INFO.email}
        </span>
      </div>
    </form>
  );
}
