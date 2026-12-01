import type { CodeStatus, GameCode } from './types';

export const CODE_GROUPS = {
  active: { label: 'Reported active', id: 'active' },
  'needs-check': { label: 'Needs check', id: 'worth-trying' },
  'past-date': { label: 'Past reported expiry', id: 'past-expiry' },
  expired: { label: 'Reported expired', id: 'expired' },
} as const;

export type CodeGroup = keyof typeof CODE_GROUPS;

export function getCodeGroup(entry: GameCode, today: string): CodeGroup {
  if (entry.status !== 'expired' && entry.reportedExpiry && entry.reportedExpiry.date < today) {
    return 'past-date';
  }
  return entry.status;
}

export function codeAnchor(code: string, status: CodeStatus): string {
  return `${status === 'expired' ? 'expired' : 'code'}-${encodeURIComponent(code)}`;
}
