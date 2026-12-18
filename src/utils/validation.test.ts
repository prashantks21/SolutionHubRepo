import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MAX_ATTACHMENT_BYTES,
  isValidEmail,
  isValidPhone,
  sanitizeText,
  validateAttachmentMetadata,
  validateEnquiryForm,
} from './validation';

test('validates email and Indian phone formats accurately', () => {
  assert.equal(isValidEmail('gunjansharma@solutionhubpl.com'), true);
  assert.equal(isValidEmail('invalid-email'), false);
  assert.equal(isValidPhone('7987478279'), true);
  assert.equal(isValidPhone('+91 79874-78279'), true);
  assert.equal(isValidPhone('12345'), false);
});

test('validates allowed attachment formats and 10MB cap', () => {
  assert.equal(validateAttachmentMetadata('site-plan.pdf', 1024).valid, true);
  assert.equal(validateAttachmentMetadata('alignment.dwg', 2048).valid, true);
  assert.equal(validateAttachmentMetadata('plot.JPG', 4096).valid, true);
  assert.equal(validateAttachmentMetadata('script.exe', 1024).valid, false);
  assert.equal(validateAttachmentMetadata('huge.pdf', MAX_ATTACHMENT_BYTES + 1).valid, false);
});

test('validateEnquiryForm catches missing required fields and accepts valid submissions', () => {
  const invalid = validateEnquiryForm({
    name: 'A',
    company: '',
    phone: '123',
    email: 'bad',
    serviceInterest: '',
    projectLocation: '',
    message: 'hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.serviceInterest);
  assert.ok(invalid.errors.message);

  const valid = validateEnquiryForm(
    {
      name: 'Rajesh Verma',
      company: 'Verma Fuels',
      phone: '7987478279',
      email: 'rajesh@example.com',
      serviceInterest: 'NOC & Approval Services — DM NOC (District Magistrate Approval)',
      projectLocation: 'NH-46 Bhopal',
      message: 'Need NHAI access permission and DM NOC for a new retail outlet site.',
    },
    { name: 'layout.dwg', size: 512000 }
  );
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('sanitizeText strips control characters and caps length', () => {
  assert.equal(sanitizeText('  Hello\u0000World  ', 20), 'HelloWorld');
  assert.equal(sanitizeText('abcdefghij', 5), 'abcde');
});
