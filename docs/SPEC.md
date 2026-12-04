# QA/QC Helpdesk: Product Specification

This document describes how the QA/QC Helpdesk app **should** behave. Use it as
the test oracle: if the app behaves differently from this spec, you may have
found a bug.

> ⚠️ This app contains intentional bugs. Finding them is the challenge.

## Test Accounts

| Role | Email | Password |
|---|---|---|
| Admin | `admin@qahelpdesk.test` | `Admin@123` |
| Agent | `agent@qahelpdesk.test` | `Agent@123` |
| User | `sara@qahelpdesk.test` | `Sara@123` |
| User | `omar@qahelpdesk.test` | `Omar@123` |

Reset all data to the seeded state with `POST /api/reset`.

## Roles

- **User:** creates tickets and comments on their own tickets. Sees only their
  own tickets.
- **Agent:** sees all tickets, changes status and priority, assigns tickets and
  comments on any ticket.
- **Admin:** everything an agent can do, plus deleting tickets.

## Authentication

- Log in with email and password.
- Email matching is **case-insensitive**.
- The exact password is required. A wrong, partial or empty password returns
  `401`.
- After logout, the old token must no longer work. Requests with it return
  `401`.

## Tickets

### Creating a ticket

| Field | Rule |
|---|---|
| Title | Required. 3–100 characters after trimming whitespace. |
| Description | Optional. Max 1000 characters. |
| Priority | One of `low`, `medium`, `high`, `critical`. Default `medium`. Any other value returns `400`. |
| Category | One of `general`, `bug`, `question`, `automation`, `mentoring`. Default `general`. |

- New tickets start with status `open`.
- Every ticket has a unique ID that is never reused.

### Viewing tickets

- Users can view only their own tickets. Viewing another user's ticket returns
  `403`.
- A ticket ID that doesn't exist returns `404`.

### Ticket list

- Sorted newest first.
- 5 tickets per page. No ticket may be skipped or shown twice across pages.
- **Search** matches the title and is **case-insensitive**.
- **Status filter** returns only tickets with exactly that status.
- The "Next" button is disabled on the last page.

### Status workflow

```text
open → in_progress → resolved → closed
                         ↓
                     reopened → in_progress
```

- Only agents and admins can change status.
- Any transition not shown above returns `400`.
- `closed` is final. A closed ticket can't change status.

### SLA due date

The due date is the creation time plus:

| Priority | Due within |
|---|---|
| Critical | 2 hours |
| High | 4 hours |
| Medium | 24 hours |
| Low | 72 hours |

### Comments

- Comments can't be empty or whitespace only.
- Comments are **not allowed** on closed tickets (`400`).
- Comment text is displayed as plain text. HTML must not be rendered or
  executed.

### Deleting tickets

- Only admins can delete tickets. Everyone else gets `403`.

## Dashboard Stats

- **Total:** number of tickets visible to the current user.
- **Open:** tickets with status `open`, `in_progress` or `reopened`.
- **Critical:** open tickets with priority `critical`.

## Display

- Dates are shown as `YYYY-MM-DD HH:mm` in the user's local time.
- Ticket titles and descriptions are displayed as plain text.

## API Reference

All endpoints except login and reset need the header
`Authorization: Bearer <token>`.

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/login` | Body: `{ "email", "password" }`. Returns `{ token, user }`. |
| POST | `/api/logout` | Invalidates the current token. |
| POST | `/api/reset` | Resets all data to the seeded state. |
| GET | `/api/stats` | Dashboard numbers. |
| GET | `/api/users` | Lists agents and admins for assignment. |
| GET | `/api/tickets?search=&status=&page=` | Paginated ticket list. |
| POST | `/api/tickets` | Create a ticket. |
| GET | `/api/tickets/:id` | Get one ticket. |
| PATCH | `/api/tickets/:id` | Update `status`, `priority` or `assigneeId`. |
| DELETE | `/api/tickets/:id` | Delete a ticket. |
| POST | `/api/tickets/:id/comments` | Body: `{ "text" }`. Add a comment. |
