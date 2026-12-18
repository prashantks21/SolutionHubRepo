export interface EnquiryFormValues {
  name: string;
  company: string;
  phone: string;
  email: string;
  serviceInterest: string;
  projectLocation: string;
  message: string;
  websiteUrl?: string; // honeypot
}

export interface AttachmentValidationResult {
  valid: boolean;
  error?: string;
}

export interface EnquiryValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof EnquiryFormValues | 'attachment', string>>;
}

export const MAX_ATTACHMENT_BYTES = 10 * 1024 * 1024; // 10 MB
export const ALLOWED_ATTACHMENT_EXTENSIONS = ['.pdf', '.dwg', '.jpg', '.jpeg'] as const;

export function sanitizeText(input: string, maxLength = 500): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLength);
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  if (trimmed.length < 5 || trimmed.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[\s\-()+]/g, '');
  return /^\d{10,15}$/.test(digits);
}

export function validateAttachmentMetadata(
  fileName?: string,
  sizeBytes?: number
): AttachmentValidationResult {
  if (!fileName) {
    return { valid: true };
  }
  const lower = fileName.toLowerCase().trim();
  const hasAllowedExt = ALLOWED_ATTACHMENT_EXTENSIONS.some((ext) => lower.endsWith(ext));
  if (!hasAllowedExt) {
    return {
      valid: false,
      error: 'Only PDF, DWG, or JPG files are accepted.',
    };
  }
  if (typeof sizeBytes !== 'number' || Number.isNaN(sizeBytes) || sizeBytes <= 0) {
    return {
      valid: false,
      error: 'Attached file appears to be empty.',
    };
  }
  if (sizeBytes > MAX_ATTACHMENT_BYTES) {
    return {
      valid: false,
      error: 'Attachment exceeds the 10 MB maximum file size.',
    };
  }
  return { valid: true };
}

export function validateEnquiryForm(
  values: EnquiryFormValues,
  attachment?: { name: string; size: number } | null
): EnquiryValidationResult {
  const errors: EnquiryValidationResult['errors'] = {};

  const name = sanitizeText(values.name, 120);
  if (name.length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  if (!isValidPhone(values.phone)) {
    errors.phone = 'Please enter a valid 10-digit phone number.';
  }

  if (!isValidEmail(values.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!sanitizeText(values.serviceInterest, 200)) {
    errors.serviceInterest = 'Please select a service of interest.';
  }

  const message = sanitizeText(values.message, 3000);
  if (message.length < 10) {
    errors.message = 'Please share brief project details (at least 10 characters).';
  }

  if (attachment) {
    const fileResult = validateAttachmentMetadata(attachment.name, attachment.size);
    if (!fileResult.valid && fileResult.error) {
      errors.attachment = fileResult.error;
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
