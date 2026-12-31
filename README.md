# Hair by Lydia

## Project purpose

- Hair by Lydia is a mobile hairdresser covering Banbury and surrounding villages. The website should build trust and make it easy for visitors to enquire about Lydia's services. 
- Local people looking for a mobile hairdresser may want to see prices and reviews because they are paying for a service in a competitive market. This can help them compare options and feel confident in Lydia’s service.
- Lydia wants visitors to see her work, meet her, and find clear ways to enquire, view the gallery, and see services and prices. 
- The site should feel professional and work well on phones, tablets and desktops.

## Design approach

I used Jesse James Garrett’s five planes to help me work out the website, starting with what it needed to do and then moving on to how it would look:

- **Strategy:** Understand what Lydia wants from the website and what potential clients need.
- **Scope:** Use this information to decide which features to include, such as the gallery, reviews and enquiry form.
- **Structure:** Decide how the content should be organised into pages and how visitors will find services, prices and contact details.
- **Skeleton:** Plan the layout and navigation so the important information and enquiry links are easy to find.
- **Surface:** Choose the colours, fonts and images to match Lydia’s brand while making sure the website is easy to read.

I also used ideas from the Agile Manifesto by making changes as I received feedback, rather than sticking to my first ideas. For example, Lydia’s feedback changed some of my plans for the gallery and enquiry form. I recorded these changes and the reasons behind them in my research so I could use them when making the designs and building the website.

I adopted mobile-first design using Figma and other sources as a basis for my method. This helped me understand the importance of designing the website for smaller screens first, making sure the layout, navigation and content are easy to use on mobile devices before adapting the design for larger screens.

- [Navigating the Five Planes of UX: Structure Plane](https://medium.com/design-bootcamp/designing-delight-your-ultimate-guide-to-the-structure-plane-f8c5f273bd9b)
- [Manifesto for Agile Software Development](https://agilemanifesto.org)
- [Code Institute - User Experience Essentials](https://lms.codeinstitute.net/learner_module/show/129021?lesson_id=574949&section_id=2215212)

## Sprint plan and progress

Update each sprint’s status as work progresses. Keep planned checks separate from actual test results, and record bugs and fixes when they happen.

| Sprint | Feature and user stories | Status | Definition of complete | Test plan and actual results | Retrospective |
|---|---|---|---|---|---|
| **Sprint 0 – Planning and design** | Research and wireframes; supports US01–US09 | Done | The target audience, site purpose, user stories and page layouts are documented. Designs show clear information priority and flow, mobile and desktop layouts, accessible colour and image plans, and user-controlled interactions. | **Design check completed:** reviewed the wireframes against Lydia’s feedback and requirements. **Result:** revised the mobile Reviews layout to one column. This was a design check, not a test of a built website. | Reviewing the mobile layout helped identify and correct the Reviews grid. |
| **Sprint 1 – Shared header** | Header and navigation; US02 | In progress | The responsive header contains the logo, navigation and enquiry link. The mobile menu opens and closes, and gives clear feedback. The enquiry link points to the form when that page is available. | **Completed:** responsive, keyboard, menu state, JavaScript-disabled and contrast checks; see [testing](./testing.md). **Outstanding:** test links to pages as they are built and use a screen reader. | Responsive and keyboard checks helped improve focus visibility and prevent the open menu covering focused content. |
| **Sprint 2 – Home and About** | Homepage and About; US01 and US08 | In progress | The Home page clearly introduces Lydia and her service. Its hero slideshow has previous, next and pause controls but no call-to-action links. The About section includes Lydia’s photo, confirmed information, and links to Gallery and Enquiry. The featured reviews carousel is included on Home. | **Completed:** built the Home hero, About section and featured reviews carousel. Initial desktop, dot-control, keyboard and Pause/Play checks pass; see [testing](./testing.md). **Outstanding:** complete mobile, JavaScript-disabled, reduced-motion, screen-reader and unfamiliar-user checks, then record the final result. | Complete at sprint end. |
| **Sprint 3 – Services and prices** | Services and prices; US06 | Not started | Every listed service has a name, description and “from” price. The page explains that extra travel costs may apply and will be discussed before confirmation. | **Planned:** check the information against details approved by Lydia; check layout and links at mobile, tablet and desktop sizes; check for clipping or horizontal scrolling. **Result:** record after testing. | Complete at sprint end. |
| **Sprint 4 – Gallery** | Gallery; US04 | Not started | The gallery uses Lydia-approved photos. Use Instagram posts only if they can be displayed reliably; otherwise use the supplied photos. Images have suitable alternative text and can be updated when Lydia provides new ones. | **Planned:** check image quality, alternative text, layout at different screen sizes and gallery links. **Result:** record after testing. | Complete at sprint end. |
| **Sprint 5 – Reviews** | Reviews page and review carousel; US03 | Not started | The Reviews page contains all five reviews Lydia approved. Cards display in three columns on larger screens and one column on mobile. The featured carousel has previous, pause and next controls, links to the full Reviews page, and appears on every page except Reviews. | **Planned:** check review wording against the approved content; test card layouts and carousel controls with a keyboard and at different screen sizes; check the carousel appears on the required pages. **Result:** record after testing. | Complete at sprint end. |
| **Sprint 6 – FAQ** | Cancellation policy and FAQs; US07 | Not started | The FAQ states that cancellations with at least two days’ notice have no fee; one day’s notice has a 50% fee; same-day cancellations or not attending has a 100% fee; outstanding fees must be paid before future appointments; and a deposit may be required. | **Planned:** check each answer against Lydia-confirmed policies; check that visitors can find and read the policy on mobile, tablet and desktop. **Result:** record after testing. | Complete at sprint end. |
| **Sprint 7 – Enquiry and contact** | Enquiry form and social/contact links; US05 and US09; footer enquiry link from US02 | Not started | The form requires the visitor’s name, phone number, email, service of interest and a short description of their request. “How did you hear about Lydia?” is optional. The form does not request a home address or photo uploads at first contact. The page and footer show working, accessible contact and social links. | **Planned:** test valid and invalid form entries, required fields and success/error feedback. Check keyboard access and small-screen layout. Check the form provider’s privacy and delivery suitability before using it for real enquiries. **Result:** record after testing. | Complete at sprint end. |
| **Sprint 8 – Final testing, documentation and deployment** | Final review of US01–US09 and the whole site | Not started | The site has at least three pages or page areas, uses real project-specific content, and is deployed. The README documents the project purpose, development process, testing and deployment. No known broken internal links or commented-out code remain; any unresolved bugs are explained. | **Planned:** complete and document manual tests for functionality, usability and responsiveness; validate HTML with the W3C validator and CSS with the Jigsaw validator; check links and external-link behaviour; test that the deployed site matches the development version. Add relevant finished-site screenshots and record bugs, fixes and any remaining issues. **Result:** complete after final testing. | Review the full project: what worked, what was difficult, what you learned and what you would improve. |

### Checks to maintain throughout the sprints

- Commit each feature or fix in a small, clearly described commit.
- Keep the README’s rationale and development history current.
- Use semantic HTML, a linked external CSS file, responsive layouts and clearly commented code sections.
- Keep filenames and folders consistent; attribute code taken from external sources.
- Map completed features and test results back to their user stories and acceptance criteria.

### Initial questionnaire

- I wanted to understand Lydia's goals, existing ideas and practical needs before deciding how my skills could help.
- I asked Lydia about her business, customers, preferred styles, services and prices, and how she would like to manage the site.
- I learnt that Lydia wanted a professional site that reflects her personality and helps clients feel comfortable.
- Lydia wanted to discuss clients' needs before confirming an appointment, so I considered a contact form to start that conversation.
- Lydia wanted visitors to see her work and learn about her, so I considered a hero slideshow and an About section.
- I began researching colours, styles and whether an Instagram API could be practical for Lydia's gallery.
- [Read Lydia’s questionnaire](./docs/questionaire-hbl.md)

### Research and early ideas

- I sat with Lydia, and she chose three competitors. We went through each website together, and Lydia shared her initial thoughts and feedback on what she liked and disliked
- I evaluated all three websites against six criteria and recorded my findings. I also checked their colour contrast and accessibility using Lighthouse and browser developer tools. These findings, together with Lydia’s feedback, will help inform my design decisions and guide further research into specific features.
- This research helped me decide to include an enquiry form, real client photos and a review carousel, as these matched Lydia's needs and the strengths I found on competitor sites. It also highlighted the importance of accessibility.

- [Read my competitor research](./docs/competitor-research.md)

Based on Lydia's feedback and my competitor research, I identified some early features and design decisions that need further research. This document shows that research, along with my findings and takeaways.

```text
┌──────────────────────────────┐       ┌──────────────────────────────┐
│  Lydia's questionnaire and   │       │  Competitor website research │
│           feedback           │       │                              │
└──────────────┬───────────────┘       └──────────────┬───────────────┘
               │                                      │
               └──────────────────┬───────────────────┘
                                  ▼
               ┌─────────────────────────────────────┐
               │        Develop User Stories         │
               └──────────────────┬──────────────────┘
                                  ▼
               ┌─────────────────────────────────────┐
               │    Define Initial Website Features   │
               │   (User Stories + Discovery Inputs) │
               └──────────────────┬──────────────────┘
                                  │
  ┌───────────┬───────────┬───────┴───────┬───────────┬───────────┬───────────┐
  ▼           ▼           ▼               ▼           ▼           ▼           ▼
┌─────────┐ ┌─────────┐ ┌─────────┐   ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐
│Homepage │ │Services │ │  Photo  │   │ Reviews │ │  FAQs   │ │Contact &│ │Instagram│
│ & About │ │& Pricing│ │ Gallery │   │Carousel │ │ Section │ │ Enquiry │ │   API   │
│Combined │ │         │ │         │   │         │ │(Stand.) │ │         │ │Research │
└─────────┘ └─────────┘ └─────────┘   └─────────┘ └─────────┘ └─────────┘ └─────────┘
```
- [Read my feature research](./docs/feature-research.md)

### Follow-up feedback

 After reviewing the competitors with Lydia, I asked her a second round of questions to confirm the early ideas I had from the questionnaire and the research. I wanted to check these with her before making design decisions.
 Her answers clarified several things:
  - She prefers separate pages rather than one long page.
  - She wants a hero slideshow of selected work, with "make an enquiry" as the first action visitors are encouraged to take.
  - She would like recent Instagram posts in the gallery if this proves practical, but a gallery updated with photos she provides is also acceptable.
  - Lydia initially asked for the enquiry form to include the client’s address and require a phone number. After considering privacy, I decided not to collect home addresses through the initial form. Lydia confirmed that clients can provide sensitive details later by email, after first contact. 
   - She wants an automatic acknowledgement after an enquiry.
  - She is happy with a review carousel, plus a separate page for all reviews. She has given permission to publish five selected reviews.
  - She would like "from" prices shown, but not service durations, and a note that extra travel costs may apply.
  - She would rather send updates to someone else than update the site herself.
  - Her answers also changed my plans. The Instagram API is now an optional feature that needs research, with a gallery I update as the fallback. Her preference not to update the site herself means I should keep updating content simple. Lydia also liked the proposed colour palette, which I will use as my starting point for design.

- [Read Lydia's follow-up feedback](./docs/lydia-feedback.md)

## User stories

- **US01 – Homepage:** As a new visitor, I want to see Lydia's work, learn about her and find her services, gallery and enquiry page, so I can decide if her services are right for me and get in touch.
- **US02 – Enquiry call to action:** As a potential customer, I want an enquiry link on every page, so I can easily get in touch.
- **US03 – Reviews:** As a potential customer, I want to read genuine client reviews, so I can build trust in Lydia's services.
- **US04 – Gallery:** As a potential customer, I want to view examples of Lydia's work, so I can see the quality of her styling and colouring.
- **US05 – Enquiry form:** As a potential customer, I want to ask about services or get advice, so Lydia can understand what I am looking for before confirming an appointment.
- **US06 – Services and prices:** As a visitor, I want to easily find the services and prices, so I can see what Lydia offers and how much it costs.
- **US07 – Cancellation policy:** As a visitor, I want to understand the cancellation terms and deposits, so I know the booking conditions before enquiring.
- **US08 – Training:** As a potential customer, I want to learn about Lydia's training and experience, so I can feel confident in her services.
- **US09 – Social media and contact:** As a visitor, I want to find Lydia's social media and contact links, so I can easily get in touch.

## Acceptance criteria

The following checks are for the user stories documented so far. They are planned checks and will be marked as completed once they have been tested on the built website. 

### US01 – Homepage
- The homepage clearly introduces Lydia and her mobile hairdressing business.
- The hero slideshow displays selected photos of Lydia's hair work.
- The slideshow rotates slowly so visitors have time to view each image.
- Visitors can pause the slideshow and use controls to move forwards and backwards through the images.
- The slideshow controls work on mobile, tablet and desktop.
- The hero presents Lydia's work without call-to-action links.
- An About Lydia section includes a photo of Lydia and an introduction about her.
- The About Lydia section includes information about her skills and training.
- The About Lydia section includes links to the Gallery and Enquiry pages.
- Visitors can reach the Enquiry page using the header enquiry link, inside the menu on mobile.
- A featured reviews carousel appears on the homepage.
- The reviews carousel is clickable and takes visitors to the full Reviews page.
- The homepage layout works on mobile, tablet and desktop without content being cut off or causing horizontal scrolling.
- Images resize correctly and remain clear on different screen sizes.
### US02 – Enquiry call to action
- A clear **“Make an enquiry”** link is included in the header on every page: visible on desktop and inside the mobile menu.
- An enquiry link is also included in the footer on every page.
- All enquiry links take visitors to the enquiry form.
- Links and buttons are easy to see and tap on mobile devices.
- Visitors can reach the links using the Tab key.
- A visible focus style shows which link or button is selected.
- Pressing Enter activates the selected link and takes the visitor to the correct page.
- Keyboard navigation follows a sensible order and does not get stuck.
### US03 – Reviews
- Genuine reviews supplied by Lydia are displayed on the Reviews page.
- All five reviews provided by Lydia are included, with the option to add more in the future.
- Reviews are displayed in separate cards, arranged in rows of three on larger screens.
- The layout adjusts to fit smaller screens without cutting off content or causing horizontal scrolling.
- A featured reviews carousel appears on every page except the Reviews page.
- The reviews carousel rotates slowly and includes controls to pause, move forwards and move backwards.
- Clicking the reviews carousel takes visitors to the full Reviews page.
- Review text is clear and easy to read on different screen sizes.
### US04 – Gallery
- The gallery displays examples of Lydia's hair styling and colouring work.
- Recent Instagram posts are used if they can be displayed reliably on the website.
- If using Instagram posts is not practical, the gallery uses photos supplied by Lydia.
- The gallery can be updated with new photos as Lydia provides them.
- Images resize correctly and remain clear on mobile, tablet and desktop.
- The gallery layout is easy to view and navigate on different screen sizes.
- Visitors can view the images without content being cut off or causing horizontal scrolling.
### US05 – Enquiry form
- Visitors must provide their name, email address and phone number.
- Visitors must provide the service they are interested in and a short description of their request or the advice they need.
- The form does not ask for a home address or photo uploads at first contact.
- An optional “How did you hear about Lydia?” dropdown includes Word of mouth, Google/search, Instagram, Facebook, Other and Prefer not to say.
- When a form is submitted successfully, the enquiry is delivered to Lydia and the visitor receives an automatic acknowledgement email.
- The form service's delivery, privacy and automatic acknowledgement features are checked before it is used for real enquiries.
- The form works on mobile, tablet and desktop without content being cut off or causing horizontal scrolling.
### US06 – Services and prices
- Each service includes its name, a description and a starting price.
- Visitors are told that extra travel costs may apply.
- Visitors can easily scroll through the services and find the information they need.
- The services page works on mobile, tablet and desktop without horizontal scrolling or content being cut off.
### US07 – Cancellation policy
- The FAQ explains that cancellations made with at least two days' notice have no cancellation fee.
- It explains that cancellations made with one day's notice have a 50% fee of the booked service cost.
- It explains that same-day cancellations or not attending an appointment have a 100% fee of the booked service cost.
- It explains that any outstanding cancellation fees must be paid before future appointments can be confirmed.
- It explains that a deposit may be required when booking.
- Visitors can easily find and read the cancellation policy on mobile, tablet and desktop.
### US08 – Training
- The About section includes Lydia's training and experience once she has provided the details.
- All information is checked with Lydia to make sure it is accurate and does not include anything she has not confirmed.
- Visitors can easily find and read the information on mobile, tablet and desktop.
### US09 – Social media and contact
- WhatsApp, Instagram and Facebook icons are included in the footer and on the Enquiry page.
- Each icon takes visitors to the correct social media account or contact link.
- The icons have labels that make them understandable to visitors using assistive technology.
- The links are easy to use on mobile, tablet and desktop, including when navigating with a keyboard.


## Design decisions
- **09/11/2026 – Later design decision:** After looking at FormSubmit's privacy policy and endpoint information, I decided to keep the enquiry form simple and only ask for the contact details and information needed for first contact. I will leave out home addresses and photo uploads for now, as I want to limit the amount of personal information being collected through the website. I still need to decide if FormSubmit is suitable before using it for real enquiries.
- **30/11/2026 – Responsive navigation:** I used CSS to adapt the layout to different screen widths and JavaScript to open and close the mobile menu and update its accessibility state. This keeps the navigation compact on smaller screens while communicating whether the menu is open. If JavaScript is unavailable, the navigation links remain visible so visitors can still use them.
- **14/12/2026 – Mobile header:** I moved the enquiry link into the mobile menu because it sat too close to the logo on narrow screens. It remains visible in the desktop header. This saves space but means mobile visitors need to open the menu to reach it, so I will check that it is easy to find and use. An enquiry link is also planned for the footer.
- **14/12/2026 – Header focus:** I added JavaScript to adjust the scroll offset to the header's height because the expanded menu could cover content reached by keyboard. The offset adapts as the header changes size. On short mobile screens, the open header scrolls with the page to leave enough space for the content.
- **14/12/2026 – Home hero and About:** After considering enquiry, then Services and Gallery links in the hero, I decided the slideshow should have no calls to action. Lydia agreed that repeating calls to action throughout Home could feel overwhelming. Instead, the About section will link to Gallery and Enquiry; enquiry remains accessible through the header or mobile menu and the planned footer. I will test whether visitors can find the enquiry route easily.
- **14/12/2026 – Shared footer:** I chose a smaller logo, contact links in the centre and navigation on the right for desktop. On mobile, navigation appears above centred social links to keep the layout clear on narrow screens. The header and footer use a darker taupe with gold hover text to retain the branding while improving contrast.
- **31/12/2026 – About photo motion:** While reviewing the completed About section, Lydia asked for a little more "magic and jazz". I added a subtle hover interaction to the image and its cream backdrop, moving the two shapes gently in opposite directions. The movement is brief and uses `prefers-reduced-motion` so it is removed for visitors who do not want animation. This adds personality without changing the content, hierarchy or access to the Gallery and Enquiry links.
- **31/12/2026 – Home review carousel:** I inspected [Matthew Grant Hairdressing's Home page](https://www.matthewgranthairdressing.co.uk) and used its restrained testimonial presentation as design inspiration: centred quotations, client names, a full-width section and compact pagination dots. I adapted the idea to Lydia's content, colour palette and accessibility requirements rather than copying its branding or code. Lydia's approved reviews appear one at a time with five-star ratings and a horizontal sliding motion. Pause/Play, keyboard controls, live announcements and reduced-motion support were added, while the reviews remain visible as a readable list if JavaScript is unavailable.
- **31/12/2026 – Review control refinement:** After reviewing the built carousel, I changed the original Previous/Next arrow controls to five compact pagination dots, with Pause/Play centred underneath. This closer visual match to the reviewed design inspiration keeps the controls quieter, shows which review is active and still gives each dot a 44px interaction target. Visitors can select dots directly or use Left and Right Arrow keys while focused in the controls.


Lydia's questionnaire and follow-up feedback helped shape the website's structure. She preferred separate pages rather than one long page, while agreeing that the About section could remain on the Home page.

I planned a clear enquiry link in the desktop header, mobile menu and footer so visitors can find a way to contact Lydia from any page. The Home page introduces Lydia and her work, while separate pages make services, prices, reviews and the gallery easier to find.

I researched colour contrast, responsive layouts and accessible interactions to guide the design. These decisions will need to be checked on the built website as development progresses.

The planned mobile and desktop layouts are shown in my [wireframes](./docs/wireframes.md).

## Wireframes & Layout 
```text
MOBILE                                           DESKTOP
+------------------------------------------+     +--------------------------------------------------------------------------------+
| Hair by Lydia                     [menu] |     | HAIR BY LYDIA   Home  Services  Gallery  Reviews  FAQ  [Make an enquiry]       |
+------------------------------------------+     +--------------------------------------------------------------------------------+
|                                          |     |                                                                                |
|              HERO HAIR PHOTO             |     |                          HERO PHOTO / SLIDESHOW                               |
|                                          |     |                                                                                |
|             [<] [Pause] [>]              |     |                               Hair by Lydia                                   |
|               Hair by Lydia              |     |              Mobile hairdresser in Banbury and nearby villages                 |
|   Mobile hairdresser in Banbury and      |     |                                                                                |
|           nearby villages                |     |                                                                                |
|                                          |     |                           [<] [Pause] [>]                                      |
|                                          |     |                                                                                |
+------------------------------------------+     +--------------------------------------------------------------------------------+
|               About Lydia                |     |                                                                                |
|                                          |     |       +-------------------------+     ABOUT LYDIA                              |
|        +------------------------+        |     |       |                         |                                             |
|        |                        |        |     |       |                         |     Short introduction about Lydia,         |
|        |     Lydia's photo      |        |     |       |      LYDIA'S PHOTO      |     her experience and training             |
|        |                        |        |     |       |                         |                                             |
|        +------------------------+        |     |       +-------------------------+     [Gallery]  [Make an enquiry]             |
|                                          |     |                                                                                |
| Short introduction about Lydia, her      |     +--------------------------------------------------------------------------------+
| experience and training.                |     |                            WHAT CLIENTS SAY                                  |
|                                          |     |                                                                                |
|     [Gallery]  [Make an enquiry]         |     |                   "Featured review text goes here..."                         |
+------------------------------------------+     |                          ***** - Client name                                  |
|            WHAT CLIENTS SAY              |     |                                                                                |
|                                          |     |                       [<] 1 of 5 [Pause] [>]                                  |
|      "Featured review text..."           |     |                          [Read all reviews]                                    |
|       ***** - Client name                |     +--------------------------------------------------------------------------------+
|                                          |     | HAIR BY LYDIA       EXPLORE                 GET IN TOUCH                      |
|       [<] 1 of 5 [Pause] [>]             |     |                     Home                    Make an enquiry                   |
|        [Read all reviews]                |     |                     Services & Prices       Instagram                         |
+------------------------------------------+     |                     Gallery                 Facebook                         |
| Home             Services & Prices       |     |                     Reviews                 WhatsApp                         |
| Gallery          Reviews                 |     |                     FAQ                                                      |
| FAQ              Make an enquiry         |     |                                                                                |
|                                          |     | (c) Hair by Lydia. All rights reserved.                                      |
| Instagram        Facebook       WhatsApp |     +--------------------------------------------------------------------------------+
| (c) Hair by Lydia                       |
| All rights reserved                     |
+------------------------------------------+
```
See my wireframes for the planned mobile and desktop page layouts: [view the wireframes](./docs/wireframes.md).



## Colours and fonts

The colour palette is informed by Lydia's preferences and my feature research. Final colour and font choices will be documented here as they are implemented and tested.

Colour combinations will be checked for readable contrast on the finished website.

## Features and development

### Shared header — implemented on Home

The Home page contains a responsive header with the logo, navigation links and an enquiry link. On mobile, the enquiry link sits inside the menu.

The menu, responsive layout, keyboard focus and JavaScript-disabled fallback have been checked; results are in [testing.md](./testing.md). Some links point to pages that have not yet been created and need testing when those pages are built.

### Shared footer — implemented on Home

The Home page includes a responsive footer with navigation, an enquiry link and Lydia's supplied social and WhatsApp links. Layout and keyboard checks are recorded in [testing.md](./testing.md), along with the project owner's report that the social media links work. The footer needs to be added to future pages; screen-reader testing and links to pages not yet built remain outstanding.

### About section — implemented on Home

The Home page now includes Lydia's photo and a relevant biography drawn from her previously supplied content. The section uses the approved warm cream, taupe and brown palette, with the photo above the text on mobile and beside it on wider screens. It links visitors to the Gallery and Enquiry pages without adding more calls to action to the hero.

At Lydia's request, the photo and its decorative cream backdrop move gently in opposite directions on hover to add personality without becoming a distraction. The motion is decorative, does not control any functionality and is removed when a visitor has enabled reduced-motion preferences.

### Featured reviews carousel — implemented on Home

The Home page displays the five reviews Lydia selected and confirmed may be published. Each review shows a five-star rating, the approved quotation and the client's name. Reviews move horizontally through a full-width taupe section, with compact dot controls matching the reviewed visual direction and a Pause/Play button.

The carousel rotates every 10 seconds so visitors have time to read. It pauses when keyboard focus enters, supports Left and Right Arrow keys, respects reduced-motion preferences and announces manual review changes. Without JavaScript, all five reviews remain available as a vertical list.

As each feature is built, I will document what it does, why it was chosen and any important changes or challenges.

## Testing

Testing is planned throughout development. I will record the test steps, expected result, actual result, and any bugs, fixes or unresolved issues.

Final checks will include functionality, keyboard access, responsiveness, internal links, and HTML and CSS validation. The deployed site will also be tested.

## Deployment

Deployment has not yet been completed. Once the site is deployed, I will add the live link and the steps used to deploy it.

## Review and future improvements

A full review will be completed after development and testing. It will cover what worked well, challenges, lessons learned, unresolved issues and possible improvements.

## References and supporting evidence
- [Sources and references](./docs/references.md)
- [Read Lydia’s questionnaire](./docs/questionaire-hbl.md)
- [Read my competitor research](./docs/competitor-research.md)
- [Read Lydia's follow-up feedback](./docs/lydia-feedback.md)
- [Read my feature research](./docs/feature-research.md)
- [AI log (Appendix A)](./evidence/appendix-a-ai-log.md)