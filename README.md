# Daily check of Online Baithak
Tests the published site (branch `main`) on this computer, with its own message relays. It never touches real tables or players.

    git clone -b main <repo> site && git clone -b daily-check <repo> kit
    cd kit && npm install && python3 check.py ../site

Needs Python with Playwright and a Chromium browser. Prints one line for each test, then `RESULT`. Pictures are saved in `shots/`.
