import test from 'node:test';
import assert from 'node:assert/strict';
import { validateCaptcha, generateCaptcha } from './captcha';
import { generateApplicationId, generateCertificateNumber, buildCertificateQrPayload } from './idGenerator';
import {
  buildStandalonePrintHtml,
  replaceCssFunctionCalls,
  stripGradientColorSpaceHints,
} from './printHelper';
import {
  getGraduationYearOptions,
  getDefaultTenureForTrack,
  formatWhatsAppReceiptMessage,
  resolveRouteFromLocation,
  getPathForView,
  isInternshipSubdomain,
} from './portalHelpers';
import { buildRazorpayCheckoutConfig, RAZORPAY_MERCHANT_NAME } from './razorpay';

test('captcha generator creates 5-character alphanumeric uppercase code', () => {
  const challenge = generateCaptcha();
  assert.equal(challenge.code.length, 5);
  assert.equal(challenge.code, challenge.code.toUpperCase());
  assert.ok(challenge.id.startsWith('cap_'));
  assert.equal(challenge.displayText.length, 9);
});

test('captcha validator performs case-insensitive comparison ignoring whitespace', () => {
  assert.equal(validateCaptcha(' 4K9M2 ', '4K9M2'), true);
  assert.equal(validateCaptcha('4k9m2', '4K9M2'), true);
  assert.equal(validateCaptcha('WRONG', '4K9M2'), false);
  assert.equal(validateCaptcha('', '4K9M2'), false);
  assert.equal(validateCaptcha('4K9M2', ''), false);
});

test('generateApplicationId generates timestamp-sequenced collision-proof tracking IDs', () => {
  const d = new Date(2026, 10, 12, 14, 5, 30);
  const id = generateApplicationId(d);
  assert.ok(id.startsWith('JIGSY-YOUTH-20261112-140530-'));
  assert.match(id, /^JIGSY-YOUTH-\d{8}-\d{6}-\d{3}$/);
});

test('generateCertificateNumber creates formatted certificate codes with initials', () => {
  const certNo = generateCertificateNumber('Rohit Kumar Jha', 'JIGSY-YOUTH-20261112-140530-842', 2026);
  assert.equal(certNo, 'JIGSY/CERT/2026/YOUTH-842-RKJ');
});

test('buildStandalonePrintHtml uses block layout for portrait, offer-letter flex sheet, and no duplicate autoPrint by default', () => {
  const landscapeHtml = buildStandalonePrintHtml({
    title: 'Test Certificate',
    filename: 'cert.pdf',
    contentHtml: '<div>Certificate Content</div>',
    orientation: 'landscape',
  });
  assert.ok(landscapeHtml.includes('size: A4 landscape;'));
  assert.ok(landscapeHtml.includes('max-width: 1100px;'));
  assert.ok(landscapeHtml.includes('display: flex !important;'));
  assert.ok(!landscapeHtml.includes('triggerOnce()'), 'Iframe print mode should not inject inline auto-print script');

  const portraitHtml = buildStandalonePrintHtml({
    title: 'Test Letter',
    filename: 'letter.pdf',
    contentHtml: '<div class="offer-letter-sheet">Letter Content</div>',
    orientation: 'portrait',
  });
  assert.ok(portraitHtml.includes('size: A4 portrait;'));
  assert.ok(portraitHtml.includes('max-width: 820px;'));
  assert.ok(portraitHtml.includes('display: block !important;'));
  assert.ok(portraitHtml.includes('.offer-letter-sheet'));
  assert.ok(portraitHtml.includes('justify-content: space-between !important;'));

  const popupHtml = buildStandalonePrintHtml({
    title: 'Popup Fallback',
    filename: 'popup.pdf',
    contentHtml: '<div>Popup Content</div>',
    autoPrint: true,
  });
  assert.ok(popupHtml.includes('triggerOnce()'), 'Fallback popup mode should include single-fire autoPrint script');
});

test('replaceCssFunctionCalls and stripGradientColorSpaceHints sanitize Tailwind v4 oklab/oklch/color-mix CSS', () => {
  const rawCss =
    'color: oklch(0.5 0.2 140); border-color: color-mix(in oklab, oklch(0.6 0.15 70) 70%, transparent); background-image: linear-gradient(to right in oklab, rgba(0,0,0,0) 0%, #d97706 50%);';
  const noHints = stripGradientColorSpaceHints(rawCss);
  assert.ok(!noHints.includes('to right in oklab'));
  assert.ok(noHints.includes('color-mix(in oklab'));

  const sanitized = replaceCssFunctionCalls(
    noHints,
    ['oklch', 'oklab', 'color-mix'],
    () => '#d97706'
  );
  assert.ok(!sanitized.includes('oklch('));
  assert.ok(!sanitized.includes('color-mix('));
  assert.ok(!sanitized.includes('oklab'));
  assert.equal(
    sanitized,
    'color: #d97706; border-color: #d97706; background-image: linear-gradient(to right, rgba(0,0,0,0) 0%, #d97706 50%);'
  );
});

test('buildCertificateQrPayload encapsulates candidate, father, track, and portal data', () => {
  const payload = buildCertificateQrPayload({
    certNumber: 'JIGSY/CERT/2026/YOUTH-842-RKJ',
    candidateName: 'Mr. Rohit Kumar Jha',
    fatherName: 'Shri Rameshwar Jha',
    trackTitle: 'Internship Training Certification',
    issueDate: '12/11/2026',
  });
  assert.ok(payload.includes('JIGSY/CERT/2026/YOUTH-842-RKJ'));
  assert.ok(payload.includes('Mr. Rohit Kumar Jha'));
  assert.ok(payload.includes('Shri Rameshwar Jha'));
  assert.ok(payload.includes('https://jigsy.in'));
});

test('getGraduationYearOptions spans previous year through next 4 years', () => {
  const years = getGraduationYearOptions(new Date(2026, 5, 1));
  assert.deepEqual(years, ['2025', '2026', '2027', '2028', '2029', '2030']);
});

test('getDefaultTenureForTrack returns institutional week/hour formats without ranges', () => {
  assert.equal(getDefaultTenureForTrack('track-1-cert-30d'), '4 Weeks (30 Days / 120 Hours)');
  assert.equal(getDefaultTenureForTrack('track-4-research-overview'), '2 Weeks (15 Days / 60 Hours)');
});

test('formatWhatsAppReceiptMessage includes all applicant and payment fields', () => {
  const msg = formatWhatsAppReceiptMessage({
    id: 'JIGSY-YOUTH-20261113-101010-111',
    salutation: 'Dr.',
    fullName: 'Komal Jha',
    fatherName: 'Rajesh Jha',
    email: 'komal@example.com',
    phone: '9876543210',
    college: 'LNMU Darbhanga',
    degree: 'BBA',
    branch: 'HR Management',
    passingYear: '2027',
    trackId: 'track-2-training-cert',
    trackTitle: 'Internship Training Certification',
    courseFee: 0,
    miscFee: 1000,
    totalAmount: 1000,
    paymentMethod: 'razorpay',
    razorpayPaymentId: 'pay_ABC123',
    status: 'verified',
    termsAccepted: true,
    createdAt: '2026-11-13T04:40:00.000Z',
  });
  for (const expected of [
    'JIGSY-YOUTH-20261113-101010-111',
    'track-2-training-cert',
    'Internship Training Certification',
    'Dr. Komal Jha',
    'Rajesh Jha',
    'komal@example.com',
    '9876543210',
    'LNMU Darbhanga',
    'BBA',
    'HR Management',
    '2027',
    '1000',
    'pay_ABC123',
  ]) {
    assert.ok(msg.includes(expected), `Expected message to contain ${expected}`);
  }
});

test('resolveRouteFromLocation and getPathForView support /internships and internship.jigsy.in subdomain', () => {
  assert.equal(isInternshipSubdomain('internship.jigsy.in'), true);
  assert.equal(isInternshipSubdomain('jigsy.in'), false);
  assert.deepEqual(resolveRouteFromLocation('/', '', '', 'internship.jigsy.in'), { view: 'youth-portal' });
  assert.deepEqual(resolveRouteFromLocation('/home', '', '', 'internship.jigsy.in'), { view: 'home' });
  assert.equal(getPathForView('youth-portal', undefined, 'internship.jigsy.in'), '/');
  assert.equal(getPathForView('home', undefined, 'internship.jigsy.in'), '/home');

  assert.deepEqual(resolveRouteFromLocation('/internships', '', ''), { view: 'youth-portal' });
  assert.deepEqual(resolveRouteFromLocation('/', '#/internships', ''), { view: 'youth-portal' });
  assert.deepEqual(resolveRouteFromLocation('/', '', '?route=/internships'), { view: 'youth-portal' });
  assert.deepEqual(resolveRouteFromLocation('/', '', '?page=youth'), { view: 'youth-portal' });
  assert.deepEqual(resolveRouteFromLocation('/sectors/rd', '', ''), { view: 'sector-detail', sectorSlug: 'rd' });
  assert.deepEqual(resolveRouteFromLocation('/', '', ''), { view: 'home' });
  assert.equal(getPathForView('youth-portal'), '/internships');
});

test('buildRazorpayCheckoutConfig configures company name, amount in paise, and logo image', () => {
  const cfg = buildRazorpayCheckoutConfig({
    amountInINR: 1000,
    trackTitle: 'Internship Training Certification',
    applicantName: '  Komal Jha ',
    applicantEmail: ' komal@example.com ',
    applicantPhone: ' 9876543210 ',
    logoImageUrl: 'data:image/png;base64,abc',
  });
  assert.equal(cfg.name, RAZORPAY_MERCHANT_NAME);
  assert.equal(cfg.amount, 100000);
  assert.equal(cfg.currency, 'INR');
  assert.equal(cfg.image, 'data:image/png;base64,abc');
  assert.equal(cfg.prefill.name, 'Komal Jha');
  assert.equal(cfg.prefill.email, 'komal@example.com');
  assert.equal(cfg.prefill.contact, '+919876543210');
});
