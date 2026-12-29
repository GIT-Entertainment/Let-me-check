// The news timer: a small program that runs on Cloudflare, not in the visitor's browser.
// Every 15 minutes it asks GitHub to run .github/workflows/news.yml, which collects fresh
// headlines. GitHub's own timers do the same, but they often start late.
//
// It has no web address, so nobody on the internet can call it. The GitHub key is kept in
// Cloudflare as a secret named GITHUB_KEY, never in this file.
//
// This file is a copy for reading. Changing it here does not change the running program:
// it has to be put on Cloudflare again. See README.md in this folder.

const address = "https://api.github.com/repos/GIT-Entertainment/Let-me-check/actions/workflows/news.yml/dispatches";

function askGitHub(key) {
  return fetch(address, {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + key,
      "Accept": "application/vnd.github+json",
      "Content-Type": "application/json",
      "User-Agent": "news-timer" // GitHub refuses messages without a name
    },
    body: JSON.stringify({ ref: "main" }),
    signal: AbortSignal.timeout(20000)
  });
}

export default {
  async scheduled(event, env) {
    if (!env.GITHUB_KEY) {
      console.log("No key yet, so nothing was started");
      return;
    }
    let problem = "";
    for (let attempt = 1; attempt <= 3; attempt++) {
      if (attempt > 1) await new Promise(function (done) { setTimeout(done, 10000); });
      try {
        const answer = await askGitHub(env.GITHUB_KEY.trim());
        if (answer.ok) {
          console.log("Refresh started, attempt " + attempt);
          return;
        }
        problem = "GitHub answered " + answer.status;
        if (answer.status === 401 || answer.status === 403 || answer.status === 404) break; // the key is wrong or has ended
      } catch (error) {
        problem = "No answer from GitHub: " + error.name;
      }
    }
    throw new Error(problem); // shows up as an error in Cloudflare
  }
};
