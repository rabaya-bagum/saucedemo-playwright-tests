# Phase 2: Bug Reports

**Environment for all:** https://www.saucedemo.com/, Chromium 160, Windows 11, 2026-12-30, user `standard_user`, new session. Not yet checked in Firefox or WebKit.

> The site is a public practice site with no specification. Expected results are our judgement, and some behaviour may be intentional. These reports are for this project and have not been sent to Sauce Labs.

| ID | Title | Severity | Priority | Reproduced |
|---|---|---|---|---|
| BUG-01 | Checkout shows a blank page when the cart holds a non-existent product | Major | Medium | 3 of 3 |
| BUG-02 | Cart link cannot be reached by keyboard | Major | High | 3 of 3 |
| BUG-03 | An empty cart can be ordered | Major | High | 2 of 2 |
| BUG-04 | Checkout accepts only spaces in required fields | Major | High | 2 of 2 |
| BUG-05 | Cart is shown to the next user after logout | Major | High | 2 of 2 |
| BUG-06 | Order confirmation opens without an order | Minor | Medium | 2 of 2 |
| BUG-07 | Remove button stays after Reset App State | Minor | Medium | 2 of 2 |
| BUG-08 | Sort choice is lost after viewing a product | Minor | Low | 2 of 2 |
| BUG-09 | Direct page addresses return HTTP 404 | Minor | Low | 2 of 2 |
| BUG-10 | Error-reporting calls are rejected with 401 | Trivial | Low | 2 of 2 |

## BUG-01: Checkout shows a blank page when the cart holds a non-existent product
**Steps**
1. Sign in and open `/inventory-item.html?id=99`. The page shows "ITEM NOT FOUND" and price "$√-1".
2. Select Add to cart, open the cart, select Checkout.
3. Enter Jane / Doe / 12345 and select Continue.

**Expected:** an unknown product cannot be added.
**Actual:** the badge shows 1 but the cart lists nothing and has no Remove button. The overview page is completely blank, and still blank after a reload. The same steps with Backpack work.
**Impact:** checkout is blocked. Priority is Medium because it needs an edited or outdated address.
**Evidence:** [cart](evidence/BUG-01-cart.png), [blank overview](evidence/BUG-01.png) | **Test:** TC-EXP-05

## BUG-02: Cart link cannot be reached by keyboard
**Steps**
1. Sign in and add Backpack.
2. Press Tab through the whole products page.

**Expected:** the cart link receives focus and opens with Enter.
**Actual:** focus goes from the menu button to the sort list and never reaches the cart. The link has no `href` or `tabindex`, so it cannot take focus.
**Impact:** no keyboard route to the cart was found, so keyboard-only users cannot buy without typing the cart address. Likely fails WCAG 2.1.1 Keyboard.
**Evidence:** recorded Tab order; element is `<a class="shopping_cart_link" role="button" aria-label="Cart, 1 items">` | **Test:** TC-USE-03

## BUG-03: An empty cart can be ordered
**Steps**
1. Sign in with an empty cart, open the cart, select Checkout.
2. Enter Jane / Doe / 12345, Continue, Finish.

**Expected:** checkout is unavailable for an empty cart.
**Actual:** total is $0.00 and "Thank you for your order!" appears.
**Evidence:** [screenshot](evidence/BUG-03.png) | **Test:** TC-EXP-01

## BUG-04: Checkout accepts only spaces in required fields
**Steps**
1. Add Backpack and go to the checkout information page.
2. Type one space in each field and select Continue.

**Expected:** "Error: First Name is required".
**Actual:** the overview page opens, so an order can have no name or postal code.
**Evidence:** [screenshot](evidence/BUG-04.png) | **Test:** TC-EXP-02

## BUG-05: Cart is shown to the next user after logout
**Steps**
1. Sign in as `standard_user`, add Backpack, log out.
2. In the same browser, sign in as `visual_user` and open the cart.

**Expected:** the second user does not see the first user's cart.
**Actual:** Backpack is in the second user's cart.
**Cause (partly verified):** the cart is in browser `localStorage` under `cart-contents`, which is not tied to a user and stays after logout.
**Evidence:** [screenshot](evidence/BUG-05.png). Its misplaced Checkout button and cart icon belong to `visual_user` and are not part of this bug. | **Test:** TC-EXP-08

## BUG-06: Order confirmation opens without an order
**Steps:** sign in, then open `/checkout-complete.html`.
**Expected:** redirect to products or cart.
**Actual:** "Thank you for your order!" is shown.
**Evidence:** [screenshot](evidence/BUG-06.png) | **Test:** TC-EXP-04

## BUG-07: Remove button stays after Reset App State
**Steps:** add Backpack on the products page, then Menu > Reset App State.
**Expected:** badge clears and the button returns to Add to cart.
**Actual:** badge clears, but the button still says Remove. **Workaround:** reload the page.
**Evidence:** [screenshot](evidence/BUG-07.png) | **Test:** TC-EXP-06

## BUG-08: Sort choice is lost after viewing a product
**Steps:** sort by Price (high to low), open a product, select Back to products.
**Expected:** price order is kept.
**Actual:** order returns to Name (A to Z). **Workaround:** sort again.
**Evidence:** [screenshot](evidence/BUG-08.png) | **Test:** TC-EXP-07

## BUG-09: Direct page addresses return HTTP 404
**Steps:** sign in, open `/inventory.html` directly, check the document status in the Network tab.
**Expected:** 200.
**Actual:** 404, although the page displays normally. Seen on all direct page addresses tried in Phase 1.
**Impact:** monitoring and link checkers see failures; users do not. | **Test:** TC-EXP-09

## BUG-10: Error-reporting calls are rejected with 401
**Steps:** sign in and watch the Network tab for `events.backtrace.io`.
**Expected:** calls accepted.
**Actual:** 401. The address contains the literal text `universe=UNIVERSE&token=TOKEN`, which looks like unreplaced placeholders (**Assumption**).
**Impact:** none visible to users; site owners may miss error data. | **Test:** TC-EXP-10

## Not reported as a bug
**OBS-03:** checkout accepts `123`, `@#$`, `abc!`. Real names and postal codes vary widely by country, so strict rules could reject real customers. This is a question for a product owner. [Screenshot](evidence/OBS-03.png)
