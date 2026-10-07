const GOOGLE_FORM_HOSTS = new Set(['forms.gle', 'docs.google.com']);

export const DEFAULT_APPLICATION_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdHmqYyGozI5oqlZ8LigkxMJjTHF1ur3YGW9BM6BobF5TX4pg/viewform';

export function resolveApplicationFormUrl(value: string | undefined): string | null {
  const candidate = value?.trim();
  if (!candidate) return null;

  try {
    const url = new URL(candidate);
    const isGoogleForm =
      url.protocol === 'https:' &&
      (url.hostname === 'forms.gle' ||
        (url.hostname === 'docs.google.com' && url.pathname.startsWith('/forms/')));

    return isGoogleForm && GOOGLE_FORM_HOSTS.has(url.hostname) ? url.toString() : null;
  } catch {
    return null;
  }
}
