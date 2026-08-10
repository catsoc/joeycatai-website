const GOOGLE_FORM_HOSTS = new Set(['forms.gle', 'docs.google.com']);
const DEFAULT_APPLICATION_FORM_URL =
  'https://docs.google.com/forms/d/e/1FAIpQLSdHmqYyGozI5oqlZ8LigkxMJjTHF1ur3YGW9BM6BobF5TX4pg/viewform';

function resolveApplicationFormUrl(value: string | undefined): string | null {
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

const applicationFormUrl = resolveApplicationFormUrl(
  import.meta.env.PUBLIC_APPLICATION_FORM_URL?.trim() || DEFAULT_APPLICATION_FORM_URL,
);

export const SITE = {
  name: '文科橘貓',
  legalName: '李肇原',
  url: 'https://www.joeycatai.com',
  description:
    '協助一人公司與正準備把專業變成一人公司的人，把方向、服務與工作方式做成能驗證、能執行、能自己維護的系統。',
  author: '李肇原',
  twitterHandle: '@cat__soc',
  navigation: [
    { href: '/', label: '首頁' },
    { href: '/services', label: '服務' },
    { href: '/about', label: '關於' },
    { href: '/apply', label: '申請合作' },
  ],
  socials: [
    {
      id: 'twitter' as const,
      label: 'Threads',
      href: 'https://www.threads.com/@cat__soc',
      handle: '@cat__soc',
    },
  ],
  contact: {
    email: 'hello@joeycatai.com',
  },
  application: {
    formUrl: applicationFormUrl,
    isOpen: applicationFormUrl !== null,
    reviewTime: '3 個工作天內',
    completionTime: '約 5–8 分鐘',
  },
  services: {
    flagship: {
      title: '從方向到工作系統',
      duration: '6 週',
      meetingCount: 4,
      meetingMinutes: 75,
      asyncCheckLimit: 3,
      firstCohortCapacity: 3,
    },
    decision: {
      title: '一人公司決策校準',
      meetingMinutes: '60–75 分鐘',
    },
    workflow: {
      title: 'AI 工作流建置與移交',
    },
  },
} as const;
