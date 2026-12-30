# Phase 2: Manual Test Cases and Results

- **Run:** 2026-12-30, Chromium 160, 1280x720 unless stated, one run
- **How:** steps were carried out by Claude through scripted browser actions, each case in a new session. **No person has run them by hand yet.**
- **Result:** 46 core cases: **45 passed, 1 failed**. 10 exploratory cases: all 10 suspected issues reproduced twice.

## Common preconditions and data
- **P0:** new browser session, login page open
- **P1:** P0, then signed in as `standard_user`, cart empty
- **P2:** P1, then Backpack added to the cart
- **P3:** P2, then cart opened and Checkout selected (information page)
- Password for every user: the one shown on the login page
- Valid checkout data: Jane / Doe / 12345

## Login
| ID | Type | Pre | Steps and data | Expected | Result |
|---|---|---|---|---|---|
| TC-LOGIN-01 | Positive | P0 | Enter `standard_user` and password; select Login | Products page opens | Pass |
| TC-LOGIN-02 | Positive | P0 | Same data; press Enter in Password | Products page opens | Pass |
| TC-LOGIN-03 | Negative | P0 | Sign in as `locked_out_user` | "Epic sadface: Sorry, this user has been locked out." | Pass |
| TC-LOGIN-04 | Negative | P0 | Open each directly: `/inventory.html`, `/cart.html`, `/checkout-step-one.html`, `/checkout-step-two.html`, `/checkout-complete.html`, `/inventory-item.html` | Login page; "You can only access '<page>' when you are logged in." | Pass |
| TC-LOGIN-05 | Positive | P1 | Menu > Logout; then open `/inventory.html` | Login page both times; access error the second time | Pass |
| TC-LOGIN-06 | Negative | P0 | Username empty, password valid; Login | "Epic sadface: Username is required" | Pass |
| TC-LOGIN-07 | Negative | P0 | `standard_user`, password empty; Login | "Epic sadface: Password is required" | Pass |
| TC-LOGIN-08 | Negative | P0 | `standard_user` / `wrong` | "Epic sadface: Username and password do not match any user in this service" | Pass |
| TC-LOGIN-09 | Negative | P0 | `STANDARD_USER`, valid password | Same message as 08 | Pass |
| TC-LOGIN-10 | Negative | P0 | `standard_user` with a space before and after | Same message as 08 | Pass |
| TC-LOGIN-11 | Positive | P0 | Submit empty form; select X on the error | Error disappears | Pass |
| TC-LOGIN-12 | UI | P0 | Look at the Password field | Input type is password (masked) | Pass |

## Products and sorting
| ID | Type | Pre | Steps and data | Expected | Result |
|---|---|---|---|---|---|
| TC-PROD-01 | Positive | P1 | Read the product list | 6 products; names and prices match the Phase 1 table; none lacks a description | Pass |
| TC-PROD-02 | Positive | P1 | Open each of the 6 products, then Back to products | Detail name and price match the list | Pass |
| TC-PROD-03 | UI | P1 | Check product images | 6 different images load; alt text equals product name | Pass |
| TC-SORT-01 | Positive | P1 | Look at the default order | Name A to Z | Pass |
| TC-SORT-02 | Positive | P1 | Choose Name (Z to A) | Names reversed | Pass |
| TC-SORT-03 | Positive | P1 | Choose Price (low to high) | 7.99, 9.99, 15.99, 15.99, 29.99, 49.99 | Pass |
| TC-SORT-04 | Positive | P1 | Choose Price (high to low) | 49.99, 29.99, 15.99, 15.99, 9.99, 7.99 | Pass |

## Cart
| ID | Type | Pre | Steps and data | Expected | Result |
|---|---|---|---|---|---|
| TC-CART-01 | Positive | P1 | Add Backpack, then Bike Light | Badge 1 then 2; Backpack button says Remove | Pass |
| TC-CART-02 | Positive | P1 | Open Backpack detail; Add to cart; open cart | Badge 1; Backpack in cart | Pass |
| TC-CART-03 | Positive | P1 | Add Backpack and Bike Light; remove Backpack on products page | Badge 1; Backpack button says Add to cart | Pass |
| TC-CART-04 | Positive | P1 | Add both; open cart; remove Bike Light | Badge 1; only Backpack left | Pass |
| TC-CART-05 | Positive | P1 | Add both; open cart | Both names, $29.99 and $9.99, quantity 1 each | Pass |
| TC-CART-06 | Positive | P2 | Reload; open cart | Badge 1; Backpack in cart | Pass |
| TC-CART-07 | Positive | P2 | Open cart; Continue Shopping | Products page; badge 1 | Pass |
| TC-CART-08 | Boundary | P1 | Check badge; add then remove Backpack | No badge before or after | Pass |

## Checkout
| ID | Type | Pre | Steps and data | Expected | Result |
|---|---|---|---|---|---|
| TC-CHK-01 | Negative | P3 | First name empty / Doe / 12345; Continue | "Error: First Name is required"; stays on page | Pass |
| TC-CHK-02 | Negative | P3 | Jane / empty / 12345; Continue | "Error: Last Name is required"; stays on page | Pass |
| TC-CHK-03 | Negative | P3 | Jane / Doe / empty; Continue | "Error: Postal Code is required"; stays on page | Pass |
| TC-CHK-04 | Positive | P3 | Valid data; Continue | Item total $29.99, tax $2.40, total $32.39 | Pass |
| TC-CHK-05 | Boundary | P1 | Add all 6; check out with valid data | Badge 6; item total $129.94, tax $10.40, total $140.34 | Pass |
| TC-CHK-06 | Positive | P1 | Buy Backpack and Bike Light; Finish; Back Home | "Thank you for your order!"; no badge; products page | Pass |
| TC-CHK-07 | Positive | P3 | Cancel | Cart page; badge 1 | Pass |
| TC-CHK-08 | Positive | P3 | Valid data; Continue; Cancel | Products page; badge 1 | Pass |
| TC-CHK-09 | Positive | P1 | Buy both products; Generate PDF order | PDF lists Jane Doe, 12345, both products, $39.98 + $3.20 = $43.18 | Pass |

## Navigation and Dynamic Catalog
| ID | Type | Pre | Steps and data | Expected | Result |
|---|---|---|---|---|---|
| TC-NAV-01 | Positive | P1 | From cart: Menu > All Items | Products page | Pass |
| TC-NAV-02 | Positive | P1 | Menu > About | saucelabs.com opens | Pass |
| TC-NAV-03 | Positive | P2 | Menu > Reset App State; open cart | No badge; cart empty | Pass |
| TC-NAV-04 | UI | P1 | Check footer link addresses | X, Facebook, LinkedIn pages, set to open in a new tab (links not followed) | Pass |
| TC-DYN-01 | Positive | P1 | Open Lazy Load; scroll to bottom | More products appear (8 to 12) | Pass |
| TC-DYN-02 | Positive | P1 | Open Spinner; wait | No products at first, then 6 | Pass |
| TC-DYN-03 | Positive | P1 | Open Slider; wait 2.6 s; select dots 1, 6, 3 | Product changes by itself and with each dot | Pass |

## Usability
| ID | Type | Pre | Steps and data | Expected | Result |
|---|---|---|---|---|---|
| TC-USE-01 | Accessibility | P0 | Check accessible names of login fields, sort, cart link | All have names | Pass |
| TC-USE-02 | Responsive | P1 | Products page at 375x667 | No horizontal scrolling | Pass |
| TC-USE-03 | Accessibility | P0 | Buy Backpack using only Tab, typing, and Enter | Order completes | **Fail**: cart link cannot be reached, BUG-02 |

## Exploratory cases (from OBS-01 to OBS-10)
Expected results here are **our judgement**, as no specification exists.

| ID | Pre | Steps and data | Sensible expectation | Actual (2 of 2) | Outcome |
|---|---|---|---|---|---|
| TC-EXP-01 | P1 | Check out an empty cart; Finish | Checkout prevented | $0.00 order completes | BUG-03 |
| TC-EXP-02 | P3 | One space in every field; Continue | Required-field error | Overview opens | BUG-04 |
| TC-EXP-03 | P3 | `123` / `@#$` / `abc!`; Continue | Unclear | Overview opens | Question for the product owner |
| TC-EXP-04 | P1 | Open `/checkout-complete.html` without ordering | No confirmation | Thank-you message | BUG-06 |
| TC-EXP-05 | P1 | Open `/inventory-item.html?id=99`; Add to cart; open cart | Cannot be added | Badge 1, cart list empty | BUG-01 |
| TC-EXP-06 | P2 | Reset App State; look at Backpack | Add to cart | Still says Remove | BUG-07 |
| TC-EXP-07 | P1 | Sort by price high to low; open product; Back | Sort kept | Back to A-Z | BUG-08 |
| TC-EXP-08 | P2 | Logout; sign in as `visual_user` | Empty cart | Previous user's Backpack shown | BUG-05 |
| TC-EXP-09 | P1 | Open `/inventory.html` directly; check HTTP status | 200 | 404, page still renders | BUG-09 |
| TC-EXP-10 | P1 | Watch calls to `events.backtrace.io` | Accepted | 401 | BUG-10 |
