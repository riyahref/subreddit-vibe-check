# Subreddit Vibe Check — Product & Technical Requirements Document

## 1. Overview

**Product name:** Subreddit Vibe Check
**Type:** Single-page web dashboard
**Goal:** Let a user pick any public subreddit, pull its current top 50 "Hot" posts, run sentiment analysis on the post titles, and visualize the overall mood of that subreddit right now.

**One-line pitch:** Type a subreddit, see its vibe.

---

## 2. Problem Statement

Reddit doesn't surface an aggregate "mood" signal for a subreddit. A user has to scroll and read titles manually to get a feel for whether a community is currently upbeat, neutral, or negative. This tool automates that read.

---

## 3. Goals / Non-Goals

**Goals**
- Fetch live "Hot" post data for any public subreddit, no login required.
- Run sentiment scoring on the 50 post titles client-side.
- Present a clear, digestible summary (aggregate score + per-post breakdown).
- Fast, single-page, no backend required.

**Non-goals**
- No comment-level analysis (titles only, v1).
- No user auth, no saved history, no multi-subreddit comparison (v1).
- No server-side processing — everything runs in the browser.

---

## 4. Users & Use Case

Primary user: someone curious about the current tone of a subreddit (e.g. checking if r/stocks is panicking today, or if r/formula1 is happy after a race). Single-session, no accounts.

---

## 5. Functional Requirements

### 5.1 Subreddit Input
- Text input field, defaults to a placeholder example (e.g. `technology`).
- User types a subreddit name (without `r/`) and submits (Enter key or button).
- Basic client-side validation: non-empty, alphanumeric + underscores only.
- Loading state while fetching.
- Graceful error state for: subreddit doesn't exist, subreddit is private/banned, network failure, rate limit hit.

### 5.2 Data Fetching
- Source: Reddit's public JSON endpoint — `https://www.reddit.com/r/{subreddit}/hot.json?limit=50`
- No authentication required for this endpoint; must send a descriptive `User-Agent` header, as Reddit rejects default/empty user agents.
- Extract from each post: `title`, `score`, `num_comments`, `permalink`, `created_utc`.
- Handle subreddits that return fewer than 50 posts without erroring.

### 5.3 Sentiment Analysis
- Run entirely client-side, per post title.
- Library: a small, dependency-light sentiment library (e.g. `sentiment` npm package, or `vader-sentiment` for a lexicon-based approach). Either is acceptable; pick one and be consistent.
- Per-title output: a numeric score (positive / negative / neutral) and a normalized comparative score.
- Aggregate output across all 50 titles:
  - Overall average sentiment score
  - Distribution: % positive / % neutral / % negative
  - Most positive and most negative post (title + link)

### 5.4 Dashboard Display
- Header: subreddit name + timestamp of fetch.
- Summary card: overall vibe (e.g. "Mostly Positive", "Mixed", "Mostly Negative") derived from the aggregate score, plus the positive/neutral/negative split.
- Chart: simple bar or donut showing the positive/neutral/negative distribution.
- List view: all 50 posts, each showing title, score badge (color-coded by sentiment), upvotes, comment count, and a link out to the post.
- Sortable/filterable by sentiment (optional stretch, not required for v1).

### 5.5 States to Handle
- Empty state (nothing searched yet)
- Loading state
- Error state (bad subreddit name, API failure, rate-limited)
- Populated state (normal result)

---

## 6. Technical Requirements

### 6.1 Stack
- Frontend framework: developer's choice (React recommended for component reuse, but plain JS/HTML is acceptable).
- No backend/server component required — this is a fully static, client-side app.
- Sentiment library: any well-established npm package; avoid building a custom sentiment model from scratch.
- Charting: any lightweight chart library (e.g. Chart.js, Recharts) or hand-rolled SVG if framework-free.

### 6.2 API Integration
- Endpoint: `GET https://www.reddit.com/r/{subreddit}/hot.json?limit=50`
- Required header: `User-Agent: <descriptive string>`
- Handle HTTP errors explicitly: 404 (subreddit not found), 403 (private/banned), 429 (rate limited).
- No API key or OAuth needed for this read-only public endpoint.

### 6.3 Performance
- Single fetch per search, no polling.
- Sentiment analysis on 50 short strings is trivial computationally — should run in well under 100ms client-side; no need for web workers.

### 6.4 Deployment
- Should be deployable as a static site (Vercel, Netlify, GitHub Pages, or similar).
- No environment secrets required, since no API key is used.

---

## 7. Code Quality Requirements

This is the part being evaluated most closely, so it matters more than feature count:

- **Clean, idiomatic code.** Sensible file/folder structure, small focused components/functions, consistent naming.
- **Minimal comments.** Code should be self-explanatory through clear naming and structure rather than narrated with comments. Reserve comments only for genuinely non-obvious logic (e.g. a sentiment-score threshold choice), not for restating what a line already says.
- **No dead code, no leftover console.logs, no commented-out blocks.**
- **Consistent formatting** — run a formatter (Prettier or equivalent) before submitting.
- **Meaningful commit history** on the repo rather than a single giant commit, if time allows.
- **A short README**: what it does, how to run it locally, what libraries were used and why.

---

## 8. Success Criteria

- Entering a valid public subreddit returns and displays 50 hot posts with sentiment scoring within a few seconds.
- Aggregate vibe summary is directionally sensible (a subreddit full of celebratory titles reads positive, a subreddit full of complaints reads negative).
- App doesn't crash on invalid/private/nonexistent subreddits — shows a clear error instead.
- Code is readable by someone unfamiliar with the project within a few minutes of skimming.

---

## 9. Out of Scope / Future Ideas (not required for submission)

- Comparing two subreddits side by side.
- Historical trend tracking (vibe over time).
- Comment-level sentiment, not just titles.
- Login-based personalization.
