# SalesBook — Simple Sales Records

## User and problem
**User:** Small shop owners, student entrepreneurs and anyone who sells products or services.

**Problem:** Sales can be forgotten or written in scattered notebooks, making it difficult to know how much has been sold or review past transactions.

## What this prototype does
SalesBook lets a user record an item, optional customer name, quantity, unit price and sale date. It calculates the total automatically, saves the entry in the browser, updates the sales summary and displays the sales history. Users can search records, delete an entry and export records as CSV.

## Run it
Open `index.html` in a modern browser. No installation, account, API key or server is required.

## Three checks
1. **Add and calculate:** Record 2 items at ₦1,500 each. The history should show quantity 2 and total ₦3,000. Total sales should increase by ₦3,000.
2. **Save and retrieve:** Add a sale, refresh the browser, and confirm the record and summary are still present.
3. **Search and export:** Add two different items, search for one item name, and confirm only matching records appear. Click Export CSV and confirm a `sales-records.csv` file downloads with the saved entries.

## Limitations
- Records are stored in local browser storage on one device; they do not sync across devices or users.
- Clearing browser data can erase the records. Export CSV regularly to keep a separate copy.
- There is no login, staff access control, inventory tracking, expenses, profit calculation, tax handling or online database.
- This is a prototype for keeping simple sales records, not a complete accounting system.

## Main interaction
Record a sale → automatically calculate the amount → save it → update the summary and history.
