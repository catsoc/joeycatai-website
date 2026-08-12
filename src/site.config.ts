const GOOGLE_FORM_HOSTS = new Set(['forms.gle', 'docs.google.com']);
const CURRENT_FORM_MODEL = 'two-purchase-tasks-v1';
const VERIFIED_APPLICATION_FORM = {
  model: 'two-purchase-tasks-v1',
  url: 'https://docs.google.com/forms/d/e/1FAIpQLSdHmqYyGozI5oqlZ8LigkxMJjTHF1ur3YGW9BM6BobF5TX4pg/viewform',
} as const;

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

const configuredFormModel =
  import.meta.env.PUBLIC_APPLICATION_FORM_MODEL?.trim() || VERIFIED_APPLICATION_FORM.model;
const configuredFormUrl =
  import.meta.env.PUBLIC_APPLICATION_FORM_URL?.trim() || VERIFIED_APPLICATION_FORM.url;
const applicationFormUrl =
  configuredFormModel === CURRENT_FORM_MODEL ? resolveApplicationFormUrl(configuredFormUrl) : null;

export const SITE = {
  name: '文科橘貓',
  legalName: '李肇原',
  url: 'https://www.joeycatai.com',
  description:
    '陪你穿透重要又混亂的工作問題，把下一步做到可驗證；需要時，再把一項重複工作建成能測試、能移交的 AI 工作流。',
  author: '李肇原',
  twitterHandle: '@cat__soc',
  brand: {
    proposition: '在未知中共同找路，把下一步做到可驗證。',
    audience: '正在處理高成本商業決策，或需要接走一項重複專業工作的個人與團隊',
  },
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
    formModel: CURRENT_FORM_MODEL,
    reviewTime: '3 個工作天內',
    completionTime: '約 5–8 分鐘',
    statusChoices: ['個人／一人公司（正在經營）', '個人／一人公司（準備中）', '獨立專業工作者', '團隊／組織', '其他'],
    choices: ['商業決策校準', 'AI 工作流建置與移交', '請協助判斷'],
    privacyConsent:
      '我已閱讀上方申請資料告知與完整隱私權說明，並同意為判斷申請、回覆及安排合作之目的處理上述資料',
  },
  services: {
    decision: {
      id: 'decision',
      code: 'ONE COSTLY DECISION',
      title: '商業決策校準',
      purchaseTask: '把一個代價高、資訊亂、不能只靠直覺的商業決定做清楚。',
      summary: '從現有材料釐清選項、判準與反證，選出下一步，並寫下什麼新證據會讓決定重新打開。',
      inputs: [
        '一個現在必須處理的商業決定',
        '與這個決定直接相關的既有材料、限制與嘗試',
        '能參與判斷並執行下一步的人',
      ],
      steps: [
        ['穿透', '拆開事實、假設、選項、利益關係與未知。'],
        ['共決', '用明確判準比較方案，也寫下為什麼拒絕其他選項。'],
        ['驗證', '決定下一個可觀察行動、要收的證據與回看條件。'],
      ],
      deliverables: [
        '決策題目、選項、判準與限制',
        '目前選擇與明確排除的替代方案',
        '一個下一步行動與要收集的證據',
        '讓決策重新打開的條件與回看時間點',
      ],
      completion: '你能說清楚選了什麼、沒選什麼、下一步做什麼，以及出現什麼證據要重看。',
      reviewRule: '只有新證據碰到預先寫下的回看條件，才重新打開決策；不是每次焦慮都全部重來。',
      exclusions: ['不替你決定人生方向', '不保證營收或成交', '預設不包含 AI 工作流建置與移交'],
    },
    workflow: {
      id: 'workflow',
      code: 'ONE REPEATABLE WORKFLOW',
      title: 'AI 工作流建置與移交',
      purchaseTask: '把一項反覆發生、品質要求說得清楚的專業工作，做成指定操作者能獨立重跑的流程。',
      summary: '固定操作者、資料來源與品質門檻，做出原型，用真實案例測試，再留下失敗時能恢復的操作方式。',
      inputs: [
        '一項會重複發生的明確任務',
        '一位實際接手的指定操作者',
        '固定資料來源、代表案例與可判斷的品質門檻',
      ],
      steps: [
        ['穿透', '釐清任務、資料來源、操作者、品質門檻與常見失敗。'],
        ['共建', '用真實材料做出最小可用原型與必要模板。'],
        ['測試', '測已知案例與一個未見案例，記錄不通過的原因。'],
        ['移交', '由指定操作者獨立重跑，並依恢復路徑處理一次問題。'],
      ],
      deliverables: ['可操作的工作流與必要模板', '測試案例、品質檢查與失敗紀錄', '操作 SOP、維護邊界與恢復路徑'],
      completion: '指定操作者能用固定資料來源，獨立完成一次未見案例，通過品質門檻，並知道失敗時怎麼恢復。',
      supportBoundary: '第二套工作流、第二種操作者角色、另一個資料來源或不同目標，都要另外框定範圍。',
      exclusions: ['不等於全公司 AI 轉型', '不一次自動化所有知識工作', '不把練習週期包成另一項獨立產品'],
    },
  },
  evidence: {
    observed: [
      '把逐字稿、筆記、商業正本與外部資料分層，收斂成可 review 的判斷。',
      '把真實知識工作整理成 Skill、SOP、模板與可回退的初版流程。',
      '在現場讓非工程使用者操作，再依卡點修正說明與步驟。',
    ],
    underValidation: [
      '這兩條服務是否會被不同客群穩定購買，仍要用實際申請與成交驗證。',
      '工作流在離開共建現場後能否長期獨立維護，仍要累積後續使用紀錄。',
      '目前不以客戶名稱、推薦引言或成果數字替代尚未完成的驗證。',
    ],
  },
} as const;
