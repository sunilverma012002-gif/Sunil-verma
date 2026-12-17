import type { ProjectCategory } from '../data/portfolioData';

export interface PortfolioFilterItem {
  id: string;
  priority: number;
  categories: Exclude<ProjectCategory, 'All Work'>[];
}

export interface ContactFormValues {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactFormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function extractYouTubeId(url: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url.trim());
    if (parsed.hostname === 'youtu.be') {
      const id = parsed.pathname.replace(/^\//, '').split('/')[0];
      return id && id.length >= 6 ? id : null;
    }
    if (parsed.hostname.includes('youtube.com')) {
      const v = parsed.searchParams.get('v');
      if (v) return v;
      const parts = parsed.pathname.split('/').filter(Boolean);
      if ((parts[0] === 'embed' || parts[0] === 'shorts') && parts[1]) {
        return parts[1];
      }
    }
    return null;
  } catch {
    return null;
  }
}

export function getYouTubeThumbnailUrls(videoId: string): {
  primary: string;
  fallback: string;
  embed: string;
} {
  return {
    primary: `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`,
    fallback: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
    embed: `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&modestbranding=1`,
  };
}

export function filterAndOrderProjects<T extends PortfolioFilterItem>(
  items: readonly T[],
  activeCategory: ProjectCategory
): T[] {
  const filtered =
    activeCategory === 'All Work'
      ? [...items]
      : items.filter((item) => item.categories.includes(activeCategory));

  return filtered.sort((a, b) => a.priority - b.priority);
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): {
  isValid: boolean;
  errors: ContactFormErrors;
} {
  const errors: ContactFormErrors = {};
  const name = values.fullName.trim();
  const email = values.email.trim();
  const subject = values.subject.trim();
  const message = values.message.trim();

  if (name.length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (subject.length < 3) {
    errors.subject = 'Please enter a clear subject (at least 3 characters).';
  }

  if (message.length < 10) {
    errors.message = 'Please write a message of at least 10 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildMailtoHref(values: ContactFormValues, recipientEmail: string): string {
  const cleanSubject = values.subject.trim();
  const bodyLines = [
    `Hello Sunil,`,
    '',
    values.message.trim(),
    '',
    '---',
    `From: ${values.fullName.trim()}`,
    `Reply-To: ${values.email.trim()}`,
  ];
  const params = new URLSearchParams({
    subject: cleanSubject,
    body: bodyLines.join('\n'),
  });
  return `mailto:${recipientEmail}?${params.toString().replace(/\+/g, '%20')}`;
}
