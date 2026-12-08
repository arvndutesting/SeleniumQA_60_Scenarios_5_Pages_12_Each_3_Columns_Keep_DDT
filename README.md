# SeleniumQA.in — Banking + E-Commerce Practice Platform

## Run locally
1. Extract the ZIP.
2. Open the extracted `redesign_work` folder in VS Code.
3. Install the Live Server extension if needed.
4. Right-click `index.html` and choose **Open with Live Server**.

## Current practice areas
- 60 Selenium scenarios across Forms, Alerts, Calendar, Interactions and Data. Progress is saved and updates automatically after practice actions; manual overrides remain available for scenarios without an interactive action.
- Banking demo: fictional Northstar Bank customer, account balance, account details, deposits, withdrawals, transfers, beneficiaries, bill payments, cheque requests, statements and profile operations. Guests see **Open account** and **Sign in**; account links and **Sign out** appear only during an active session.
- E-Commerce demo: 80 products across 14 categories, a storefront home page, product search/filtering, wishlist, cart, coupons, addresses, simulated checkout, orders, tracking, cancellation, returns and reviews.
- The E-Commerce demo remembers the current in-app page when refreshed.

## Demo data and limitations
- Banking and shopping data are stored in this browser's local storage.
- All banking funds and payments are simulated. No real financial institution, payment gateway or customer data is involved.
- Product photos are loaded from Unsplash image URLs and require an internet connection. Each catalog item has a distinct image URL.
- This is a front-end practice environment; it does not yet use Supabase or a cloud database.
- CRM has been removed from this release and can be added later as a separate application.

## Reset demo data
The demo data uses local-storage keys beginning with `seleniumqa_interactive_`. Clear site data in the browser to reset it.
