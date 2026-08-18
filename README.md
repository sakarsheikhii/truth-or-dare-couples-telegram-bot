# Truth or Dare & Social Gaming Engine (Telegram Bot)

[![Live Bot](https://img.shields.io/badge/Telegram-@TruthDareCouplesbot-blue?logo=telegram)](https://t.me/TruthDareCouplesbot)
[![Active Users](https://img.shields.io/badge/Active%20Users-400%2B-brightgreen)](#)
[![Infrastructure](https://img.shields.io/badge/Engine-Cloudflare%20Workers%20%7C%20D1%20%7C%20KV-orange)](#)

A high-performance, serverless social gaming platform and anonymous matchmaking engine built for Telegram, actively serving 400+ users.

---

## 🎮 Game Modes & Features

- **Anonymous Matchmaking & Ephemeral Chat:** Real-time peer-to-peer anonymous chat routing with zero-write range history purging (self-destructs conversation history on disconnect), anti-abuse rate limits, and mutual preference filtering.
- **Truth or Dare (Couples & Group Hot Seat):** Standard and spicy turn-based prompt engine with interactive callback state machines, dynamic inline voting, and star ratings.
- **Esm Famil (Categories Challenge):** Fast-paced multiplayer word association game featuring automated letter randomization, private submission bridges, duplicate detection, and automated score ranking.
- **Tic-Tac-Toe (❌⭕️):** State-persisted 2-player board game running over inline and private Telegram interfaces.
- **Monetization & Economy:** Telegram Stars in-app purchases, ticket conversion mechanics, automated daily bonus streaks, and scheduled multi-channel giveaway engines with cron triggers.
- **Hybrid Storage Layer:** Dual-tier architecture using Cloudflare D1 (SQLite) for persistent user profiles and transactional consistency alongside Cloudflare KV for sub-millisecond game state caching.

---

## 🛠️ Tech Stack & Architecture

- **Runtime:** Cloudflare Workers (V8 Serverless Edge Engine)
- **Database:** Cloudflare D1 (Distributed SQLite)
- **Caching & Ephemeral Sessions:** Cloudflare Workers KV
- **API & Protocol:** Telegram Bot API (Webhooks, Inline Queries, Business Connection Interceptors)
- **Security & Integrity:** In-memory anti-spam sliding window filters, forced sponsor verification, HMAC signature checks.

---

## 📁 Repository Structure