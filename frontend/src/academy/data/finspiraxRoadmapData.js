// Complete Finspirax Learning Roadmap: 14 Levels from Basic to Advanced
// 100% Finspirax Branded. Zero external broker names.

export const ROADMAP_LEVELS = [
  {
    level: 1,
    title: "Financial Literacy & Money Management",
    subtitle: "Before stocks, master your own money",
    tier: "Beginner",
    badgeColor: "#10b981",
    bgColor: "#ecfdf5",
    icon: "🌱",
    summary: "Personal finance, budgeting, emergency funds, inflation, simple vs compound interest, and return calculations.",
    topics: [
      {
        id: "l1-t1",
        title: "Income, Expenses & 50/30/20 Budgeting",
        category: "Personal Finance",
        duration: "4 min",
        concept: "Cashflow Management & Savings Rate",
        overview: "Building wealth is impossible if your expenses match or exceed your income. The 50/30/20 framework allocates 50% of take-home pay to Needs (rent, groceries, utilities), 30% to Wants (entertainment, dining), and at least 20% to Investing & Debt Repayment.",
        finspiraxInsight: "Finspirax encourages setting up an automatic investment mandate on the day your salary arrives. Pay yourself first before discretionary spending.",
        keyPoints: [
          "Wealth is what you keep, not what you spend.",
          "Track cashflow for 3 months to identify invisible recurring money leaks.",
          "Automate your savings to remove emotional friction."
        ],
        quiz: {
          question: "Under the 50/30/20 budgeting rule, what percentage of your income should ideally go to investing & debt reduction?",
          options: ["At least 20%", "5%", "50%", "0%"],
          answer: 0,
          explanation: "At least 20% should be directed toward savings, investments, and debt elimination to build financial security."
        }
      },
      {
        id: "l1-t2",
        title: "Emergency Fund & Short-Term Goals",
        category: "Personal Finance",
        duration: "4 min",
        concept: "The Shock Absorber of Your Life",
        overview: "An emergency fund is 3 to 6 months of mandatory living expenses stored in highly liquid, capital-safe instruments (savings account + liquid mutual funds). It ensures you never have to sell your equity investments at a loss during a medical or career emergency.",
        finspiraxInsight: "Never invest your emergency fund into volatile equity stocks. Keep it safe in Finspirax Liquid Funds or bank deposits for instant T+0/T+1 access.",
        keyPoints: [
          "Emergency funds prevent distress selling during market crashes.",
          "Aim for 6 months of essential living expenses.",
          "Prioritize safety and instant liquidity over high yield."
        ],
        quiz: {
          question: "Why should you never invest your emergency fund in high-risk equity stocks?",
          options: ["Because stocks pay no dividends", "Because market downturns might force you to sell shares at a huge loss when an emergency strikes", "Because brokers don't allow it", "Because taxes are 100%"],
          answer: 1,
          explanation: "If you lose your job during a market crash, you would be forced to sell shares at rock-bottom prices to pay bills."
        }
      },
      {
        id: "l1-t3",
        title: "Inflation & Purchasing Power",
        category: "Personal Finance",
        duration: "5 min",
        concept: "The Silent Wealth Thief",
        overview: "Inflation is the continuous rise in the price of goods and services over time. In India, retail inflation averages 5-7% annually. If your money earns 3% in savings while inflation is 6%, your real purchasing power drops by 3% every year.",
        finspiraxInsight: "Equities are historically the most proven asset class to outpace inflation over 10+ year holding periods in India, delivering 12-14% CAGR.",
        keyPoints: [
          "Nominal return is the raw interest rate; Real return = Nominal Return − Inflation.",
          "The Rule of 72: Divide 72 by the inflation rate to see how many years it takes for your money's purchasing power to halve.",
          "Cash under a mattress is guaranteed to lose value."
        ],
        quiz: {
          question: "If an investment returns 8% and inflation is 5%, what is your real annual return?",
          options: ["13%", "+3%", "-3%", "8%"],
          answer: 1,
          explanation: "Real return = Nominal Return (8%) − Inflation (5%) = +3%."
        }
      },
      {
        id: "l1-t4",
        title: "Compounding & The Time Snowball",
        category: "Investment Foundations",
        duration: "5 min",
        concept: "Interest on Interest Across Decades",
        overview: "Simple interest only calculates returns on the initial principal. Compound interest calculates returns on the principal PLUS accumulated past returns. In the early years, the curve looks flat; after 10-15 years, it curves upward vertically.",
        finspiraxInsight: "Starting at age 25 with ₹5,000/month generates double the corpus by age 55 compared to someone starting at age 35 with ₹10,000/month, even though the late starter invested more money!",
        keyPoints: [
          "Time in the market is vastly more powerful than timing the market.",
          "Reinvesting dividends and returns is required for compounding to work.",
          "Compounding works in reverse with high-interest consumer debt (credit cards)."
        ],
        quiz: {
          question: "What is the primary factor that makes compounding exponential?",
          options: ["Frequent daily buying and selling", "A long time horizon with continuous reinvestment", "Borrowing maximum margin", "Changing brokers regularly"],
          answer: 1,
          explanation: "Time and reinvestment allow accumulated gains to earn their own subsequent gains, creating the exponential curve."
        }
      },
      {
        id: "l1-t5",
        title: "Basic Calculations: CAGR, Absolute & Break-Even",
        category: "Basic Calculations",
        duration: "6 min",
        concept: "The True Math of Investment Returns",
        overview: "Absolute Return simply measures (End Value − Start Value) / Start Value. But if an investment grew 100% over 10 years, your actual yearly return was NOT 10%! It was 7.18% CAGR (Compounded Annual Growth Rate).",
        finspiraxInsight: "Finspirax portfolio analytics automatically calculates both CAGR and XIRR (Extended Internal Rate of Return) to account for your irregular SIP cash inflows.",
        keyPoints: [
          "CAGR = (End Value / Start Value)^(1 / Years) − 1.",
          "XIRR is used when you make multiple staggered investments over time.",
          "Always evaluate returns NET of broker fees, STT, and capital gains taxes."
        ],
        quiz: {
          question: "If ₹1,00,000 grows to ₹2,00,000 in 7 years, what calculation gives the annualized compound growth?",
          options: ["Simple division (100% / 7 = 14.2%)", "CAGR (Compounded Annual Growth Rate ≈ 10.4%)", "Add 7% to base", "None of these"],
          answer: 1,
          explanation: "CAGR captures annual compounding accurately (₹1L doubling in 7 years represents ~10.4% CAGR by the Rule of 72)."
        }
      }
    ]
  },
  {
    level: 2,
    title: "Stock Market Fundamentals",
    subtitle: "Learn what you are actually buying when you invest",
    tier: "Beginner",
    badgeColor: "#3b82f6",
    bgColor: "#eff6ff",
    icon: "🏛️",
    summary: "Shares, equity ownership, NSE, BSE, SEBI, indices, market participants, and corporate actions.",
    topics: [
      {
        id: "l2-t1",
        title: "What is a Share & Equity Ownership?",
        category: "Market Basics",
        duration: "4 min",
        concept: "Fractional Ownership in Real Businesses",
        overview: "A share represents fractional ownership in a business. When you buy 1 share of Infosys or Tata Motors, you own a legal claim on that company's assets, revenue, and future profits. Market Capitalization is the total market value of all outstanding shares (Share Price × Total Shares).",
        finspiraxInsight: "Finspirax categorizes companies by SEBI definitions: Large Cap (Top 100 by market cap), Mid Cap (101st to 250th), and Small Cap (251st onwards).",
        keyPoints: [
          "Shareholders are the owners; bondholders are creditors.",
          "Share price alone does not indicate cheapness or expensiveness.",
          "Market Cap determines company size and liquidity tier."
        ],
        quiz: {
          question: "How is Market Capitalization calculated?",
          options: ["Annual revenue divided by profit", "Current Share Price × Total Outstanding Shares", "Total bank loans of the company", "Daily trading volume"],
          answer: 1,
          explanation: "Market Cap = Current Market Price per share multiplied by the total number of shares issued by the company."
        }
      },
      {
        id: "l2-t2",
        title: "How Indian Markets Work: NSE, BSE & SEBI",
        category: "Market Infrastructure",
        duration: "5 min",
        concept: "The Regulatory & Exchange Framework",
        overview: "In India, trades execute electronically on the NSE (National Stock Exchange) or BSE (Bombay Stock Exchange). SEBI (Securities and Exchange Board of India) sets investor protection rules. Depositories (CDSL & NSDL) store your shares electronically.",
        finspiraxInsight: "Finspirax routes your orders directly to NSE and BSE matching engines in microseconds, ensuring best price execution.",
        keyPoints: [
          "NSE is the world's largest derivatives exchange and India's premier equity venue.",
          "SEBI enforces strict regulations against insider trading and broker defaults.",
          "Your Demat account is held directly with CDSL/NSDL, not on the broker's balance sheet."
        ],
        quiz: {
          question: "Who holds your shares electronically in India?",
          options: ["Your local bank branch manager", "Government-regulated Depositories (CDSL and NSDL)", "The social media platform", "The exchange CEO"],
          answer: 1,
          explanation: "Shares reside in electronic form inside CDSL or NSDL linked to your PAN, independent of any broker."
        }
      },
      {
        id: "l2-t3",
        title: "Indices: NIFTY 50 & SENSEX",
        category: "Indices",
        duration: "4 min",
        concept: "The Thermometers of the Indian Economy",
        overview: "An index is a weighted basket of top stocks representing the health of the broader market. NIFTY 50 tracks the top 50 diversified large-cap companies listed on the NSE. SENSEX tracks the 30 largest companies on the BSE using free-float market capitalization.",
        finspiraxInsight: "You can invest in the entire Indian economy through Finspirax by buying NIFTY 50 Index Funds or NIFTY ETFs with zero stock-picking stress.",
        keyPoints: [
          "Free-Float Market Cap weights exclude government and promoter locked shares.",
          "Sectoral indices track specific industries: Bank Nifty, Nifty IT, Nifty Pharma.",
          "Underperforming companies are automatically weeded out during biannual index rebalancing."
        ],
        quiz: {
          question: "How many companies comprise the benchmark NIFTY 50 index?",
          options: ["30", "50", "100", "500"],
          answer: 1,
          explanation: "NIFTY 50 tracks 50 of the largest and most liquid bluechip companies listed on the National Stock Exchange."
        }
      },
      {
        id: "l2-t4",
        title: "Market Participants: Retail, DII & FII/FPI",
        category: "Market Structure",
        duration: "4 min",
        concept: "Who Moves the Markets?",
        overview: "Markets consist of Retail Investors (individual citizens), DIIs (Domestic Institutional Investors: Indian mutual funds, LIC, pension funds), and FIIs/FPIs (Foreign Institutional Investors: global hedge funds, sovereign wealth funds).",
        finspiraxInsight: "Finspirax Terminal displays daily FII and DII buying and selling figures, helping you spot institutional liquidity flows.",
        keyPoints: [
          "DIIs provide market stability through consistent domestic retail SIP inflows.",
          "FII flows are influenced by global macro factors like US Federal Reserve interest rates.",
          "Never blindly copy institutional trades without understanding their time horizons."
        ],
        quiz: {
          question: "What does DII stand for in the Indian stock market?",
          options: ["Daily Interest Index", "Domestic Institutional Investors", "Direct International Investment", "Derivative Investment Instrument"],
          answer: 1,
          explanation: "Domestic Institutional Investors include Indian mutual funds, insurance companies, and banks deploying domestic capital."
        }
      },
      {
        id: "l2-t5",
        title: "Corporate Actions: Dividends, Splits & Bonus",
        category: "Corporate Governance",
        duration: "5 min",
        concept: "How Companies Distribute Profits to You",
        overview: "When businesses generate surplus cash, they can reward shareholders via cash Dividends, Stock Splits (dividing 1 share into smaller fractions to improve liquidity), or Bonus Shares (issuing free additional shares from reserves).",
        finspiraxInsight: "Dividends are credited directly to your bank account via ECS/NEFT. Stock splits and bonus shares are credited straight to your Finspirax Demat account.",
        keyPoints: [
          "Record Date: Cut-off date to be registered as an owner in company records.",
          "Ex-Date: 1 trading day before Record Date. You must buy before Ex-date to receive benefits.",
          "Stock splits and bonus issues change share counts but do NOT change your percentage ownership."
        ],
        quiz: {
          question: "If a company executes a 1:5 stock split, what happens to a shareholder with 10 shares priced at ₹1,000?",
          options: ["They get 50 shares priced at ₹200 each (Total value ₹10,000 unchanged)", "They get ₹50,000 free cash", "Their shares are cancelled", "They owe money to the broker"],
          answer: 0,
          explanation: "A 1:5 split multiplies share count by 5 and divides price by 5. Total market value remains exactly ₹10,000."
        }
      }
    ]
  },
  {
    level: 3,
    title: "Mastering the Finspirax Terminal",
    subtitle: "Learn the platform before risking real capital",
    tier: "Beginner",
    badgeColor: "#0ea5e9",
    bgColor: "#f0f9ff",
    icon: "⚡",
    summary: "Watchlists, market depth, order types, order lifecycle, holdings vs positions, funds, and GTT automation.",
    topics: [
      {
        id: "l3-t1",
        title: "Watchlists, Quotes & Market Depth (L2)",
        category: "Terminal Skills",
        duration: "5 min",
        concept: "Reading Live Market Data on Finspirax",
        overview: "The Watchlist is your cockpit to track price action. Clicking any stock opens its Quote Page and Market Depth: a live order book displaying the top 5 Bids (buyers) and top 5 Asks (sellers) with pending quantities and prices.",
        finspiraxInsight: "Finspirax Market Depth lets you inspect liquidity before placing large orders, preventing costly slippage in mid and small-cap stocks.",
        keyPoints: [
          "Bid = Highest price buyers are willing to pay; Ask = Lowest price sellers demand.",
          "Bid-Ask Spread reflects liquidity (tight spreads indicate high liquidity).",
          "Watch for large institutional walls versus spoofed orders."
        ],
        quiz: {
          question: "What is Market Depth?",
          options: ["The ocean depth where internet cables lay", "The top 5 buy (Bid) and sell (Ask) orders currently waiting on the exchange", "The broker's bank balance", "The age of the company CEO"],
          answer: 1,
          explanation: "Market Depth reveals the queue of the 5 highest buy bids and 5 lowest sell offers on the exchange order book."
        }
      },
      {
        id: "l3-t2",
        title: "Order Types: Market, Limit & Stop-Loss (SL / SL-M)",
        category: "Execution",
        duration: "6 min",
        concept: "Balancing Execution Speed vs Price Precision",
        overview: "A Market Order executes immediately at whatever price is available right now. A Limit Order executes only at your chosen price or better. A Stop-Loss (SL) order remains dormant until a trigger price is struck on the exchange.",
        finspiraxInsight: "Never place market orders on illiquid stocks or option contracts. Always use Limit Orders or SL-Limit to control your execution price.",
        keyPoints: [
          "Market Order: Speed certainty, price uncertainty (slippage risk).",
          "Limit Order: Price certainty, execution uncertainty (may not fill if price moves away).",
          "SL-Limit Order: Requires Trigger Price (wakes the order) and Limit Price (execution floor)."
        ],
        quiz: {
          question: "Which order type guarantees you will never pay more than your specified maximum buy price?",
          options: ["Market Order", "Limit Order", "Immediate IOC", "After Market Order (AMO)"],
          answer: 1,
          explanation: "A Limit Order guarantees your execution will only happen at your specified price or a more favorable price."
        }
      },
      {
        id: "l3-t3",
        title: "Holdings vs Positions & Funds Management",
        category: "Account Mechanics",
        duration: "5 min",
        concept: "Where Your Trades and Long-Term Assets Live",
        overview: "On Finspirax, 'Holdings' represents delivery shares settled in your Demat account (held for days, months, or years). 'Positions' represents today's intraday trades or active derivative contracts. 'Funds' displays your available trading cash, utilized margin, and withdrawable balance.",
        finspiraxInsight: "Selling shares from Holdings gives you 80% instant credit to trade other opportunities on the same day, with the remaining 20% settling on T+1.",
        keyPoints: [
          "Holdings = Long-term Demat securities (CNC / Delivery).",
          "Positions = Open intraday or derivative trades (MIS / F&O).",
          "Realized P&L is locked in after closing a trade; Unrealized P&L fluctuates with live market ticks."
        ],
        quiz: {
          question: "Where do shares that you bought last month and plan to keep for 5 years appear on Finspirax?",
          options: ["In Positions", "In Holdings", "In the spam folder", "In Watchlist only"],
          answer: 1,
          explanation: "Settled delivery shares held long-term are displayed inside your Holdings tab."
        }
      },
      {
        id: "l3-t4",
        title: "Finspirax GTT (Good Till Triggered) Orders",
        category: "Automation",
        duration: "5 min",
        concept: "1-Year Set-and-Forget Cloud Automation",
        overview: "Standard limit orders expire at 3:30 PM today. Finspirax GTT orders remain active on cloud servers for up to 1 full year! You can set automated buy-the-dip trigger levels or OCO (One Cancels Other) stop-loss and profit target sell orders.",
        finspiraxInsight: "GTT orders are completely free on Finspirax and protect you from having to monitor computer screens all day.",
        keyPoints: [
          "Valid for up to 365 days or until triggered.",
          "Single Trigger: For buying dips or selling targets.",
          "OCO (One Cancels Other): Sets a simultaneous Stop-Loss and Target. If one fills, the other cancels automatically."
        ],
        quiz: {
          question: "How long does a Finspirax GTT order remain valid if not triggered?",
          options: ["30 minutes", "Until 3:30 PM today", "Up to 1 Year (365 days)", "Forever"],
          answer: 2,
          explanation: "Finspirax GTT orders stay active on cloud servers for up to 1 full year."
        }
      }
    ]
  },
  {
    level: 4,
    title: "Order Execution, Costs & Market Mechanics",
    subtitle: "Study charges, slippage, and statutory taxes before trading",
    tier: "Beginner",
    badgeColor: "#6366f1",
    bgColor: "#eef2ff",
    icon: "⚖️",
    summary: "Bid-ask spread, slippage, liquidity, brokerage, STT, exchange charges, GST, stamp duty, DP fees, and pledging.",
    topics: [
      {
        id: "l4-t1",
        title: "Bid-Ask Spread, Slippage & Liquidity",
        category: "Microstructure",
        duration: "5 min",
        concept: "The Invisible Friction in Every Trade",
        overview: "Liquidity is how quickly you can buy or sell shares without substantially driving the market price against yourself. Slippage is the difference between your expected price and actual execution price. In illiquid stocks, wide bid-ask spreads create heavy hidden costs.",
        finspiraxInsight: "Always check the 5-depth order book on Finspirax before executing orders in midcaps and options to avoid paying steep spread penalties.",
        keyPoints: [
          "High liquidity = Narrow spreads (1-5 paise on Nifty 50 large caps).",
          "Low liquidity = Wide spreads (1-5% on illiquid penny stocks).",
          "Market orders in illiquid contracts eat into multiple levels of the book, causing massive slippage."
        ],
        quiz: {
          question: "What is slippage in trading?",
          options: ["A discount given by the government", "The difference between your intended price and the actual execution price", "A bug in the mobile app", "The broker's monthly salary"],
          answer: 1,
          explanation: "Slippage occurs when your order fills at a price different from what you expected, often due to fast market moves or low liquidity."
        }
      },
      {
        id: "l4-t2",
        title: "Complete Brokerage & Statutory Taxes Breakdown",
        category: "Costs & Taxes",
        duration: "6 min",
        concept: "Where Every Rupee of Your Fees Goes",
        overview: "Trading costs consist of: Brokerage (₹0 on CNC Delivery, flat ₹20 on Intraday/F&O), STT (Securities Transaction Tax levied by Central Govt), Exchange Turnover Fees (NSE/BSE), GST (18% on brokerage+turnover), Stamp Duty (State levy), and DP Charges (when debiting Demat shares).",
        finspiraxInsight: "Finspirax has a built-in Brokerage & Tax Calculator that shows you the exact Breakeven point before you place any simulated or real order.",
        keyPoints: [
          "Finspirax Brokerage: ₹0 for Equity Delivery (CNC).",
          "STT on Delivery: 0.1% on buy and 0.1% on sell.",
          "DP Charges: ~₹13.50 + GST charged by CDSL per company per day when you sell delivery shares."
        ],
        quiz: {
          question: "How much brokerage does Finspirax charge for long-term equity delivery (CNC) investments?",
          options: ["2.5% of trade value", "₹0 (Zero Brokerage)", "₹100 per share", "₹500 per month"],
          answer: 1,
          explanation: "Finspirax charges ₹0 brokerage for long-term equity delivery investments."
        }
      },
      {
        id: "l4-t3",
        title: "Settlement Cycle (T+1) & Margin Pledging",
        category: "Clearing & Settlement",
        duration: "4 min",
        concept: "How Shares Clear & How Pledging Works",
        overview: "Indian equity markets operate on an ultra-efficient T+1 settlement cycle (buy on Monday, shares arrive in your Demat on Tuesday). Margin Pledging allows you to pledge your long-term stocks or SGBs to get trading margin for F&O while still keeping dividends and ownership!",
        finspiraxInsight: "With Finspirax Instant Pledging, your shares never leave your Demat account; they are digitally pledged via CDSL OTP in minutes.",
        keyPoints: [
          "T+1 settlement is among the fastest settlement systems in the world.",
          "Pledging applies a 'haircut' (e.g. 15% on large caps) to protect against volatility.",
          "You continue receiving 100% of corporate dividends and bonuses on pledged shares."
        ],
        quiz: {
          question: "If you buy shares on Monday under India's T+1 settlement cycle, when do they arrive in your Demat account?",
          options: ["Friday", "Tuesday (Next business day)", "Next month", "30 days later"],
          answer: 1,
          explanation: "Under T+1 settlement, securities are delivered and settled on the next business day (Tuesday)."
        }
      }
    ]
  },
  {
    level: 5,
    title: "Fundamental Analysis: Selecting Great Companies",
    subtitle: "Financial statements, ratios, business quality, and valuation",
    tier: "Intermediate",
    badgeColor: "#8b5cf6",
    bgColor: "#f5f3ff",
    icon: "📊",
    summary: "Balance sheets, P&L, cash flow, P/E, P/B, ROE, ROCE, debt-to-equity, economic moats, and DCF valuation.",
    topics: [
      {
        id: "l5-t1",
        title: "Reading The 3 Financial Statements",
        category: "Financial Statements",
        duration: "6 min",
        concept: "Income Statement, Balance Sheet & Cash Flow",
        overview: "The Income Statement reveals revenues, expenses, operating profits (EBITDA), and Net Profit over a quarter or year. The Balance Sheet snapshots Assets, Liabilities, and Shareholders' Equity at a specific date. The Cash Flow Statement tracks actual cash generated from operations, investing, and financing.",
        finspiraxInsight: "Always verify Operating Cash Flow against Net Profit. If a company reports ₹500 Cr profit but zero operating cash flow, its earnings are trapped in unpaid receivables!",
        keyPoints: [
          "Revenue (Topline) − Operating Costs = EBITDA; EBITDA − Interest & Tax = Net Profit (Bottomline).",
          "Assets = Liabilities + Shareholders' Equity.",
          "Free Cash Flow = Cash from Operations − Capital Expenditures (CapEx)."
        ],
        quiz: {
          question: "Which financial statement shows the true cash generated by a company's daily core operations?",
          options: ["Income Statement", "Cash Flow from Operating Activities", "Auditor's resignation letter", "Brochure"],
          answer: 1,
          explanation: "Cash Flow from Operating Activities strips away non-cash accounting adjustments to show real cash collected."
        }
      },
      {
        id: "l5-t2",
        title: "Essential Financial Ratios: P/E, ROE, ROCE & D/E",
        category: "Ratio Analysis",
        duration: "6 min",
        concept: "The Vital Health Metrics of Any Business",
        overview: "P/E (Price to Earnings) shows how much investors pay for ₹1 of profit. ROE (Return on Equity) measures profit generated per rupee of shareholder capital. ROCE (Return on Capital Employed) evaluates efficiency across total capital (equity + debt). Debt-to-Equity measures financial leverage.",
        finspiraxInsight: "Look for companies with consistent ROCE > 15-20% and Debt-to-Equity < 0.5 over 5 consecutive years. These are compounders.",
        keyPoints: [
          "P/E should be compared against industry peers and historical medians.",
          "ROCE is critical for capital-heavy sectors (manufacturing, steel, power).",
          "High debt can bankrupt a company during economic downturns."
        ],
        quiz: {
          question: "What does an ROE of 20% indicate?",
          options: ["The company owes 20% of its revenue to the bank", "Management generated ₹20 of net profit for every ₹100 of shareholders' equity", "The share price will drop 20%", "The company pays 20% dividend"],
          answer: 1,
          explanation: "Return on Equity (ROE) of 20% means management generated ₹20 of net profit for every ₹100 of equity invested."
        }
      },
      {
        id: "l5-t3",
        title: "Economic Moats & Business Quality",
        category: "Business Quality",
        duration: "5 min",
        concept: "Warren Buffett's Competitive Castle",
        overview: "An economic moat is a durable competitive advantage that prevents rivals from eroding a firm's profits. Moat types: Brand & Pricing Power (Apple, Titan), Network Effects (NSE, Visa), High Switching Costs (ERP software, core banking), and Cost Advantages (low-cost manufacturing scale).",
        finspiraxInsight: "Companies with deep moats possess pricing power: they can raise prices during inflation without losing customers to competitors.",
        keyPoints: [
          "Without a moat, high profits attract rivals who drive margins to zero.",
          "Assess management integrity, capital allocation history, and promoter pledge levels.",
          "Check related-party transactions in annual report footnotes."
        ],
        quiz: {
          question: "Which of the following is an example of a Network Effect moat?",
          options: ["A company with one customer", "A stock exchange or payment network where each new user adds value to all existing users", "A business with falling sales", "A company with huge bank debt"],
          answer: 1,
          explanation: "Network effects occur when an exchange or network becomes increasingly valuable as more participants join, creating insurmountable barriers for competitors."
        }
      },
      {
        id: "l5-t4",
        title: "Valuation & Margin of Safety",
        category: "Valuation",
        duration: "6 min",
        concept: "Price is What You Pay, Value is What You Get",
        overview: "A great company purchased at an absurdly inflated valuation makes for a terrible investment. Intrinsic value is the present value of all future cash flows discounted to today (DCF). The Margin of Safety is the discount between intrinsic value and current market price.",
        finspiraxInsight: "Even world-class monopolies can deliver negative returns for 5-10 years if purchased at 100x P/E multiples (as Cisco and Tech stocks did in 2000). Always insist on a margin of safety.",
        keyPoints: [
          "DCF calculates present value using WACC (Weighted Average Cost of Capital).",
          "Relative valuation compares P/E and EV/EBITDA multiples with peers.",
          "Benjamin Graham's Margin of Safety protects you from analytical errors and future shocks."
        ],
        quiz: {
          question: "What is Benjamin Graham's concept of Margin of Safety?",
          options: ["Keeping cash in a physical safe", "Buying a stock at a significant discount below its estimated intrinsic value to absorb unforeseen risks", "A guarantee of zero loss", "Buying with 10x margin"],
          answer: 1,
          explanation: "Margin of Safety means buying an asset below its intrinsic worth to protect against forecasting errors and market downturns."
        }
      }
    ]
  },
  {
    level: 6,
    title: "Mutual Funds, ETFs & Portfolio Building",
    subtitle: "You don't need to pick individual stocks to build great wealth",
    tier: "Intermediate",
    badgeColor: "#ec4899",
    bgColor: "#fdf2f8",
    icon: "🪙",
    summary: "Active vs index funds, ETFs, SIP vs lump-sum, expense ratios, direct vs regular plans, and rebalancing.",
    topics: [
      {
        id: "l6-t1",
        title: "How Mutual Funds & ETFs Work",
        category: "Pooled Investing",
        duration: "5 min",
        concept: "Professional Portfolio Diversification",
        overview: "A mutual fund pools money from thousands of investors to buy a diversified basket of equities or debt securities managed by professional Asset Management Companies (AMCs). ETFs (Exchange Traded Funds) trade on stock exchanges in real time just like shares.",
        finspiraxInsight: "Finspirax Coin lets you invest in Direct Mutual Funds and ETFs with zero distributor commission, saving you up to 1.5% in ongoing annual fees.",
        keyPoints: [
          "NAV (Net Asset Value): Value of one unit calculated at the end of each market day.",
          "ETFs can be bought and sold instantly during market hours at live prices.",
          "Mutual funds offer instant diversification across 40-60 companies."
        ],
        quiz: {
          question: "What is the primary operational difference between an ETF and an open-ended Mutual Fund?",
          options: ["ETFs can only hold gold", "ETFs trade live on the stock exchange during market hours, whereas mutual funds settle once daily at closing NAV", "ETFs are illegal in India", "Mutual funds don't hold stocks"],
          answer: 1,
          explanation: "ETFs trade continuously on stock exchanges at live market prices throughout the trading day."
        }
      },
      {
        id: "l6-t2",
        title: "Index Funds vs Actively Managed Funds",
        category: "Fund Selection",
        duration: "5 min",
        concept: "The SPIVA Truth About Fund Performance",
        overview: "Active funds employ fund managers who attempt to beat the market by stock picking, charging higher expense ratios (1-2%). Index funds mechanically copy a benchmark index (like NIFTY 50) with ultra-low expense ratios (0.05-0.2%). Over 10-15 years, over 75% of active funds fail to beat their benchmark index net of fees.",
        finspiraxInsight: "A simple low-cost Nifty 50 Index Fund + Nifty Next 50 combination outperforms the majority of active large-cap mutual fund managers over long horizons.",
        keyPoints: [
          "Expense ratio is deducted automatically from NAV daily.",
          "Compounded over 25 years, a 1% fee difference eats away up to 25-30% of your total ending wealth.",
          "Tracking error measures how closely an index fund replicates its benchmark."
        ],
        quiz: {
          question: "Why do low-cost index funds often outperform active fund managers over 15+ year horizons?",
          options: ["Because index funds have zero taxes", "Because active funds charge high recurring expense ratios and most managers fail to consistently outpick the market", "Because index funds never decline", "Because index funds hold only cash"],
          answer: 1,
          explanation: "Higher management fees combined with the difficulty of consistently picking winning stocks cause most active funds to lag low-cost index funds over long periods."
        }
      },
      {
        id: "l6-t3",
        title: "Direct vs Regular Plans & SIP Discipline",
        category: "Wealth Optimization",
        duration: "4 min",
        concept: "Eliminating Distributor Commissions",
        overview: "Regular mutual fund plans pay an ongoing 1-1.5% commission to intermediaries and agents every year out of your assets. Direct plans eliminate all middlemen, giving that extra return straight to you. An SIP (Systematic Investment Plan) automates investing a fixed sum every month regardless of market swings.",
        finspiraxInsight: "Finspirax Coin exclusively offers Direct Plans with ₹0 distributor fee, crediting all units directly to your Demat account.",
        keyPoints: [
          "Always select 'Direct - Growth' plans over 'Regular - Dividend' plans.",
          "Rupee Cost Averaging: SIP buys more units when prices fall and fewer units when prices rise.",
          "Step-Up SIP: Increasing your SIP by 10% each year can double your eventual retirement corpus."
        ],
        quiz: {
          question: "What is the key benefit of choosing a Direct Mutual Fund plan over a Regular plan?",
          options: ["You pay zero distributor commission, leading to lower expense ratios and higher long-term compounding", "You get a free smartphone", "You are exempt from all taxes", "Your return is guaranteed by RBI"],
          answer: 0,
          explanation: "Direct plans cut out agent commissions, ensuring your money compounds at a higher net asset value."
        }
      }
    ]
  },
  {
    level: 7,
    title: "Technical Analysis & Charting",
    subtitle: "Understanding price action, candlesticks, and market structure",
    tier: "Intermediate",
    badgeColor: "#f59e0b",
    bgColor: "#fffbeb",
    icon: "📈",
    summary: "Candlesticks, OHLC, support/resistance, trendlines, breakouts, moving averages, RSI, MACD, and VWAP.",
    topics: [
      {
        id: "l7-t1",
        title: "Candlestick Anatomy & OHLC Basics",
        category: "Price Action",
        duration: "5 min",
        concept: "The Visual Language of Market Sentiment",
        overview: "A candlestick displays 4 prices for any timeframe: Open, High, Low, and Close. The colored rectangular body shows the distance between Open and Close (Green = Close > Open; Red = Close < Open). The upper and lower wicks (shadows) represent price rejection and intraday extremes.",
        finspiraxInsight: "Finspirax integrates TradingView and ChartIQ engines with multi-timeframe analysis (1 min to monthly charts) and custom alerts.",
        keyPoints: [
          "Hammer: Small body at top with long lower wick (2x body) at support = Bullish rejection.",
          "Shooting Star: Small body at bottom with long upper wick at resistance = Bearish rejection.",
          "Doji: Open and Close are virtually identical = Indecision between buyers and sellers."
        ],
        quiz: {
          question: "What does a long lower shadow on a candlestick chart indicate?",
          options: ["Complete dominance by sellers", "Sellers drove price lower, but buyers aggressively stepped in and pushed the close back up", "The market was closed", "No trading took place"],
          answer: 1,
          explanation: "A long lower shadow indicates strong buying pressure rejecting lower prices."
        }
      },
      {
        id: "l7-t2",
        title: "Support, Resistance & Market Structure",
        category: "Market Structure",
        duration: "6 min",
        concept: "Supply and Demand Price Memory",
        overview: "Support is a price level where buying interest is strong enough to pause or reverse a downtrend. Resistance is a price ceiling where selling pressure overcomes buying. When a key resistance level breaks upward with high volume, it flips to become future support (Role Reversal).",
        finspiraxInsight: "Draw horizontal support and resistance zones rather than single razor-thin lines to account for market noise.",
        keyPoints: [
          "Uptrend: Series of Higher Highs (HH) and Higher Lows (HL).",
          "Downtrend: Series of Lower Highs (LH) and Lower Lows (LL).",
          "Sideways / Range: Price bouncing between clear horizontal support and resistance boundaries."
        ],
        quiz: {
          question: "What happens when an established resistance level is decisively broken upward on heavy volume?",
          options: ["It usually flips to become a future support level (Role Reversal)", "The stock is immediately suspended", "The price must drop to zero", "All trades are cancelled"],
          answer: 0,
          explanation: "Under the Role Reversal principle, previous resistance frequently acts as new support once broken."
        }
      },
      {
        id: "l7-t3",
        title: "Key Indicators: Moving Averages, RSI & VWAP",
        category: "Technical Indicators",
        duration: "6 min",
        concept: "Filtering Noise & Confirming Momentum",
        overview: "Moving Averages (20 EMA, 50 SMA, 200 SMA) smooth out price fluctuations to reveal the primary trend direction. RSI (Relative Strength Index) measures momentum on a 0-100 scale (>70 overbought, <30 oversold). VWAP (Volume Weighted Average Price) reveals the true benchmark average price paid by institutional volume intraday.",
        finspiraxInsight: "Never clutter your chart with 10 different indicators. A 200-day moving average + Volume + RSI divergence provides all the trend context you need.",
        keyPoints: [
          "Golden Cross: 50 SMA crosses above 200 SMA (long-term bullish signal).",
          "Death Cross: 50 SMA crosses below 200 SMA (long-term bearish signal).",
          "RSI Divergence: Price makes a higher high while RSI makes a lower high, warning of exhausting momentum."
        ],
        quiz: {
          question: "What is the Golden Cross in technical analysis?",
          options: ["A 50-day moving average crossing above a 200-day moving average", "A stock reaching an all-time high of ₹10,000", "A company paying a gold dividend", "A stock split"],
          answer: 0,
          explanation: "The Golden Cross is a recognized bullish signal where the shorter-term 50 SMA crosses above the longer-term 200 SMA."
        }
      }
    ]
  },
  {
    level: 8,
    title: "Risk Management & Trading Psychology",
    subtitle: "The non-negotiable rules for long-term market survival",
    tier: "Intermediate",
    badgeColor: "#ef4444",
    bgColor: "#fef2f2",
    icon: "🛡️",
    summary: "The 1% risk rule, position sizing, risk-to-reward ratios, drawdowns, FOMO, revenge trading, and trading journals.",
    topics: [
      {
        id: "l8-t1",
        title: "The 1% Rule & Position Sizing Formula",
        category: "Capital Preservation",
        duration: "5 min",
        concept: "Never Risk More Than 1% of Your Total Account on One Trade",
        overview: "Professional traders do not focus on how much they can make; they focus obsessively on how much they can lose. The 1% Rule states you should never risk more than 1% of your total trading capital on any single setup. Position Size = (Account Capital × 1%) / (Entry Price − Stop Loss Price).",
        finspiraxInsight: "If you have ₹1,00,000 capital, your maximum dollar loss on a trade should be ₹1,000. If your entry is ₹100 and Stop Loss is ₹95 (₹5 risk/share), you buy exactly 200 shares (₹1,000 / ₹5).",
        keyPoints: [
          "Position size is determined by your stop-loss distance, NOT by how confident you feel.",
          "A 50% account loss requires a 100% gain just to break even.",
          "Preserving your psychological and financial capital is rule number one."
        ],
        quiz: {
          question: "With a ₹2,00,000 account and a 1% risk limit, what is your maximum planned loss on a single trade?",
          options: ["₹20,000", "₹2,000", "₹200", "₹50,000"],
          answer: 1,
          explanation: "1% of ₹2,00,000 = ₹2,000 maximum allowable dollar risk."
        }
      },
      {
        id: "l8-t2",
        title: "Risk-Reward Ratio & The Trader's Math",
        category: "Mathematics of Trading",
        duration: "5 min",
        concept: "You Can Be Wrong 60% of the Time and Still Be Profitable",
        overview: "Many beginners believe trading requires an 80-90% win rate. In reality, with a 1:2 Risk-to-Reward ratio (risking ₹1 to make ₹2), a 40% win rate yields consistent profitability! Over 10 trades: 6 losses × ₹100 = −₹600; 4 wins × ₹200 = +₹800. Net Profit = +₹200.",
        finspiraxInsight: "Finspirax order tickets let you set bracketed targets and stop-losses to lock in positive expectancy setups before executing.",
        keyPoints: [
          "Never take trades offering less than a 1:1.5 or 1:2 Risk-to-Reward ratio.",
          "Cut losers quickly; let winners run to target.",
          "Do not move your stop-loss further away when price moves against you."
        ],
        quiz: {
          question: "If your risk-to-reward ratio is 1:2 and you win 40% of your trades, what is your outcome over 10 trades risking ₹1,000 per trade?",
          options: ["A net loss of ₹4,000", "Net profit of ₹2,000 (6 losses = −₹6,000; 4 wins = +₹8,000)", "Break-even", "You lose your entire account"],
          answer: 1,
          explanation: "4 wins × ₹2,000 = +₹8,000. 6 losses × ₹1,000 = −₹6,000. Net profit = +₹2,000."
        }
      },
      {
        id: "l8-t3",
        title: "Trading Psychology: FOMO & Revenge Trading",
        category: "Psychology",
        duration: "5 min",
        concept: "Mastering Your Mind to Protect Your Wallet",
        overview: "The biggest enemy in trading is not the market, but your own emotions: Fear of Missing Out (FOMO), Overconfidence after a winning streak, Revenge Trading after a loss, and Refusal to Accept a Loss. Professional trading is disciplined, calm, and boring.",
        finspiraxInsight: "Keep a daily Finspirax Trading Journal recording your entry rationale, exit execution, and emotional state during each trade.",
        keyPoints: [
          "FOMO causes traders to buy at the very top of extended green moves.",
          "Revenge trading doubles down on risk after a loss, leading to blown accounts.",
          "Set a mandatory daily stop limit: if you lose 2 trades in a day, shut down your screen."
        ],
        quiz: {
          question: "What is Revenge Trading?",
          options: ["Trading with a sword", "Immediately taking impulsive, oversized trades after a loss to try and win back money quickly", "Reporting a fraud company to SEBI", "Holding an index fund for 20 years"],
          answer: 1,
          explanation: "Revenge trading is an emotional response where a trader recklessly increases size after a loss, almost always resulting in catastrophic drawdowns."
        }
      }
    ]
  },
  {
    level: 9,
    title: "Advanced Trading Styles",
    subtitle: "From Swing and Positional to Intraday and Momentum",
    tier: "Advanced",
    badgeColor: "#64748b",
    bgColor: "#f1f5f9",
    icon: "⏱️",
    summary: "Holding periods, swing setups, intraday execution, momentum screening, algorithmic rules, and short selling.",
    topics: [
      {
        id: "l9-t1",
        title: "Comparing The Core Trading Styles",
        category: "Trading Styles",
        duration: "5 min",
        concept: "Finding The Style That Fits Your Lifestyle",
        overview: "Long-term Investing (Years, business quality & valuation); Positional Trading (Weeks to months, fundamental catalysts & macro trends); Swing Trading (Days to weeks, price structure & breakouts); Intraday Trading (Minutes to hours, squared off before 3:15 PM); Algorithmic Trading (Rules, code, automated execution).",
        finspiraxInsight: "If you have a full-time job, Swing and Positional trading on Finspirax with GTT orders is vastly more suitable than stressful intraday scalping.",
        keyPoints: [
          "Match your trading style to your temperament, screen time, and capital.",
          "Intraday requires constant screen monitoring and ultra-strict stop discipline.",
          "Swing trading captures large multi-day trend swings without daily micro-stress."
        ],
        quiz: {
          question: "Which trading style typically holds positions for days to weeks to capture multi-day price swings?",
          options: ["High-frequency scalping", "Swing Trading", "Buy-and-hold for 40 years", "Intraday MIS"],
          answer: 1,
          explanation: "Swing trading seeks to capture short to medium-term momentum swings lasting several days to a few weeks."
        }
      },
      {
        id: "l9-t2",
        title: "Short Selling Mechanics & Limitations",
        category: "Short Selling",
        duration: "5 min",
        concept: "Profiting from Falling Prices",
        overview: "Short selling means selling shares you do not own at a high price today, with the intention of buying them back (covering) at a cheaper price later. In the Indian cash market, retail short selling is strictly restricted to INTRADAY ONLY. To hold short positions overnight, you must use Futures or Put Options.",
        finspiraxInsight: "Finspirax automatically highlights if an order is intraday (MIS) when short selling equities, ensuring you are aware of the 3:15 PM auto square-off.",
        keyPoints: [
          "Intraday short selling in cash shares must be closed before 3:15 PM.",
          "Short sellers have unlimited theoretical risk (a stock can rise infinitely) and capped profit (stock can only drop to zero).",
          "Never short a stock simply because you think it has gone up too much."
        ],
        quiz: {
          question: "Can an individual retail trader hold a short position in a cash equity share overnight for 2 weeks in India?",
          options: ["Yes, without restrictions", "No, short selling in the Indian cash equity market is restricted to Intraday only; overnight shorts require Futures or Options", "Only on Sundays", "Only with written permission from RBI"],
          answer: 1,
          explanation: "Retail cash equity short selling in India must be squared off on the same day; holding short positions overnight requires derivatives."
        }
      }
    ]
  },
  {
    level: 10,
    title: "Futures & Options (F&O) Mastery",
    subtitle: "Derivatives, leverage, option pricing, the Greeks, and hedging",
    tier: "Advanced",
    badgeColor: "#dc2626",
    bgColor: "#fef2f2",
    icon: "🚀",
    summary: "Futures contracts, margins, MTM, Call (CE) vs Put (PE), Option Greeks (Delta, Theta, Gamma, Vega), and spreads.",
    topics: [
      {
        id: "l10-t1",
        title: "Futures Contracts: Lot Size, Margin & MTM",
        category: "Futures Trading",
        duration: "6 min",
        concept: "Leveraged Linear Contracts on Indices & Stocks",
        overview: "A Futures contract is an agreement to buy or sell an underlying index/stock at a predetermined price on a specific future expiry date. Futures are traded in fixed Lot Sizes (e.g. NIFTY lot size is 25 shares). Margins are required upfront, and daily profits/losses are settled in cash via Mark-to-Market (MTM).",
        finspiraxInsight: "Finspirax margin calculator displays the exact SPAN and Exposure margins mandated by SEBI before you initiate any futures contract.",
        keyPoints: [
          "Futures offer leverage: you control ₹5-10 Lakhs worth of index for ~₹1.2 Lakhs margin.",
          "Leverage cuts both ways: a 2% index drop can wipe out 15-20% of your deposited margin.",
          "Rollover: Moving an expiring near-month futures contract into the next month's contract."
        ],
        quiz: {
          question: "What is Mark-to-Market (MTM) settlement in Futures trading?",
          options: ["Buying shares at a market grocery store", "The daily crediting or debiting of profits and losses to your trading account based on the closing price", "A permanent contract with the government", "A broker commission"],
          answer: 1,
          explanation: "MTM settles all open futures positions at the end of each trading day, adjusting cash balances based on that day's price movement."
        }
      },
      {
        id: "l10-t2",
        title: "Options Basics: Call (CE) vs Put (PE)",
        category: "Options Theory",
        duration: "6 min",
        concept: "Rights vs Obligations in Non-Linear Contracts",
        overview: "An Option gives the buyer the RIGHT (no obligation) to buy or sell an underlying at a predetermined Strike Price before or on Expiry. The buyer pays a Premium. The seller (writer) receives the premium and takes on the OBLIGATION to fulfill the trade.",
        finspiraxInsight: "Finspirax live Option Chain displays Strike Prices, Open Interest (OI), Volume, and Implied Volatility (IV) in real time.",
        keyPoints: [
          "Call Option (CE): Right to BUY. Bullish instrument.",
          "Put Option (PE): Right to SELL. Bearish or portfolio hedging instrument.",
          "Option Buyer has limited loss (premium paid) and unlimited profit potential. Option Seller has capped profit (premium received) and unlimited risk."
        ],
        quiz: {
          question: "If you own a portfolio of bluechip stocks and fear a short-term market crash, which option can you buy to hedge your downside?",
          options: ["Buy Call Option (CE)", "Buy Put Option (PE)", "Sell Put Option", "Buy gold coins"],
          answer: 1,
          explanation: "Buying a Put Option (PE) acts like insurance, gaining value as the market drops to offset losses in your stock portfolio."
        }
      },
      {
        id: "l10-t3",
        title: "The Option Greeks: Delta, Theta, Gamma & Vega",
        category: "Option Pricing",
        duration: "7 min",
        concept: "The Sensitivity Drivers of Option Premiums",
        overview: "Option prices are governed by 4 key Greeks: Delta (how much premium moves for ₹1 move in underlying); Theta (the daily rate of time decay as expiry nears); Gamma (rate of change of Delta); Vega (sensitivity to changes in Implied Volatility).",
        finspiraxInsight: "Theta is an option buyer's greatest enemy. Over 80% of retail out-of-the-money (OTM) option buyers lose money purely because time decay erodes their premium before the move happens.",
        keyPoints: [
          "Theta decay accelerates exponentially during the final 48 hours before weekly expiry.",
          "Implied Volatility (IV) spikes before earnings/elections and crashes immediately after (IV Crush).",
          "Never buy deep out-of-the-money (OTM) 'lottery' options with high Theta decay."
        ],
        quiz: {
          question: "What does Theta measure in an options contract?",
          options: ["The rate of daily time decay of the option's premium", "The dividend yield of the company", "The broker's fee", "The strike price"],
          answer: 0,
          explanation: "Theta measures the loss in option value with the passage of each calendar day toward expiration."
        }
      },
      {
        id: "l10-t4",
        title: "Defined-Risk Strategies: Spreads & Covered Calls",
        category: "Option Strategies",
        duration: "6 min",
        concept: "Trading with Known Maximum Losses",
        overview: "Professional traders rarely trade naked options. Instead, they use defined-risk multi-leg strategies: Bull Call Spread (buy ATM Call + sell OTM Call to reduce cost and hedge Theta); Bear Put Spread; Covered Call (hold delivery shares + sell OTM Call to generate monthly cashflow).",
        finspiraxInsight: "Finspirax Strategy Builder allows you to simulate and execute multi-leg option orders with one click, showing exact Breakeven, Max Profit, and Max Loss graphs.",
        keyPoints: [
          "Spreads cap your maximum possible loss before you enter the market.",
          "Covered calls turn existing stock holdings into a monthly dividend-like yield engine.",
          "Defined-risk structures protect against overnight gap openings."
        ],
        quiz: {
          question: "What is the primary advantage of a Bull Call Spread over buying a single naked Call option?",
          options: ["It eliminates all risk of loss", "Selling an out-of-the-money Call reduces the net premium paid and shields against Theta time decay", "It guarantees 100% win rate", "It has no expiry date"],
          answer: 1,
          explanation: "A Bull Call Spread reduces upfront capital cost and mitigates time decay risk by selling a higher-strike Call."
        }
      }
    ]
  },
  {
    level: 11,
    title: "Indian Taxation & Regulatory Compliance",
    subtitle: "STCG, LTCG, business income, STT, ITR forms, and investor safety",
    tier: "Advanced",
    badgeColor: "#14b8a6",
    bgColor: "#f0fdfa",
    icon: "📋",
    summary: "Capital gains rates, intraday speculative income, derivatives business taxation, tax-loss harvesting, and avoiding fraud.",
    topics: [
      {
        id: "l11-t1",
        title: "Capital Gains Tax: STCG vs LTCG on Equities",
        category: "Taxation",
        duration: "5 min",
        concept: "The New Tax Rates for Equity Investors in India",
        overview: "Short-Term Capital Gains (STCG): If equity shares or equity mutual funds are sold within 12 months, profits are taxed at 20% (Budget 2024 revised rate). Long-Term Capital Gains (LTCG): If held for more than 12 months, profits above ₹1.25 Lakh per financial year are taxed at 12.5% without indexation.",
        finspiraxInsight: "Finspirax Console generates tax P&L reports detailing your realized STCG, LTCG, and eligible Tax-Loss Harvesting deductions in one click.",
        keyPoints: [
          "LTCG offers an annual tax-free exemption threshold of ₹1,25,000.",
          "STCG on equity delivery applies regardless of your personal income tax bracket.",
          "Tax-Loss Harvesting: Selling losing stocks before March 31st to offset realized capital gains and reduce your tax bill."
        ],
        quiz: {
          question: "What is the LTCG tax rate on listed equity shares held for more than 12 months on profits exceeding ₹1.25 Lakh?",
          options: ["30%", "12.5%", "0%", "5%"],
          answer: 1,
          explanation: "Under the latest Indian tax laws, equity LTCG exceeding ₹1.25 Lakh is taxed at 12.5%."
        }
      },
      {
        id: "l11-t2",
        title: "Taxation on Intraday & F&O Derivatives",
        category: "Taxation",
        duration: "5 min",
        concept: "Speculative vs Non-Speculative Business Income",
        overview: "Intraday equity trading is classified as 'Speculative Business Income' and taxed according to your individual income tax slab rates. Futures & Options (F&O) trading is classified as 'Non-Speculative Business Income' (eligible for business expense deductions like internet, software, and brokerage).",
        finspiraxInsight: "F&O losses can be set off against other business income and carried forward for up to 8 financial years to offset future derivative profits.",
        keyPoints: [
          "Intraday losses can ONLY be set off against speculative intraday gains.",
          "F&O turnover calculation: Sum of positive and negative differences of closed trades.",
          "Tax audit under Section 44AB applies if turnover exceeds specified thresholds."
        ],
        quiz: {
          question: "How are Futures & Options (F&O) trading gains categorized under Indian tax law?",
          options: ["Agricultural Income (tax free)", "Non-Speculative Business Income", "Lottery Income taxed at 50%", "Salary income"],
          answer: 1,
          explanation: "F&O gains are treated as Non-Speculative Business Income, allowing deductions for legitimate trading expenses."
        }
      },
      {
        id: "l11-t3",
        title: "Recognizing Fraud, Pump-and-Dump & Fake Apps",
        category: "Investor Protection",
        duration: "4 min",
        concept: "Guarding Your Hard-Earned Capital Against Scams",
        overview: "SEBI warns investors against illegal advisory Telegram groups, fake WhatsApp 'VIP Institutional' channels, guaranteed-return schemes, and unverified APK download links. Registered brokers NEVER solicit funds into personal savings bank accounts or guarantee profits.",
        finspiraxInsight: "Always verify that any market intermediary holds a valid SEBI registration number. Report unauthorized solicitations to SCORES (SEBI Complaints Redress System).",
        keyPoints: [
          "Any entity promising guaranteed 20-50% monthly returns is 100% a fraudulent Ponzi scam.",
          "Never install trading applications via APK files outside official Google Play or Apple App Stores.",
          "Brokers only accept funds via official client virtual accounts and verified payment gateways."
        ],
        quiz: {
          question: "What is an immediate red flag indicating a financial scam?",
          options: ["An entity promising guaranteed high returns with zero risk", "A broker showing transparent fee schedules", "A company filing quarterly financial results", "SEBI issuing public circulars"],
          answer: 0,
          explanation: "Guaranteed high returns with zero risk violate the fundamental laws of finance and are the hallmark of financial fraud."
        }
      }
    ]
  },
  {
    level: 12,
    title: "Advanced Research & Portfolio Analysis",
    subtitle: "Macro indicators, sector rotations, earnings calls, and stress testing",
    tier: "Professional",
    badgeColor: "#059669",
    bgColor: "#ecfdf5",
    icon: "🔬",
    summary: "Sector analysis, inflation, RBI repo rate, reading annual reports, quarterly con-calls, Beta, Alpha, and Sharpe ratio.",
    topics: [
      {
        id: "l12-t1",
        title: "Macroeconomic Drivers: Inflation, Repo Rate & Currencies",
        category: "Macroeconomics",
        duration: "6 min",
        concept: "How Central Bank Decisions Ripple Through Equities",
        overview: "When inflation accelerates, the Reserve Bank of India (RBI) hikes the Repo Rate (the benchmark lending rate to commercial banks). Higher interest rates raise corporate borrowing costs, cool consumer demand, and compress stock valuation multiples.",
        finspiraxInsight: "Financial stocks and rate-sensitive sectors (Real Estate, Auto) react immediately to RBI Monetary Policy Committee (MPC) rate announcements.",
        keyPoints: [
          "Bond yields move inversely to bond prices.",
          "A weakening Rupee (USD/INR) benefits export sectors (IT, Pharma) but hurts importers (Oil, Chemicals).",
          "Track 10-year Indian Government Bond yields as the benchmark risk-free rate."
        ],
        quiz: {
          question: "How does a prolonged series of interest rate hikes by the central bank typically impact stock valuations?",
          options: ["It expands P/E multiples infinitely", "It increases borrowing costs and raises the discount rate, often compressing stock valuation multiples", "It stops all trading", "It has zero economic effect"],
          answer: 1,
          explanation: "Higher interest rates increase borrowing costs for businesses and raise the discount rate used to value future cash flows, putting downward pressure on equity multiples."
        }
      },
      {
        id: "l12-t2",
        title: "Reading Annual Reports & Earnings Con-Calls",
        category: "Advanced Research",
        duration: "6 min",
        concept: "Extracting Truth from Corporate Disclosures",
        overview: "The Annual Report contains the Management Discussion and Analysis (MD&A), Auditor's Report, and Footnotes to the financial statements. Quarterly Earnings Conference Calls (Con-Calls) let institutional analysts grill corporate management on future orders, margins, and capital expenditures.",
        finspiraxInsight: "Always read the Auditor's Report first. Any qualification, adverse opinion, or sudden auditor resignation is a major red flag.",
        keyPoints: [
          "Check Related Party Transactions (RPTs) to ensure promoters are not siphoning funds.",
          "Compare management's past forward guidance against actual realized quarterly results.",
          "Look for revenue growth driven by volume rather than just one-time price increases."
        ],
        quiz: {
          question: "Which section of an Annual Report provides crucial warning signs about accounting integrity?",
          options: ["Marketing photos of the CEO", "The Independent Auditor's Report and Notes to Accounts", "The front cover design", "Employee sports day pictures"],
          answer: 1,
          explanation: "The Independent Auditor's Report reveals any qualifications, restatements, or accounting red flags identified by the statutory auditor."
        }
      },
      {
        id: "l12-t3",
        title: "Portfolio Metrics: Alpha, Beta & Sharpe Ratio",
        category: "Portfolio Analytics",
        duration: "5 min",
        concept: "Measuring Risk-Adjusted Performance",
        overview: "Beta measures a stock's volatility relative to the benchmark index (Beta = 1.2 means the stock moves 20% more than the index). Alpha measures excess return generated over the benchmark. The Sharpe Ratio measures excess return per unit of total risk (volatility).",
        finspiraxInsight: "A portfolio with a 15% return and low volatility is far superior to a portfolio with an 18% return that experienced gut-wrenching 45% drawdowns.",
        keyPoints: [
          "Sharpe Ratio = (Portfolio Return − Risk Free Rate) / Standard Deviation.",
          "Higher Sharpe Ratio indicates better risk-adjusted return efficiency.",
          "Diversification across uncorrelated asset classes maximizes Sharpe ratio while minimizing drawdown."
        ],
        quiz: {
          question: "What does the Sharpe Ratio measure?",
          options: ["The number of stocks in your watchlist", "Excess return generated per unit of portfolio volatility (risk-adjusted return)", "Brokerage fees paid", "The CEO's net worth"],
          answer: 1,
          explanation: "The Sharpe Ratio quantifies how much excess return an investor receives for the extra volatility endured."
        }
      }
    ]
  },
  {
    level: 13,
    title: "Trading Systems & Quantitative Analysis",
    subtitle: "Rules-based trading, Python backtesting, and systematic execution",
    tier: "Professional",
    badgeColor: "#0284c7",
    bgColor: "#f0f9ff",
    icon: "💻",
    summary: "Systematic rules, historical data collection, backtesting, slippage modeling, look-ahead bias, and paper trading.",
    topics: [
      {
        id: "l13-t1",
        title: "Designing a Systematic Trading System",
        category: "Quantitative Trading",
        duration: "6 min",
        concept: "Removing Human Discretion from Market Execution",
        overview: "A quantitative trading system defines objective, mathematical rules for every phase of a trade: Setup trigger, Entry condition, Position sizing formula, Initial stop-loss, Profit target, and Trailing rules. It turns trading into a repeatable statistical business.",
        finspiraxInsight: "Finspirax Open APIs allow systematic traders to connect Python algorithms directly to execute automated orders seamlessly.",
        keyPoints: [
          "Every rule must be programmable without subjective human guessing.",
          "Define maximum portfolio drawdown limits to trigger automated strategy shut-offs.",
          "Test systems across trending, ranging, and high-volatility market regimes."
        ],
        quiz: {
          question: "What is the defining characteristic of a systematic trading strategy?",
          options: ["Trading based on gut feelings and social media tips", "Rigid, mathematically defined rules for entry, exit, and position sizing without emotional discretion", "Always buying at market open", "Never using a computer"],
          answer: 1,
          explanation: "Systematic trading relies on unambiguous, mathematically tested rules that leave no room for emotional hesitation."
        }
      },
      {
        id: "l13-t2",
        title: "Backtesting Pitfalls: Look-Ahead & Survivorship Bias",
        category: "Backtesting",
        duration: "6 min",
        concept: "Why In-Sample Strategies Fail in Real Markets",
        overview: "A backtest tests rules against historical data. Common traps: Overfitting (optimizing parameters to fit historical noise); Look-Ahead Bias (using future data that was unavailable at trade execution time); Survivorship Bias (only testing stocks that exist today, ignoring past bankruptcies); Ignoring real-world slippage and taxes.",
        finspiraxInsight: "Always run backtests using out-of-sample data and factor in realistic STT, brokerage, and slippage before deploying live funds.",
        keyPoints: [
          "A backtest is an exploratory research tool, not a guarantee of future profits.",
          "Always include transaction costs and worst-case execution slippage.",
          "Paper trade on Finspirax Simulator for at least 3 months to observe real-world execution latency."
        ],
        quiz: {
          question: "What is Survivorship Bias in financial market backtesting?",
          options: ["Testing algorithms during power outages", "Testing strategies only on surviving companies while ignoring those that went bankrupt or were delisted", "Surviving a market crash", "Only trading large caps"],
          answer: 1,
          explanation: "Survivorship bias skews historical results artificially higher by ignoring companies that failed and were delisted during the study period."
        }
      }
    ]
  },
  {
    level: 14,
    title: "Financial Modelling & Valuation",
    subtitle: "Professional 3-statement models, DCF, WACC, and scenario analysis",
    tier: "Professional",
    badgeColor: "#7c3aed",
    bgColor: "#f5f3ff",
    icon: "🏦",
    summary: "Integrated 3-statement financial models, CapEx forecasting, debt schedules, WACC, DCF valuation, and bond duration.",
    topics: [
      {
        id: "l14-t1",
        title: "Building an Integrated 3-Statement Financial Model",
        category: "Financial Modelling",
        duration: "7 min",
        concept: "How Institutional Equity Research Analysts Forecast Companies",
        overview: "An integrated financial model connects the Income Statement, Balance Sheet, and Cash Flow statement dynamically. Net Income flows into Retained Earnings on the Balance Sheet; CapEx flows into Property, Plant & Equipment and Depreciation; Ending Cash flows into the Balance Sheet cash line.",
        finspiraxInsight: "Financial modelling allows serious investors to forecast future free cash flows under bull, base, and bear scenarios instead of relying on simplistic trailing multiples.",
        keyPoints: [
          "Revenue drivers: Price × Volume across product segments.",
          "Working capital schedules track Accounts Receivable, Inventory, and Accounts Payable days.",
          "Debt schedules calculate interest payments and mandatory principal repayments."
        ],
        quiz: {
          question: "In an integrated financial model, where does the ending cash balance from the Cash Flow Statement flow?",
          options: ["Into the CEO's personal wallet", "Directly into the Cash line item under Current Assets on the Balance Sheet", "Into the marketing budget", "Into tax expenses"],
          answer: 1,
          explanation: "The ending cash balance calculated in the Cash Flow Statement links directly into the Cash asset line on the Balance Sheet."
        }
      },
      {
        id: "l14-t2",
        title: "DCF Valuation, WACC & Terminal Value",
        category: "Valuation Modeling",
        duration: "7 min",
        concept: "The Mathematical Foundation of Corporate Worth",
        overview: "Discounted Cash Flow (DCF) calculates the present value of all expected future Free Cash Flows to Firm (FCFF). WACC (Weighted Average Cost of Capital) represents the blended cost of equity (CAPM) and after-tax cost of debt. Terminal Value calculates the perpetual value beyond the explicit 5-10 year forecast period.",
        finspiraxInsight: "Small changes in WACC (e.g. 11% vs 13%) or terminal growth rate (3% vs 5%) cause massive swings in estimated intrinsic value. Always run sensitivity matrices.",
        keyPoints: [
          "Cost of Equity = Risk Free Rate + Beta × (Equity Risk Premium).",
          "FCFF = EBIT × (1 − Tax Rate) + Depreciation − CapEx − Change in Working Capital.",
          "Sensitivity analysis tests valuation robustness across different discount rates."
        ],
        quiz: {
          question: "What does WACC represent in a Discounted Cash Flow (DCF) valuation?",
          options: ["Worldwide Accounting Code of Conduct", "The Weighted Average Cost of Capital, representing the blended hurdle rate required by all capital providers", "The daily stock return", "The company's marketing expense"],
          answer: 1,
          explanation: "WACC is the Weighted Average Cost of Capital, reflecting the required return expected by both equity shareholders and debt providers."
        }
      }
    ]
  }
];

export const TOTAL_TOPICS_COUNT = ROADMAP_LEVELS.reduce(
  (acc, lvl) => acc + lvl.topics.length,
  0
);
