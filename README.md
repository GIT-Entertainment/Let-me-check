# Let Me Check

Pre-investment reports: plain-language background on stocks, ETFs and GICs, for people who don't day trade.

Visit it at https://letmecheck.ca

- `index.html`, `etfs.html`, `gics.html`: the three pages with lists
- `info.html`: the page for one stock, ETF or GIC
- `stocks/`: companies with their own page, which search engines can find by name. `make-pages.js` makes them from `info.html` and the checked facts, for everything under `ownPages` in `lists.js`. Never edit them by hand. GitHub makes them again after every change and once a day
- `go/` and `go.js`: a small page for every name in the search box, made by make-pages.js, so a shared link shows the name of the company or fund. Don't edit them by hand.
- `next-pages.json`: who gets their own page next, up to twenty a day. A name waits there until its facts are checked. The order is how much people in Canada searched for them on Google in 2026 (Google Trends)
- `sitemap.xml` and `robots.txt`: the list of pages for search engines. `make-pages.js` writes the first one
- `news.html` and `latest-news.js`: the News page, with its search
- `about.html`: who is behind the website, the contact address, and the privacy page
- `404.html`: the page people see when an address does not exist
- `share-picture.png`, `phone-icon.png`: the picture that shows when someone shares a link, and the icon on an iPhone
- `lists.js`: the starting lists. This is the easiest file to edit.
- `companies.json` and `funds.json`: what the search box can find. Names people use come from Wikidata, and every symbol was checked against TradingView on December 26, 2026.
- `search.js` and `search-box.js`: the searching, and the search box on the three main pages
- `saved.js`: the one place where a visitor's lists are read and saved. It keeps them in their browser today, and is the file to change when people can sign in
- `my-lists.js`: a visitor's own lists of stocks, ETFs and GICs: reading, saving and adding, and the plus button
- `wrangler.jsonc`, `_headers`, `_redirects` and `.assetsignore`: settings for running the website on Cloudflare. GitHub Pages doesn't use them. Cloudflare keeps a test copy at https://letmecheck-website.letmecheck.workers.dev, and updates it after every change here.
- `checks/check.js`: the safety check. GitHub runs it on every change and on every proposed change, and it fails with a list when something would break a page (a writing mistake in a file, a page without its safety rule, a missing file, an own page that can't be made). Run it yourself with `node checks/check.js`
- `counter/`: the small program on Cloudflare that counts which stocks and ETFs are added, without knowing who added them
- `news-timer/`: the small program on Cloudflare that starts the news refresh on time
- `suggest.js`: the list of matches under a box while someone types, in the Edit part and for bank names
- `market-hours.js`: the line that says if the stock markets are open, with their holidays. The cards also use it for their night look and after-hours prices. Add Toronto's new holidays every December.
- `money.js`: the Earnings, Dividends and Interest buttons on the details pages
- `facts.js` and `facts/`: one small file for each company and fund with its checked dividends, lawsuits and background, so a visitor only loads the one they look at. `make-pages.js` makes the files from the three lists below. Never edit them by hand
- `background.js`: what a company does and who leads it, from official reports
- `owners.js`: the big owners and the parts of other companies it owns, from official filings
- `purchases.js`: what each company bought lately, from its official reports
- `dividends.js`: past dividend payments, from official announcements
- `trader.js`: the full screen graph, with candle sizes, averages, comparing and other tools for people who trade a lot. It only loads TradingView's bigger chart when someone opens the full screen
- `exchange.js`: the button "CAD to USD" in the corner of the price box, with the Bank of Canada's daily rate
- `ratios.js`: "Key ratios and risk", the part under the graph that you open with an arrow
- `fund.js` and `fund-numbers.js`: the fee, size, payouts and biggest holdings on the ETF pages, from the fund companies' own pages
- `lawsuits.js`: lawsuits and investigations, from the companies' official reports
- `logos.js` and `logos/`: the logos in front of the names on the details pages. The drawings come from Wikimedia Commons (public domain) and Simple Icons (CC0). The logos are trademarks of their companies.
- `style.css`: the colors and layout. The dark look comes first; the light look is one block at its end (THE LIGHT LOOK)
- `theme.js`: picks the light or the dark look before a page is drawn. It is the first file every page loads. The weather sky and the strawberry red are the same in both looks
- `news.js` and `news-rules.js`: the news on the details pages, and which news sites we use
- `collect-headlines.js`: collects new headlines. GitHub runs it several times an hour, and it saves them on the branch `headlines`
- `summary.js`: the Summary button beside every headline, and "Source" for stories without a summary
- `big-news.js`: decides which stories are important enough for the News page, by counting how many news companies report them
- `weather.js` and `sky.js`: the weather and the moving sky
- `cities.js` and `world-cities.json`: the cities people can choose in the weather menu

The pages load files with a code at the end, such as `style.css?v=1a2b3c4d`. Change the code in every page when a `.js` or `.css` file changes, so visitors get the new version right away.

This site is for information only. It is not financial advice.

Prices and charts: TradingView. Headlines: found by the GDELT Project. Background: official company reports and websites, or Wikipedia (CC BY-SA). Rates: Bank of Canada. Weather: Open-Meteo.

## Copyright
© 2026 Let Me Check. All rights reserved. Everyone is welcome to use the website at https://letmecheck.ca. The code is here to be read, not to be copied or reused. The heading font has its own licence, in heading-font-license.txt.
