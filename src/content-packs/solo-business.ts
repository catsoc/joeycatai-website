import {
  DEFAULT_APPLICATION_FORM_URL,
  resolveApplicationFormUrl,
} from '@/foundation/application-form';
import {
  defineCommercialContentPack,
  type CommercialOffer,
} from '@/foundation/commercial-content';

const applicationFormUrl = resolveApplicationFormUrl(
  import.meta.env.PUBLIC_APPLICATION_FORM_URL?.trim() || DEFAULT_APPLICATION_FORM_URL,
);

const BUSINESS = {
  operator: 'Joey Lee',
  locationAndType: '台灣｜獨立顧問服務',
  establishedAndOperatingSince: '2025 年 2 月設立並開始營運',
  establishmentBoundary: '經營者確認月份；未提供確切核准日',
  fundingStatus: '自行營運，未接受外部募資',
} as const;

const SITE = {
  name: '文科橘貓',
  url: 'https://www.joeycatai.com',
  description:
    '協助一人公司與已有主業的知識工作者，把 Claude 導入真實工作，做成自己能啟動、判斷、修正與維護的工作系統。',
  brand: {
    mark: '橘',
    englishName: 'Joey Cat AI',
    navDescriptor: 'INDEPENDENT ADVISORY',
  },
  navigation: [
    { href: '/', label: '首頁' },
    { href: '/services', label: '服務' },
    { href: '/resources', label: '資源' },
    { href: '/about', label: '關於' },
    { href: '/apply', label: '申請合作' },
  ],
  socials: [
    {
      id: 'twitter',
      label: 'Threads',
      href: 'https://www.threads.com/@cat__soc',
      handle: '@cat__soc',
    },
  ],
  contact: { email: 'catsoc@joeycatai.com' },
  business: BUSINESS,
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
    decision: { title: '一人公司決策校準', meetingMinutes: '60–75 分鐘' },
    workflow: { title: 'AI 工作流建置與移交' },
  },
  footer: {
    intro: '把一人公司的方向、服務與工作方式，做成你能接得走的系統。',
    navigationHeading: '網站',
    navigation: [
      { href: '/services', label: '服務' },
      { href: '/resources', label: '資源' },
      { href: '/about', label: '關於' },
      { href: '/apply', label: '申請合作' },
      { href: '/privacy', label: '隱私權' },
    ],
    contactHeading: '聯絡',
    signature: 'direction / evidence / handoff',
  },
} as const;

const HOME = {
  hero: {
    kicker: 'AI 應用導入｜給一人公司與已有主業的知識工作者',
    title: '把 Claude 放進你的真實工作，做到你能自己營運。',
    emphasis: '從一個高價值工作開始，共建、驗證，再由你親手重跑。',
    description:
      '從一項真實工作選出 AI 導入點，用 Claude 共建並實測；需要時寫 Skill、harness 或 plugin。目標不是長期代做，而是讓你能自行啟動、判斷、修正與維護。',
  },
  friction: [
    ['方向太多', '顧問、內容、產品、AI 都能做，卻沒有判準決定現在先做哪一個。'],
    ['服務太散', '你知道自己有能力，陌生人卻看不出要為哪個具體問題付費。'],
    ['流程接不走', 'AI 每次都能產出一點東西，但離開對話後，工作無法穩定重現。'],
  ],
  proof: [
    ['從主業找導入點', '讀通話逐字稿、服務方案、顧客旅程、筆記與工作流程，找出真正卡住決策的缺口，定下一個最小、可觀察的驗證。'],
    ['用 Claude 共建與實測', '把判斷、資料、規則與人工覆核做進工作流；需要時建立 Skill、harness 或 plugin。'],
    ['讓你能自行營運', '由你練習啟動、判斷、修正與維護，並把求援與失敗處理的邊界說清楚。'],
  ],
  process: [
    ['01', '框定', '從現有材料選出一個值得處理，也能在合作期內驗證的決策。'],
    ['02', '穿透', '找證據、反例與限制，把過度寬泛或只靠感覺的假設拆開。'],
    ['03', '共建', '一起做出最小版本，讓方法貼合你的工作，而不是套上通用模板。'],
    ['04', '移交', '由你重跑一次，確認流程、文件與維護邊界真的能被接手。'],
  ],
  fit: {
    good: [
      '已經有專業或服務經驗，現在要收斂一人公司的下一步。',
      '願意帶著真實材料，接受反證，並在合作期內採取一個真實行動。',
      '要的是能自己維護的判斷與流程，不是永久外包一個黑盒子。',
    ],
    poor: [
      '期待有人直接替你決定人生方向，或保證合作後營收成長。',
      '只想蒐集更多工具、Prompt 或漂亮文件，不準備做驗證。',
      '需求是大型企業導入、完整網站代工，或無邊界的長期陪伴。',
    ],
  },
};

const OFFERS = [
  {
    id: 'flagship',
    label: '旗艦共建 / 固定合作期',
    title: '從方向到工作系統',
    summary: '把一個商業決策、一次真實驗證與一套可重跑的 AI 工作方式接起來。',
    fit: '適合已經有材料、有問題，也願意在合作期間採取真實行動的人。',
    deliverables: ['一頁決策地圖', '一次外部驗證與回應紀錄', '可獨立重跑的工作流程', '操作與維護邊界'],
    boundary: '不保證營收、流量或市場接受；合作只承擔約定的決策與驗證範圍。',
  },
  {
    id: 'decision',
    label: '單點校準 / 一次合作',
    title: '一人公司決策校準',
    summary: '帶著既有材料，集中處理一個卡住的商業決策。',
    fit: '適合問題已經夠窄，只需要一個外部視角與可執行判準的人。',
    deliverables: ['會前材料閱讀', '一次 60–75 分鐘會談', '一頁決策紀錄', '一次短追蹤'],
    boundary: '不替你執行整個專案，也不把一次會談包裝成完整商業策略。',
  },
  {
    id: 'workflow',
    label: '單一流程 / 原型到移交',
    title: 'AI 工作流建置與移交',
    summary: '為一項會重複發生的工作，完成原型、測試、SOP 與實際移交。',
    fit: '適合已經知道哪項工作反覆消耗時間，也願意一起定義輸入與驗收標準的人。',
    deliverables: ['工作流程原型', '真實材料測試', '操作說明與範本', '移交後的維護界線'],
    boundary: '不承擔無限客製、全自動化承諾或替代你的專業判斷。',
  },
] as const satisfies readonly CommercialOffer[];

const ABOUT = {
  building: {
    kicker: 'CURRENT WORK / 現在實際在做什麼',
    title: '協助你把 Claude 導入主業，直到能自己上手營運。',
    body: '核心服務對象是一人公司與已有主業的知識工作者。從一個真實營運問題開始，把專業判斷、材料與流程共同做成 Claude 工作系統；商業診斷、研究與反證是 AI 應用導入的方法，最終方向是讓 owner-operator 自己能操作與維護。',
    items: [
      ['AI 導入診斷', '從主業的一項真實工作找出高價值導入點，分清目標、資料、判斷、風險與人工核准位置。'],
      ['共建與實測', '用真實材料共同設計並重跑工作流程；需要時建立 Skill、harness 或 plugin，不用抽象 demo 代替。'],
      ['Claude 營運核心', '文科橘貓從教學設計、思考與研究、驗證到執行，以及 harness、Skill 或 plugin 實作，都以 Claude 為主要工作環境。'],
      ['自主運營目標', '以本人能啟動、判斷、修正與維護作為方向；完整移交與長期獨立重跑仍須逐案驗證。'],
    ],
    contactLabel: '營運與合作聯絡',
  },
  verification: {
    kicker: 'BUSINESS FACTS / 可核對資料',
    title: '營運身分、時間與外部紀錄，分開說清楚。',
    body: '這裡只列經營者已確認的營運事實，以及可以直接查看原文的第三方公開連結；不把推薦改寫成成效證明。',
    facts: [
      ['營運品牌', '文科橘貓（Joey Cat AI）'],
      ['經營者', BUSINESS.operator],
      ['營運地與型態', BUSINESS.locationAndType],
      ['目前營運', '協助一人公司與已有主業的知識工作者導入 AI；以 Claude 共建真實工作流程，目標是讓本人能自行上手營運。'],
      ['Claude 的角色', '是文科橘貓教學設計、研究驗證、執行與 harness／Skill／plugin 實作的營運核心。'],
      ['設立與開始營運', `${BUSINESS.establishedAndOperatingSince}（${BUSINESS.establishmentBoundary}）`],
      ['資金狀態', BUSINESS.fundingStatus],
    ],
    updatedLabel: '資料更新：2026-10-10',
    referencesHeading: '第三方公開紀錄',
    references: [
      {
        account: '@avon_hsiao',
        href: 'https://www.threads.com/@avon_hsiao/post/DaQUYWaCUfU',
        note: '原文公開描述：曾接受 Claude Design、Google Sheets 與 Codex 等 AI 工具的手把手導入指導；完整內容與語境以原文為準。',
      },
      {
        account: '@xushengfu',
        href: 'https://www.threads.com/@xushengfu/post/DbI2rO5k2-m',
        note: '原文描述：企業 AI 諮詢後，更清楚工作修整、分工與資料文件分類；完整內容與語境以原文為準，不代表全面導入完成。',
      },
      {
        account: '@mplus_brand',
        href: 'https://www.threads.com/@mplus_brand/post/Dcz6xnCESdt',
        note: '原文公開描述：文科橘貓會先梳理需求，再依個別情境共建工作流；完整內容與語境以原文為準。',
      },
      {
        account: '@hi_gin_yung',
        href: 'https://www.threads.com/@hi_gin_yung/post/DXmduH9E45-',
        note: '原文描述：共同試用學術 Skill，梳理讀文獻與研究計畫工作流中的判斷節點；完整內容與語境以原文為準，不代表正式導入驗收。',
      },
      {
        account: '@janesbooknote',
        href: 'https://www.threads.com/@janesbooknote/post/DXMqoawkvNj',
        note: '原文公開推薦文科橘貓的 AI 使用方式，並描述其著重可實作、可延續的方法；完整內容與語境以原文為準。',
      },
      {
        account: '@murmuemail',
        href: 'https://www.threads.com/@murmuemail/post/DW8ilabD0lA',
        note: '原文在分享以 Claude Code 輔助非程式工作的脈絡中，公開推薦文科橘貓的工作坊與入門指導；完整內容與語境以原文為準。',
      },
      {
        account: '@solvebysmile',
        href: 'https://www.threads.com/@solvebysmile/post/DWLkhCMDp2R',
        note: '原文描述：原本想詢問 Claude Code，經交流後先回到重要問題與底層邏輯，再選擇 AI 工具；完整內容與語境以原文為準。',
      },
      {
        account: '@__i.change',
        href: 'https://www.threads.com/@__i.change/post/DUTaR3jEqve',
        note: '原文描述：把文科橘貓教授的 AI 自學方法用於手寫筆記與月度回顧，並保留不完全接受 AI 建議的判斷；完整內容與語境以原文為準。',
      },
      {
        account: '@annhealthy_diet',
        href: 'https://www.threads.com/@annhealthy_diet/post/Da-RrmkkxDJ',
        note: '原文公開感謝文科橘貓理解整體狀況、共同找出符合價值觀的專業服務改善與變現方向；完整內容與語境以原文為準。',
      },
      {
        account: '@harukasama_31',
        href: 'https://www.threads.com/@harukasama_31/post/DVyufNMATzn',
        note: '原文公開致謝一對一諮詢，內容涵蓋接案商業模式、產品與生涯方向；完整內容與語境以原文為準，不能作為現行定價依據。',
      },
    ],
    referenceLinkLabel: '查看 Threads 原文',
    boundary: '這些連結只證明第三方曾公開描述上述服務互動或學習經驗；不代表量化成效、目前客戶關係或完整移交已經獲得驗證。',
    operationsHeading: '公開營運紀錄',
    operations: [
      {
        source: 'Buy Me a Coffee｜會員頁',
        href: 'https://buymeacoffee.com/cat_soc',
        note: '公開頁於 2026-10-10 查核時顯示 24 members、59 篇會員限定貼文與 US$20／月主要會員層；這是平台公開快照，不等於已對帳營收或顧問客戶數。',
        linkLabel: '查看會員頁',
      },
      {
        source: 'Buy Me a Coffee｜生存策略釐清初談',
        href: 'https://buymeacoffee.com/cat_soc/e/451749',
        note: '公開商品頁於 2026-10-10 查核時顯示 US$250、12 people bought this，另列會員價 US$100；只證明該商品頁與公開購買計數存在，不代表目前仍開放、每筆實收或續購。',
        linkLabel: '查看商品頁',
      },
      {
        source: 'LINE OpenChat｜文科橘貓的 AI 生活實驗室',
        href: 'https://openchat.line.me/tw/cover/QjD8wevf2hQ4FgxQ9FAVkcAZyjlVMTM6_tyFqDP2EPPVyPV3L542exliF-8',
        note: '公開頁於 2026-10-10 查核時顯示 510 名成員與 3 個記事本；這是免費公開社群快照，不是付費會員、客戶或轉換率。',
        linkLabel: '查看公開社群',
      },
      {
        source: 'Dcard｜Felo AI 應用與實戰公告',
        href: 'https://www.dcard.tw/f/yzu/p/259113093',
        note: '2025 年 6 月公開活動公告列「文科橘貓的 AI 工作室」主理人為 Felo AI 應用與實戰導讀老師；只證明曾有該公開講座安排。',
        linkLabel: '查看活動公告',
      },
      {
        source: 'Spotify｜不想上班實驗室訪談',
        href: 'https://open.spotify.com/episode/1JHhwt9WL27tjPzPrPGdob',
        note: '2026 年 1 月公開 Podcast 節目標題與說明以文科橘貓身分介紹 AI 應用、知識管理與商業模式；只證明公開受訪。',
        linkLabel: '查看 Podcast',
      },
    ],
    operationsBoundary: '這些紀錄只證明公開商品、社群、活動或受訪頁面存在；不等於已對帳營收、目前顧問客戶、轉換率或服務成效。',
  },
  method: [
    ['01', '穿透', '先分清事實、假設、建議與尚未驗證的地方，不讓漂亮說法代替判斷。'],
    ['02', '共建', '把你的默會知識放進方法裡，不拿通用模板蓋過原本的工作。'],
    ['03', '驗證', '用有限、可拒絕、可觀察的行動測試，不把所有生活都改寫成商業漏斗。'],
    ['04', '移交', '留下正本、操作方式與維護邊界，確認離開顧問後仍能繼續使用。'],
  ],
  principles: [
    ['結論先行', '先回答真正需要決定的事，再補支撐資料。'],
    ['資料支撐', '把外部來源、原始材料與整合判斷分開。'],
    ['反證優先', '主動找會推翻結論的訊號，而不是只收集支持自己的例子。'],
    ['低維護', '能用一頁、一次測試或一套簡單流程解決，就不蓋大型系統。'],
  ],
  notDoing: [
    '不是泛用 Prompt 講師，也不靠工具清單製造進步感。',
    '不是網站代工公司；頁面只在服務於決策和驗證時才製作。',
    '不把創作、關係、休息或人生困惑自動改寫成產品與變現方案。',
    '不把只有顧問看得懂的自動化留給你維護。',
  ],
};

const APPLICATION = {
  steps: [
    ['01', '先填適配資料', '說明你現在要處理的問題、手上材料與限制，不用先寫完整商業計畫。'],
    ['02', '收到範圍回覆', '我會先判斷問題是否適合目前服務，以及哪個合作單位最小、最合理。'],
    ['03', '確認再談時間', '只有在範圍、費用與責任對得上後，才進入預約與合作安排。'],
  ],
  fields: ['你現在最想做的決定', '已經有的材料與證據', '希望改變的工作狀態', '目前的時間、預算與合作限制'],
};

const RESOURCE_DETAIL = {
  publicLabel: '公開內容',
  closing: {
    kicker: 'KEEP READING',
    title: '如果這個問題也在你的工作裡出現，可以從合作範圍開始看。',
    services: { href: '/services', label: '查看服務範圍' },
    application: { href: '/apply', label: '申請合作' },
  },
};

const PRIVACY = {
  meta: {
    title: '隱私權說明',
    description: '文科橘貓網站、服務申請、Cloudflare Pages、Google Forms、Search Console 與 Zoho Mail 的資料處理說明。',
    imageAlt: '文科橘貓網站隱私權說明',
  },
  hero: {
    kicker: 'Privacy / 最少必要資料',
    title: '隱私權說明',
    body: '這個網站只收維持網站、判斷服務申請與回覆聯絡所需的資料。沒有會員系統，也不以申請資料做廣告投放。',
    updated: '最後更新：2026 年 10 月 7 日',
  },
  summary: {
    label: '白話摘要',
    items: [
      '搜尋索引使用 Google Search Console；目前未啟用前端流量分析或廣告追蹤。',
      '正式申請透過外部 Google Forms；Email 由 Zoho Mail 收發。',
      '未成交的申請資料最長保留 12 個月。',
      '請勿送出健康、諮商、家庭、證件或金融帳戶等敏感資料。',
    ],
  },
  controller: {
    title: '1. 誰負責這些資料',
    beforeName: '本網站由',
    afterName: '負責。對資料處理、查詢、更正或刪除有疑問，可以寄信到',
  },
  collection: {
    title: '2. 網站會接觸哪些資料',
    items: [
      {
        title: '瀏覽網站',
        body: '網站部署在 Cloudflare Pages。Cloudflare 在提供託管、連線、安全與傳輸服務時，可能依其政策處理 IP 位址、瀏覽器、裝置、請求時間與頁面等技術資料。本站目前未載入 Cloudflare Web Analytics 或其他前端流量分析腳本。',
      },
      {
        title: '搜尋表現',
        body: 'Google Search Console 用來查看搜尋引擎如何索引本站，以及查詢、曝光與點擊等彙總資料。本站不會因此取得你個人的 Google 帳號內容。',
      },
      {
        title: '服務申請',
        body: '申請表使用外部 Google Forms，內容包括姓名、Email、目前狀態、公開工作連結、想處理的一個問題、已有材料、期望結果、限制、服務選項與隱私同意。這些資料只用於判斷適配、回覆與安排後續合作。',
      },
      {
        title: 'Email',
        body: '寄到本站公開信箱的郵件由 Zoho Mail 處理。郵件內容與寄件資訊用於回覆、安排合作及保留必要的商務往來紀錄。',
      },
    ],
  },
  sensitive: {
    title: '3. 請不要提供的資料',
    body: '申請階段不需要健康／醫療、心理諮商、家庭私密內容、身分證件、銀行帳號、信用卡、密碼或其他高敏感資料。若材料包含客戶、同事或家人的資訊，請先去識別化，只保留判斷合作必要的部分。',
  },
  retention: {
    title: '4. 資料保留多久',
    items: [
      ['未進入付費合作的申請：', '最長保留 12 個月，之後刪除或去識別化。'],
      ['進入付費合作：', '依合作契約、交付與法定帳務需要保留；不再需要時刪除或去識別化。'],
      ['Email：', '依處理目的與商務紀錄需要保留，可來信請求檢視或刪除不再必要的內容。'],
    ],
  },
  storage: {
    title: '5. Cookie 與本機儲存',
    paragraphs: [
      '本站用瀏覽器的 localStorage 記住淺色／深色主題選擇。目前不載入 Google Analytics 4、廣告像素或行銷自動化，也不主動設置行銷 Cookie，因此目前沒有額外的行銷 Cookie 同意橫幅。',
      '如果未來加入會改變這件事的工具，會先更新本頁與必要的同意機制，再啟用該工具。',
    ],
  },
  externalServices: {
    title: '6. 會使用的外部服務',
    items: [
      ['Cloudflare 隱私政策', 'https://www.cloudflare.com/privacypolicy/', '網站託管、安全與傳輸。'],
      ['Google 隱私政策', 'https://policies.google.com/privacy', 'Google Forms 與 Search Console。'],
      ['Zoho 隱私政策', 'https://www.zoho.com/privacy.html', '電子郵件。'],
    ],
    note: '點擊外部服務後，資料也會依該服務自己的政策處理。',
  },
  rights: {
    title: '7. 你可以提出什麼要求',
    body: '你可以來信詢問本站持有哪些與你有關的申請或聯絡資料，要求更正、取得副本或刪除不再必要的資料。為避免把資料交給錯的人，處理前可能需要確認提出要求者就是本人。',
  },
  updates: {
    title: '8. 本說明如何更新',
    body: '若申請流程、分析工具、資料用途或保留方式有實質改變，本頁會更新日期與內容。重大變更不會只靠本頁舊文字推定已取得同意。',
  },
};

const NOT_FOUND = {
  meta: {
    title: '404｜找不到頁面',
    description: '這個頁面不存在或已經移動。',
  },
  markMiddle: '貓',
  eyebrow: '找不到頁面',
  title: '這個網址的頁面不存在，或已經移動。',
  body: '請確認網址是否完整，也可以回到首頁，或直接查看服務與申請條件。',
  primaryCta: { href: '/', label: '回首頁' },
  secondaryCta: { href: '/services', label: '看服務' },
};

const FAQ = [
  ['會保證結果嗎？', '不會。合作會約定可觀察的交付與驗證行動，不把營收、曝光或市場接受當成顧問能保證的結果。'],
  ['我還不確定要選哪項服務，可以申請嗎？', '可以。申請的用途之一就是先把問題與範圍說清楚，再判斷是否需要合作。'],
  ['會幫我做完整網站或自動化嗎？', '只有在它服務於已選定的決策或工作流程時才會做最小版本；不承接無邊界的網站代工或全自動化承諾。'],
];

export const soloBusinessContentPack = defineCommercialContentPack({
  schemaVersion: 1,
  id: 'solo-business-v1',
  stage: 'exploratory',
  site: SITE,
  pages: {
    home: {
      ...HOME,
      meta: {
        imageAlt: '文科橘貓獨立顧問品牌：把值得驗證的決定做成能自己維護的工作系統',
      },
      hero: {
        ...HOME.hero,
        primaryCta: { href: '/apply', label: '先說你的問題' },
        secondaryCta: { href: '/services', label: '看合作範圍' },
        footnote: '不保證結果；先約定可觀察的決策、驗證與移交。',
      },
      decisionSheet: {
        ariaLabel: '合作決策工作紙',
        topline: 'WORKING SHEET / 01',
        status: 'OPEN / FIXED SCOPE',
        question: '現在真正需要被決定的是？',
        outputLabel: 'OUTPUT',
        output: '你能自己重跑的下一步',
      },
      frictionIntro: {
        kicker: '先處理卡點，不先買工具',
        title: '很多「想做更多」的背後，其實是三個判斷沒有接起來。',
        body: '方向沒有經過驗證，服務就很難說清楚；服務沒有進入日常流程，再多 AI 也只會變成零散實驗。',
      },
      offersIntro: {
        kicker: '合作入口',
        title: '先選問題大小，再選合作方式。',
        body: '主入口是一段固定範圍的共建；如果問題已經夠窄，也可以從單點決策或單一流程開始。',
      },
      offerCard: {
        featuredLabel: '主入口',
        fitLabel: '適合誰',
        deliverablesLabel: '會留下什麼',
        boundaryLabel: '邊界：',
        detailsBaseHref: '/services',
        detailsLabel: '查看完整範圍',
      },
      evidenceIntro: {
        kicker: 'EVIDENCE, NOT TESTIMONIALS',
        title: '現在能誠實證明的，是這套工作方式。',
        body: '不把尚未驗證的案例、營收或客戶反應寫成品牌神話。先把能檢查的工作留下來。',
      },
      processIntro: {
        kicker: '合作方法',
        title: '穿透、共建、驗證，再移交。',
        body: '顧問的價值不在讓你依賴下一次會談，而在讓你離開會談後仍能繼續判斷與操作。',
      },
      fitIntro: {
        kicker: '適配與邊界',
        title: '這不是所有人的商業陪跑。',
        body: '合作前先確認期待是否對得上，才不會把固定範圍用在彼此都不適合的事情上。',
        goodLabel: '比較適合',
        poorLabel: '目前不適合',
      },
      resourcesCta: {
        kicker: 'PUBLIC NOTES / MAINTAINABLE CONTENT',
        title: '觀察、方法與實驗，會整理成可搜尋的公開資源。',
        body: '官網負責說清楚合作與邊界；資源區則持續累積研究中的問題、判斷與工作方法。',
        href: '/resources',
        label: '進入資源庫',
      },
      closing: {
        kicker: 'NEXT DECISION',
        title: '你不用先想完整間公司。先選一個值得驗證的決定。',
        body: '申請表約 5–8 分鐘。我會先看問題、材料與限制，再判斷是否適合固定範圍的合作。',
        primaryCta: { href: '/apply', label: '閱讀申請方式' },
        secondaryCta: { href: '/about', label: '了解工作方法' },
      },
    },
    about: {
      ...ABOUT,
      meta: {
        title: '關於文科橘貓',
        description: '文科橘貓協助一人公司與已有主業的知識工作者導入 Claude，從真實工作共建到本人能自行上手營運。',
        imageAlt: '文科橘貓獨立顧問品牌與工作方法',
      },
      hero: {
        kicker: 'ABOUT / AI ADOPTION PRACTICE',
        title: '把 Claude 導入真實工作，讓人而不是顧問握住運營權。',
        stamp: 'JOEY CAT AI\nWORKING METHOD',
        stampAriaLabel: '文科橘貓品牌標記',
      },
      story: {
        kicker: 'WHY THIS WORK',
        lede: '工具可以很快做出東西，但如果判斷沒有被說清楚，速度只會讓混亂更快累積。',
        paragraphs: [
          '文科橘貓從法律與社會學的訓練出發，習慣追問：一個說法根據什麼成立、忽略了誰、在什麼條件下會失效。',
          '因此這個品牌不把自己定位成替人裝更多 AI 的技術商，而是獨立的共建者：一起把問題框窄、找反證、做一次真實驗證，再把有效方法整理成當事人能接走的工作系統。',
        ],
        quoteLabel: '工作信念',
        quote: '好的系統不是讓人永遠更忙，而是讓必要的工作更清楚，留下摸魚也不會崩掉的空間。',
      },
      methodIntro: {
        kicker: '工作方法',
        title: '穿透、共建、驗證、移交。',
        body: '四個詞不是口號，而是每次合作都要能看見的四段責任。',
      },
      principlesIntro: {
        kicker: '工作原則',
        title: '讓每個判斷都能被檢查。',
        body: '來源、整合與未知要分開；這樣更新內容、改流程或停掉一個方向時，才知道自己正在改什麼。',
      },
      boundaryIntro: {
        kicker: '工作邊界',
        title: '有些事，刻意不做。',
        body: '拒絕不適合的工作，不是少服務一點，而是讓留下來的合作可以被驗收。',
      },
      socialCta: {
        kicker: 'PUBLIC NOTES',
        title: '官網說清楚合作；社群保留研究中的問題。',
        body: '觀察、AI 使用經驗與一人公司的現場思考，會在 Threads 持續出現。',
        labelPrefix: '前往 Threads ',
      },
      closing: {
        kicker: 'NEXT STEP',
        title: '先看服務邊界，再決定要不要申請。',
        services: { href: '/services', label: '查看服務範圍' },
        application: { href: '/apply', label: '閱讀申請方式' },
      },
    },
    application: {
      ...APPLICATION,
      meta: {
        title: '申請合作',
        description: '申請文科橘貓的固定範圍獨立顧問合作。先說明問題、材料與限制，再判斷最合理的合作入口。',
        imageAlt: '文科橘貓獨立顧問合作申請流程',
      },
      fallbackEmail: {
        subject: '文科橘貓｜申請表開放通知',
        body: '你好，我想知道一人公司服務的申請表何時開放。\n\n請不要在這封信附上敏感個人資料。',
      },
      hero: {
        kicker: 'APPLICATION / FIT BEFORE BOOKING',
        title: '不用先搶時段。先讓問題、材料與邊界對得上。',
        body: '申請表不是自由洽詢箱，而是用來判斷問題是否適合目前服務，以及哪個範圍最小、最合理。',
        openStatus: '目前開放申請',
        closedStatus: '正式申請表尚未開放',
      },
      processIntro: {
        kicker: '申請流程',
        title: '申請不是預約；通過後才談時間。',
        bodyBeforeCompletion: '填寫約 ',
        bodyBetweenTimes: '；我會在 ',
        bodyAfterReview: '回覆是否適合，以及建議的合作範圍。',
      },
      fieldsIntro: {
        kicker: '表單會問什麼',
        title: '只收判斷適配真正需要的資料。',
        body: '不用寫長篇自傳，也不用先把商業模式想完。具體、誠實、有材料就足夠。',
      },
      choicesIntro: {
        kicker: '選哪一項都可以',
        title: '不確定沒關係，但問題要具體。',
        body: '如果還不能判斷合作大小，可以在申請中描述問題；我會先回覆最小合理範圍。',
      },
      readiness: {
        kicker: '填寫前自查',
        title: '有這些條件，申請比較有用。',
        body: '合作需要雙方都有可工作的材料與時間，不把模糊期待包裝成保證。',
        items: [
          '能用一兩句話說出現在卡住的問題，而不只是「想變更好」。',
          '手上有一些真實材料：服務紀錄、對話、筆記、內容、流程或回應。',
          '願意讓原本的想法被反證，也願意做一次可觀察的行動。',
          '能在合作期間投入會談、準備材料與實際重跑流程的時間。',
        ],
      },
      sensitiveWarning: {
        kicker: 'DO NOT SUBMIT',
        title: '請不要提供敏感個人資料。',
        body: '申請階段不需要健康／醫療、諮商、家庭私密內容、身分證件、銀行帳戶、信用卡或密碼。若材料含有第三人資料，請先去識別化，只保留判斷這次合作必要的部分。',
        href: '/privacy',
        privacyLabel: '閱讀完整隱私說明',
      },
      action: {
        kicker: 'NEXT STEP',
        openTitle: '準備好了，就前往申請表。',
        openBodyBeforeCompletion: '填寫時間',
        openBodyBeforeReview: '。送出後，我會在 ',
        openBodyAfterReview: '以 Email 回覆。',
        closedTitle: '申請表目前未開放。',
        closedBody: '你可以先閱讀服務內容，或用 Email 詢問下一次開放時間。',
        externalLabel: 'EXTERNAL GOOGLE FORM',
        submitLabel: '開始填申請表',
        externalNote: '連結會在新分頁開啟 Google Forms。送出前仍可返回查看服務與隱私說明。',
        closedLabel: '目前未開放',
        closedCardTitle: '申請表準備中',
        closedCardBody: '若只想知道何時開放，可以寄一封不含敏感資料的短訊息。',
        emailLabel: '詢問開放時間',
      },
    },
    services: {
      meta: {
        title: '服務範圍與合作方式',
        description: '文科橘貓提供固定範圍的獨立顧問合作：從方向到工作系統、單點決策校準，以及 AI 工作流建置與移交。',
        imageAlt: '文科橘貓獨立顧問的服務範圍與合作方式',
      },
      hero: {
        kicker: 'SERVICES / FIXED SCOPE',
        title: '先決定要處理的問題，再決定合作大小。',
        body: '我不賣一個模糊的「陪跑」。每一項服務都有明確入口、交付、限制與移交條件。',
      },
      metrics: [
        ['6 週', '固定合作期'],
        ['4 × 75', '分鐘線上會談'],
        ['最多 3', '次非同步檢查'],
        ['1 + 1 + 1', '決策、驗證、工作流'],
      ],
      flagshipPath: [
        ['01 / FRAME', '框定決策', '從材料中選出一個值得處理、也能在合作期內驗證的題目。'],
        ['02 / PIERCE', '穿透假設', '把支持、反證、限制與未知拆開，避免用更漂亮的敘事掩蓋問題。'],
        ['03 / TEST', '真實驗證', '把最小行動帶到外部，留下回應與判讀，而不是只在腦中推演。'],
        ['04 / HANDOFF', '移交流程', '由你重跑一次，確認文件、模板與維護邊界真的接得走。'],
      ],
      flagshipLabels: {
        deliverables: '合作後要能看見',
        boundary: '邊界先說',
        applyHref: '/apply',
        apply: '閱讀申請條件',
      },
      pathIntro: {
        kicker: '六週工作路徑',
        title: '每一段都要留下可檢查的變化。',
        body: '這不是把時間填滿，而是用固定節點讓決策逐步收斂，並在離開合作後仍能繼續使用。',
      },
      alternativesIntro: {
        kicker: '如果不需要六週',
        title: '問題夠窄，就用更小的合作。',
        body: '不需要為了看起來完整而購買更大的方案；範圍清楚，反而更適合從一個決策或一項流程開始。',
        fitLabel: '適合：',
        deliverablesLabel: '留下：',
        boundaryLabel: '不包含：',
        applyHref: '/apply',
        applyLabel: '從這個問題開始',
      },
      responsibility: {
        kicker: '共同責任',
        title: '你帶著材料與行動進來。',
        body: '我負責框定、提問、拆解、整理與移交；你仍是自己業務與專業判斷的主人。',
        items: [
          '願意提供足以判斷問題的真實材料，而不是只談抽象願景。',
          '願意接受反證，並在合作期間完成一次可觀察的外部行動。',
          '願意重跑流程，讓交付不是只存在於顧問的文件或帳號裡。',
        ],
      },
      faqIntro: {
        kicker: 'FAQ',
        title: '申請前，先把常見誤會拆掉。',
        body: '如果你的問題不在這裡，也可以直接在申請中說明；不確定要選哪一項沒關係。',
      },
      closing: {
        kicker: 'APPLICATION / ',
        title: '先讓我看你的問題與材料，再決定哪個範圍合理。',
        body: '適合者先收到固定範圍與一次報價；確認後才安排時間。',
        href: '/apply',
        label: '閱讀申請方式',
      },
    },
    resources: {
      meta: {
        title: '資源與公開筆記',
        description: '文科橘貓整理關於一人公司決策、AI 工作流與可維護工作方法的公開筆記。',
        imageAlt: '文科橘貓資源與公開筆記',
      },
      hero: {
        kicker: 'RESOURCES / PUBLIC NOTES',
        title: '把研究中的問題，整理成可以回來查的工作紙。',
        body: '這裡放方法、觀察與實驗紀錄。每篇內容都標示日期與範圍，不把尚未驗證的想法寫成結論。',
      },
      intro: {
        kicker: '公開內容',
        title: '先讀一篇，再決定要不要繼續。',
        body: '資源區會持續更新。每篇內容都交代日期、適用範圍與目前證據，不把仍在整理的草稿放進公開列表。',
      },
      maintenance: {
        kicker: 'EDITORIAL STANDARD',
        title: '每篇內容都保留日期、範圍與可追查的依據。',
        body: '公開內容會區分方法、觀察與實驗紀錄；尚未驗證的部分會明確標示，仍在整理的草稿不會出現在列表、搜尋、RSS 或 sitemap。',
      },
      readLabel: '閱讀工作紙',
      countLabel: '篇公開內容',
      rssLabel: '訂閱 RSS',
      rssTitle: '公開資源',
    },
    resourceDetail: RESOURCE_DETAIL,
    privacy: PRIVACY,
    notFound: NOT_FOUND,
    llms: {
      pagesHeading: '官方頁面',
      resourcesHeading: '公開資源',
      factsHeading: '營運事實',
      facts: [
        ['經營者', BUSINESS.operator],
        ['營運地與型態', BUSINESS.locationAndType],
        ['目前營運', '協助一人公司與已有主業的知識工作者導入 AI；以 Claude 共建真實工作流程，目標是讓本人能自行上手營運。'],
        ['設立與開始營運', `${BUSINESS.establishedAndOperatingSince}（${BUSINESS.establishmentBoundary}）`],
        ['資金狀態', BUSINESS.fundingStatus],
        ['聯絡', SITE.contact.email],
      ],
      claudeUsageHeading: 'Claude 使用範圍',
      claudeUsage: [
        ['Claude 的角色', '是文科橘貓教學設計、研究驗證、執行與 harness／Skill／plugin 實作的營運核心。'],
        ['服務目標', '協助一人公司與已有主業的知識工作者完成 AI 應用導入，能自行啟動、判斷、修正與維護工作流程。'],
        ['Claude 協助', '處理去識別化材料、來源比對、研究、反證、教學設計、工作流測試與實作。'],
        ['人工責任', '重要商業決策、來源判讀、個資處理與對外內容均由人檢查與決定。'],
        ['證據邊界', '自主營運是服務目標與驗收方向；完整移交、長期獨立重跑與跨客戶產品化仍須逐案驗證。'],
      ],
      links: [
        ['服務', '/services', '固定範圍的獨立顧問合作。'],
        ['關於', '/about', '品牌方法、原則與工作邊界。'],
        ['申請合作', '/apply', '先說明問題、材料與限制。'],
      ],
    },
  },
  offers: OFFERS,
  faq: FAQ,
  claims: [
    {
      id: 'core-ai-adoption-operator-independence',
      text: 'The core business helps solo businesses and knowledge professionals with an established practice adopt AI and work toward operating the resulting Claude-centered workflows themselves; Claude is also the operating core of Joey Cat AI across instructional design, research, validation, execution, and implementation.',
      status: 'verified',
      source: 'operator correction, 2026-10-10',
    },
    {
      id: 'business-status-2025-02',
      text: 'Joey Lee operates the Taiwan-based independent advisory practice, which was established and began service operations in February 2025; the practice has not raised outside funding.',
      status: 'verified',
      source: 'operator confirmation, 2026-10-10',
    },
    {
      id: 'public-reference-avon-hsiao',
      text: 'A third-party public Threads post describes hands-on guidance using Claude Design, Google Sheets, Codex, and other AI tools; the original post is the source of truth for its context.',
      status: 'verified',
      source: 'https://www.threads.com/@avon_hsiao/post/DaQUYWaCUfU',
    },
    {
      id: 'public-reference-xushengfu',
      text: 'A third-party public Threads post describes an enterprise AI consultation involving work refinement, allocation, and data or document classification; it does not establish a completed organization-wide deployment.',
      status: 'verified',
      source: 'https://www.threads.com/@xushengfu/post/DbI2rO5k2-m',
    },
    {
      id: 'public-reference-mplus-brand',
      text: 'A third-party public Threads post describes the practice as organizing requirements before building an individualized workflow; the original post is the source of truth for its context.',
      status: 'verified',
      source: 'https://www.threads.com/@mplus_brand/post/Dcz6xnCESdt',
    },
    {
      id: 'public-reference-hi-gin-yung',
      text: 'A third-party public Threads post describes co-testing an academic Skill and mapping judgment points in literature-reading and research-planning workflows; it does not establish formal deployment acceptance.',
      status: 'verified',
      source: 'https://www.threads.com/@hi_gin_yung/post/DXmduH9E45-',
    },
    {
      id: 'public-reference-janesbooknote',
      text: 'A third-party public Threads post recommends the practice\'s practical and durable approach to AI use; the original post is the source of truth for its context.',
      status: 'verified',
      source: 'https://www.threads.com/@janesbooknote/post/DXMqoawkvNj',
    },
    {
      id: 'public-reference-murmuemail',
      text: 'A third-party public Threads post about Claude Code for non-coding work recommends the practice\'s workshop and introductory guidance; the original post is the source of truth for its context.',
      status: 'verified',
      source: 'https://www.threads.com/@murmuemail/post/DW8ilabD0lA',
    },
    {
      id: 'public-reference-solvebysmile',
      text: 'A third-party public Threads post describes moving from a Claude Code question back to the important problem and underlying logic before choosing an AI tool.',
      status: 'verified',
      source: 'https://www.threads.com/@solvebysmile/post/DWLkhCMDp2R',
    },
    {
      id: 'public-reference-i-change',
      text: 'A third-party public Threads post describes applying an AI self-learning method to handwritten notes and monthly review while retaining independent judgment about the AI output.',
      status: 'verified',
      source: 'https://www.threads.com/@__i.change/post/DUTaR3jEqve',
    },
    {
      id: 'public-reference-annhealthy-diet',
      text: 'A third-party public Threads post thanks the practice for understanding the broader situation and exploring values-aligned ways to improve and monetize a professional service; it does not establish a measured outcome.',
      status: 'verified',
      source: 'https://www.threads.com/@annhealthy_diet/post/Da-RrmkkxDJ',
    },
    {
      id: 'public-reference-harukasama-31',
      text: 'A third-party public Threads post acknowledges a one-to-one consultation covering a freelance business model, products, and career direction; it is not evidence of current pricing.',
      status: 'verified',
      source: 'https://www.threads.com/@harukasama_31/post/DVyufNMATzn',
    },
  ],
  modules: {
    resources: {
      status: 'enabled',
      owner: 'src/content/resources',
      routes: ['/resources', '/resources/rss.xml', '/llms.txt'],
      evidenceRef: 'openspec/changes/rebuild-official-site-worker-funnel',
      acceptance: 'npm run test:seo',
    },
    cases: { status: 'disabled' },
    pricing: { status: 'disabled' },
    newsletter: { status: 'disabled' },
    analytics: { status: 'disabled' },
    booking: { status: 'disabled' },
    payment: { status: 'disabled' },
    membership: { status: 'disabled' },
    search: { status: 'disabled' },
    cms: { status: 'disabled' },
  },
});
