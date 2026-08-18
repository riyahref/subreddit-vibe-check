# Subreddit Vibe Check 📊✨

> Real-time client-side sentiment analysis and mood dashboard for Reddit communities.

**Subreddit Vibe Check** is a single-page web app built with React that fetches the top 50 "Hot" posts from any public subreddit, analyzes the sentiment of their titles client-side, and visualizes the overall community mood using interactive charts and statistics.

---

## 🚀 Features

- 🔍 **Subreddit Input & Validation**: Type any public subreddit name (with or without `r/` prefix) or click popular quick-preset chips (`r/technology`, `r/reactjs`, `r/stocks`, `r/gaming`, etc.).
- ⚡ **Serverless Reddit API Integration**: Data is fetched via a lightweight Vercel serverless function (`/api/reddit`) that proxies Reddit's public endpoint server-side, avoiding browser CORS restrictions while attaching a descriptive User-Agent header. No API keys or OAuth secrets required.
- 🧠 **Client-Side Sentiment NLP**: Runs AFINN-165 sentiment scoring on post titles locally in the browser with zero backend latency.
- 📈 **Interactive Visual Dashboard**:
  - **Summary Card**: Grand community vibe classification (e.g. _Overwhelmingly Positive_, _Mostly Positive_, _Mixed_, _Mostly Negative_), 0–100 Vibe Index gauge, positive/neutral/negative percentage split.
  - **Top/Bottom Highlights**: Highlights the most positive and most negative posts.
  - **Distribution Charts**: Recharts-powered Donut Chart & Score Spectrum Bar Chart.
  - **Post List**: Displays rank, title, sentiment badge (positive/neutral/negative with score), upvotes, comment count, post age, and direct link to Reddit.
  - **Search & Sort**: Filter post titles in real time and sort by Hot Order, Highest Sentiment, Lowest Sentiment, Most Upvotes, or Most Comments.
- 🛡️ **Comprehensive Error Handling**: Graceful error cards with actionable tips for 404 (Not Found), 403 (Private/Banned), 429 (Rate Limited), and Network failures.

---

## 🛠️ Tech Stack & Libraries Used

| Technology / Library                       | Purpose & Rationale                                                                                               |
| :----------------------------------------- | :---------------------------------------------------------------------------------------------------------------- |
| **React (v19)**                            | UI framework for building fast, declarative, reusable components.                                                 |
| **Vite**                                   | Lightning-fast build tool and local dev server.                                                                   |
| **Serverless Function (`/api/reddit.js`)** | Zero-config Vercel serverless function to proxy Reddit public endpoint server-side without browser CORS blocking. |
| **`sentiment`**                            | Well-established AFINN-165 npm package for lexicon-based client-side sentiment analysis.                          |
| **`recharts`**                             | React charting library used for clean, responsive Donut and Bar distribution charts.                              |
| **`lucide-react`**                         | Crisp, modern icons for visual metrics and UI status indicators.                                                  |
| **`canvas-confetti`**                      | Celebration micro-animation when a subreddit scores overwhelmingly positive.                                      |
| **Prettier**                               | Code formatting tool ensuring clean, consistent code style across the project.                                    |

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

   Open your browser at `http://localhost:5173`. Local dev server includes dev middleware for `/api/reddit`.

4. **Build for Production**:

   ```bash
   npm run build
   ```

5. **Format Code**:
   ```bash
   npm run format
   ```

---

## 🌐 Static / Serverless Deployment

This application uses Vercel's standard zero-configuration `api/` directory convention:

- **Vercel**: Deploy directly by linking your GitHub repository or using `vercel`. Vercel automatically detects the Vite frontend and builds the `api/reddit.js` serverless function with zero extra config required.
- No environment variables or API keys are required.

---

## 📄 License

MIT License. Designed and built with React & Vite.
