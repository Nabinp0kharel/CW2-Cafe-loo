# Cafe-Loo Website

A multi-page website made for **Cafe-Loo**, a cozy local coffee shop and bakery in Clerkenwell, London.

## GitHub Repository

- **Repo Link:** `https://github.com/Nabinp0kharel/CW2-Cafe-loo`

## Team Members & Roles

| Name | Student ID | Role | Files Worked On |
| :--- | :--- | :--- | :--- |
| **Nabin Pokhrel** | B01077993 | JavaScript, jQuery & Forms | Menu filters, Tasting Tray (`localStorage`), About tabs & FAQ accordion, Booking form validation, `sessionStorage` draft saving, and saved booking history (`js/main.js`, `js/menu.js`, `js/about.js`, `js/booking.js`). |
| **Pawan Khatri** | B01080257 | HTML & Accessibility | Semantic HTML5 pages (`header`, `nav`, `main`, `section`, `article`, `aside`, `footer`), skip-to-content link, alt text, ARIA labels, keyboard support, and form labels (`index.html`, `menu.html`, `about.html`, `booking.html`). |
| **Sabdharth Rai** | B01080584 | CSS & Responsive Layout | Color and font variables, Flexbox and CSS Grid layouts, hover transitions, fade animation, mobile menu breakpoints, and reduced motion styles (`css/tokens.css`, `css/reset.css`, `css/styles.css`, `css/responsive.css`). |
| **Afroj Ansari** | B01080594 | Images, jQuery Setup & Testing | Cafe photos, custom SVG icon (`images/`), offline jQuery 3.7.1 file (`js/vendor/jquery-3.7.1.min.js`), testing across pages, and writing `README.md`. |

## Features Built

1. **Semantic HTML & Accessibility**
   - Clean HTML5 structure on all 4 pages, one `<h1>` per page, descriptive `alt` text on images, skip link, keyboard focus outlines, and ARIA attributes for screen readers.
2. **CSS Layouts & Responsive Design**
   - Uses CSS variables (`tokens.css`), Flexbox for the navbar/buttons, CSS Grid for cards and forms, hover transitions, a simple fade-in animation, and mobile/tablet media queries.
3. **JavaScript & jQuery Events**
   - Live menu category buttons, dietary checkboxes (Vegan, Gluten-free, Caffeine-free), and instant search (`js/menu.js`).
   - Coffee/tea origin tabs (works with mouse or arrow keys) and a jQuery `slideToggle` FAQ accordion (`js/about.js`).
   - Delegated click events for dynamically added Tasting Tray items and booking history cards.
4. **Booking Form & Validation**
   - `booking.html` lets users switch between **Table Reservation** and **Catering / Group Event**, changing the fields automatically.
   - Custom JS validation checks name, email, phone number, guest limits, future date, time, notes character count, and consent box with red inline error messages.
5. **Browser Storage (`localStorage` & `sessionStorage`)**
   - `localStorage` keeps the user's **Tasting Tray** saved across all pages and saves submitted **Recent Bookings** (with a Cancel button).
   - `sessionStorage` auto-saves unfinished booking form drafts if you refresh the page, with a button to clear it.

## Folder Structure

```text
.
├── index.html          # Home page
├── menu.html           # Interactive menu & Tasting Tray
├── about.html          # Story, photo gallery, origin tabs & FAQ
├── booking.html        # Table / catering form & booking history
├── css/
│   ├── tokens.css      # Colors & fonts
│   ├── reset.css       # Basic reset & accessibility helpers
│   ├── styles.css      # Main page styles
│   └── responsive.css  # Tablet & phone rules
├── js/
│   ├── vendor/
│   │   └── jquery-3.7.1.min.js
│   ├── main.js         # Shared nav, toast popup & storage helpers
│   ├── menu.js         # Menu filters & Tasting Tray
│   ├── about.js        # Origin tabs & FAQ accordion
│   └── booking.js      # Form validation, drafts & booking history
├── images/
│   ├── favicon.svg
│   ├── hero-cafe.jpg
│   ├── pour-over.jpg
│   ├── pastries.jpg
│   ├── cafe-interior.jpg
│   └── matcha.jpg
└── README.md
```

## How to Run

Just open `index.html` in any browser (Chrome, Edge, Firefox, or Safari), or use VS Code Live Server. Everything (including jQuery and images) is already in the folder so it works offline too.

## Testing

I (Afroj) did the testing for the site once all the pages were put together. I opened each page in Chrome and Edge and went through everything a normal visitor would click on.

| What I tested | How I checked it | Result |
| :--- | :--- | :--- |
| Links | Started from the home page and clicked every link in the navbar, footer and buttons | All worked |
| Images | Looked through every page for broken images and checked each one has alt text | All loaded |
| jQuery | Opened the console (F12) on each page to look for errors | No errors |
| Mobile menu | Switched to phone view (Ctrl + Shift + M) and tried the Menu button | Opens and closes fine |
| Tasting Tray | Added a couple of items, refreshed, then moved to another page | Items stayed saved |
| Booking form | Submitted it empty, then tried a wrong email | Error messages showed up |

One thing I noticed: the weekend opening hours don't match. The home page says Sat–Sun closes at 5:00pm, but the footer says Sunday closes at 4:30pm. We need to pick one and fix both.

## If the site doesn't open

When I first tried opening the project, I got a "not found" page. It turned out I was opening `index.html` from inside the ZIP file. If this happens to you, extract the ZIP first and open `index.html` from the extracted folder. You can also open it from PowerShell by going into the project folder and typing `start index.html`.

## jQuery Setup

As part of my role, I was responsible for setting up the jQuery library for the project. We used the official minified build of jQuery version 3.7.1, which is stored locally in the `js/vendor/` folder rather than being loaded from a Content Delivery Network (CDN). This approach was chosen so that the website remains fully functional without an internet connection, and so that the version of the library cannot change unexpectedly.

On each page, the jQuery file is loaded before our own JavaScript files, as our scripts depend on jQuery being available first. To confirm that the library was working correctly, I checked the browser developer console (F12) on every page during testing and found no errors.

jQuery is open-source software released under the MIT licence, which permits its use in this project.
