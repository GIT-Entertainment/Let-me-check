# The counter

When a visitor adds a stock or ETF to a watch list, the website sends its symbol to a small program on Cloudflare. The program adds 1 to that symbol's total for the day. The most added ones get past dividends and lawsuit summaries first.

- `worker.js`: the program. It runs as a Cloudflare Worker named `letmecheck-counter`.
- `table.sql`: the two tables it writes to, in a Cloudflare D1 database with the same name.
- The sending part is in `my-lists.js`, under "Counting what is added".

What is saved: the day, the symbol and a total. Not saved: names, addresses, locations, or which symbols one visitor added together. GICs are not counted.

It also counts visits: only the day and totals. Coming to the website after being away for 30 minutes or more is one visit. Moving between pages or refreshing is not a new one. With each visit comes the kind of device: phone, tablet or computer. A browser's first visit also counts as a new device. That is close to the number of devices, but not exact: two browsers on one computer count twice, and so does a browser that forgot this website. The sending part is in `shared.js`, under "Counting visits".

It can't slow the website down. The symbols are sent when the visitor leaves the page, and the page never waits for an answer. If the counter is down or over its free limit, adding works the same and a few counts are missed.

Changing `worker.js` here does not change the running program. It has to be put on Cloudflare again, with these settings:

- `DB`: the D1 database `letmecheck-counter`
- `MESSAGES`: rate limit of 20 a minute, namespace 1001
- `REPEATS`: rate limit of 2 a minute, namespace 1002
- Logs stay off, because logs can contain visitors' addresses.
