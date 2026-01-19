import { format, formatDistanceToNow, isAfter, subDays } from 'date-fns';

/**
 * Format a date for display
 */
export function formatDate(date: string | Date, formatStr: string = 'd MMMM yyyy'): string {
  return format(new Date(date), formatStr);
}

/**
 * Get relative time (e.g., "2 hours ago")
 */
export function getRelativeTime(date: string | Date): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
}

/**
 * Format date intelligently - relative for recent, absolute for older
 */
export function formatSmartDate(date: string | Date): string {
  const dateObj = new Date(date);
  const threeDaysAgo = subDays(new Date(), 3);
  
  if (isAfter(dateObj, threeDaysAgo)) {
    return getRelativeTime(dateObj);
  }
  
  return formatDate(dateObj);
}

/**
 * Calculate reading time from word count
 */
export function calculateReadingTime(text: string, wordsPerMinute: number = 200): number {
  const wordCount = text.trim().split(/\s+/).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

/**
 * Truncate text with ellipsis
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}

/**
 * Generate excerpt from content blocks (Portable Text)
 */
export function generateExcerpt(blocks: any[], maxLength: number = 160): string {
  const text = blocks
    .filter((block: any) => block._type === 'block')
    .map((block: any) => 
      block.children
        ?.filter((child: any) => child._type === 'span')
        .map((span: any) => span.text)
        .join('') || ''
    )
    .join(' ');
  
  return truncateText(text, maxLength);
}

/**
 * Slugify a string
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Get category colour with fallback
 */
export function getCategoryColor(color?: { hex: string }): string {
  return color?.hex || '#dc2626';
}

/**
 * Share URLs
 */
export const shareUrls = {
  twitter: (url: string, text: string) => 
    `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
  
  facebook: (url: string) => 
    `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  
  linkedin: (url: string, title: string) => 
    `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`,
  
  email: (url: string, subject: string, body: string) => 
    `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body + '\n\n' + url)}`,
};
