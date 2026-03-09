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
  hasOtherInput?: boolean; // 若選項中含「其他」，選擇後顯示補充文字框
}

export interface FormData {
  q1: string;
  q2: string;
  q3: string;
  q4: string;
  q5: string;
  q6: string;
  q6_other: string; // 產業領域「其他」補充欄
  q7: string;
  q8: string;
  q9: string[];
  q10: string;
  q11: string[];
  q12: string;
}

export const QUESTIONS: Question[] = [
  {
    id: "q1",
    step: 0,
    sectionLabel: "第一部分：基本資訊",
    question: "組織 / 企業名稱",
    type: "text",
    placeholder: "請輸入組織或企業名稱",
  },
  {
    id: "q2",
    step: 1,
    question: "官方網站或社群平台連結",
    type: "text",
    placeholder: "請輸入連結",
  },
  {
    id: "q3",
    step: 2,
    question: "聯絡人姓名與職稱",
    type: "text",
    placeholder: "請輸入您的姓名與職稱",
  },
  {
    id: "q4",
    step: 3,
    question: "聯絡電子信箱",
    type: "email",
    placeholder: "name@company.com",
  },
  {
    id: "q5",
    step: 4,
    question: "組織性質（單選）",
    type: "radio",
    options: ["營利事業", "社會企業", "非營利組織"],
  },
  {
    id: "q6",
    step: 5,
    question: "產業領域（單選 / 勾選最符合的一項）",
    type: "radio",
    hasOtherInput: true,
    options: [
      "教育文化： 補教、出版、數位學習、藝文展演",
      "電子科技： 軟硬體開發、通訊、半導體、電商平台",
      "環境能源： 綠能、資源回收、永續科技、ESG 諮詢",
      "生活服務： 餐飲、零售、旅遊、健康醫療",
      "製造生產： 民生用品、零件加工",
      "農林漁牧： 在地農產、食農教育",
      "其他",
    ],
  },
  {
    id: "q7",
    step: 6,
    sectionLabel: "第二部分：品牌定位與任務需求",
    question: "企業主要客群",
    type: "text",
    placeholder: "請輸入主要客群",
  },
  {
    id: "q8",
    step: 7,
    question: "企業次要客群",
    type: "text",
    placeholder: "請輸入次要客群",
  },
  {
    id: "q9",
    step: 8,
    question: "您希望透過 Groundi 任務達成什麼目標？（可複選，最多 3 項）",
    type: "checkbox",
    options: [
      "品牌認知度： 提升品牌或議題在高中生族群的知名度",
      "理念深耕： 推廣組織核心價值、ESG 理念或特定專業知識",
      "創意協作： 邀請學生解決真實問題，獲取新世代的創新解方",
      "市場洞察： 進行田野調查、市場測試或蒐集使用者回饋",
      "人才布局： 預先接觸具潛力的人才、推廣實習職缺或校園計畫",
      "產品推廣： 針對特定活動或商品進行校園曝光",
    ],
  },
  {
    id: "q10",
    step: 9,
    question: "承上題，請進一步說明您的具體目標或期待",
    type: "textarea",
    placeholder: "例如：希望學生針對我們的減塑產品提出校園推廣企劃、希望蒐集 50 份高中生的使用回饋等",
  },
  {
    id: "q11",
    step: 10,
    sectionLabel: "第三部分：學生激勵與資源",
    question: "組織是否能提供相關資源或獎項來鼓勵學生？（可複選）",
    type: "checkbox",
    options: [
      "專業回饋： 業師指導、線上評論或專業建議",
      "實地體驗： 企業參訪、實體交流或活動門票",
      "人才銜接： 實習機會、結業證明、推薦信",
      "物質獎勵： 品牌產品、贈品、贊助物資或獎金",
      "目前尚無： 需與 Groundi 團隊進一步討論方案",
    ],
  },
  {
    id: "q12",
    step: 11,
    sectionLabel: "第四部分：協作期待",
    question: "收到初稿後，您偏好哪種後續溝通方式？",
    type: "radio",
    options: [
      "自主調整： 我可以根據初稿自行調整內容，並發佈至 Groundi 帳號。",
      "深度諮詢： 我希望先與 Groundi 團隊進行 20 分鐘線上對話，共同優化任務細節。",
    ],
  },
];
