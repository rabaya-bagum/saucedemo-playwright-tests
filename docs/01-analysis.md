# Phase 1: Application Analysis

- **Application:** Swag Labs, https://www.saucedemo.com/
- **Explored:** 2026-12-30, one Chromium-family browser session driven by Playwright. Firefox and WebKit not yet checked.
- **Status labels:** **Observed** = seen on the live site. **Assumption** = not verified, or our interpretation because no official specification exists.

> There is no published specification. "Requirements" below are derived from observed behaviour of `standard_user`, so they describe what the site does, not what its owner promised.

## 1. Feature inventory (Observed)

| Area | URL | Behaviour |
|---|---|---|
| Login | `/` | Username, password, Login button; lists accepted usernames and the shared password |
| Products | `/inventory.html` | 6 products with image, name, description, price, Add to cart / Remove; 4 sort options |
| Product detail | `/inventory-item.html?id=N` | One product, Add to cart / Remove, Back to products |
| Cart | `/cart.html` | Quantity (read-only), items, Remove, Continue Shopping, Checkout |
| Checkout: information | `/checkout-step-one.html` | First name, last name, postal code; Cancel, Continue |
| Checkout: overview | `/checkout-step-two.html` | Items, payment, shipping, item total, tax, total; Cancel, Finish |
| Checkout: complete | `/checkout-complete.html` | Confirmation, Back Home, Generate PDF order (downloads a PDF receipt) |
| Dynamic Catalog: Lazy Load | `/dynamic-catalog-lazy-load.html` | 8 items first, more on scroll (8, 16, 24, 28, 36 seen; upper limit unknown) |
| Dynamic Catalog: Spinner | `/dynamic-catalog-spinner.html` | Products appear after a delay (about 3.3 s including page load, one sample) |
| Dynamic Catalog: Slider | `/dynamic-catalog-slider.html` | One product at a time, advances automatically about every 2 s; 6 dots |
| Side menu | all signed-in pages | All Items, Dynamic Catalog, About (saucelabs.com), Logout, Reset App State |
| Footer | all signed-in pages | X, Facebook, LinkedIn links (new tab), copyright |

### Products
| Product | Price |
|---|---|
| Sauce Labs Backpack | $29.99 |
| Sauce Labs Bike Light | $9.99 |
| Sauce Labs Bolt T-Shirt | $15.99 |
| Sauce Labs Fleece Jacket | $49.99 |
| Sauce Labs Onesie | $7.99 |
| Test.allTheThings() T-Shirt (Red) | $15.99 |

### Main workflows
1. **Purchase:** login > products > cart > information > overview > complete > Back Home > logout
2. **Cart changes:** add or remove on products, detail, or cart page
3. **Cancel:** information page returns to cart; overview page returns to products; cart is kept
4. **Access control:** a signed-in page opened while signed out returns to login with an error

## 2. User personas (Observed)

One isolated session each, with `standard_user` as the control. These accounts look intentionally faulty (**Assumption**, from their names), so differences are reference data, not product bugs.

| User | Result |
|---|---|
| `standard_user` | All steps passed |
| `locked_out_user` | Login refused with a locked-out message |
| `problem_user` | Same image for all products; Z-A sort has no effect; only 3 of 6 products added; Remove did nothing; Backpack link opens Fleece Jacket; last name typed goes into first name, blocking checkout |
| `performance_glitch_user` | Login took about 5.1 s (control: 0.07 s); sort did not finish within 3 s; purchase completed |
| `error_user` | Z-A sort has no effect; only 3 of 6 added; Remove did nothing; last name stays empty yet checkout continues; Finish did not complete; JavaScript errors thrown |
| `visual_user` | Prices differ from the control and changed between two sessions; purchase completed |

## 3. Requirements

Priority: **H** = blocks purchase or access, **M** = important, **L** = minor.

### Functional
| ID | Requirement | Pri |
|---|---|---|
| FR-01 | Valid credentials open the products page (button or Enter key) | H |
| FR-02 | Locked-out user is refused: "Sorry, this user has been locked out." | H |
| FR-03 | Signed-in pages opened while signed out return to login with "You can only access '<page>' when you are logged in." | H |
| FR-04 | Logout returns to login and ends the session | H |
| FR-05 | Products page lists 6 products with name, description, price, image | H |
| FR-06 | Sorting works by name A-Z (default), Z-A, price low-high, high-low | M |
| FR-07 | Product link opens the matching detail page; Back returns to products | M |
| FR-08 | Adding a product increases the cart badge and changes the button to Remove | H |
| FR-09 | Removing a product (products or cart page) updates the badge and cart | H |
| FR-10 | Cart lists each added product with quantity 1, name, description, price | H |
| FR-11 | Cart survives a page reload | M |
| FR-12 | Continue Shopping returns to products with the cart kept | M |
| FR-13 | Overview item total is the sum of prices; tax is 8% rounded to cents; total is their sum | H |
| FR-14 | Finish shows "Thank you for your order!" and empties the cart | H |
| FR-15 | Cancel returns to cart (information) or products (overview), keeping the cart | M |
| FR-16 | Generate PDF order downloads a receipt matching the order | M |
| FR-17 | Menu: All Items, About, and Reset App State work; Reset empties the cart | M |
| FR-18 | Lazy Load shows more products on scroll | L |
| FR-19 | Spinner page shows products after loading | L |
| FR-20 | Slider advances automatically and by dot | L |

The 8% rate is inferred from three carts: $29.99 > $2.40, $39.98 > $3.20, $129.94 > $10.40.

### Validation
| ID | Requirement (exact message) | Pri |
|---|---|---|
| VR-01 | Empty username: "Epic sadface: Username is required" | H |
| VR-02 | Empty password: "Epic sadface: Password is required" | H |
| VR-03 | Wrong credentials, wrong case, or surrounding spaces: "Epic sadface: Username and password do not match any user in this service" | H |
| VR-04 | Login error can be dismissed | L |
| VR-05 | Empty first name: "Error: First Name is required" | H |
| VR-06 | Empty last name: "Error: Last Name is required" | H |
| VR-07 | Empty postal code: "Error: Postal Code is required" | H |

### UI
| ID | Requirement | Pri |
|---|---|---|
| UI-01 | Password is masked | H |
| UI-02 | Badge is hidden when the cart is empty | M |
| UI-03 | Each product has its own image with alt text equal to its name | M |
| UI-04 | Footer links point to the X, Facebook, and LinkedIn pages and open in a new tab | L |

### Usability
| ID | Requirement | Pri |
|---|---|---|
| US-01 | Login fields, sort, and cart link have accessible names | M |
| US-02 | Products page has no horizontal scrolling at 375 px wide | M |
| US-03 | Purchase can be completed by keyboard only (**Fails today**: see BUG-02 in Phase 2) | M |

## 4. Suspected issues to investigate in Phase 2

These were observed as `standard_user`. Whether each is a defect is **our judgement**, as there is no specification.

| ID | Observation | Why it matters |
|---|---|---|
| OBS-01 | An empty cart can be checked out, giving a $0.00 order and a thank-you page | Invalid order |
| OBS-02 | Checkout accepts only spaces in all three fields | Unusable delivery details |
| OBS-03 | Checkout accepts `123`, `@#$`, `abc!` as name and postal code | No format check |
| OBS-04 | `/checkout-complete.html` opened directly shows the thank-you message | Confirmation without an order |
| OBS-05 | `inventory-item.html?id=99` shows "ITEM NOT FOUND", price "$√-1", and can be added (badge becomes 1) | Invalid item in cart |
| OBS-06 | Reset App State clears the badge, but the product button still says Remove | Inconsistent page |
| OBS-07 | Sort choice returns to A-Z after viewing a product and going back | Lost choice |
| OBS-08 | Cart contents remain in browser storage after logout and reappear at next login | Possible exposure on shared devices; checked with the same user only |
| OBS-09 | Opening a signed-in URL directly returns HTTP 404, though the page renders | Monitoring and link checkers see failures |
| OBS-10 | Error-reporting calls to `events.backtrace.io` return 401; the URL contains the literal text `UNIVERSE` and `TOKEN` | Site error reporting appears unconfigured |
| OBS-11 | Found in Phase 3: in WebKit, clicking the menu button within a moment of adding a product was sometimes ignored (3 of 54 automated tries; 0 of 54 in Chromium). Also seen once each: a first name typed into the new checkout form was cleared (WebKit), and a Back Home click was ignored (Firefox). In Phase 6 a trace showed the menu open and then close by itself, so some "ignored" menu clicks may be this. **Cause unknown**; replaced page elements were checked in Chromium and ruled out there | Mainly a test-stability risk; whether a person could click fast enough to notice is unverified |

## 5. Risks

L = likelihood, I = impact.

| ID | Risk | L | I | Response |
|---|---|---|---|---|
| R-01 | We do not control the site; it can change or go down | M | H | Site check before the suite; keep locators in page objects; re-verify when tests fail |
| R-02 | No specification, so expected results are inferred | H | M | Label assumptions; you decide disputed cases |
| R-03 | No first-party API seen (see below) | H | M | Phase 4: confirm, then propose a separate practice-API suite |
| R-04 | Slow user, spinner, and slider cause flaky tests | M | M | Web-first assertions, no fixed waits |
| R-05 | Shared browser state leaks between tests | M | H | New browser context for every test |
| R-06 | Session cookie lasts about 10 minutes | M | M | Sign in per test, or refresh saved sign-in state each run |
| R-07 | HTTP 404 on direct URLs misleads status checks | H | L | Assert on page content, not navigation status |
| R-08 | Faulty personas mistaken for product bugs | M | M | Report bugs only when reproduced as `standard_user` |
| R-09 | Heavy automated traffic on a public site | L | M | Limit parallel workers; no load testing |
| R-10 | The project was first inside a Git repository covering the whole home folder, so private files could be committed by accident | H | H | Resolved: the project has its own repository |

**API note (preliminary):** the only background calls seen were to `events.backtrace.io` (error reporting). The cart is held in browser `localStorage` (`cart-contents`) and login in a `session-username` cookie. Phase 4 will confirm this.
