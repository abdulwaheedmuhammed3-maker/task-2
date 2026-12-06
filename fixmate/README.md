# FixMate — Computer Troubleshooting Assistant

## User and problem
**User:** University students, IT Essentials learners and computer beginners.

**Problem:** When a computer stops working, beginners often do not know which safe checks to try first.

## What the prototype does
FixMate lets a user select one of four common issues, answer one follow-up question, and receive a short list of relevant troubleshooting checks. The user can then report whether the issue was resolved.

## Run it
Open `index.html` in any modern browser. It is a standalone page and does not need a server, account, API key or database.

## Three checks
1. **Power issue path:** Select “Computer won't turn on” → “No lights or fan sound”. The app should show checks for the wall socket, power cable and charging response.
2. **Slow computer path:** Select “Computer is very slow” → “Only when I open many apps”. The app should recommend closing unused apps, restarting and checking Task Manager.
3. **Internet path:** Select “No internet connection” → “It connects, but websites do not load”. The app should recommend testing another website, reconnecting Wi-Fi and checking the router/provider.

## Limitations
- The advice is rule-based; there is no AI diagnosis or automatic hardware detection.
- It covers only four common problem categories.
- It cannot inspect the device, test a network or confirm that a repair worked.
- The user must decide whether a suggested step is safe for their device.
- It does not store user reports or troubleshooting history.

## Safety
The prototype avoids instructions to open power supplies, remove batteries or change advanced system settings. Users are directed to a technician when basic checks do not solve the issue.
