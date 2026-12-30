# Traceability Matrix

Status is from the Phase 2 run on 2026-12-30 (Chromium only). See [test cases](04-manual-test-cases.md) and [bug reports](05-bug-reports.md). Automated tests (Phase 3) are in `tests/ui`; each test title starts with its test case ID, so the ID is the same in both places.

| Requirement | Pri | Test cases | Automated test file | Manual status |
|---|---|---|---|---|
| FR-01 Valid login | H | TC-LOGIN-01, 02 | `login.spec.ts` | Passed |
| FR-02 Locked-out user | H | TC-LOGIN-03 | `login.spec.ts` | Passed |
| FR-03 Access control | H | TC-LOGIN-04 | `login.spec.ts` | Passed |
| FR-04 Logout | H | TC-LOGIN-05 | `login.spec.ts` | Passed |
| VR-01 Username required | H | TC-LOGIN-06 | `login.spec.ts` | Passed |
| VR-02 Password required | H | TC-LOGIN-07 | `login.spec.ts` | Passed |
| VR-03 Wrong credentials | H | TC-LOGIN-08, 09, 10 | `login.spec.ts` | Passed |
| VR-04 Dismiss error | L | TC-LOGIN-11 | Manual only | Passed |
| UI-01 Password masked | H | TC-LOGIN-12 | `login.spec.ts` | Passed |
| FR-05 Product list | H | TC-PROD-01 | `products.spec.ts` | Passed |
| FR-07 Product detail | M | TC-PROD-02 | `products.spec.ts` | Passed |
| UI-03 Product images | M | TC-PROD-03 | `products.spec.ts` | Passed |
| FR-06 Sorting | M | TC-SORT-01, 02, 03, 04 | `products.spec.ts` | Passed |
| FR-08 Add to cart | H | TC-CART-01, 02 | `cart.spec.ts` | Passed |
| FR-09 Remove from cart | H | TC-CART-03, 04 | `cart.spec.ts` | Passed |
| FR-10 Cart contents | H | TC-CART-05 | `cart.spec.ts` | Passed |
| FR-11 Cart after reload | M | TC-CART-06 | `cart.spec.ts` | Passed |
| FR-12 Continue Shopping | M | TC-CART-07 | `cart.spec.ts` | Passed |
| UI-02 Empty badge | M | TC-CART-08 | `cart.spec.ts` | Passed |
| VR-05 First name required | H | TC-CHK-01 | `checkout.spec.ts` | Passed |
| VR-06 Last name required | H | TC-CHK-02 | `checkout.spec.ts` | Passed |
| VR-07 Postal code required | H | TC-CHK-03 | `checkout.spec.ts` | Passed |
| FR-13 Totals and tax | H | TC-CHK-04, 05 | `checkout.spec.ts` | Passed |
| FR-14 Complete order | H | TC-CHK-06 | `checkout.spec.ts` | Passed |
| FR-15 Cancel checkout | M | TC-CHK-07, 08 | `checkout.spec.ts` | Passed |
| FR-16 PDF receipt | M | TC-CHK-09 | `checkout.spec.ts` (download only; text is manual) | Passed |
| FR-17 Menu | M | TC-NAV-01, 02, 03 | `navigation.spec.ts` | Passed |
| UI-04 Footer links | L | TC-NAV-04 | Manual only | Passed |
| FR-18 Lazy Load | L | TC-DYN-01 | Manual only | Passed |
| FR-19 Spinner | L | TC-DYN-02 | Manual only | Passed |
| FR-20 Slider | L | TC-DYN-03 | Manual only | Passed |
| US-01 Accessible names | M | TC-USE-01 | `navigation.spec.ts` | Passed |
| US-02 Mobile width | M | TC-USE-02 | `navigation.spec.ts` | Passed |
| US-03 Keyboard only | M | TC-USE-03 | `known-bugs.spec.ts` | **Failed** (BUG-02) |

## Suspected issues

| Observation | Test case | Bug ID | Automated test file |
|---|---|---|---|
| OBS-01 | TC-EXP-01 | BUG-03 | `known-bugs.spec.ts` |
| OBS-02 | TC-EXP-02 | BUG-04 | `known-bugs.spec.ts` |
| OBS-03 | TC-EXP-03 | None: product question | Manual only |
| OBS-04 | TC-EXP-04 | BUG-06 | Manual only |
| OBS-05 | TC-EXP-05 | BUG-01 | `known-bugs.spec.ts` |
| OBS-06 | TC-EXP-06 | BUG-07 | Manual only |
| OBS-07 | TC-EXP-07 | BUG-08 | Manual only |
| OBS-08 | TC-EXP-08 | BUG-05 | `known-bugs.spec.ts` |
| OBS-09 | TC-EXP-09 | BUG-09 | Manual only |
| OBS-10 | TC-EXP-10 | BUG-10 | Manual only |

**Coverage:** 34 of 34 requirements tested manually: 33 passed, 1 failed (US-03). 29 of 34 automated; 5 Low-priority requirements are manual only.
