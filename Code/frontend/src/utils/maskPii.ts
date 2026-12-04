/**
 * Redacts personal contact details (emails, formatted phone numbers, social/portfolio links)
 * in memory while keeping employment/education year spans (e.g. "2020 - 2024") untouched.
 */
export function maskResumePii(text: string): string {
  const YEAR_RANGE_RE = /^(?:19|20)\d{2}\s*[-–—]\s*(?:19|20)\d{2}$/;

  return text
    .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, '[EMAIL REDACTED]')
    .replace(
      /(?<!\d)(?:\+\d{1,3}[\s.-]?)?(?:\(\d{2,5}\)[\s.-]?\d{3,5}[\s.-]?\d{3,5}|\d{2,5}[\s.-]\d{3,5}[\s.-]\d{3,5})(?!\d)|(?<!\d)\+\d{1,3}[\s.-]?(?:\d{4,5}[\s.-]\d{4,6}|\d{10,12})(?!\d)/g,
      (match) => (YEAR_RANGE_RE.test(match.trim()) ? match : '[PHONE REDACTED]')
    )
    .replace(
      /(?:https?:\/\/)?(?:www\.)?(?:linkedin\.com\/in\/[A-Za-z0-9._%-]+|github\.com\/[A-Za-z0-9._-]+|gitlab\.com\/[A-Za-z0-9._-]+|[A-Za-z0-9-]+\.github\.io(?:\/[^\s)]*)?)\/?/gi,
      '[PROFILE URL REDACTED]'
    );
}
