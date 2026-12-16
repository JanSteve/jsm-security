#!/usr/bin/env node

/**
 * JSM Integrated Services - Telegram Broadcast & Community Engagement Engine
 * 
 * Automatically posts daily executive talent briefings, market hiring benchmarks,
 * and latest blog articles to Telegram Channels & Groups to attract senior candidates
 * and hiring employers for JSM Integrated Services.
 * 
 * Usage:
 *   node scripts/telegram-broadcast.mjs [options]
 * 
 * Options:
 *   --latest-article    Broadcast the most recent published blog post
 *   --daily-jobs        Broadcast daily senior leadership & retired Defence officer job updates
 *   --spotlight         Broadcast executive role spotlight (₹15L–₹1Cr)
 *   --commercials       Broadcast contingency fee model (8%–8.33%, ₹0 upfront)
 *   --dry-run           Preview formatted broadcast message without sending to Telegram
 */

import fs from "fs";
import path from "path";

const ROOT_DIR = process.cwd();
const MANIFEST_PATH = path.join(ROOT_DIR, "content", "blog", "posts-manifest.json");
const TELEGRAM_API = "https://api.telegram.org";

const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
// Target can be a channel (e.g., @jsm_careers or -100xxxxxxxxxx) or a group ID
const TARGET_CHAT_ID =
  process.env.TELEGRAM_CHANNEL_ID ||
  process.env.TELEGRAM_GROUP_ID ||
  process.env.TELEGRAM_CHAT_ID;

const args = process.argv.slice(2);
const isDryRun = args.includes("--dry-run");
const forceLatest = args.includes("--latest-article");
const forceDailyJobs = args.includes("--daily-jobs");
const forceSpotlight = args.includes("--spotlight");
const forceCommercials = args.includes("--commercials");

/**
 * Rotation topics for daily broadcasts
 */
const BROADCAST_TEMPLATES = [
  {
    title: "🎯 Daily Leadership Update: Operations, Plant & Administration Roles (₹15L–₹1Cr)",
    text: `*🎯 JSM Daily Leadership & Job Update (₹15 LPA – ₹1 Cr)*\n\n` +
      `Employers across *Pan-India (South, North, West, East, Central & North-East)* are actively seeking vetted senior leadership.\n\n` +
      `*Active Senior Role Categories:*\n` +
      `• Plant Head & Head of Operations\n` +
      `• Head of Administration & Head of Facilities\n` +
      `• Chief Security Officer & Head of Security\n` +
      `• Head of Logistics, Head of Training, COO & CEO\n\n` +
      `*For Retired Indian Defence Officers (Army, Navy, Air Force — 20+ Yrs Service):*\n` +
      `✅ *Candidate Registration is Free* — Candidates never pay\n` +
      `✅ *Blind Dossier First* — Name & contact shared only with your permission\n\n` +
      `*For Employers:*\n` +
      `✅ *₹0 Upfront Retainer* — 3 blind dossiers in 7 business days\n` +
      `✅ *100% Free for Defence Personnel & Candidates* — Company-paid corporate terms apply only after joining`,
    buttons: [
      [
        { text: "💼 Hire Senior Talent", url: "https://www.jsmintegratedservices.com/#enquiry" },
        { text: "📄 Submit Profile (Free)", url: "https://www.jsmintegratedservices.com/#enquiry" }
      ],
      [
        { text: "🌐 Visit JSM Website", url: "https://www.jsmintegratedservices.com" },
        { text: "📞 WhatsApp Desk", url: "https://wa.me/919080863448?text=Hello%20JSM%20Talent%20Desk" }
      ]
    ]
  },
  {
    title: "📊 JSM Contingency Model: ₹0 Upfront | 8%–8.33% Success Fee",
    text: `*📊 JSM Integrated Services — Pure Contingency Senior Hiring*\n\n` +
      `We mediate senior leadership hires (*₹15 LPA to ₹1 Cr*) across *Pan-India* with zero upfront retainer.\n\n` +
      `1️⃣ *Advance Retainer:* ₹0 upfront\n` +
      `2️⃣ *Shortlist Delivery:* 3 pre-vetted blind dossiers in 7 business days\n` +
      `3️⃣ *Placement Fee:* Paid strictly by the hiring company only after joining (disclosed on employer enquiry)\n` +
      `4️⃣ *Invoicing:* After joining period (Net 15)\n` +
      `5️⃣ *Replacement:* 90-day free replacement guarantee\n\n` +
      `*Defence personnel & candidates never pay.* Retired Defence officers (20+ yrs) & corporate leaders can register free:`,
    buttons: [
      [
        { text: "💼 Submit Employer Enquiry", url: "https://www.jsmintegratedservices.com/#enquiry" },
        { text: "💼 Submit Hiring Brief", url: "https://www.jsmintegratedservices.com/#enquiry" }
      ],
      [
        { text: "🌐 Sectors & Roles", url: "https://www.jsmintegratedservices.com/#who-we-help" }
      ]
    ]
  },
  {
    title: "🎖️ Retired Defence Officers & Senior Leaders: ₹15 LPA to ₹1 Cr Opportunities",
    text: `*🎖️ Senior Leadership & Defence Transition Desk (Pan-India)*\n\n` +
      `JSM connects retired Indian Defence Services officers (Army, Navy, Air Force — 20+ years of service) and senior corporate leaders with formal-sector organisations.\n\n` +
      `*Sectors Served:*\n` +
      `Schools, Colleges, Hospitals, Hotels, Manufacturing Industries, Chemical Industries, Logistics, Aviation, Real Estate & PSUs.\n\n` +
      `*Compensation Bands:*\n` +
      `• *₹15–25 LPA:* Head of Security, Facilities, Admin & Training\n` +
      `• *₹25–50 LPA:* Plant Head, Chief Security Officer, Head of Operations & Logistics\n` +
      `• *₹50 LPA–₹1 Cr:* COO, CEO & Executive Leadership\n\n` +
      `Registration is 100% free. Profiles are shared as blind dossiers first.`,
    buttons: [
      [
        { text: "📄 Register Profile (Free)", url: "https://www.jsmintegratedservices.com/#enquiry" },
        { text: "💼 Hire Leadership", url: "https://www.jsmintegratedservices.com/#enquiry" }
      ],
      [
        { text: "📞 Contact Desk (+91 90808 63448)", url: "https://wa.me/919080863448" }
      ]
    ]
  },
  {
    title: "🏭 Pan-India Formal Sector Mandate Desk: Manufacturing, Healthcare, Education & Aviation",
    text: `*🏭 Daily Sector Spotlight: Manufacturing, Infrastructure & Institutional Leadership*\n\n` +
      `Organisations across *South, North, West, East, Central & North-East India* rely on JSM for confidential senior appointments (₹15 LPA – ₹1 Cr).\n\n` +
      `*Roles in Focus Today:*\n` +
      `• Plant Head & Head of Operations (Manufacturing & Chemical)\n` +
      `• Head of Administration & Institutional Operations (Schools, Colleges, Hospitals)\n` +
      `• Chief Security Officer & Head of Logistics (Aviation, Hotels, Real Estate, PSUs)\n\n` +
      `Signed agreement required before dossier sharing or interviews. *Contact:* contact@jsmintegratedservices.com`,
    buttons: [
      [
        { text: "💼 Request 3 Blind Dossiers", url: "https://www.jsmintegratedservices.com/#enquiry" },
        { text: "📄 Candidate Registration", url: "https://www.jsmintegratedservices.com/#enquiry" }
      ],
      [
        { text: "🌐 Visit JSM Website", url: "https://www.jsmintegratedservices.com" }
      ]
    ]
  }
];

/**
 * Resolves content to broadcast
 */
function resolveBroadcastContent() {
  if (forceDailyJobs) {
    const now = new Date();
    const startOfYear = new Date(now.getFullYear(), 0, 0);
    const dayOfYear = Math.floor((now - startOfYear) / 86400000);
    return BROADCAST_TEMPLATES[dayOfYear % BROADCAST_TEMPLATES.length];
  }

  if (forceSpotlight) {
    return BROADCAST_TEMPLATES[2];
  }

  if (forceCommercials) {
    return BROADCAST_TEMPLATES[1];
  }

  // If latest article requested or exists in manifest
  if (forceLatest || fs.existsSync(MANIFEST_PATH)) {
    try {
      const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));
      if (manifest.posts && manifest.posts.length > 0) {
        const latest = manifest.posts[manifest.posts.length - 1];
        return {
          title: latest.title,
          text: `📰 *NEW INDUSTRY INTELLIGENCE & TALENT BRIEFING*\n\n` +
            `*${latest.title}*\n\n` +
            `${latest.excerpt || "Read our latest operational briefing on executive talent mediation and leadership sourcing across India."}\n\n` +
            `*Key Focus:* ${latest.category} • ${latest.readTime || "5 min read"}\n` +
            `*Coverage:* Pan-India (₹15 LPA – ₹1 Cr)\n\n` +
            `Read the complete publication and connect with our desk:`,
          buttons: [
            [
              { text: "📖 Read Full Article", url: `https://www.jsmintegratedservices.com/blog/${latest.slug}` },
              { text: "💼 Hire Senior Talent", url: "https://www.jsmintegratedservices.com/#enquiry" }
            ],
            [
              { text: "🌐 Visit JSM Website", url: "https://www.jsmintegratedservices.com" },
              { text: "📞 Call +91 90808 63448", url: "https://wa.me/919080863448" }
            ]
          ]
        };
      }
    } catch (e) {
      console.warn("Could not parse manifest, falling back to template:", e.message);
    }
  }

  // Rotate based on day of month
  const day = new Date().getDate();
  return BROADCAST_TEMPLATES[day % BROADCAST_TEMPLATES.length];
}

async function main() {
  console.log("============================================================");
  console.log("   JSM INTEGRATED SERVICES — TELEGRAM BROADCAST ENGINE     ");
  console.log("============================================================");

  const content = resolveBroadcastContent();

  console.log("\n📝 Broadcast Message Preview:");
  console.log("------------------------------------------------------------");
  console.log(content.text);
  console.log("------------------------------------------------------------");

  if (isDryRun) {
    console.log("\n[DRY RUN] Skipping actual Telegram API dispatch.");
    process.exit(0);
  }

  if (!BOT_TOKEN) {
    console.warn("\n⚠️ TELEGRAM_BOT_TOKEN is not set in environment.");
    console.log("   Please set TELEGRAM_BOT_TOKEN to broadcast live messages.");
    process.exit(0);
  }

  if (!TARGET_CHAT_ID) {
    console.warn("\n⚠️ Neither TELEGRAM_CHANNEL_ID nor TELEGRAM_CHAT_ID is set.");
    console.log("   Please set your Telegram channel username or group ID.");
    process.exit(0);
  }

  try {
    console.log(`\n🚀 Dispatching broadcast to target chat ID: ${TARGET_CHAT_ID}...`);
    const res = await fetch(`${TELEGRAM_API}/bot${BOT_TOKEN}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: TARGET_CHAT_ID,
        text: content.text,
        parse_mode: "Markdown",
        reply_markup: {
          inline_keyboard: content.buttons,
        },
      }),
    });

    const data = await res.json();
    if (data.ok) {
      console.log("✅ Broadcast message published successfully to Telegram!");
      console.log(`   Message ID: ${data.result.message_id}`);
    } else {
      console.error("❌ Telegram API returned an error:", data.description);
    }
  } catch (err) {
    console.error("❌ Network error connecting to Telegram API:", err.message);
  }
}

main();
