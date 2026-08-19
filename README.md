# Subreddit Vibe Check 📊✨

> Real-time client-side sentiment analysis and mood dashboard for Reddit communities.

**Subreddit Vibe Check** is a single-page web app built with React that fetches the top 50 "Hot" posts from any public subreddit, analyzes the sentiment of their titles client-side, and visualizes the overall community mood using interactive charts and statistics.

---

## 🚀 Features

- 🔍 **Subreddit Input & Validation**: Type any public subreddit name (with or without `r/` prefix) or click popular quick-preset chips (`r/technology`, `r/reactjs`, `r/stocks`, `r/gaming`, etc.).
- ⚡ **Three-Tier Resilient Data Strategy**:
  1. **Direct Client-Side Fetch**: Attempts direct browser fetch to `https://www.reddit.com/r/{subreddit}/hot.json?limit=50` with custom User-Agent, bypassing datacenter IP reputation blocks.
  2. **Serverless Proxy Endpoint**: Secondary fallback attempt via `/api/reddit` serverless proxy function.
  3. **Bundled Static Sample Dataset**: If live Reddit API access is blocked or unavailable due to Reddit's 2026 API access policy, the app gracefully falls back to a bundled sample dataset (`src/data/sampleData.json`) and displays an honest notice banner so all UI controls, charts, and sentiment features remain 100% functional.
- 🧠 **Client-Side Sentiment NLP**: Runs AFINN-165 sentiment scoring on post titles locally in the browser with zero backend latency.
- 📈 **Interactive Visual Dashboard**:
  - **Summary Card**: Grand community vibe classification (e.g. _Overwhelmingly Positive_, _Mostly Positive_, _Mixed_, _Mostly Negative_), 0–100 Vibe Index gauge, positive/neutral/negative percentage split.
  - **Top/Bottom Highlights**: Highlights the most positive and most negative posts.
  - **Distribution Charts**: Recharts-powered Donut Chart & Score Spectrum Bar Chart.
  - **Post List**: Displays rank, title, sentiment badge (positive/neutral/negative with score), upvotes, comment count, post age, and direct link to Reddit.
  - **Search & Sort**: Filter post titles in real time and sort by Hot Order, Highest Sentiment, Lowest Sentiment, Most Upvotes, or Most Comments.
- 🛡️ **Comprehensive Error Handling & Graceful Fallbacks**: Clear notification banners and error states for 404 (Not Found), 403 (Private/Banned), 429 (Rate Limited), and API policy blocks.

---

## 🛠️ Tech Stack & Libraries Used

| Technology / Library           | Purpose & Rationale                                                                                                          |
| :----------------------------- | :--------------------------------------------------------------------------------------------------------------------------- |
| **React (v19)**                | UI framework for building fast, declarative, reusable components.                                                            |
| **Vite**                       | Lightning-fast build tool and local dev server.                                                                              |
| **`src/data/sampleData.json`** | Bundled sample dataset ensuring full UI demonstration even when live Reddit API access is restricted by cloud/CORS policies. |
| **`sentiment`**                | Well-established AFINN-165 npm package for lexicon-based client-side sentiment analysis.                                     |
| **`recharts`**                 | React charting library used for clean, responsive Donut and Bar distribution charts.                                         |
| **`lucide-react`**             | Crisp, modern icons for visual metrics and UI status indicators.                                                             |
| **`canvas-confetti`**          | Celebration micro-animation when a subreddit scores overwhelmingly positive.                                                 |
| **Prettier**                   | Code formatting tool ensuring clean, consistent code style across the project.                                               |

---

## 🏃 Local Development

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation & Running

1. **Clone or navigate to project directory**:

   ```bash
   cd subreddit-vibe-check
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Start dev server**:

   ```bash
   npm run dev
   ```

   Open your browser at `http://localhost:5173`.

4. **Build for Production**:

   ```bash
   npm run build
   ```

5. **Format Code**:
   ```bash
   npm run format
   ```

---

## 🌐 Deployment & Reddit API Policy Context

Reddit enforces strict anti-bot and datacenter IP restrictions on unauthenticated JSON endpoints as of 2026. This app implements a transparent client-side fallback strategy:

- When hosted locally or accessed from standard residential browsers, direct client-side requests fetch live data.
- When accessed from cloud hosting environments or blocked IPs, the app automatically switches to bundled sample data and alerts the user with an onboard banner.
- No environment variables or API keys are required for full app demonstration.

---

## 💡 Challenges & Evolution

During development, data fetching strategies evolved to address changes in Reddit's platform infrastructure:

1. **Unauthenticated Public Endpoints**: Direct datacenter IP calls from cloud environments (e.g. Vercel) encounter Reddit anti-bot 403 responses.
2. **Third-Party CORS Proxies**: External CORS proxies (`allorigins.win`, `corsproxy.io`) are frequently blocked or rate-limited for server-side usage.
3. **Resilient Fallback**: The app implements a three-tier pipeline (Direct Browser Fetch → Serverless Function → Bundled Sample Dataset) to guarantee that all UI features, charts, and sentiment analysis tools remain fully functional and interactive under all network conditions.

---

## 📄 License

MIT License. Designed and built with React & Vite.
