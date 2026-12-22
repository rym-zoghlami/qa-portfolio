# Sample bug reports

*Real bugs I found on **public demo applications** that are made for testing practice: [Shady Meadows B&B](https://automationintesting.online) and [Restful-booker](https://restful-booker.herokuapp.com). I tested only with data I created myself, and deleted it afterwards. The structure is the one I use with developers.*

---

## BUG-01 · A guest's email and phone can be read by anyone, without logging in

**Severity:** High · **Type:** Back-end · **OWASP:** A01 Broken Access Control
**Application:** Shady Meadows B&B, contact messages API

**Preconditions:** none. No account, no session cookie.

**Steps**
1. As a guest, send a message through the contact form (or `POST /api/message`).
2. Without logging in, call `GET /api/message/{id}` with the id of that message.

**Expected:** `401` or `403`. A guest's contact details are visible only to the hotel staff, after login.

**Actual:** `200 OK`. The response contains the guest's **name, email, phone** and the full message.

```http
GET /api/message/2            (no Cookie header)
HTTP/1.1 200 OK
{"messageid":2,"name":"[AUTO] QA probe","email":"qa.probe@example.com","phone":"01234567890", ...}
```

**Impact:** message ids appear to be small sequential numbers, so the contact details of every guest who wrote to the hotel can be collected by counting from 1. This is a personal-data leak (GDPR).
**Note:** I read only the message my own test created; I did not try other ids.
**Suggested fix:** require the admin session on `GET /api/message/{id}`, as is already done for the message list.
**Evidence / test:** automated in [bdd-security-tests](https://github.com/rym-zoghlami/bdd-security-tests), scenario *"A guest's personal data is not readable without a session"*.

---

## BUG-02 · The booking API accepts a check-out before the check-in and a negative price

**Severity:** High · **Type:** Back-end · **Category:** business rules / data integrity
**Application:** Restful-booker API

**Steps**
1. `POST /booking` with:
```json
{ "firstname": "[AUTO] QA", "lastname": "Probe", "totalprice": -500, "depositpaid": true,
  "bookingdates": { "checkin": "2027-03-10", "checkout": "2027-03-01" } }
```

**Expected:** `400 Bad Request`, with one error per rule broken: *check-out must be after check-in*, *total price must be positive*.

**Actual:** `200 OK`. The booking is created and stored exactly as sent: a stay that ends 9 days before it starts, with a price of −500.

**Impact:** every system that reads bookings (invoicing, occupancy, reports) receives impossible data. A negative price can become a refund or a credit on the invoice.
**Root cause (likely):** the API checks only that the fields exist and have the right type, not the business rules between them.
**Suggested fix:** validate on the server: `checkout > checkin`, `totalprice > 0`, dates not in the past.
**Cleanup:** the test booking was deleted with an admin token right after the check.

---

## BUG-03 · The admin session is weakly protected

**Severity:** Medium · **Type:** Back-end · **OWASP:** A05 Security Misconfiguration / A07 Authentication Failures
**Application:** Shady Meadows B&B, admin login

**Findings**
1. The session cookie is sent as `Set-Cookie: token=…; Path=/`, with no `HttpOnly`, `Secure` or `SameSite` flag. Any script running on the page can read it, and it can travel over plain HTTP.
2. Six wrong passwords in a row on the admin account return `403` each time: no lockout, no delay, no CAPTCHA.

**Expected:** `HttpOnly; Secure; SameSite=Strict` on the session cookie, and throttling or a temporary lockout after repeated failed logins.
**Impact:** together, these make the admin account easier to take over (stolen cookie or password guessing).
**Evidence / test:** cookie flags automated in [bdd-security-tests](https://github.com/rym-zoghlami/bdd-security-tests) (`authentication.feature`).
