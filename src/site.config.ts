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

const publishedContentNavigation: Array<{ href: string; label: string }> = [];

export const SITE = {
  name: '文科橘貓',
  legalName: '李肇原',
  url: 'https://www.joeycatai.com',
  description:
    '協助個人與團隊把高成本決策做清楚，或把一項反覆發生的專業工作建成能測試、能重跑、能交接的 AI 工作流。',
  author: '李肇原',
  twitterHandle: '@cat__soc',
  brand: {
    proposition: '把重要的事做清楚，再把重複的事交得出去。',
    belief: '在未知中共同找路，把下一步做到可驗證。',
    audience: '正在處理高成本商業決策，或需要交接一項重複專業工作的個人與團隊',
  },
  navigation: [
    { href: '/services', label: '服務' },
    { href: '/about', label: '關於' },
    { href: '/apply', label: '申請合作' },
    ...publishedContentNavigation,
  ],
  contentNavigation: publishedContentNavigation,
  journey: {
    explore: { href: '/services', label: '看兩種合作怎麼進行' },
    evidence: { href: '/#work-evidence', label: '先看實際做過什麼' },
    evaluate: { href: '/apply', label: '檢查是否適合申請' },
    apply: { label: '前往 Google Form 填寫', externalLabel: '外部 Google Form' },
  },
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
      recognition: '你面前有幾條都說得通的路，但材料彼此衝突、代價不小，再想一輪也沒有更接近決定。',
      outcome: '得到一個說得清楚、做得下去，也知道何時要重看的決定。',
      purchaseTask: '把一個代價高、資訊亂、不能只靠直覺的商業決定做清楚。',
      summary: '從現有材料拆開事實、假設、選項與反證，選出下一步，並寫下什麼新證據會讓決定重新打開。',
      inputs: [
        '一個現在必須處理的商業決定',
        '與決定直接相關的既有材料、限制與已做嘗試',
        '願意執行下一步並回看證據的人',
      ],
      participants: '至少包含實際做決定、能提供材料，也能執行下一步的人。團隊案需先確認付款者與決策者。',
      steps: [
        ['穿透', '拆開事實、假設、選項、利益關係、反例與未知。'],
        ['共決', '用明確判準比較方案，也寫下為什麼暫時不選其他路。'],
        ['驗證', '決定下一個可觀察行動、要收的證據與回看時間點。'],
      ],
      deliverables: [
        '決策題目、選項、判準與現實限制',
        '目前選擇與明確排除的替代方案',
        '下一步行動、要收的證據與回看條件',
      ],
      completion: '你能說清楚選了什麼、沒選什麼、下一步做什麼，以及出現什麼證據時要重看。',
      boundary: '只有新證據碰到預先寫下的回看條件，才重新打開決策；不是每次焦慮都全部重來。',
      exclusions: ['不替你做人生選擇', '不保證營收、成交或流量', '預設不包含 AI 工作流建置'],
    },
    workflow: {
      id: 'workflow',
      code: 'ONE REPEATABLE WORKFLOW',
      title: 'AI 工作流建置與移交',
      recognition: '方向已經決定，但同一項工作每次仍靠記憶、臨場提示或某一個人救火，品質與接手方式都不穩。',
      outcome: '留下一項指定操作者能獨立重跑、檢查品質，出錯也知道如何恢復的工作流。',
      purchaseTask: '把一項反覆發生、品質要求說得清楚的專業工作，做成指定操作者能獨立重跑的流程。',
      summary: '固定操作者、資料來源與品質門檻，做出最小原型，用真實案例測試，再留下失敗時能恢復的操作方式。',
      inputs: [
        '一項會重複發生、邊界明確的任務',
        '固定資料來源、代表案例與可判斷的品質門檻',
        '一位會在合作中實際操作並接手的人',
      ],
      participants: '必須有一位指定操作者全程參與。若付款者與操作者不同，兩人的成功標準與資料權限要先對齊。',
      steps: [
        ['穿透', '釐清任務、資料來源、操作者、品質門檻與常見失敗。'],
        ['共建', '把當事人的默會知識放進最小可用原型與必要模板。'],
        ['測試', '測已知案例與一個未見案例，記錄不通過的原因。'],
        ['移交', '由指定操作者獨立重跑，並依恢復路徑處理一次問題。'],
      ],
      deliverables: [
        '可操作的工作流與必要模板',
        '測試案例、品質檢查與失敗紀錄',
        '操作 SOP、維護邊界與恢復路徑',
      ],
      completion: '指定操作者能用固定資料來源完成一次未見案例，通過品質門檻，並知道失敗時怎麼恢復。',
      boundary: '第二套工作流、第二種操作者角色、另一個資料來源或不同目標，都要另外框定範圍。',
      exclusions: ['不等於全公司 AI 轉型', '不一次自動化所有知識工作', '不把單次示範當成完成移交'],
    },
  },
  evidence: {
    items: [
      {
        label: '從散亂材料到可回看的判斷',
        problem: '逐字稿、筆記、商業草稿與外部資料說法互相打架，團隊很難知道哪一份才算數。',
        action: '分開原始證據、已決定事項、工作假說與待驗證問題，再用反證檢查結論。',
        output: '形成可 review 的決策正本、未決清單、下一步與重新打開判斷的條件。',
        disclosure: '來自反覆執行的匿名化工作模式；未揭露客戶名稱與成果數字。',
      },
      {
        label: '從個人技巧到可重跑流程',
        problem: '同一項知識工作每次都重新下提示，資料來源、品質門檻與失敗處理沒有固定。',
        action: '固定任務、操作者、資料來源與通過條件，再把做法整理成 Skill、SOP、模板與測試案例。',
        output: '留下能被重跑、檢查與修正的初版流程，而不是只有一次順利示範。',
        disclosure: '證明的是工作動作與產物類型，不代表已證明所有組織都會長期採用。',
      },
      {
        label: '從我會操作到對方能接手',
        problem: '非工程使用者在現場看得懂示範，但輪到自己操作時，常卡在資料準備、判斷或出錯恢復。',
        action: '讓實際操作者親自跑一次未見案例，依卡點修正說明、步驟、檢查點與恢復路徑。',
        output: '把「做得出來」和「別人接得走」分開驗收，留下可觀察的移交條件。',
        disclosure: '來自現場共建與教學觀察；長期獨立維護仍需持續累積紀錄。',
      },
    ],
    validationNote: '目前證據支持我反覆做過這些工作動作；是否會被不同客群穩定購買，以及離開現場後能否長期維護，仍須用真實申請、成交與後續使用紀錄驗證。',
  },
} as const;
