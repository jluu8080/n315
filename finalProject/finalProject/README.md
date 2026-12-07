# Final Project – Coffee Maker Shop

**Web 4 link:** https://in-info-web4.luddy.indianapolis.iu.edu/~jasoluu/n315/finalProject/

## Overview
This is my final project for N315. It is a one-page e-commerce site for coffee makers, modeled on Keurig's coffee maker shop page. Users can browse coffee makers, add them to a shopping cart with **Buy Now**, and create an account, log in and log out with Firebase Authentication.

I built it to bring together everything from the course: a responsive layout written in SCSS, data loaded from JSON, one-page navigation using the MVC pattern with view injection and URL routing, and Firebase Authentication.

> This is a student project for a class assignment. It is not affiliated with Keurig, and nothing on the site can actually be purchased.

## Features
- **Product listing:** 11 coffee makers loaded from a local JSON file (`src/data/products.json`). Each card shows the product image, name, starter kit price and site deal price, deal tag, coupon (when there is one), star rating, review count and a **Buy Now** button.
- **Shopping cart:** clicking **Buy Now** adds the coffee maker to the cart. The cart icon in the top right corner shows how many items are in the cart. The cart page lists every coffee maker added and has an **Empty Cart** button that removes all products.
- **Accounts:** a log in / create account page using Firebase Authentication with email and password. An account icon in the top right corner takes the user there, and once logged in the user can log out.
- **User feedback:** alerts let the user know when something happens, such as adding an item to the cart, emptying the cart, logging in or out, or an error.
- **One-page navigation:** pages are injected into the main view with the MVC pattern, and the URL changes with each page so the browser's back and forward buttons work.
- **Responsive design:** the layout adjusts for desktop, tablet and phone screens.
- **Full page layout:** includes the navigation, deals bar, hero banner, product filter bar and footer from the original site.

## How It Works
- **Data:** all product data lives in `src/data/products.json`. Each product is turned into a `product` object (`src/main.js`), and its `toString()` method builds the HTML for its card.
- **Cart:** the cart is kept in memory, so it resets when the page is refreshed.
- **Authentication:** Firebase is set up in `src/services/firebase.js`, and the login and sign-up logic is in `src/pages/auth.js`.
- **Styling:** SCSS partials in `src/sass/` (`structure`, `header`, `home`, `footer`) are combined by `styles.scss` and compiled to `css/styles.css`.

## Built With
- HTML, SCSS, JavaScript
- Vite
- Firebase Authentication

## Project Structure
```
finalProject/
├── index.html
├── css/styles.css          compiled from src/sass
├── src/
│   ├── main.js             product class and page loading
│   ├── data/products.json  coffee maker data
│   ├── pages/              page views (product, auth)
│   ├── services/firebase.js
│   ├── sass/               SCSS partials
│   └── assets/             images and icons
└── vite.config.js
```

## Running Locally
1. Clone the repo and open the `finalProject/finalProject` folder
2. Run `npm install`
3. Add your Firebase config values to `src/services/firebase.js`
4. Run `npm run dev:all2` to start the Vite dev server and the Sass watcher together
