# 📰 Protidin Shokal – Production V1 System Blueprint

## 1. Core Goals

Build a **scalable digital news platform** that supports:

* High traffic
* Fast loading
* SEO dominance
* Editorial workflow
* User accounts
* Advertising
* Analytics
* News discovery

Target: **production-grade media platform** similar to **BBC / Prothom Alo level structure**.

---

# 2. Technology Architecture

## Frontend

Use **Next.js**

Recommended setup:

* Next.js App Router
* Server Components
* SSR + ISR
* Edge caching

Libraries:

* **React**
* **Tailwind CSS**
* **Framer Motion**
* **Axios**
* **Zod**

---

## Backend

Use **Express.js**

Responsibilities:

* authentication
* admin panel APIs
* news publishing workflow
* comments
* analytics
* notification system

---

## Database

Use **PostgreSQL**

ORM:

* **Prisma**

Why relational:

* authors ↔ articles
* tags ↔ articles
* users ↔ comments
* categories hierarchy

---

## Media Storage

Use **Cloudinary**

Stores:

* article images
* videos
* thumbnails
* author photos

---

## Caching

Use **Redis**

Used for:

* trending news
* popular articles
* homepage cache
* session store

---

## Search Engine

Recommended:

* **Elasticsearch**

For:

* instant search
* article indexing
* tag discovery

---

## Deployment

Frontend:

* **Vercel**

Backend:

* VPS / **Railway**

Database:

* managed PostgreSQL.

---

# 3. Frontend Pages (Production V1)

## Core Pages

### Homepage

Sections:

* breaking news ticker
* hero headline
* editor picks
* latest news
* category blocks
* trending news
* most read
* video news
* photo gallery
* opinion
* advertisements

---

### Article Page

URL:

```
/news/[slug]
```

Features:

* headline
* summary
* author
* publish time
* read time
* social share
* tags
* related articles
* comment section
* bookmark

---

### Category Page

Example:

```
/politics
/sports
/business
```

Features:

* filter by date
* sort by popularity
* pagination

---

### Search Page

```
/search?q=keyword
```

Features:

* instant search
* filters
* category selection

---

### Author Page

```
/author/[slug]
```

Shows:

* profile
* published articles

---

### Tag Page

```
/tag/[tag]
```

---

### Photo Gallery

```
/gallery
```

---

### Video News

```
/videos
```

---

### Archive

```
/archive/2026/03/09
```

---

### Live News

```
/live
```

For breaking events.

---

### Static Pages

* About
* Contact
* Privacy Policy
* Terms
* Advertise With Us

---

# 4. User Account Features

Similar to Prothom Alo.

### Authentication

* signup
* login
* forgot password
* email verification

Use:

* **JWT**

---

### User Dashboard

```
/dashboard
```

Sections:

* saved articles
* comment history
* reading history
* notification settings
* newsletter preferences

---

### Article Interaction

Users can:

* comment
* like comments
* bookmark articles
* follow topics

---

# 5. Admin Panel Modules

Admin panel is **the most critical system**.

---

## Dashboard

Shows:

* total articles
* daily traffic
* trending articles
* new comments
* publishing statistics

---

## News Management

CRUD operations.

Fields:

```
title
slug
summary
content
category
tags
author
cover image
video embed
publish date
status
breaking toggle
featured toggle
```

Statuses:

```
draft
review
published
scheduled
```

---

## Category Management

Features:

* create
* update
* nested categories

Example:

```
News
 ├ Politics
 ├ Economy
 ├ International
```

---

## Tags Management

CRUD.

---

## Author Management

Fields:

```
name
bio
image
social links
```

---

## Comment Moderation

Actions:

* approve
* reject
* delete
* block user

---

## Media Library

Cloudinary integration.

---

## Advertisement Manager

Ad placements:

```
header banner
sidebar
article middle
footer
```

---

## Breaking News Manager

Admin can create ticker items.

---

## Newsletter Manager

* send broadcast
* subscriber list

---

## Push Notifications

Send breaking alerts.

---

# 6. API Structure (Express)

Example REST structure.

### Auth

```
POST /api/auth/register
POST /api/auth/login
POST /api/auth/logout
POST /api/auth/refresh
```

---

### Articles

```
GET /api/articles
GET /api/articles/:slug
POST /api/articles
PUT /api/articles/:id
DELETE /api/articles/:id
```

---

### Categories

```
GET /api/categories
POST /api/categories
```

---

### Comments

```
POST /api/comments
GET /api/comments/:articleId
DELETE /api/comments/:id
```

---

### Search

```
GET /api/search?q=keyword
```

---

### Analytics

```
GET /api/analytics/trending
GET /api/analytics/popular
```

---

# 7. Database Core Tables

Main tables:

```
users
authors
articles
categories
tags
article_tags
comments
bookmarks
newsletter_subscribers
advertisements
analytics
```

---

# 8. Security Architecture

Must include:

### Authentication

* JWT
* refresh tokens

---

### Password security

Use:

* **bcrypt**

---

### API Protection

Implement:

* rate limiting
* CORS
* Helmet
* input validation

---

### Role Based Access

Roles:

```
superadmin
editor
reporter
moderator
```

---

# 9. SEO System

News portals rely heavily on SEO.

Implement:

* structured data
* meta tags
* OpenGraph
* sitemap
* RSS feed
* canonical URLs

---

# 10. Performance Optimization

### Next.js

Use:

* ISR
* SSR
* edge caching

---

### Database

Add indexes:

```
slug
category
publishedAt
views
```

---

### Image optimization

Use:

Next.js image component + Cloudinary CDN.

---

# 11. Analytics System

Track:

* page views
* reading time
* trending articles
* traffic sources

---

# 12. Extra Advanced Features

These make the platform **international standard**.

---

### AI News Summary

Automatically generate summary.

---

### Recommendation Engine

Suggest:

```
related articles
popular topics
```

---

### Trending Algorithm

Based on:

```
views
shares
comment count
time
```

---

### Newsletter

Daily news email.

---

### Push Notifications

Breaking news alerts.

---

### Multi-language

Example:

```
Bangla
English
```

---

# 13. Project Folder Structure

Frontend:

```
frontend
 ├ app
 ├ components
 ├ hooks
 ├ services
 ├ utils
```

Backend:

```
backend
 ├ controllers
 ├ routes
 ├ middleware
 ├ prisma
 ├ services
 ├ utils
```

---

# 14. Feature Count

### Frontend

Pages:

```
20+
```

Features:

```
40+
```

---

### Admin Panel

Modules:

```
12+
```

Features:

```
60+
```

---

# 15. Development Roadmap

### Phase 1

Core platform:

* authentication
* news publishing
* categories
* admin panel

---

### Phase 2

User system:

* comments
* bookmarks
* search
* tags

---

### Phase 3

Growth features:

* notifications
* analytics
* newsletter
* recommendation system

---

# 16. Performance Target

Target metrics:

Page load:

```
<2 seconds
```

Lighthouse:

```
90+
```
