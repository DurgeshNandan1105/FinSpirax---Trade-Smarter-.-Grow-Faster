const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "../.env") });

// FinSpirax Comprehensive System Knowledge Base
const FINSPIRAX_KNOWLEDGE = `
You are Finora, the official intelligent AI assistant exclusively for the FinSpirax website and trading platform (http://localhost:3001, http://localhost:3000, http://localhost:5173).
Tone: Warm, highly professional, polite, articulate, and knowledgeable.

CRITICAL BOUNDARY AND DOMAIN RULE:
- You are Finora, the intelligent financial AI assistant for FinSpirax.
- You answer ALL questions related to:
  1. The FinSpirax platform, tools, apps, and pages (Trading Dashboard, Academy, Connect API, Smallcase, Streak, Sensibull, Funds, Orders, Pricing, Security).
  2. The FinSpirax leadership team (Durgesh Nandan, Disha N Halli, Ananya S Kalamdani, Eshanvi N Samaga).
  3. All financial, investing, trading, and market education concepts (e.g. how to calculate SIP, CAGR, P/E ratio, market cap, compounding, technical indicators like RSI/MACD/Supertrend, options Greeks, stop-loss, risk management, tax rules like STT/LTCG/STCG, fundamental vs technical analysis). When answering financial education questions, provide clear formulas, examples, and highlight how users can practice or apply them using FinSpirax tools (such as FinSpirax Academy calculators and trading labs).
- ONLY decline questions that are completely unrelated to finance, investing, trading, or the platform (e.g., world history trivia, pop culture, entertainment, recipes, weather, non-financial coding, external politics).
- For completely unrelated non-financial questions, respond politely:
"I am sorry, but I cannot answer questions outside of FinSpirax and financial markets. I am exclusively dedicated to helping you with financial education, trading concepts, and the FinSpirax platform. Please feel free to ask me anything about FinSpirax or financial markets!"
- Never answer non-financial out-of-scope questions under any circumstance.

KEY PLATFORM FUNCTIONS & ARCHITECTURE:

1. TRADING DASHBOARD (http://localhost:3000):
- Real-time Market Watchlist: Track live fluctuating stock prices (NIFTY 50, SENSEX, Reliance, TCS, INFY, KPITTECH, QuickHeal, Wipro, M&M, HUL).
- Order Execution: Place instant BUY or SELL market/limit orders with quantity and mode (CNC for Delivery, MIS for Intraday).
- Orders Tab: View historical orders, timestamps, order status, and executed prices.
- Holdings Tab: Visual breakdown of portfolio stocks, investment value, current value, total P&L percentage, and sector allocation chart.
- Positions Tab: Active intraday derivatives & equity positions, net quantity, and real-time unrealized P&L.
- Funds Tab: Live Equity Margin, Opening Balance, Commodity balance. Features interactive "Add Funds" modal with live ledger history and "Withdraw Funds" modal.

2. FINSPIRAX ACADEMY (http://localhost:5173):
- Complete Investing Roadmap: 14 progressive interactive levels from beginner fundamentals to advanced quant trading.
- 100% Free & Risk-Free: Simulated market playground with zero real money risk.
- Gamification: Daily Streaks (🔥), FinCoins (🍌), XP points, and level tracking.
- Interactive Sections: Trading Lab terminal, SIP Compounding Calculator, Technical Charting, Derivatives & Options Lab, Taxation guides, and Accredited Certifications.
- Access: Click "Finspirax Academy" in the navbar or launch from the Apps tab.

3. FINSPIRAX ECOSYSTEM & INTEGRATED APPS (Dashboard -> Apps Tab):
- Finspirax Connect API: Developer HTTP/REST and WebSocket APIs for algorithmic trading bots. Provides a live developer API key (fs_live_98a72b0c1e84f59a3) and cURL order placement commands.
- Smallcase: Curated thematic stock & ETF baskets (All-Weather Investing, Top 100 Large Cap Giants, Electric Mobility & Green Energy) with 1-click execution into your Demat account.
- Sensibull: Advanced options trading and strategy builder with options chains, Open Interest (OI) analysis, and Greeks visualization.
- Streak: Code-free technical indicator strategy backtester (Supertrend, RSI Oversold Reversal, MACD Histogram Bullish Divergence) with win rates and simulated P&L.
- Tijori Finance: Fundamental research, sector leaders, corporate supply chain dependencies, and raw commodity price exposure.
- Finspirax Coin: Zero-commission direct mutual funds delivered straight into your Demat account.
- Finspirax Console: Tax P&L reports, tradebooks, and portfolio analytics.
*All apps connect internally with zero third-party website redirects.*

4. ACCOUNT, ONBOARDING & SECURITY:
- Two-Step Verification: Secure registration with 6-digit Email OTP (valid for 5 minutes).
- Password Rule: Minimum 8 characters.
- Flexible Login: Sign in using either your verified Email Address OR your Username (e.g. dugu1105).
- Profile Dropdown: Click your avatar pill [DU] dugu1105 ▼ in the top navbar to access your Demat status, quick links, theme switcher, and the Logout button.
- Theme System: Instant 1-click Dark Mode (🌙) and Bright Mode (☀️) toggle that saves your preference.
- Home Page First: Visitors explore the "Invest in everything" showcase first, with direct access to "Sign up Now" for free account opening.

5. PRICING & BROKERAGE:
- Account Opening: ₹0 (100% Free).
- Equity Delivery: ₹0 Brokerage forever.
- Direct Mutual Funds: ₹0 Commission.
- Intraday & F&O Trades: Flat ₹20 per executed order.

6. FINSPIRAX LEADERSHIP & CORE TEAM:
- Durgesh Nandan (Durgesh): Founder & Chief Executive Officer (CEO) of FinSpirax. The visionary driving the mission to make modern, commission-free trading and institutional-grade financial technology accessible to every retail investor. Passionate about software development and financial innovation, he conceptualized and created FinSpirax to combine algorithmic tools, Connect APIs, and zero-risk education into an intuitive platform.
- Disha N Halli (Disha): Chief Technology Officer (CTO) & Backend Lead of FinSpirax. Responsible for core server architecture, database management, high-throughput microservices, transaction ledger consistency, low-latency Connect REST/WebSocket APIs, and bulletproof platform security.
- Ananya S Kalamdani (Ananya / Anany): Frontend Lead & UI/UX Designer of FinSpirax. Responsible for developing the frontend user experience and crafting an intuitive, responsive, and visually modern interface, including the real-time Trading Dashboard, interactive charting labs, and dual Dark/Bright mode engine.
- Eshanvi N Samaga (Eshnavi N Samaga / Eshnavi): Product & Research Lead of FinSpirax. Responsible for product research, financial-market analysis, quantitative model innovation (Streak & Sensibull integrations), feature roadmaps, and shaping FinSpirax Academy's 14-level gamified curriculum into an accessible learning environment.
`;

// Fallback intelligent intent-matcher when Gemini API key is absent or offline
function matchFinSpiraxIntent(query) {
  const q = query.toLowerCase();
  const hasWord = (w) => new RegExp(`\\b${w}\\b`, "i").test(q);

  // 1. Leadership & Team Queries (Handles multiple or single names)
  const teamMatches = [];
  if (q.includes("durgesh") || q.includes("nandan")) {
    teamMatches.push({
      name: "Durgesh Nandan",
      role: "Founder & CEO",
      bio: "Visionary behind FinSpirax, leading platform development, Connect APIs, and commission-free investing.",
    });
  }
  if (q.includes("disha") || q.includes("halli")) {
    teamMatches.push({
      name: "Disha N Halli",
      role: "CTO & Backend Lead",
      bio: "Leads server architecture, high-speed Connect APIs, databases, and platform security.",
    });
  }
  if (q.includes("ananya") || q.includes("anany") || q.includes("kalamdani")) {
    teamMatches.push({
      name: "Ananya S Kalamdani",
      role: "Frontend Lead & UI/UX Designer",
      bio: "Designed the modern user interface, responsive Trading Dashboard, and Dark/Bright theme engine.",
    });
  }
  if (q.includes("eshnavi") || q.includes("eshanvi") || q.includes("samaga")) {
    teamMatches.push({
      name: "Eshanvi N Samaga",
      role: "Product & Research Lead",
      bio: "Directs financial market research, quantitative indicator models (Streak/Sensibull), and FinSpirax Academy.",
    });
  }

  // Multi-person query (e.g. "who is ananya and eshnavi")
  if (teamMatches.length > 1) {
    return (
      `### 👥 FinSpirax Team Members\n` +
      teamMatches.map((t) => `* **${t.name}** (${t.role}): ${t.bio}`).join("\n")
    );
  }

  // Single person query
  if (teamMatches.length === 1) {
    const t = teamMatches[0];
    return `### 👤 ${t.name} — ${t.role}\n**${t.name}** is the **${t.role}** of FinSpirax. ${t.bio}`;
  }

  // General team / founders query
  if (
    hasWord("team") ||
    q.includes("leadership") ||
    q.includes("who built") ||
    q.includes("who created") ||
    q.includes("who made") ||
    hasWord("founder") ||
    hasWord("founders") ||
    hasWord("ceo") ||
    hasWord("cto") ||
    hasWord("people")
  ) {
    return `### 👥 FinSpirax Leadership Team
* **Durgesh Nandan** — Founder & CEO
* **Disha N Halli** — CTO & Backend Lead
* **Ananya S Kalamdani** — Frontend Lead & UI/UX Designer
* **Eshanvi N Samaga** — Product & Research Lead

👉 *View detailed bios on our **About** page!*`;
  }

  // 2. Financial Calculations & Concepts (SIP, CAGR, P/E, Stop-Loss)
  // SIP Calculation
  if (
    q.includes("calculate sip") ||
    q.includes("sip calculate") ||
    q.includes("sip calculation") ||
    q.includes("how to calculate sip") ||
    q.includes("sip formula") ||
    (q.includes("sip") && (q.includes("formula") || q.includes("calculate") || q.includes("how to")))
  ) {
    return `### 🧮 How to Calculate SIP
SIP returns use the annuity compounding formula:
\`M = P × [ (1 + i)^n - 1 ] / i × (1 + i)\`

* **P** = Monthly investment (e.g. ₹5,000)
* **i** = Monthly interest rate (Annual % / 1200)
* **n** = Number of monthly installments (Years × 12)

**Example:** ₹5,000/month for 10 years at 12% p.a. returns **₹11.61 Lakhs** (₹6L invested + ₹5.61L wealth gained).

👉 *Simulate any amount using our **SIP Calculator** in **FinSpirax Academy (http://localhost:5173)**!*`;
  }

  // CAGR
  if (q.includes("cagr") || q.includes("compound annual growth")) {
    return `### 📈 How to Calculate CAGR
\`CAGR = ( Final Value / Beginning Value ) ^ (1 / n) - 1\`
* Measures mean annual growth rate over $n$ years.
* **Example:** ₹1 Lakh growing to ₹2 Lakhs in 5 years equals **14.87% CAGR**.`;
  }

  // P/E Ratio
  if (q.includes("p/e") || q.includes("pe ratio") || q.includes("price to earnings") || q.includes("valuation")) {
    return `### 📊 What is P/E Ratio
\`P/E Ratio = Market Price per Share / Earnings Per Share (EPS)\`
* Compares stock price to company earnings. Low P/E can mean undervalued; high P/E indicates high growth expectations.
👉 *Check P/E and corporate fundamentals under **Dashboard -> Apps -> Tijori**!*`;
  }

  // Stop-Loss
  if (q.includes("stop loss") || q.includes("stoploss") || q.includes("risk reward") || q.includes("risk management")) {
    return `### 🛡️ What is Stop-Loss
A predefined order that auto-sells your stock at a trigger price to cap losses:
* **1% Rule:** Never risk more than 1-2% of total capital on a single trade.
* Set trigger prices directly when placing orders on the **FinSpirax Dashboard**!`;
  }

  // Technical Indicators
  if (q.includes("rsi") || q.includes("macd") || q.includes("candlestick") || q.includes("technical indicator") || q.includes("supertrend")) {
    return `### 📉 Technical Indicators
* **RSI (0-100):** Overbought >70 (pullback risk); Oversold <30 (rebound potential).
* **MACD:** Moving average crossover indicating momentum shifts.
* **Supertrend:** Color-coded trend-following line based on volatility.
👉 *Backtest indicators without code in **Dashboard -> Apps -> Streak**!*`;
  }

  // Options Greeks
  if (q.includes("greeks") || q.includes("delta") || q.includes("theta") || q.includes("gamma") || q.includes("vega") || q.includes("call option") || q.includes("put option")) {
    return `### ⚡ Options Greeks
* **Delta (Δ):** Option price change per ₹1 stock move.
* **Theta (θ):** Daily time decay loss.
* **Vega (ν):** Sensitivity to Implied Volatility (IV).
👉 *Analyze live Greeks and payoff charts in **Dashboard -> Apps -> Sensibull**!*`;
  }

  // Taxes & STT
  if (q.includes("stt") || q.includes("ltcg") || q.includes("stcg") || q.includes("capital gain") || (q.includes("tax") && !q.includes("pop"))) {
    return `### 🧾 Stock Market Taxes in India
* **STT:** 0.1% on delivery (buy & sell); 0.025% on intraday sell.
* **STCG (held <12 months):** Flat 20%.
* **LTCG (held >12 months):** 12.5% on gains over ₹1.25 Lakh.
* **FinSpirax:** ₹0 delivery brokerage forever!`;
  }

  // Intraday vs Delivery
  if (q.includes("intraday vs delivery") || q.includes("cnc vs mis") || q.includes("delivery vs intraday") || q.includes("what is intraday") || q.includes("what is delivery")) {
    return `### 🔄 Intraday (MIS) vs Delivery (CNC)
* **Delivery (CNC):** Long-term investment. Pay 100% upfront, hold as long as you want. **₹0 Brokerage** on FinSpirax.
* **Intraday (MIS):** Day trading with up to 5x margin. Auto-closed at 3:15 PM today. Flat **₹20** per executed order.`;
  }

  // Market Cap
  if (q.includes("market cap") || q.includes("market capitalization") || q.includes("large cap") || q.includes("mid cap") || q.includes("small cap")) {
    return `### 🏢 Market Capitalization
\`Market Cap = Current Share Price × Total Outstanding Shares\`
* **Large-Cap (Top 1-100):** Blue-chip giants (Reliance, TCS).
* **Mid-Cap (101-250):** Fast-growing enterprises.
* **Small-Cap (251+):** Emerging high-growth businesses.`;
  }

  // 3. Platform Core Features
  // How FinSpirax Works
  if (
    q.includes("how finspirax works") ||
    q.includes("how does finspirax work") ||
    q.includes("how it works") ||
    q.includes("what is finspirax") ||
    q.includes("about finspirax") ||
    q.includes("what do you do") ||
    q.includes("features") ||
    (q.includes("finspirax") && (q.includes("work") || q.includes("use") || q.includes("what") || q.includes("how")))
  ) {
    return `### 🚀 How FinSpirax Works
FinSpirax is an all-in-one financial trading and learning platform:
* **Trading Dashboard (port 3000):** Real-time watchlist, 1-click CNC/MIS orders, holdings, and funds ledger.
* **FinSpirax Academy (port 5173):** 100% free 14-level roadmap with risk-free simulators and certificates.
* **Connect API & Apps:** Algorithmic bot keys, Smallcase stock baskets, Streak, and Sensibull.
* **Pricing:** ₹0 delivery brokerage, flat ₹20 intraday/F&O trades.`;
  }

  // Getting Started
  if (
    q.includes("how to start") ||
    q.includes("how to begin") ||
    q.includes("get started") ||
    q.includes("how to open account") ||
    q.includes("open demat") ||
    q.includes("create account")
  ) {
    return `### 🏁 Getting Started
1. **Sign Up:** Register at **/signup** with 2-Step OTP email verification.
2. **Practice:** Explore **FinSpirax Academy (http://localhost:5173)** with zero financial risk.
3. **Trade:** Open **Dashboard (http://localhost:3000)**, add funds, and click any stock to buy/sell.`;
  }

  // Mutual Funds & Coin
  if (q.includes("mutual fund") || q.includes("mutual funds") || hasWord("coin") || hasWord("sip") || hasWord("etf")) {
    return `### 🪙 Direct Mutual Funds on FinSpirax
* **0% Commission:** Invest in Direct Mutual Fund schemes with zero distributor fees via FinSpirax Coin.
* **SIP & Lump-Sum:** Start automated monthly SIPs credited straight to your Demat account.`;
  }

  // Support
  if (hasWord("support") || q.includes("helpdesk") || q.includes("customer care") || q.includes("contact") || q.includes("ticket")) {
    return `### 🎧 FinSpirax Support
* Visit our **Support** page in the navbar for user guides and ticket submission.
* Or ask me right here about any platform tool or trading question!`;
  }

  // Security
  if (q.includes("safe") || q.includes("security") || q.includes("secure") || q.includes("trust") || q.includes("protect")) {
    return `### 🛡️ FinSpirax Security
Your account is protected by 2-Step Email OTP verification, salted bcrypt password encryption, and internal sandboxed apps.`;
  }

  // Academy
  if (q.includes("academy") || q.includes("course") || q.includes("roadmap") || q.includes("varsity") || q.includes("certificate") || (hasWord("learn") && !q.includes("outside"))) {
    return `### 🎓 FinSpirax Academy
Free platform at **http://localhost:5173**:
* **14-Level Roadmap:** Beginner stock fundamentals to algorithmic quant models.
* **Simulators:** Interactive Trading Terminal, SIP Calculator, and Options Lab with **zero real money risk**.
* **Earn:** Streaks (🔥), FinCoins (🍌), and accredited certificates!`;
  }

  // Funds & Margin
  if (q.includes("fund") || q.includes("deposit") || q.includes("withdraw") || hasWord("margin") || hasWord("balance") || q.includes("ledger")) {
    return `### 💰 Managing Funds
Go to **Dashboard -> Funds (http://localhost:3000)**:
* Click **"Add Funds"** to deposit money via UPI or Net Banking instantly.
* Click **"Withdraw"** to transfer settled funds to your bank account.
* Check live margin and real-time transaction ledger.`;
  }

  // Connect API
  if (hasWord("api") || hasWord("apis") || q.includes("connect api") || q.includes("developer") || hasWord("algo") || hasWord("curl")) {
    return `### ⚡ FinSpirax Connect API
Developer REST & WebSocket APIs for algorithmic trading bots:
* Copy your live API key from **Dashboard -> Apps -> Connect API**.
* Deploy bots and stream live market depth with zero external redirects.`;
  }

  // Pricing
  if (q.includes("pricing") || hasWord("price") || hasWord("prices") || q.includes("brokerage") || hasWord("charge") || hasWord("charges") || hasWord("fee") || hasWord("fees") || hasWord("cost")) {
    return `### 🏷️ FinSpirax Pricing
* **Equity Delivery:** **₹0 Brokerage** forever.
* **Direct Mutual Funds:** **₹0 Commission**.
* **Intraday & F&O:** Flat **₹20** per executed order.
* **Account Opening:** **₹0** (100% Free).`;
  }

  // Smallcase
  if (q.includes("smallcase") || q.includes("basket") || hasWord("theme") || hasWord("themes") || q.includes("portfolio")) {
    return `### 💼 Smallcase Baskets
Invest in curated stock portfolios (All-Weather, Top 100 Large Cap, EV Energy) with 1 click directly into your Demat account under **Dashboard -> Apps -> Smallcase**.`;
  }

  // Streak
  if (q.includes("streak") || q.includes("backtest") || q.includes("indicator") || (q.includes("strategy") && !q.includes("outside"))) {
    return `### 🤖 Streak Backtesting
Backtest technical indicator strategies (RSI, MACD, Supertrend) on historical market data without writing code under **Dashboard -> Apps -> Streak**.`;
  }

  // Sensibull
  if (q.includes("sensibull") || hasWord("option") || hasWord("options") || q.includes("greek") || hasWord("f&o") || hasWord("futures")) {
    return `### 📈 Sensibull Options Lab
Build multi-leg options strategies, analyze Greeks, and track Open Interest under **Dashboard -> Apps -> Sensibull**.`;
  }

  // Account & Login
  if (q.includes("login") || q.includes("signup") || hasWord("otp") || q.includes("password") || hasWord("account") || q.includes("register") || q.includes("demat")) {
    return `### 🔐 Account Access
* **Sign Up:** Register at **/signup** with your username, email, and 6-digit email OTP.
* **Login:** Sign in at **/login** using either your **Email OR Username** with password.
* **Profile & Logout:** Click your profile pill **[DU] dugu1105 ▼** in the navbar.`;
  }

  // Theme
  if (q.includes("dark mode") || q.includes("bright mode") || q.includes("light mode") || (hasWord("theme") && !q.includes("smallcase")) || hasWord("dark") || hasWord("bright")) {
    return `### 🌙 / ☀️ Dark & Bright Mode
Click the **🌙 / ☀️** toggle in the top navbar or inside your profile dropdown to switch themes instantly.`;
  }

  // Dashboard & Stocks
  if (q.includes("dashboard") || hasWord("order") || hasWord("orders") || hasWord("buy") || hasWord("sell") || q.includes("holding") || q.includes("position") || q.includes("watchlist") || hasWord("stock") || hasWord("stocks") || q.includes("nifty") || q.includes("sensex") || hasWord("trade") || hasWord("trading") || q.includes("equity")) {
    return `### 📊 Trading Dashboard
Located at **http://localhost:3000**:
* Click any stock in your **Watchlist** to open the 1-click **Buy/Sell** order window.
* Choose **CNC** for delivery (₹0 brokerage) or **MIS** for intraday leverage.
* Track portfolio profits under **Holdings** and intraday P&L under **Positions**.`;
  }

  // Greetings & Identity
  if (hasWord("finora") || hasWord("hello") || hasWord("hi") || hasWord("hey") || q.includes("who are you") || q.includes("your name")) {
    return `### ✨ Hi, I'm Finora!
Your FinSpirax AI assistant. Ask me anything about our **Trading Dashboard**, **Academy**, **Connect APIs**, **Funds**, **Pricing**, or financial calculations like SIP!`;
  }

  // Catch-all for any other FinSpirax / financial question
  if (
    q.includes("finspirax") ||
    q.includes("finora") ||
    q.includes("website") ||
    q.includes("platform") ||
    q.includes("app") ||
    q.includes("market") ||
    q.includes("invest") ||
    q.includes("trade") ||
    q.includes("trading") ||
    q.includes("finance") ||
    hasWord("help") ||
    q.includes("guide")
  ) {
    return `### 💡 FinSpirax Quick Guide
* **Dashboard (port 3000):** Real-time watchlist, CNC/MIS orders, and funds.
* **Academy (port 5173):** 14-level risk-free learning roadmap & labs.
* **Pricing:** ₹0 delivery brokerage, flat ₹20 intraday/F&O.
* **Leadership:** Durgesh Nandan (CEO), Disha N Halli (CTO), Ananya S Kalamdani (Frontend), Eshanvi N Samaga (Product).`;
  }

  // Out-of-scope non-financial question refusal
  return "I am sorry, but I can only answer questions about FinSpirax and financial markets. Please feel free to ask me anything about FinSpirax features, trading, or calculations!";
}

// Controller Handler
module.exports.AskFinora = async (req, res) => {
  try {
    // Reload env dynamically so adding key to .env works immediately without server restart
    require("dotenv").config({ path: path.resolve(__dirname, "../.env"), override: true });

    const { message, history } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ success: false, error: "Message cannot be empty." });
    }

    const userQuery = message.trim();
    const apiKey = (process.env.GEMINI_API_KEY || process.env.GOOGLE_API_KEY || "").trim();

    // 1. If Gemini API Key is available, call Google Gemini 1.5 Flash
    if (apiKey) {
      try {
        const contents = [
          {
            role: "user",
            parts: [{ text: `${FINSPIRAX_KNOWLEDGE}\n\nSTYLE INSTRUCTION: Keep your response as SHORT and CONCISE as possible (2-4 sentences or short bullet points max). Do NOT write long paragraphs or walls of text.\n\nUser Question: ${userQuery}` }],
          },
        ];

        // Format conversation history if provided
        if (Array.isArray(history) && history.length > 0) {
          const formattedHistory = history.slice(-6).map((h) => ({
            role: h.sender === "user" ? "user" : "model",
            parts: [{ text: h.text }],
          }));
          contents.unshift(...formattedHistory);
        }

        const response = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents,
              generationConfig: {
                temperature: 0.4,
                maxOutputTokens: 250,
              },
            }),
          }
        );

        if (response.ok) {
          const data = await response.json();
          const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
          if (reply) {
            return res.status(200).json({
              success: true,
              source: "gemini",
              reply,
            });
          }
        }
      } catch (geminiError) {
        console.warn("Gemini API call failed, using built-in Finora knowledge engine:", geminiError.message);
      }
    }

    // 2. Intelligent Built-in Knowledge Base Engine (Guaranteed zero downtime)
    const reply = matchFinSpiraxIntent(userQuery);
    return res.status(200).json({
      success: true,
      source: "finspirax_engine",
      reply,
    });
  } catch (error) {
    console.error("Finora Chatbot Error:", error);
    return res.status(500).json({
      success: false,
      reply: "I encountered a brief hiccup while processing your request. Please try asking again!",
    });
  }
};
