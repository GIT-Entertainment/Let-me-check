# The news timer

Starts the news refresh every 15 minutes, at 5, 20, 35 and 50 minutes past the hour. That is just after GDELT, our source of headlines, publishes a new file.

- `worker.js`: the program. It runs as a Cloudflare Worker named `letmecheck-news-timer`.
- The refresh itself is `.github/workflows/news.yml`. The program only tells GitHub to start it.
- GitHub's own four timers stay on as a backup. If both start at the same time, one waits for the other.

It needs one secret in Cloudflare, `GITHUB_KEY`: a fine-grained GitHub key for this repository only, with only the permission "Actions: read and write". The key has an end date. When it ends, make a new one and put it in the same place. Never save the key in this repository.

Changing `worker.js` here does not change the running program. It has to be put on Cloudflare again, with these settings:

- Cron trigger: `5,20,35,50 * * * *`
- No web address: workers.dev and preview addresses off, no routes
- Keep the secret that is already there (`keep_bindings: ["secret_text"]`)
