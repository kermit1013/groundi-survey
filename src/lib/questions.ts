export type FieldType = "text" | "checkbox" | "radio" | "textarea" | "email";

export interface Question {
  id: string;
  step: number;
  sectionLabel?: string;
  question: string;
  type: FieldType;
  placeholder?: string;
  options?: string[];
  optional?: boolean;
}

export interface FormData {
  q1: string;
  q2: string;
  q3: string[];
  q4: string[];
  q5: string[];
  q6: string;
  q7: string;
  q8: string;
}

export const QUESTIONS: Question[] = [
  {
    id: "q1",
    step: 0,
    sectionLabel: "一、 組織背景與核心職能",
    question: "您的稱呼",
    type: "text",
    placeholder: "請輸入您的稱呼",
  },
  {
    id: "q2",
    step: 1,
    question: "組織 / 企業名稱",
    type: "text",
    placeholder: "請輸入組織或企業名稱",
  },
  {
    id: "q3",
    step: 2,
    question: "您目前專注的領域（可複選）",
    type: "checkbox",
    options: [
      "品牌策略與行銷通訊",
      "人力資源與雇主品牌建立",
      "ESG / CSR 永續發展事務",
      "產品研發與使用者經驗 (UX)",
      "數位轉型與技術應用",
      "其他",
    ],
  },
  {
    id: "q4",
    step: 3,
    sectionLabel: "二、 策略性痛點掃描",
    question: "哪些環節最耗費您的團隊心力？（可複選）",
    type: "checkbox",
    options: [
      "文化隔閡：品牌語境與年輕世代產生斷層，難以轉譯核心價值。",
      "最後一哩路的資料缺口：需要分散且具備在地性的田野調查或基礎數據收集。",
      "永續行動的落地化：有 ESG 目標，但缺乏具備社會影響力且能讓大眾有感的專案。",
      "雇主品牌的前置建立：希望提早與具備 AI 協作能力的潛力人才建立連結。",
      "創意的去中心化：需要更多元、非傳統代理商思維的創意觸角。",
      "其他",
    ],
  },
  {
    id: "q5",
    step: 4,
    sectionLabel: "三、 Groundi 協作場景發想",
    question: "哪種協作模式能產生最大價值？（可複選）",
    type: "checkbox",
    options: [
      "【文化轉譯與策展】：學生將品牌故事轉譯為雙語敘事、在地指南或社群文化內容。",
      "【分散式田野研究】：利用 Groundi 學生網絡進行特定議題的問卷收集或在地現象觀察。",
      "【社會價值驗證】：學生針對 CSR 專案進行服務驗證，產出具溫度的反思報告。",
      "【產品邏輯壓力測試】：數位原住民對新系統進行封測，提出介面與溝通邏輯的診斷。",
      "【自定義專案】：目前有特定計畫，希望與 Groundi 顧問討論如何拆解為學生任務。",
    ],
  },
  {
    id: "q6",
    step: 5,
    sectionLabel: "四、 合作共創意向",
    question: "您是否有興趣了解或參與 Pilot Program？",
    type: "radio",
    options: [
      "非常有興趣，請將我們列為優先聯繫名單！",
      "有興趣了解，希望能收到更多案例與運作細節。",
      "目前沒有迫切需求，但希望訂閱後續成果分享。",
    ],
  },
  {
    id: "q7",
    step: 6,
    question: "針對「企業出題、學生解題」的模式，您目前最大的疑慮或期待是什麼？",
    type: "textarea",
    placeholder: "您的疑慮或期待...",
    optional: true,
  },
  {
    id: "q8",
    step: 7,
    question: "您的聯絡 Email",
    type: "email",
    placeholder: "name@company.com",
  },
];
