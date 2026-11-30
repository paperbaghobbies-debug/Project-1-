# Testing

## Sprint 1 – Mobile navigation

### Keyboard and responsive menu test

- **Date:** 30/11/2026
- **Environment:** Browser developer tools, iPhone SE emulation (375 × 667)
- **Steps:** Used Tab to reach the menu button, then used Enter and Space to operate it.
- **Expected result:** The button shows a visible focus indicator. The menu opens and closes, and the icon changes between ☰ and ×.
- **Actual result:** The menu opened and closed using the keyboard and appeared responsive at the sizes tested.
- **Status:** Pass for the checks completed.
- **Issues:** None found during this check.

The screenshot below shows the closed menu at 375 × 667:

![Closed mobile menu at iPhone SE size](./evidence/testing/mobile-menu-closed.png)

### Navigation without JavaScript

- **Date:** 30/11/2026
- **Environment:** Browser developer tools, iPhone SE emulation (375 × 667)
- **Steps:** Disabled JavaScript and refreshed the page.
- **Expected result:** Navigation links remain visible and the menu button is hidden.
- **Actual result:** The links remained visible and the menu button was hidden.
- **Status:** Pass.

### Breakpoint and resizing

- **Date:** 30/11/2026
- **Environment:** Browser developer tools, widths of 767px and 768px.
- **Steps:** Checked the header at both widths. Opened the menu at 767px, resized to 768px, then resized back and operated the menu.
- **Expected result:** The mobile menu appears at 767px; desktop links appear at 768px. The menu continues to work after resizing.
- **Actual result:** The header and menu worked as expected at both widths and after resizing.
- **Status:** Pass.

### Menu accessibility state

- **Date:** 30/11/2026
- **Environment:** Browser developer tools, mobile width.
- **Steps:** Inspected the menu button and opened and closed the menu.
- **Expected result:** `aria-expanded` is `true` when the menu is open and `false` when it is closed.
- **Actual result:** The attribute changed correctly as the menu opened and closed.
- **Status:** Pass.
