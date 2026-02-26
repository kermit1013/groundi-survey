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
   *  [1] HEADER            — 名稱 / 稱呼 / Email (inline fields)
   *  [2] 一、組織背景       — 專注領域 (Q3 checkboxes)
   *  [3] 二、策略性痛點      — 痛點掃描 (Q4 checkboxes)
   *  [4] 三、協作場景發想    — 偏好模式 (Q5 checkboxes)
   *  [5] 四、合作共創意向    — Pilot 意向 / 期待疑慮 (Q6 radio + Q7 textarea)
   */
  const payload = {
    embeds: [
      // ─── Embed 1: Header ───────────────────────────────────────────
      {
        title: "📋 Groundi 企業協作意向調查 — 新回覆",
        description:
          "有企業完成了協作意向調查表單，以下為完整回覆內容。",
        color: COLOR_YELLOW,
        fields: [
          {
            name: "👤 稱呼",
            value: safe(data.q1 || "–"),
            inline: true,
          },
          {
            name: "🏢 組織 / 企業名稱",
            value: safe(data.q2 || "–"),
            inline: true,
          },
          {
            name: "📧 聯絡 Email",
            value: safe(data.q8 || "–"),
            inline: true,
          },
        ],
        timestamp: new Date().toISOString(),
      },

      // ─── Embed 2: Section 1 ────────────────────────────────────────
      {
        title: "一、 組織背景與核心職能",
        color: COLOR_SECTION,
        fields: [
          {
            name: "❓ 您目前專注的領域",
            value: safe(bullets(data.q3)),
            inline: false,
          },
        ],
      },

      // ─── Embed 3: Section 2 ────────────────────────────────────────
      {
        title: "二、 策略性痛點掃描",
        color: COLOR_SECTION,
        fields: [
          {
            name: "❓ 最耗費您團隊心力的環節",
            value: safe(bullets(data.q4)),
            inline: false,
          },
        ],
      },

      // ─── Embed 4: Section 3 ────────────────────────────────────────
      {
        title: "三、 Groundi 協作場景發想",
        color: COLOR_SECTION,
        fields: [
          {
            name: "❓ 最能產生價值的協作模式",
            value: safe(bullets(data.q5)),
            inline: false,
          },
        ],
      },

      // ─── Embed 5: Section 4 ────────────────────────────────────────
      {
        title: "四、 合作共創意向",
        color: COLOR_SECTION,
        fields: [
          {
            name: "❓ Pilot Program 參與意向",
            value: safe(data.q6 || "–"),
            inline: false,
          },
          {
            name: "❓ 疑慮 / 期待（選填）",
            value: safe(data.q7 || "（未填寫）"),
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
