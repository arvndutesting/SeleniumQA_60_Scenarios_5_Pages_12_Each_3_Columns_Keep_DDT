# SeleniumQA.in – Modern Store & Account UI Update

## E-Commerce improvements
- Added a modern store navigation with active-page highlight.
- Added Wishlist and Shopping Bag links with live item counts.
- Added a distinct Create Account call-to-action in the store navigation.
- Added catalogue filters for product search, category, min/max price, and sorting (featured, price ascending/descending, name).
- Added a Reset Filters control and live result count.
- Added image recovery: a failed product image tries a bundled, product-specific photo from its category; if that also fails, the broken-image icon is hidden and a styled category tile is shown.
- Added hover states for product cards, images, nav links and buttons.
- Improved responsive navigation and filter layout.
- Refined login and registration page typography, fields and buttons.

## Preserved
- 80 products across 14 categories.
- Banking project and its simulated workflows.
- 60 Selenium scenarios and their progress tracker.
- CRM remains removed.

## Run
Extract the ZIP into a new folder, open it in VS Code, then use Live Server on `index.html`.

## Notes
Product photos may load from the configured product source. If a photo URL fails, the page uses a distinct bundled fallback photo for each product in its category and then a designed placeholder rather than displaying a broken-image icon. Demo cart, wishlist and account data are stored in browser local storage.
