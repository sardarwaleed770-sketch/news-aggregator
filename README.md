# NewsAggregator

A lightweight web application for subscribing to and reading public RSS 2.0 and Atom 1.0 news feeds in a single distraction-free workspace.

## Features

- **Live Feed Aggregation**: Fetches and normalizes real-time headlines from public RSS and Atom endpoints.
- **Source Management**: Subscribe to new HTTPS feeds, inspect refresh health, and filter articles by publisher.
- **Bookmarks & Private Tags**: Save stories for later and organize them with custom personal tags.
- **Host Allowlist Administration**: Manage approved feed domains, inspect ingestion failures, and review system logs.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:5173` in your browser.

## Default Accounts

- **Admin Portal**: `sardarwaleed770@gmail.com` / `admin1234`
- **Reader Workspace**: `user@example.com` / `user1234`
