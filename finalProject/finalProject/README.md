# Final Project – Coffee Maker Shop

## Links
- **Live site (Web 4):** ADD WEB 4 URL HERE
- **GitHub repo:** https://github.com/jluu8080/n315
- **Site it is modeled on:** [Keurig coffee makers](https://www.keurig.com/c/coffeemakers101)

## Overview
This is my final project for N315. It is a one-page e-commerce site for coffee makers, modeled on Keurig's coffee maker shop page. Users can browse coffee makers, add them to a shopping cart with **Buy Now**, and create an account, log in and log out with Firebase Authentication.

I built it to bring together everything from the course: a responsive layout written in SCSS, data loaded from JSON, one-page navigation using the MVC pattern with view injection and URL routing, and Firebase Authentication.

> This is a student project for a class assignment. It is not affiliated with Keurig, and nothing on the site can actually be purchased.

## Assignment Requirements
The assignment was to build a responsive e-commerce site that resembles Keurig's coffee maker page, with Firebase Authentication and a working shopping cart. Checked items are finished; unchecked items are still in progress.

**Accounts**
- [x] Firebase project set up with Firebase Authentication
- [x] Create account and log in pages
- [x] Account icon in the top right corner, with the option to log out when logged in

**Products and cart**
- [x] Product data stored in a local JSON file
- [ ] At least 10 coffee makers shown on the page, each with an image, name, price and Buy Now button
- [ ] Buy Now adds the coffee maker to the cart
- [ ] Cart icon in the top right corner shows the number of items in the cart
- [ ] Cart page lists every coffee maker added
- [ ] Empty Cart button removes all products

**Design and structure**
- [ ] Looks like the Keurig page, including the navigation, banner, footer and a similar font
- [ ] Fully responsive
- [ ] User feedback, such as alerts
- [x] One-page navigation using MVC, view injection and URL routing

**Submission**
- [x] README explains the site and why I made it
- [ ] Site uploaded to Web 4 and the link added above
- [ ] Final version pushed to GitHub

### Grading Rubric
| Criteria | Points |
| --- | --- |
| Cart shows the number of items in the cart | 50 |
| Site has user feedback, such as alerts | 30 |
| Site is fully responsive | 30 |
| Site looks like the site provided | 25 |
| GitHub README has full details | 25 |
| Uses Firebase Authentication | 20 |
| Shopping cart works | 10 |
| Able to buy now | 10 |
| **Total** | **200** |

## Features
This is the full feature set for the finished site. See the checklist above for what is done so far.

- **Product listing:** 11 coffee makers loaded from a local JSON file (`src/data/products.json`). Each card shows the product image, name, starter kit price and site deal price, deal tag, coupon (when there is one), star rating, review count and a **Buy Now** button.
- **Shopping cart:** clicking **Buy Now** adds the coffee maker to the cart. The cart icon in the top right corner shows how many items are in the cart. The cart page lists every coffee maker added and has an **Empty Cart** button that removes all products.
- **Accounts:** separate log in and create account pages using Firebase Authentication with email and password. An account icon in the top right corner takes the user there, and once logged in the user can log out.
- **User feedback:** alerts let the user know when something happens, such as adding an item to the cart, emptying the cart, logging in or out, or an error.
- **One-page navigation:** pages are injected into the main view with the MVC pattern, and the URL changes with each page so the browser's back and forward buttons work.
- **Responsive design:** the layout adjusts for desktop, tablet and phone screens.
- **Full page layout:** includes the navigation, deals bar, hero banner, product filter bar and footer from the original site.

## How It Works
- **Data:** all product data lives in `src/data/products.json`. Each product is turned into a `product` object (`src/main.js`), and its `toString()` method builds the HTML for its card.
- **Cart:** the cart is kept in memory, so it resets when the page is refreshed.
- **Authentication:** Firebase is set up in `src/services/firebase.js`, and the sign-up, login and logout functions are in `src/services/auth.js`. The forms are in `src/pages/signIn.js` and `src/pages/createAccount.js`.
- **Routing:** `src/main.js` watches the URL hash (such as `#home` or `#signIn`), and `src/model/model.js` injects the matching page into the `#app` element.
- **Styling:** SCSS partials in `src/sass/` (`structure`, `header`, `home`, `footer`, `auth`, `authFooter`) are combined by `styles.scss` and compiled to `css/styles.css`.

## Built With
- HTML, SCSS, JavaScript
- Vite
- Firebase Authentication

## Project Structure
```
finalProject/
├── index.html
├── css/styles.css          compiled from src/sass
├── public/                 fonts and static images
├── src/
│   ├── main.js             product class, cart count and routing
│   ├── data/products.json  coffee maker data
│   ├── model/model.js      injects pages into the main view
│   ├── pages/              page views (home, cart, signIn, createAccount)
│   ├── footers/            home and auth page footers
│   ├── services/           Firebase setup and auth functions
│   ├── sass/               SCSS partials
│   └── assets/             images and icons
└── vite.config.js
```

## Running Locally
1. Clone the repo and open the `finalProject/finalProject` folder
2. Run `npm install`
3. Create a `.env` file in that folder with your Firebase config values:
   ```
   VITE_FIREBASE_API_KEY=
   VITE_FIREBASE_AUTH_DOMAIN=
   VITE_FIREBASE_PROJECT_ID=
   VITE_FIREBASE_STORAGE_BUCKET=
   VITE_FIREBASE_MESSAGING_SENDER_ID=
   VITE_FIREBASE_API_ID=
   ```
4. Run `npm run dev:all2` to start the Vite dev server, the build watcher and the Sass watcher together
