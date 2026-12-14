import { InternshipApplication } from '../types';

export interface TenurePreset {
  label: string;
  value: string;
}

export const TENURE_PRESETS: TenurePreset[] = [
  { label: '4 Weeks (30 Days / 120 Hours)', value: '4 Weeks (30 Days / 120 Hours)' },
  { label: '6 Weeks (45 Days / 180 Hours)', value: '6 Weeks (45 Days / 180 Hours)' },
  { label: '2 Weeks (15 Days / 60 Hours)', value: '2 Weeks (15 Days / 60 Hours)' },
  { label: '4 Weeks (160 Hours)', value: '4 Weeks (160 Hours)' },
  { label: '6 Weeks (240 Hours)', value: '6 Weeks (240 Hours)' },
  { label: '8 Weeks (60 Days / 240 Hours)', value: '8 Weeks (60 Days / 240 Hours)' },
];

export const DEFAULT_ATTENDANCE_CRITERIA = 'Minimum 60% Attendance & Evaluation Criteria Met';

export function getDefaultTenureForTrack(trackId?: string): string {
  if (trackId === 'track-4-research-overview') {
    return '2 Weeks (15 Days / 60 Hours)';
  }
  return '4 Weeks (30 Days / 120 Hours)';
}

/**
 * Dynamically generates graduation year options spanning
 * previous year through next 4 years (6 options total).
 */
export function getGraduationYearOptions(referenceDate: Date = new Date()): string[] {
  const currentYear = referenceDate.getFullYear();
  return Array.from({ length: 6 }, (_, idx) => String(currentYear - 1 + idx));
}

/**
 * Formats a complete WhatsApp verification message containing all
 * candidate, academic, track, and Razorpay transaction details.
 */
export function formatWhatsAppReceiptMessage(app: InternshipApplication): string {
  const fullDisplayName = `${app.salutation ? `${app.salutation} ` : ''}${app.fullName}`.trim();
  const formattedDate = new Date(app.createdAt).toLocaleString('en-IN');

  return [
    '*JIGSY INDIA — Official Internship Registration Receipt*',
    '',
    `*Application ID:* ${app.id}`,
    `*Plan ID:* ${app.trackId}`,
    `*Selected Track:* ${app.trackTitle}`,
    `*Salutation & Name:* ${fullDisplayName}`,
    `*Father's / Guardian's Name:* ${app.fatherName || 'On Record'}`,
    `*Email:* ${app.email}`,
    `*Mobile:* ${app.phone}`,
    `*College / Institute:* ${app.college}`,
    `*Degree:* ${app.degree}`,
    `*Specialization / Branch:* ${app.branch}`,
    `*Passing Year:* ${app.passingYear}`,
    `*Course Fee:* ₹${app.courseFee || 0} (100% Waived)`,
    `*Verification & Misc Fee:* ₹${app.miscFee}`,
    `*Total Paid:* ₹${app.totalAmount} INR`,
    `*Payment Gateway:* ${app.paymentMethod.toUpperCase()}`,
    `*Razorpay Payment ID:* ${app.razorpayPaymentId || app.utrNumber || 'Completed'}`,
    `*Submitted On:* ${formattedDate}`,
    '',
    'Kindly verify my registration receipt and confirm Offer/Acceptance Letter dispatch within 24–72 hours.',
  ].join('\n');
}

export interface ResolvedRoute {
  view: string;
  sectorSlug?: string;
}

export function isInternshipSubdomain(hostname: string = ''): boolean {
  const host = (hostname || '').trim().toLowerCase();
  return host.startsWith('internship.') || host.startsWith('internships.');
}

/**
 * Resolves portal view from browser hostname, pathname, hash, or query parameters
 * to support both subdomain hosting (https://internship.jigsy.in) and paths (/internships).
 */
export function resolveRouteFromLocation(
  pathname: string = '/',
  hash: string = '',
  search: string = '',
  hostname: string = ''
): ResolvedRoute {
  const params = new URLSearchParams(search || '');
  const queryRoute = params.get('route') || params.get('page') || '';
  const cleanHash = (hash || '').replace(/^#\/?/, '').toLowerCase();
  const cleanPath = (queryRoute || pathname || '/').toLowerCase().replace(/\/+$/, '') || '/';

  const candidate = cleanHash || cleanPath.replace(/^\/+/, '');

  if (
    candidate === 'internships' ||
    candidate === 'internship' ||
    candidate === 'youth' ||
    candidate === 'youth-portal' ||
    candidate === 'apply'
  ) {
    return { view: 'youth-portal' };
  }

  if (candidate === 'careers' || candidate === 'jobs') {
    return { view: 'careers' };
  }

  if (candidate === 'sectors' || candidate === 'services') {
    return { view: 'sectors' };
  }

  if (candidate.startsWith('sectors/')) {
    const slug = candidate.split('/')[1] || 'tech';
    return { view: 'sector-detail', sectorSlug: slug };
  }

  if (candidate === 'about' || candidate === 'about-us') {
    return { view: 'about' };
  }

  if (candidate === 'contact' || candidate === 'verification') {
    return { view: candidate };
  }

  if (!candidate && isInternshipSubdomain(hostname)) {
    return { view: 'youth-portal' };
  }

  return { view: 'home' };
}

export function getPathForView(view: string, sectorSlug?: string, hostname: string = ''): string {
  const onInternshipHost = isInternshipSubdomain(hostname);
  switch (view) {
    case 'youth-portal':
      return onInternshipHost ? '/' : '/internships';
    case 'careers':
      return '/careers';
    case 'sectors':
      return '/sectors';
    case 'sector-detail':
      return `/sectors/${sectorSlug || 'tech'}`;
    case 'about':
    case 'how-to-join':
      return '/about';
    case 'contact':
      return '/contact';
    case 'verification':
      return '/verification';
    default:
      return onInternshipHost ? '/home' : '/';
  }
}
