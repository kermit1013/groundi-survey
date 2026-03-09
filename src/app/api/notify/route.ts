import { NextRequest, NextResponse } from "next/server";
import type { FormData } from "@/lib/questions";

// Discord embed color codes (decimal)
const COLOR_YELLOW = 0xFFCC33; // Groundi brand #FFCC33
const COLOR_SECTION = 0x4A4F54; // Groundi dark grey
const COLOR_FOOTER  = 0xE6E6E6;

// Format array answers as bullet list; fallback to "–"
function bullets(arr: string[] | undefined): string {
  if (!arr || arr.length === 0) return "–";
  return arr.map((v) => `• ${v}`).join("\n");
}

// Truncate to Discord field value limit (1024 chars)
function safe(str: string, max = 1024): string {
  return str.length > max ? str.slice(0, max - 3) + "..." : str;
}

export async function POST(req: NextRequest) {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json({ error: "Webhook not configured" }, { status: 500 });
  }

  const data: FormData = await req.json();

  /*
   * Payload structure — one message, 5 embeds:
   *
   *  [1] HEADER            — 組織名稱 / 連結 / 聯絡人 / Email (inline fields)
   *  [2] 第一部分：基本資訊   — 組織性質 / 產業領域
   *  [3] 第二部分：品牌定位... — 客群 / 目標 / 具體目標
   *  [4] 第三部分：學生激勵... — 相關資源或獎項
   *  [5] 第四部分：協作期待   — 偏好溝通方式
   */
  const payload = {
    embeds: [
      // ─── Embed 1: Header ───────────────────────────────────────────
      {
        title: "📋 Groundi 企業任務徵集 — 新回覆",
        description:
          "有企業完成了任務徵集表單，以下為完整回覆內容。",
        color: COLOR_YELLOW,
        fields: [
          {
            name: "🏢 組織 / 企業名稱",
            value: safe(data.q1 || "–"),
            inline: true,
          },
          {
            name: "🔗 官方網站或社群平台連結",
            value: safe(data.q2 || "–"),
            inline: true,
          },
          {
            name: "👤 聯絡人姓名與職稱",
            value: safe(data.q3 || "–"),
            inline: true,
          },
          {
            name: "📧 聯絡 Email",
            value: safe(data.q4 || "–"),
            inline: true,
          },
        ],
        timestamp: new Date().toISOString(),
      },

      // ─── Embed 2: Section 1 ────────────────────────────────────────
      {
        title: "第一部分：基本資訊",
        color: COLOR_SECTION,
        fields: [
          {
            name: "❓ 組織性質",
            value: safe(data.q5 || "–"),
            inline: false,
          },
          {
            name: "❓ 產業領域",
            value: safe(
              data.q6 === "其他" && data.q6_other
                ? `其他：${data.q6_other}`
                : data.q6 || "–"
            ),
            inline: false,
          },
        ],
      },

      // ─── Embed 3: Section 2 ────────────────────────────────────────
      {
        title: "第二部分：品牌定位與任務需求",
        color: COLOR_SECTION,
        fields: [
          {
            name: "❓ 企業主要客群",
            value: safe(data.q7 || "–"),
            inline: true,
          },
          {
            name: "❓ 企業次要客群",
            value: safe(data.q8 || "–"),
            inline: true,
          },
          {
            name: "❓ 希望達成什麼目標",
            value: safe(bullets(data.q9)),
            inline: false,
          },
          {
            name: "❓ 具體目標或期待",
            value: safe(data.q10 || "（未填寫）"),
            inline: false,
          },
        ],
      },

      // ─── Embed 4: Section 3 ────────────────────────────────────────
      {
        title: "第三部分：學生激勵與資源",
        color: COLOR_SECTION,
        fields: [
          {
            name: "❓ 組織是否能提供相關資源或獎項",
            value: safe(bullets(data.q11)),
            inline: false,
          },
        ],
      },

      // ─── Embed 5: Section 4 ────────────────────────────────────────
      {
        title: "第四部分：協作期待",
        color: COLOR_SECTION,
        fields: [
          {
            name: "❓ 偏好後續溝通方式",
            value: safe(data.q12 || "–"),
            inline: false,
          },
        ],
        footer: {
          text: "Groundi 企業協作平台 • 感謝填寫",
          icon_url:
            "https://cdn.discordapp.com/emojis/placeholder.png",
        },
      },
    ],
  };

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (res.ok || res.status === 204) {
      console.log("✅ Discord 通知發送成功");
      return NextResponse.json({ ok: true });
    } else {
      const text = await res.text();
      console.error("❌ Discord 回應錯誤:", res.status, text);
      return NextResponse.json({ error: text }, { status: res.status });
    }
  } catch (err) {
    console.error("❌ 發送錯誤:", err);
    return NextResponse.json({ error: "fetch failed" }, { status: 500 });
  }
}
