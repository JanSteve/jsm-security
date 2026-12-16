import { NextRequest, NextResponse } from "next/server";

/**
 * Serverless Telegram Bot Webhook Handler: /api/telegram
 * 
 * Capabilities:
 * 1. 24/7 interactive lead capture for Employers and Candidates on Telegram.
 * 2. Group engagement: welcomes new members and responds when mentioned or commanded.
 * 3. Instant forwarding of candidate profiles and employer mandates to JSM Admin chat.
 * 4. Zero external dependencies (uses native fetch to communicate with Telegram API).
 */

const TELEGRAM_API = "https://api.telegram.org";

interface TelegramUser {
  id: number;
  is_bot?: boolean;
  first_name?: string;
  last_name?: string;
  username?: string;
}

interface TelegramChat {
  id: number;
  type: "private" | "group" | "supergroup" | "channel";
  title?: string;
  username?: string;
}

interface TelegramMessage {
  message_id: number;
  from?: TelegramUser;
  chat: TelegramChat;
  text?: string;
  new_chat_members?: TelegramUser[];
}

interface TelegramCallbackQuery {
  id: string;
  from: TelegramUser;
  message?: TelegramMessage;
  data?: string;
}

interface TelegramUpdate {
  update_id: number;
  message?: TelegramMessage;
  callback_query?: TelegramCallbackQuery;
}

/**
 * Helper: Sends message via Telegram Bot API
 */
async function sendTelegramMessage(
  token: string,
  chatId: number | string,
  text: string,
  replyMarkup?: unknown
) {
  try {
    await fetch(`${TELEGRAM_API}/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: "Markdown",
        reply_markup: replyMarkup,
      }),
    });
  } catch (err) {
    console.error("Failed to send Telegram message:", err);
  }
}

/**
 * Helper: Answers callback query to stop loading spinner on buttons
 */
async function answerCallbackQuery(token: string, callbackQueryId: string, text?: string) {
  try {
    await fetch(`${TELEGRAM_API}/bot${token}/answerCallbackQuery`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        callback_query_id: callbackQueryId,
        text,
      }),
    });
  } catch (err) {
    console.error("Failed to answer callback query:", err);
  }
}

/**
 * Main Interactive Keyboard
 */
function getMainKeyboard() {
  return {
    inline_keyboard: [
      [
        { text: "💼 Hire Senior Talent", callback_data: "cmd_hire" },
        { text: "📄 Submit Profile", callback_data: "cmd_candidate" },
      ],
      [
        { text: "💰 Fee Model & Guarantee", callback_data: "cmd_fees" },
        { text: "📍 Focus States", callback_data: "cmd_states" },
      ],
      [
        { text: "🌐 Visit Website", url: "https://www.jsmintegratedservices.com" },
        { text: "📞 Call +91 90808 63448", url: "https://wa.me/919080863448?text=Hello%20JSM%20Talent%20Desk" },
      ],
    ],
  };
}

export async function GET() {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  return NextResponse.json({
    status: "active",
    bot: "JSM Executive Talent Bot",
    configured: Boolean(token),
    webhookEndpoint: "https://www.jsmintegratedservices.com/api/telegram",
  });
}

export async function POST(req: NextRequest) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const adminChatId = process.env.TELEGRAM_CHAT_ID;

  if (!token) {
    return NextResponse.json(
      { error: "TELEGRAM_BOT_TOKEN is not configured" },
      { status: 500 }
    );
  }

  let update: TelegramUpdate;
  try {
    update = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  // 1. Handle Inline Button Clicks (Callback Queries)
  if (update.callback_query) {
    const cb = update.callback_query;
    const chatId = cb.message?.chat.id;
    const data = cb.data;

    await answerCallbackQuery(token, cb.id);

    if (chatId) {
      if (data === "cmd_hire") {
        await sendTelegramMessage(
          token,
          chatId,
          `*💼 Hire Senior Leadership Talent (₹15 LPA to ₹1 Cr)*\n\n` +
          `JSM operates on a *pure contingency model* across Pan-India:\n` +
          `• *₹0 Upfront Retainer* — Corporate fee payable strictly by the hiring company only after joining\n` +
          `• *3 Blind Dossiers* delivered in 7 business days\n` +
          `• *100% Free for Defence Personnel & Candidates* & *90-Day Free Replacement*\n\n` +
          `To initiate a search mandate, please reply with:\n` +
          `1. Your Name & Company\n` +
          `2. Target Role & CTC Band (₹15–25L, ₹25–50L, or ₹50L–₹1 Cr)\n` +
          `3. Location / State\n` +
          `4. Phone number or corporate email\n\n` +
          `_Our desk will respond within one working day._`
        );
      } else if (data === "cmd_candidate") {
        await sendTelegramMessage(
          token,
          chatId,
          `*📄 Submit Senior Candidate Profile (Free)*\n\n` +
          `For retired Indian Defence Services officers (Army, Navy, Air Force — 20+ years of service) and senior corporate leaders (*₹15 LPA to ₹1 Cr*, Pan-India).\n\n` +
          `*Registration is free. Candidates never pay.*\n` +
          `Your profile is shared first as a blind dossier; your name and contact details are shared only with your permission.\n\n` +
          `Reply with:\n` +
          `1. Full Name & Service/Corporate Background\n` +
          `2. Target Role (e.g., Plant Head, Operations, Admin, Facilities, CSO, Logistics)\n` +
          `3. Total Years of Experience\n` +
          `4. Expected CTC & Preferred Locations\n` +
          `5. Mobile number / Email\n\n` +
          `_Contact: contact@jsmintegratedservices.com_`
        );
      } else if (data === "cmd_fees") {
        await sendTelegramMessage(
          token,
          chatId,
          `*💰 JSM Commercial Fee Terms*\n\n` +
          `• *Upfront Retainer:* ₹0\n` +
          `• *Corporate Placement Fee:* Paid strictly by the hiring company only after joining (disclosed upon submitting an employer enquiry)\n` +
          `• *For Defence Personnel & Candidates:* 100% Free Placement\n` +
          `• *Replacement:* 90-day free replacement guarantee\n\n` +
          `Submit an employer enquiry:\n` +
          `👉 https://www.jsmintegratedservices.com/#enquiry`
        );
      } else if (data === "cmd_states") {
        await sendTelegramMessage(
          token,
          chatId,
          `*📍 Pan-India Coverage*\n\n` +
          `• *South:* Tamil Nadu, Karnataka, Telangana, Kerala, Andhra Pradesh\n` +
          `• *West:* Maharashtra, Gujarat, Goa\n` +
          `• *North:* Delhi NCR, Haryana, Uttar Pradesh, Punjab, Rajasthan\n` +
          `• *East, Central & North-East:* West Bengal, Odisha, Madhya Pradesh, Chhattisgarh & North-East states\n\n` +
          `👉 https://www.jsmintegratedservices.com/#who-we-help`
        );
      }
    }

    return NextResponse.json({ ok: true });
  }

  // 2. Handle Incoming Messages (Private chat or Group)
  const message = update.message;
  if (!message) {
    return NextResponse.json({ ok: true });
  }

  const chatId = message.chat.id;
  const chatType = message.chat.type;
  const text = message.text?.trim() || "";
  const sender = message.from;
  const senderName = [sender?.first_name, sender?.last_name].filter(Boolean).join(" ") || "User";
  const senderUsername = sender?.username ? `@${sender.username}` : `ID: ${sender?.id}`;

  // Handle New Members Joining a Group where the bot is present
  if (message.new_chat_members && message.new_chat_members.length > 0) {
    for (const newMember of message.new_chat_members) {
      if (newMember.is_bot) continue;
      const welcomeName = newMember.first_name || "there";
      await sendTelegramMessage(
        token,
        chatId,
        `👋 Welcome ${welcomeName} to the group!\n\n` +
        `This community is supported by *JSM Integrated Services* — Senior Leadership Hiring (₹15 LPA to ₹1 Cr) across Pan-India, including retired Indian Defence officers.\n\n` +
        `Looking to hire senior talent or explore leadership opportunities? Click below to connect with our desk directly:`,
        getMainKeyboard()
      );
    }
    return NextResponse.json({ ok: true });
  }

  // Handle /start or greeting commands
  if (text.startsWith("/start") || text.toLowerCase() === "hi" || text.toLowerCase() === "hello") {
    await sendTelegramMessage(
      token,
      chatId,
      `🎯 *Welcome to JSM Integrated Services Executive Desk*\n\n` +
      `We connect formal-sector organisations across *Pan-India* with senior leaders (*₹15 LPA to ₹1 Cr*), including retired Indian Army, Navy & Air Force officers (20+ years of service).\n\n` +
      `*Key Terms:*\n` +
      `✅ *₹0 Upfront Retainer* (100% Free for Defence Personnel & Candidates)\n` +
      `✅ *3 Blind Dossiers in 7 Business Days*\n` +
      `✅ *90-Day Free Replacement* | *Candidates Never Pay*\n\n` +
      `How can our executive recruitment desk assist you today?`,
      getMainKeyboard()
    );
    return NextResponse.json({ ok: true });
  }

  // Handle /hire command
  if (text.startsWith("/hire")) {
    await sendTelegramMessage(
      token,
      chatId,
      `*💼 Senior Leadership Hiring Intake*\n\nPlease reply with your requirement (Company, Target Role, CTC Band, Location, Phone/Email) and our desk will respond within one working day.`
    );
    return NextResponse.json({ ok: true });
  }

  // Handle /roles or /bands command
  if (text.startsWith("/roles") || text.startsWith("/bands")) {
    await sendTelegramMessage(
      token,
      chatId,
      `*🎯 Roles & CTC Bands (₹15 LPA – ₹1 Cr):*\n\n` +
      `1. *₹15–25 LPA:* Head of Security, Facilities, Admin & Training\n` +
      `2. *₹25–50 LPA:* Plant Head, Chief Security Officer, Head of Operations & Logistics\n` +
      `3. *₹50 LPA–₹1 Cr:* COO, CEO & Executive Leadership\n\n` +
      `👉 Roles & Coverage: https://www.jsmintegratedservices.com/#who-we-help`
    );
    return NextResponse.json({ ok: true });
  }

  // Handle Leads / General Inquiries sent in Private Chat
  if (chatType === "private" && text.length > 2) {
    // 1. Confirm receipt to user
    await sendTelegramMessage(
      token,
      chatId,
      `✅ *Thank you, ${senderName}! Your message has been received by JSM Executive Desk.*\n\n` +
      `Reference ID: \`JSM-TG-${Math.floor(1000 + Math.random() * 9000)}\`\n` +
      `Our desk will review your details and respond within one working day.\n\n` +
      `For urgent CXO mandates, call directly at [+91 90808 63448](tel:+919080863448).`,
      getMainKeyboard()
    );

    // 2. Forward lead directly to Admin Telegram
    if (adminChatId) {
      const alertText =
        `🚨 *NEW TELEGRAM LEAD / INQUIRY*\n` +
        `----------------------------------------\n` +
        `👤 *From:* ${senderName} (${senderUsername})\n` +
        `💬 *Message:* \n${text}\n` +
        `----------------------------------------\n` +
        `⏰ *Time:* ${new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" })}`;

      await sendTelegramMessage(token, adminChatId, alertText);
    }
  }

  return NextResponse.json({ ok: true });
}
