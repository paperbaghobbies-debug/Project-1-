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

## Header and footer accessibility retest

- **Date:** 14/12/2026
- **Environment:** Automated browser checks in VS Code's Chromium-based browser with temporary Home content.
- **Keyboard:** Used Tab at 320 × 800, 375 × 667, 320 × 400 and 1440 × 900. Shift+Tab at 320 × 800 showed a white focus outline on the logo. Focused controls remained visible while tabbing through the page, including with the mobile menu open.
- **Short screens:** At 320 × 400, the open mobile header scrolls with the page rather than remaining sticky, leaving room for focused content.
- **Footer targets:** Visible footer links measured at least 44 × 44 CSS pixels at widths of 320, 375, 768, 1024 and 1440 pixels.
- **Hover contrast:** The gold navigation and footer hover text has a calculated contrast ratio of 4.81:1 against the taupe background. The normal white text has a ratio of 6.17:1.
- **JavaScript disabled:** At 320 × 800, the menu button was hidden, the navigation links remained visible, and the header scrolled with the page.
- **Status:** Pass for the checks above. Screen-reader use and social link destinations were not tested in this automated check.

### Mobile footer layout retest

- **Date:** 14/12/2026
- **Environment:** Automated checks in VS Code's Chromium-based browser at widths of 200, 280, 320, 375, 767, 768 and 1440 CSS pixels.
- **Results:** At 320–767 pixels, navigation appeared in two columns above the social links. Below 320 pixels, both groups stacked. At 768 pixels and above, the desktop layout remained in place. No horizontal overflow was detected, and the footer links measured at least 44 × 44 CSS pixels.
- **Accessibility:** At mobile and desktop widths, one footer navigation and one enquiry link were visible. Tab order followed each layout. A simulated Georgia fallback font also kept the social links on one row at 320 pixels.
- **Status:** Pass for the checks above. Screen-reader use was not tested.


![Mobile header and footer at an emulated 393 by 852](./evidence/testing/mobile-footer-layout.png)

## Home review carousel

### Visual, control and keyboard checks

- **Date:** 31/12/2026
- **Environment:** Local website in a VS Code Chromium-based browser at desktop width.
- **Steps:** Viewed the review section, selected Review 2 using its dot, pressed Right Arrow to move to Review 3, and operated the Pause control.
- **Expected result:** One centred review is visible with five stars and a client name. The active dot changes, reviews slide horizontally, keyboard navigation selects the next review, and Pause becomes Play.
- **Actual result:** The selected review and active dot changed correctly. Right Arrow moved from Review 2 to Review 3. The carousel exposed clear labels and Pause/Play state for each action.
- **Status:** Pass.

### Mobile and fallback checks

- **Date:** 31/12/2026
- **Environment:** Chromium-based browser at 375 × 812.
- **Responsive result:** There was no horizontal overflow, one review was active, and all five dot controls measured 44 × 44 CSS pixels.
- **Reduced motion:** The carousel opened in the Play state, auto-rotation did not start and the slide transition duration was 0 seconds.
- **JavaScript disabled:** All five reviews were displayed as a readable vertical list, the carousel controls were hidden and no horizontal overflow was present.
- **Accessibility structure:** Active slides were the only ones made interactive, inactive slides received `aria-hidden` and `inert`, and the live region announced manual review selection without repeatedly announcing automatic rotations.
- **Status:** Pass for the completed browser checks.
- **Outstanding:** Complete a dedicated screen-reader test and ask an unfamiliar visitor whether the section clearly communicates client confidence and the route to all reviews.

### Social media links

- **Date:** 14/12/2026
- **Result:** The project owner reported that all social media links work.
- **Status:** Pass as reported. The test method and environment were not provided.
