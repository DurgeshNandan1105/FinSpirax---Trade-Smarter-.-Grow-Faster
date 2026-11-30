// Comprehensive Curriculum: From Absolute Beginner to Advanced Market & Investing Concepts
// 100% Finspirax Branded!

export const TRACKS = [
  {
    id: "investing",
    label: "Investing",
    color: "#ff6b81",
    bgColor: "#ffe4e6",
    borderColor: "#fecdd3",
    description: "Stock markets, long-term wealth, and compounding with Finspirax",
  },
  {
    id: "finspirax_tools",
    label: "Finspirax Pro Tools",
    color: "#0ea5e9",
    bgColor: "#e0f2fe",
    borderColor: "#bae6fd",
    description: "Finspirax orders (CNC, MIS, GTT), Coin mutual funds, and charges",
  },
  {
    id: "fixed_income",
    label: "Fixed Income",
    color: "#3b82f6",
    bgColor: "#dbeafe",
    borderColor: "#bfdbfe",
    description: "Bonds, T-Bills, FDs, and Sovereign Gold Bonds (SGBs)",
  },
  {
    id: "economics",
    label: "Economics",
    color: "#10b981",
    bgColor: "#dcfce7",
    borderColor: "#bbf7d0",
    description: "Inflation, interest rates, GDP, and macroeconomic cycles",
  },
  {
    id: "personal_finance",
    label: "Personal Finance",
    color: "#f59e0b",
    bgColor: "#ffedd5",
    borderColor: "#fed7aa",
    description: "Emergency funds, budgeting, index funds, and tax planning",
  },
  {
    id: "trading",
    label: "Trading & F&O",
    color: "#8b5cf6",
    bgColor: "#f3e8ff",
    borderColor: "#ddd6fe",
    description: "Candlesticks, Technical Analysis, Futures, and Call/Put Options",
  },
];

export const UNITS = [
  // ================= INVESTING TRACK =================
  {
    id: "unit-1",
    title: "Start Here",
    track: "investing",
    icon: "🌱",
    subtitle: "The Foundation of Wealth",
    level: "Beginner",
    progress: 100,
    lessons: [
      {
        id: "les-1",
        title: "What is Investing & Why Do It?",
        duration: "3 min",
        xp: 30,
        bananas: 20,
        concept: "Beating Inflation & The Need to Invest",
        overview: "Keeping money in a savings account or cash under a mattress guarantees a loss of purchasing power over time due to inflation (usually 5-7% in India). Investing means deploying your capital into productive business assets that grow faster than inflation.",
        finspiraxInsight: "Finspirax operates as a modern technology-first broker, enabling you to buy shares in India's top companies with zero brokerage on long-term delivery investments.",
        keyPoints: [
          "Inflation erodes purchasing power: ₹100 today buys what ₹50 bought 10 years ago.",
          "Investing lets your money work for you 24/7 instead of you working only for money.",
          "Equity investing has historically delivered 12-14% CAGR over 10+ year horizons in Indian markets.",
        ],
        quiz: {
          question: "If inflation is 6% and your savings account gives 3%, what is your real annual return?",
          options: ["+3% gain", "Negative 3% loss in purchasing power", "+9% gain", "Zero difference"],
          answer: 1,
          explanation: "Real Return = Nominal Return (3%) - Inflation (6%) = -3%. You lose purchasing power every year you leave money idle in savings!"
        }
      },
      {
        id: "les-2",
        title: "Power of Compounding",
        duration: "4 min",
        xp: 40,
        bananas: 25,
        concept: "The 8th Wonder of the World (Einstein's Law)",
        overview: "Compounding means earning interest on your principal PLUS earning interest on your accumulated past interest. In the initial 5 years, growth looks slow. After year 10-15, compounding snowballs exponentially.",
        finspiraxInsight: "Finspirax allows automatic monthly SIPs into Index Funds and Bluechip stocks, compounding your wealth automatically every single month without manual intervention.",
        keyPoints: [
          "Time in the market beats timing the market.",
          "Investing ₹10,000/month at 13% for 20 years results in ₹1.15 Crores (from just ₹24 Lakhs invested).",
          "Starting 5 years earlier can double your eventual retirement nest egg.",
        ],
        quiz: {
          question: "What is the biggest driver of the compounding snowball effect?",
          options: ["Checking stock prices every 5 minutes", "Time horizon and continuous reinvestment", "Borrowing maximum leverage", "Changing funds every month"],
          answer: 1,
          explanation: "Time horizon and continuous reinvestment are the twin pillars of exponential compounding!"
        }
      },
      {
        id: "les-3",
        title: "How Stock Exchanges Work",
        duration: "4 min",
        xp: 35,
        bananas: 20,
        concept: "NSE, BSE, SEBI & Clearing Corporations",
        overview: "In India, shares are traded on two major exchanges: National Stock Exchange (NSE) and Bombay Stock Exchange (BSE). SEBI is the regulatory watchdog that protects retail investors.",
        finspiraxInsight: "Finspirax acts as your technology gateway and Depository Participant (DP) registered with CDSL/NSDL to route your orders instantly to NSE and BSE.",
        keyPoints: [
          "NSE is the largest derivatives exchange in the world and home to NIFTY 50.",
          "BSE is Asia's oldest stock exchange, home to the 30-share SENSEX.",
          "SEBI regulates brokers, insider trading, margin rules, and disclosure standards.",
        ],
        quiz: {
          question: "Which government regulator protects retail stock investors in India?",
          options: ["RBI", "SEBI", "IRDAI", "PFRDA"],
          answer: 1,
          explanation: "SEBI (Securities and Exchange Board of India) is the statutory regulatory body governing securities markets."
        }
      }
    ]
  },
  {
    id: "unit-2",
    title: "Investing Basics",
    track: "investing",
    icon: "💡",
    subtitle: "Demat, Orders & Assets",
    level: "Beginner",
    progress: 65,
    lessons: [
      {
        id: "les-4",
        title: "Demat vs Trading Account",
        duration: "3 min",
        xp: 30,
        bananas: 20,
        concept: "Where Your Money & Shares Actually Live",
        overview: "To invest in Indian markets, you need three connected accounts: Bank Account (where cash funds reside), Trading Account (used on Finspirax to execute buy/sell orders), and Demat Account (electronic locker at CDSL/NSDL holding your securities).",
        finspiraxInsight: "Finspirax holds depository participant membership with CDSL, linking your bank seamlessly via UPI/IMPS and safely crediting shares to your Demat in T+1 day.",
        keyPoints: [
          "Even if any broker shuts down, your shares are 100% safe inside CDSL/NSDL in your legal name.",
          "Trading account executes transactions; Demat account stores securities in electronic dematerialized form.",
          "Indian markets operate on a T+1 settlement cycle (buy on Monday, shares enter Demat on Tuesday).",
        ],
        quiz: {
          question: "Where are your shares actually stored when you buy on Finspirax?",
          options: ["On the broker's personal computer", "In government-regulated depositories (CDSL / NSDL)", "Printed as physical paper in your bank locker", "On social media"],
          answer: 1,
          explanation: "Shares are stored electronically in Central Depository Services Ltd (CDSL) or National Securities Depository Ltd (NSDL) linked to your PAN."
        }
      },
      {
        id: "les-5",
        title: "Equity Delivery (CNC) vs Intraday (MIS)",
        duration: "5 min",
        xp: 45,
        bananas: 30,
        concept: "The Two Core Trading Modes in Finspirax",
        overview: "CNC (Cash 'N' Carry) means you pay 100% upfront and hold shares for days, months, or decades. MIS (Margin Intraday Square-off) means you buy with leverage (up to 5x) and MUST sell before 3:15 PM today.",
        finspiraxInsight: "Finspirax offers ₹0 Brokerage on CNC Equity Delivery! For MIS Intraday trades, a flat fee of ₹20 or 0.03% applies.",
        keyPoints: [
          "CNC = Cash N Carry (Long-term Delivery, Zero Brokerage, No Auto Square-off).",
          "MIS = Margin Intraday Square-off (Requires less margin, but auto squared off before market close).",
          "Intraday trading carries high risk: 9 out of 10 retail intraday traders incur net losses according to SEBI study.",
        ],
        quiz: {
          question: "Which product code should you select in Finspirax if you want to hold shares for 5 years?",
          options: ["MIS", "CNC (Cash 'N' Carry)", "CO", "BO"],
          answer: 1,
          explanation: "CNC (Cash 'N' Carry) is the delivery product code for holding equity shares long term without forced daily square-offs."
        }
      },
      {
        id: "les-6",
        title: "All Brokerage & Hidden Charges Explained",
        duration: "4 min",
        xp: 40,
        bananas: 25,
        concept: "STT, Exchange Fees, GST, Stamp Duty & DP Charges",
        overview: "When trading, the broker fee is only one part. The government and exchanges charge statutory levies: STT (Securities Transaction Tax), Exchange Turnover Fees, Stamp Duty (0.015% on buy), GST (18% on brokerage+turnover), and DP charges (₹13.50+GST on sell delivery).",
        finspiraxInsight: "Finspirax gives you complete fee transparency: ₹0 on delivery, flat ₹20 on F&O and Intraday, with an interactive brokerage calculator built directly into your terminal.",
        keyPoints: [
          "Brokerage: ₹0 on Delivery (CNC) on Finspirax.",
          "STT: 0.1% on equity delivery buy and sell; 0.025% on intraday equity sell.",
          "DP Charges: Charged by Depository when you sell shares from Demat (~₹15.93 per company per day).",
        ],
        quiz: {
          question: "When are DP (Depository Participant) charges deducted?",
          options: ["Every time you open the app", "Only when you sell shares from your Demat account", "Every time you deposit money via UPI", "When you buy gold on Diwali"],
          answer: 1,
          explanation: "DP charges are levied by CDSL/NSDL when shares are debited (sold) from your Demat account, regardless of quantity!"
        }
      }
    ]
  },
  {
    id: "unit-4",
    title: "Investing Strategies",
    track: "investing",
    icon: "😎",
    subtitle: "Fundamental Analysis & Moats",
    level: "Intermediate",
    progress: 15,
    lessons: [
      {
        id: "les-10",
        title: "Valuation Ratios: P/E, P/B, ROE & ROCE",
        duration: "6 min",
        xp: 50,
        bananas: 35,
        concept: "Judging if a Business is Cheap or Expensive",
        overview: "Never buy a stock just because its share price is ₹50 or avoid one because it is ₹3,000. Price per share tells you nothing about valuation. Price-to-Earnings (P/E) tells you how many rupees you pay for ₹1 of company earnings.",
        finspiraxInsight: "Finspirax provides built-in fundamental screening tools to show you historical P/E, Sector P/E, and Return on Capital Employed (ROCE) at a glance.",
        keyPoints: [
          "P/E Ratio = Market Price / Earnings Per Share (EPS). Compare with peers and historical median.",
          "ROE (Return on Equity): Measures how effectively management turns shareholders' equity into profits (>15% is healthy).",
          "ROCE (Return on Capital Employed): Critical for capital-intensive firms like manufacturing and power.",
        ],
        quiz: {
          question: "Company A has a share price of ₹20 and P/E of 60. Company B has a share price of ₹2,000 and P/E of 12. Which is cheaper relative to earnings?",
          options: ["Company A because ₹20 is smaller", "Company B because you pay only ₹12 for each ₹1 of profit", "Both are identical", "Share price alone determines value"],
          answer: 1,
          explanation: "Valuation depends on P/E, not nominal share price! Company B is valued at 12x earnings while Company A demands a steep 60x multiple."
        }
      },
      {
        id: "les-11",
        title: "Economic Moats: How Businesses Win",
        duration: "5 min",
        xp: 45,
        bananas: 30,
        concept: "Warren Buffett's Competitive Advantage Framework",
        overview: "In capitalism, high-profit businesses attract intense competition. A 'Moat' is a structural barrier that protects a company's high returns on capital over decades. Examples include High Switching Costs, Network Effects, Intangible Assets (Brands/Patents), and Cost Advantages.",
        finspiraxInsight: "Finspirax itself is a great example of cost advantage and technology scale, passing savings directly to retail users.",
        keyPoints: [
          "Brand Moat: Apple, Titan, Asian Paints (pricing power).",
          "Network Effects: NSE, Visa, Mastercard (more users attract more users).",
          "Switching Costs: Oracle, SAP, Indian IT platforms (painful and costly to change providers).",
        ],
        quiz: {
          question: "Why do companies with strong economic moats outperform over long periods?",
          options: ["They never pay any government taxes", "They possess pricing power and protect profits from rivals", "They promise guaranteed 100% annual gains", "They don't have any employees"],
          answer: 1,
          explanation: "Economic moats allow great companies to sustain superior returns on capital without having their profits eaten away by competitors."
        }
      },
      {
        id: "les-12",
        title: "Dividends, Splits & Corporate Actions",
        duration: "4 min",
        xp: 40,
        bananas: 25,
        concept: "What Happens on Ex-Date & Record Date",
        overview: "When a company distributes profits, it pays cash dividends directly into your linked bank account. Stock Splits and Bonus Shares increase the number of shares in your Demat account without changing the underlying market capitalization.",
        finspiraxInsight: "Finspirax Console automatically tracks corporate actions, updating your adjusted average buy price and reporting dividend TDS for tax filing.",
        keyPoints: [
          "Record Date: The cut-off date to be registered in the company's records as a shareholder.",
          "Ex-Date: Usually 1 trading day before Record Date due to T+1 settlement. You must buy before Ex-date to qualify.",
          "Stock splits divide 1 share into multiple shares (e.g. 1:10 split drops a ₹1,000 share to ₹100, giving you 10 shares).",
        ],
        quiz: {
          question: "If a company declares a 1:1 Bonus issue and you owned 100 shares, how many shares will you own after?",
          options: ["50 shares", "100 shares", "200 shares", "10 shares"],
          answer: 2,
          explanation: "In a 1:1 bonus issue, you receive 1 free additional share for every 1 share held. Your 100 shares become 200 shares!"
        }
      }
    ]
  },

  // ================= FINSPIRAX PRO TOOLS TRACK =================
  {
    id: "unit-3",
    title: "Order Types & Kite Tools",
    track: "finspirax_tools",
    icon: "⚡",
    subtitle: "Mastering Order Execution",
    level: "Intermediate",
    progress: 30,
    lessons: [
      {
        id: "les-7",
        title: "Market, Limit & Stop-Loss (SL) Orders",
        duration: "5 min",
        xp: 45,
        bananas: 30,
        concept: "Executing with Precision on Finspirax",
        overview: "A Market Order executes immediately at the current available market price. A Limit Order executes only at your specified price or better. A Stop-Loss (SL) order remains dormant until a trigger price is hit, protecting you from catastrophic drawdowns.",
        finspiraxInsight: "Finspirax uses ultra-low latency order routing, matching your bids against the exchange order book in milliseconds.",
        keyPoints: [
          "Market Orders have execution certainty but price uncertainty (slippage).",
          "Limit Orders guarantee your maximum buy price or minimum sell price.",
          "SL-Limit order: Sets both Trigger Price (when order wakes up) and Limit Price (execution floor).",
        ],
        quiz: {
          question: "If a stock is at ₹500 and you only want to buy if it drops to ₹480, what order do you use?",
          options: ["Market Order", "Limit Order at ₹480", "Immediate IOC", "Stop-Loss Market"],
          answer: 1,
          explanation: "A Limit Buy order at ₹480 sits in the exchange order book and only fills if someone sells to you at ₹480 or cheaper."
        }
      },
      {
        id: "les-8",
        title: "GTT (Good Till Triggered) Orders",
        duration: "4 min",
        xp: 40,
        bananas: 25,
        concept: "Set & Forget for 1 Year (Finspirax Innovation)",
        overview: "Standard limit orders expire at 3:30 PM if not filled. GTT (Good Till Triggered) stays active for up to 1 full year! You can set target buy prices or automatic stop-loss + target sell orders without having to open the app every day.",
        finspiraxInsight: "Finspirax GTT engine monitors market ticks continuously on cloud servers and injects a limit order to the exchange the microsecond your trigger price is struck.",
        keyPoints: [
          "GTT orders are valid for 1 year or until triggered.",
          "OCO (One Cancels Other): Set both a profit target (e.g. +15%) and a stop-loss (e.g. -5%). If one triggers, the other is automatically cancelled.",
          "Completely free to use on Finspirax for both delivery stocks and F&O positions.",
        ],
        quiz: {
          question: "How long does a Finspirax GTT (Good Till Triggered) order remain valid?",
          options: ["Only until 3:30 PM today", "1 Year (unless triggered or cancelled)", "1 Hour", "Exactly 7 days"],
          answer: 1,
          explanation: "GTT orders remain active for up to 1 year on Finspirax cloud, allowing you to catch deep market dips without watching screens."
        }
      },
      {
        id: "les-9",
        title: "Reading Market Depth (Level 2 Data)",
        duration: "4 min",
        xp: 40,
        bananas: 25,
        concept: "The 5 Best Bids and 5 Best Asks",
        overview: "Market Depth reveals the top 5 buy orders (Bids) and top 5 sell orders (Asks) currently pending on the exchange. It displays total buy quantity vs total sell quantity, offering clues on short-term liquidity.",
        finspiraxInsight: "On the Finspirax trading pad, clicking 'Depth' reveals this real-time order ladder, showing the exact Bid-Ask spread.",
        keyPoints: [
          "Bid = What buyers are willing to pay; Ask/Offer = What sellers demand.",
          "Bid-Ask Spread is the difference between the highest bid and lowest ask.",
          "High total buy quantity does not always mean price will rise (could be spoofing/fake walls).",
        ],
        quiz: {
          question: "What is the difference between the highest Bid and lowest Ask called?",
          options: ["Brokerage", "Bid-Ask Spread", "Dividend Yield", "Beta"],
          answer: 1,
          explanation: "The Bid-Ask spread represents market liquidity. Liquid large-caps have spreads of just 5 paise, while illiquid penny stocks have wide spreads."
        }
      }
    ]
  },

  // ================= FIXED INCOME TRACK =================
  {
    id: "unit-fixed",
    title: "Bonds & Gold (SGB)",
    track: "fixed_income",
    icon: "🛡️",
    subtitle: "Capital Protection & Yields",
    level: "Beginner",
    progress: 50,
    lessons: [
      {
        id: "les-sgb",
        title: "Sovereign Gold Bonds (SGBs)",
        duration: "4 min",
        xp: 40,
        bananas: 25,
        concept: "Government Guaranteed 2.5% + Gold Price Growth",
        overview: "Issued by the Reserve Bank of India on behalf of the Government of India, SGBs are government securities denominated in grams of gold. You earn gold market capital appreciation PLUS a guaranteed 2.5% annual interest paid semi-annually.",
        finspiraxInsight: "You can buy SGBs during primary RBI tranches or trade them anytime in the secondary market directly on Finspirax at live market prices.",
        keyPoints: [
          "Zero making charges, zero storage risk, zero purity risk.",
          "2.50% per annum fixed interest credited straight to your bank account twice a year.",
          "100% Capital Gains Tax exemption if held until 8-year maturity!",
        ],
        quiz: {
          question: "What is a major tax advantage of holding Sovereign Gold Bonds (SGB) until 8-year maturity?",
          options: ["You must pay 30% tax", "Capital gains on redemption at maturity are 100% tax-free", "You pay double GST", "No benefit"],
          answer: 1,
          explanation: "Capital gains tax arising on redemption of SGB to an individual is completely exempt under Section 47 of the Income Tax Act!"
        }
      },
      {
        id: "les-bonds",
        title: "Government Bonds & Treasury Bills",
        duration: "5 min",
        xp: 45,
        bananas: 30,
        concept: "Zero Default Risk Fixed Income",
        overview: "Treasury Bills (T-Bills) and Government Securities (G-Secs) are sovereign debt instruments backed by the Government of India. They offer guaranteed coupons and protect capital during equity market drawdowns.",
        finspiraxInsight: "Finspirax allows retail investors to directly participate in primary RBI auctions with as little as ₹10,000, bringing institutional yields to individual accounts.",
        keyPoints: [
          "Sovereign backing means practically zero credit/default risk.",
          "T-Bills are short term (91, 182, 364 days) issued at a discount to face value.",
          "G-Sec yields provide the benchmark risk-free rate for the entire economy.",
        ],
        quiz: {
          question: "Who issues Treasury Bills (T-Bills) in India?",
          options: ["Private tech startups", "Reserve Bank of India on behalf of the Central Government", "Foreign commercial banks", "Municipal corporations"],
          answer: 1,
          explanation: "T-Bills are short-term debt instruments issued by the Government of India and auctioned by the RBI."
        }
      }
    ]
  },

  // ================= ECONOMICS TRACK =================
  {
    id: "unit-econ",
    title: "Economics & Markets",
    track: "economics",
    icon: "🌍",
    subtitle: "Inflation, Rates & Cycles",
    level: "Intermediate",
    progress: 40,
    lessons: [
      {
        id: "les-inflation",
        title: "Understanding Inflation & Interest Rates",
        duration: "5 min",
        xp: 45,
        bananas: 30,
        concept: "The Macroeconomic Drivers of Asset Prices",
        overview: "Inflation represents the gradual rise in prices of goods and services over time. When inflation rises above targets, central banks (like RBI) increase the Repo Rate to cool demand. Higher interest rates make borrowing expensive, which often compresses stock market valuation multiples.",
        finspiraxInsight: "Understanding macro cycles helps Finspirax investors allocate capital intelligently between equities, debt, and cash across market cycles.",
        keyPoints: [
          "Repo Rate: The rate at which RBI lends money to commercial banks.",
          "Rate cuts generally stimulate equity markets and business capital expenditure.",
          "Rate hikes increase bond yields and can trigger stock market pullbacks.",
        ],
        quiz: {
          question: "What action does the Reserve Bank of India usually take when inflation runs too high?",
          options: ["Lowers interest rates to zero", "Increases policy interest rates (Repo Rate)", "Stops all stock market trading", "Deletes bank accounts"],
          answer: 1,
          explanation: "Central banks raise interest rates to reduce money supply and temper inflationary pressures in the economy."
        }
      },
      {
        id: "les-gdp",
        title: "GDP Growth & Stock Market Earnings",
        duration: "4 min",
        xp: 40,
        bananas: 25,
        concept: "How Economic Expansion Powers Corporate Profits",
        overview: "Gross Domestic Product (GDP) is the total monetary value of all finished goods and services produced within a country. As India grows at 6-8% real GDP, corporate revenue typically expands at 12-15%, driving index gains.",
        finspiraxInsight: "Finspirax provides research and sectoral indices to help you identify which sectors (Banking, Auto, Infra) lead India's economic expansion.",
        keyPoints: [
          "Corporate earnings growth is the fundamental engine driving long-term stock prices.",
          "Stock markets act as a leading indicator, pricing economic growth 6-9 months ahead.",
          "Demographic dividends and urbanization support multi-decade compounding in India.",
        ],
        quiz: {
          question: "How do stock markets generally relate to the broader economy over long horizons?",
          options: ["Stock prices have no relation to company profits", "Stock indices reflect corporate earnings growth, which is fueled by economic GDP expansion", "Stock markets only follow lottery results", "GDP only matters for farmers"],
          answer: 1,
          explanation: "Over long periods, stock market returns track corporate profit growth, which is fueled by broad macroeconomic expansion."
        }
      }
    ]
  },

  // ================= PERSONAL FINANCE TRACK =================
  {
    id: "unit-7",
    title: "Mutual Funds & Wealth",
    track: "personal_finance",
    icon: "🪙",
    subtitle: "Direct Funds & Asset Mix",
    level: "Beginner",
    progress: 25,
    lessons: [
      {
        id: "les-17",
        title: "Direct vs Regular Mutual Funds",
        duration: "4 min",
        xp: 40,
        bananas: 25,
        concept: "Saving 1% - 1.5% Every Year for Life",
        overview: "Regular mutual funds pay ongoing commissions to distributors/agents out of your investment corpus. Direct mutual funds eliminate all distributors, passing that 1% - 1.5% difference directly to you as higher compounded returns.",
        finspiraxInsight: "Finspirax Coin offers 100% Direct Mutual Funds with ZERO commission and ZERO distributor fees, crediting units straight to your Demat account.",
        keyPoints: [
          "A 1.2% difference in expense ratio over 25 years can reduce your total wealth by over ₹35-40 Lakhs!",
          "Finspirax Coin allows SIPs starting at ₹100, flexible step-up SIPs, and instant pause/restart.",
          "ELSS (Equity Linked Savings Scheme) mutual funds offer Section 80C tax deductions with the shortest 3-year lock-in.",
        ],
        quiz: {
          question: "Why do Direct Mutual Funds yield higher returns than Regular Mutual Funds for the exact same portfolio?",
          options: ["They invest in different companies", "Direct plans have lower expense ratios because no distributor commissions are paid", "Direct plans are exempt from market volatility", "Banks double the money"],
          answer: 1,
          explanation: "Direct plans have no commissions paid to middlemen, resulting in a lower expense ratio and higher compounding NAV!"
        }
      },
      {
        id: "les-portfolio",
        title: "Building an All-Weather Portfolio",
        duration: "5 min",
        xp: 45,
        bananas: 30,
        concept: "Asset Allocation Between Equity, Debt & Gold",
        overview: "No single asset class outperforms every year. A well-constructed portfolio combines Equities (for wealth growth), Fixed Income (for capital stability), and Gold (for currency and crisis hedge).",
        finspiraxInsight: "Finspirax Console helps you visualize your asset allocation across stocks, direct mutual funds, SGBs, and liquid cash in real time.",
        keyPoints: [
          "Asset allocation determines over 85% of long-term portfolio return volatility.",
          "Rebalancing once a year locks in profits from outperformers and buys underperformers low.",
          "Keep 6 months of living expenses in an Emergency Fund before aggressive investing.",
        ],
        quiz: {
          question: "What is the primary purpose of asset allocation in personal finance?",
          options: ["To gamble on penny stocks", "To balance risk and return according to your personal financial goals and time horizon", "To buy only one company", "To eliminate all taxes completely"],
          answer: 1,
          explanation: "Asset allocation balances risk and return by spreading investments across uncorrelated asset classes."
        }
      }
    ]
  },

  // ================= TRADING & F&O TRACK =================
  {
    id: "unit-5",
    title: "Technical Analysis",
    track: "trading",
    icon: "📈",
    subtitle: "Charts, Candlesticks & Indicators",
    level: "Advanced",
    progress: 0,
    lessons: [
      {
        id: "les-13",
        title: "Candlestick Anatomy & Reversal Patterns",
        duration: "5 min",
        xp: 45,
        bananas: 30,
        concept: "Decoding the Battle between Bulls and Bears",
        overview: "A candlestick encapsulates 4 prices over any timeframe: Open, High, Low, and Close (OHLC). The body represents the distance between Open and Close. The wicks (shadows) represent price rejection and intraday extremes.",
        finspiraxInsight: "Finspirax integrates advanced TradingView charting engines with 100+ indicators, multi-chart layouts, and instant order placement directly from charts.",
        keyPoints: [
          "Hammer: Small body at the top with a long lower wick (2x body) appearing after a downtrend = Bullish reversal.",
          "Shooting Star: Small body at the bottom with a long upper shadow appearing at resistance = Bearish reversal.",
          "Bullish Engulfing: A large green candle whose body completely covers the previous red candle's body.",
        ],
        quiz: {
          question: "What does a long lower wick on a candle indicate?",
          options: ["Sellers were completely unchallenged", "Bears tried pushing price down, but aggressive buyers rejected lower prices", "The market was closed that day", "Zero volume was traded"],
          answer: 1,
          explanation: "A long lower wick shows that sellers drove price lower, but buyers stepped in aggressively to push the close back up toward the highs."
        }
      },
      {
        id: "les-14",
        title: "Support, Resistance & Risk-Reward Ratio",
        duration: "6 min",
        xp: 50,
        bananas: 35,
        concept: "The Mathematics of Consistent Trading Survival",
        overview: "Support is a price floor where buying interest is strong enough to overcome selling pressure. Resistance is a ceiling where selling overcomes buying. Professional traders only take setups with at least a 1:2 or 1:3 Risk-to-Reward ratio.",
        finspiraxInsight: "Use Finspirax Stop-Loss orders to define your maximum dollar risk BEFORE entering any trade. Never let a single trade risk more than 1-2% of your capital.",
        keyPoints: [
          "Support broken becomes new Resistance (Role Reversal principle).",
          "With a 1:2 Risk-Reward ratio, you only need to be right 40% of the time to be consistently profitable!",
          "Always calculate Position Size = (Account Capital * 1% Risk) / (Entry Price - Stop Loss Price).",
        ],
        quiz: {
          question: "If you risk ₹1,000 on a trade, what should your target profit be for a 1:2 Risk-to-Reward setup?",
          options: ["₹500", "₹1,000", "₹2,000", "₹10,000"],
          answer: 2,
          explanation: "A 1:2 risk-to-reward ratio means you aim for ₹2,000 profit for every ₹1,000 of risk accepted."
        }
      }
    ]
  },
  {
    id: "unit-6",
    title: "Futures & Options (F&O)",
    track: "trading",
    icon: "🚀",
    subtitle: "Derivatives, Hedging & Greeks",
    level: "Advanced",
    progress: 0,
    lessons: [
      {
        id: "les-15",
        title: "What are Options? Call (CE) vs Put (PE)",
        duration: "6 min",
        xp: 55,
        bananas: 40,
        concept: "Rights vs Obligations in Modern Financial Contracts",
        overview: "An Option is a derivative contract giving the buyer the RIGHT (not obligation) to buy or sell an underlying index/stock at a predetermined strike price before or on expiry. The buyer pays a Premium to the seller (Option Writer).",
        finspiraxInsight: "Finspirax provides live Option Chains with real-time Open Interest (OI) buildup, Greeks, and instant multi-leg strategy execution.",
        keyPoints: [
          "Call Option (CE): Gives you the right to BUY. You buy CE when you are BULLISH on the market.",
          "Put Option (PE): Gives you the right to SELL. You buy PE when you are BEARISH or hedging your stock portfolio.",
          "Option Buyer has limited risk (only the premium paid) but unlimited profit potential. Option Seller has limited profit (the premium received) and unlimited risk.",
        ],
        quiz: {
          question: "If you believe NIFTY will crash from 24,000 to 23,000 this week, which option should you consider buying?",
          options: ["Call Option (CE)", "Put Option (PE)", "Sell Put Option", "Buy fixed deposit"],
          answer: 1,
          explanation: "Buying a Put Option (PE) gains value as the underlying asset price drops!"
        }
      },
      {
        id: "les-16",
        title: "The Option Greeks: Theta (Time Decay)",
        duration: "5 min",
        xp: 50,
        bananas: 35,
        concept: "Why 80% of Option Buyers Lose Money",
        overview: "Options are decaying assets like melting ice cubes. Every passing hour, the time value of an option decreases even if the underlying stock price does not move. This rate of decay is called THETA.",
        finspiraxInsight: "Finspirax strategy tools help you model Theta decay, Delta sensitivity, and Implied Volatility (IV) before risking capital.",
        keyPoints: [
          "Theta is the enemy of option buyers and the friend of option sellers.",
          "Time decay accelerates rapidly in the final 48 hours before weekly expiry.",
          "Option buying requires sharp directional movement AND high speed; otherwise Theta eats all profit.",
        ],
        quiz: {
          question: "What does Theta represent in option trading?",
          options: ["Sensitivity to interest rates", "The daily rate of time decay of the option premium", "The dividend yield of the company", "Brokerage commission"],
          answer: 1,
          explanation: "Theta measures the rate at which an option's premium diminishes with the passage of time toward expiry."
        }
      }
    ]
  }
];

export const INITIAL_USER = {
  name: "Michael Scott",
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
  title: "Branch Manager of Paper & Portfolios",
  level: 6,
  xp: 840,
  xpToNextLevel: 1100,
  bananas: 840,
  gems: 6,
  streak: 1,
  completedDays: ["S"],
  currentTrack: "investing",
  currentLessonId: "les-2",
  completedLessons: ["les-1"],
};

export const DAILY_QUESTS = [
  {
    id: "q-1",
    title: "Earn 60 bananas",
    progress: 60,
    max: 60,
    rewardType: "chest",
    rewardAmount: 50,
    completed: true,
    claimed: false,
  },
  {
    id: "q-2",
    title: "Execute 1 Finspirax Order Simulation",
    progress: 1,
    max: 1,
    rewardType: "gem",
    rewardAmount: 2,
    completed: true,
    claimed: false,
  },
  {
    id: "q-3",
    title: "Complete 1 Lesson in Investing Track",
    progress: 1,
    max: 1,
    rewardType: "banana",
    rewardAmount: 30,
    completed: true,
    claimed: false,
  },
];

export const SIMULATION_STOCKS = [
  { symbol: "RELIANCE", name: "Reliance Industries Ltd", ltp: 2980.50, change: 1.45, sector: "Energy & Telecom" },
  { symbol: "TCS", name: "Tata Consultancy Services", ltp: 4120.00, change: -0.35, sector: "IT Services" },
  { symbol: "HDFCBANK", name: "HDFC Bank Ltd", ltp: 1685.20, change: 0.85, sector: "Banking & Finance" },
  { symbol: "TATAMOTORS", name: "Tata Motors Ltd", ltp: 945.75, change: 2.10, sector: "Automobile" },
  { symbol: "NIFTYBEES", name: "Nippon India Nifty 50 ETF", ltp: 268.40, change: 0.65, sector: "Index ETF" },
];

export const GLOSSARY_TERMS = [
  { term: "CNC (Cash N Carry)", category: "Order Types", def: "A product type used in Finspirax for buying equity shares for long-term holding with 100% upfront capital and zero brokerage." },
  { term: "MIS (Margin Intraday Square-off)", category: "Order Types", def: "Intraday trading product offering up to 5x leverage. Must be squared off before 3:15 PM on the same day." },
  { term: "GTT (Good Till Triggered)", category: "Finspirax Tools", def: "A set-and-forget order valid for up to 1 year that triggers a buy or sell limit order when your target price is reached." },
  { term: "Demat Account", category: "Basics", def: "Electronic depository locker where shares and securities are held safely in your name with CDSL or NSDL." },
  { term: "STT (Securities Transaction Tax)", category: "Charges", def: "Direct tax levied by the Central Government on purchase and sale of securities listed on recognized stock exchanges." },
  { term: "P/E Ratio (Price to Earnings)", category: "Fundamentals", def: "Valuation metric dividing current share price by annual earnings per share. Highlights how expensive a stock is relative to earnings." },
  { term: "Call Option (CE)", category: "Derivatives", def: "A financial contract giving the buyer the right to purchase the underlying asset at the strike price before expiry." },
  { term: "Put Option (PE)", category: "Derivatives", def: "A financial contract giving the buyer the right to sell the underlying asset at the strike price before expiry." },
  { term: "Theta Decay", category: "Derivatives", def: "The daily erosion of an option's premium caused by the passage of time as expiry approaches." },
  { term: "SGB (Sovereign Gold Bond)", category: "Fixed Income", def: "Government securities denominated in grams of gold offering gold capital gains plus 2.5% annual interest tax-free on maturity." },
  { term: "Coin by Finspirax", category: "Finspirax Tools", def: "Platform to invest directly in Zero-Commission Direct Mutual Funds and Government Securities straight to Demat." },
  { term: "Market Depth (L2)", category: "Trading", def: "A live table showing the top 5 bids (buyers) and top 5 asks (sellers) with pending order quantities on the exchange." },
];
