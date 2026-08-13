# D. User Flows

**Product:** Frame  
Flows use Scrum-ready steps. Each critical path maps to backlog stories in [08-mvp-backlog.md](./08-mvp-backlog.md).

---

## 1. Customer flows

### 1.1 Discover → request (Must Have)

```mermaid
flowchart TD
  A[Land on homepage] --> B[Fill search module]
  B --> C[Search results]
  C --> D{Enough signal?}
  D -->|No| E[Adjust filters]
  E --> C
  D -->|Yes| F[Open profile]
  F --> G[Review portfolio / packages / reviews]
  G --> H{Ready?}
  H -->|Save for later| I[Favorite]
  H -->|Need a question| J[Message - auth if needed]
  H -->|Book| K[Request booking]
  K --> L{Authenticated?}
  L -->|No| M[Sign up / log in and return]
  M --> K
  L -->|Yes| N[Submit request]
  N --> O[Request confirmation + conversation]
```

**Acceptance**

- Search query survives login.
- Unauthenticated users can browse everything except submit / message / save (save may prompt).
- Request form is a single page.

### 1.2 Booking request form (Must Have)

Customer selects:

1. Service (if more than one)
2. Package
3. Date
4. Start time
5. Location (text + optional structured place)
6. Duration (defaults from package; editable if package allows)
7. Additional requirements (textarea)
8. Submit → status `requested`

System creates or attaches a conversation and a system message summarising the request.

### 1.3 Customer booking lifecycle (Must Have)

```text
requested → accepted → completed → reviewed
     │
     └→ declined
     └→ cancelled (customer, before accept)   [Should Have]
```

Phase 2 adds: `accepted → deposit_due → confirmed → in_progress → delivered → completed`, plus `rescheduled`, `disputed`, `refunded`.

**MVP completion:** creative marks complete; customer is asked to confirm. If customer does not confirm in N days (default 7), auto-complete so a review can open. **N is an open decision.**

### 1.4 Review (Must Have)

Eligible when booking is `completed` and customer has not reviewed.

Dimensions (1–5):

- Overall
- Quality
- Communication
- Professionalism
- Value
- Punctuality

Written review required (min length e.g. 40 characters). Photos optional (Should Have).

Creative may reply once (Should Have). No public review without a completed booking.

### 1.5 Messaging (Must Have)

```text
Profile Message CTA or booking thread
  → conversation list
  → thread with booking card if attached
  → compose text
  → attach image / PDF (Should Have)
  → read / unread
```

### 1.6 Saved creatives (Must Have)

Heart on card and profile. List in `/studio/saved`. Unsave from list.

---

## 2. Creative flows

### 2.1 Apply → go live (Must Have)

```mermaid
flowchart TD
  A[Become a Creative] --> B[Sign up with role creative]
  B --> C[Profile draft]
  C --> D[Photo, name, location, about]
  D --> E[Portfolio minimum]
  E --> F[At least one service + package]
  F --> G[Availability]
  G --> H[Submit for review]
  H --> I[Admin verification queue]
  I --> J{Decision}
  J -->|Request changes| C
  J -->|Reject| K[Closed with reason]
  J -->|Approve| L[Status live]
  L --> M[Appears in search]
```

**Minimum to submit (recommended)**

- Display name, avatar, city, bio ≥ 120 characters
- 8 portfolio images
- 1 service, 1 package with price
- Service radius or “travel by request”
- Email verified

Admin may still require identity document (private upload) before approval — Should Have if ops wants it at launch.

### 2.2 Receive and accept (Must Have)

```text
Notification / requests inbox
  → open request with customer note, date, package snapshot
  → accept | decline (reason required on decline)
  → message customer
  → on the day: mark complete
```

Decline reasons: date conflict, outside travel, not a fit, other.

### 2.3 Portfolio management (Must Have)

- Create collection (e.g. Weddings)
- Upload images (and videos if Should Have is in)
- Reorder
- Set cover
- Caption / alt
- Publish / hide
- Assign category tags

Public profile shows published collections only.

### 2.4 Packages (Must Have)

Creative defines name, duration, price, currency, inclusions list, delivery days, optional add-on flags (drone, highlight film).

Examples are **not** defaults. Empty state shows one sample as a hint they can dismiss.

---

## 3. Admin flows

### 3.1 Verify creative (Must Have)

```text
Queue: pending_review
  → open profile preview
  → checklist: identity / portfolio / business / email / phone
  → approve (select which badges) | request changes | reject
  → audit log
```

### 3.2 Operate (Must Have / Should Have)

- Search users; disable abusive accounts
- Open any booking (read-only in MVP)
- Hide a review (Should Have)
- CRUD categories and locations
- Feature up to N creatives
- Read analytics: users, live creatives, requests, accept rate

---

## 4. Guest vs authenticated

| Action | Guest | Customer | Creative | Admin |
| --- | --- | --- | --- | --- |
| Search / view profiles | Yes | Yes | Yes | Yes |
| Save | Prompt | Yes | Yes | Yes |
| Request booking | Prompt | Yes | Yes (as customer) | No need |
| Message | Prompt | Yes | Yes | No (unless later tool) |
| Review | No | If eligible | Reply only | Moderate |
| Publish profile | No | No | Yes | Approve |
| See earnings | No | No | Phase 2 | Phase 2 |

---

## 5. Error and empty flows (Must Have)

- Search zero results: suggest removing date or widening city.
- Creative with no packages: profile visible if live, Request disabled with “Contact” only.
- Conversation with failed upload: inline error, message not lost.
- Double-submit booking: idempotent; do not create two requests.
- Declined booking: customer sees reason and “find similar” (similar = same category/city search).

---

## 6. Phase 2 payment flow (design only)

```text
accepted
  → checkout via PaymentPort (deposit or full)
  → webhook: payment_succeeded
  → confirmed
  → remaining balance (if deposit)
  → completed
  → payout via PayoutPort
```

Do not implement this flow in Phase 1. Booking UI may say “Payment will be arranged after acceptance” only if we choose that copy — **open decision**. Prefer: “The creative will confirm your date. Payments come in a later release” during private beta, or omit money language entirely.

---

## 7. Corporate flow (Not MVP)

```text
Create company → invite members → shared saved list
  → request quote / book as company
  → invoices
```

`bookings.company_id` is nullable in the MVP schema so this can attach later.
