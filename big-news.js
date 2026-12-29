// Picks the important stories for the News page. collect-headlines.js uses it on GitHub.
// It is not part of any page.
//
// How it decides: it puts headlines about the same event together, and counts how many
// different news companies report it. One news site alone is never enough. So no person and
// no opinion decides what is important, and a mistake by one site doesn't reach the page.

// ---------- 1. NEWS SITES ----------
// Extra news sites that only the News page uses. The others are in news-rules.js.
const worldSites = {
  "aljazeera.com": "Al Jazeera",
  "abcnews.com": "ABC News",
  "abcnews.go.com": "ABC News",
  "abc.net.au": "ABC Australia",
  "axios.com": "Axios",
  "cp24.com": "CP24",
  "dw.com": "DW",
  "economist.com": "The Economist",
  "euronews.com": "Euronews",
  "foxbusiness.com": "Fox Business",
  "foxnews.com": "Fox News",
  "france24.com": "France 24",
  "independent.co.uk": "The Independent",
  "latimes.com": "Los Angeles Times",
  "news.sky.com": "Sky News",
  "pbs.org": "PBS",
  "politico.com": "Politico",
  "thehill.com": "The Hill",
  "time.com": "Time",
  "usnews.com": "US News",
};

// These belong to one company, or share their stories, so together they count once.
const sameOwner = {
  "bbc.co.uk": "bbc.com", "cp24.com": "ctvnews.ca", "bnnbloomberg.ca": "ctvnews.ca", "abcnews.go.com": "abcnews.com",
  "foxbusiness.com": "foxnews.com", "financialpost.com": "nationalpost.com",
  "finance.yahoo.com": "yahoo.com", "ca.finance.yahoo.com": "yahoo.com", "morningstar.ca": "morningstar.com",
  "wsj.com": "dowjones", "marketwatch.com": "dowjones", "barrons.com": "dowjones", "investors.com": "dowjones", "morningstar.com": "dowjones",
};

// Whose headline we show first when several sites have the same story.
const firstChoice = ["reuters.com", "apnews.com", "bbc.com", "bbc.co.uk", "cbc.ca", "cnbc.com", "theglobeandmail.com", "npr.org", "cbsnews.com",
  "nbcnews.com", "abcnews.com", "ctvnews.ca", "globalnews.ca", "bnnbloomberg.ca", "cnn.com", "pbs.org", "aljazeera.com", "theguardian.com", "dw.com"];

// Sites that never count here: opinion, company announcements and adverts.
function countsAsNews(name) {
  return !/\((?:opinion|company announcement)\)/.test(name) && !/^(?:Mashable|Kiplinger|Bankrate|MoneySense|International Business Times|The Verge)$/.test(name);
}


// ---------- 2. WHAT MATTERS TO SOMEONE WHO SAVES OR INVESTS ----------
const aboutMoney = /\b(?:stocks?|stock markets?|markets?|shares|equities|nasdaq|dow|s&p|tsx|wall street|bay street|futures|bonds?|yields?|treasury|treasuries|fed|federal reserve|central banks?|bank of (?:canada|england|japan)|ecb|interest rates?|rate (?:cuts?|hikes?)|mortgages?|inflation|recession|econom(?:y|ic|ies)|gdp|jobless|unemployment|jobs report|tariffs?|trade (?:war|deal|talks|pact|agreement)|sanctions?|oil|crude|opec|pipelines?|natural gas|gas prices|gold|silver|copper|uranium|bitcoin|crypto(?:currency)?|u\.?s\.? dollar|loonie|yen|yuan|euro|currency|debt|deficit|budget|tax(?:es)?|shutdown|merger|takeover|acquires?|acquisition|ipo|bankruptcy|layoffs?|chips?|semiconductors?|chipmakers?|export (?:controls?|curbs?|bill)|nvidia|openai|anthropic|tesla|spacex|apple|google|microsoft|amazon|antitrust|earnings|billion|trillion|retail sales|housing market|home prices)\b/i;
const aboutWorld = /\b(?:war|attacks?|airstrikes?|strikes?|missiles?|drones?|invasion|invades?|troops|military|ceasefire|truce|peace (?:deal|talks|plan)|nuclear|coup|president|prime minister|elections?|vot(?:e|es|ing)|parliament|congress|senate|lawmakers|white house|trump|putin|xi jinping|zelensky|zelenskyy|carney|netanyahu|nato|united nations|g7|g20|supreme court|martial law|state of emergency|evacuat\w+|pandemic|outbreak|epidemic|ebola|earthquake|tsunami|hurricane|cyberattacks?|cyber attacks?|power outage|blackout|airspace|strait|canal|embargo|blockade|ban|bans|minister|hezbollah|hamas|iran|israel|ukraine|russia|china|taiwan)\b/i;
const notHere = /\b(?:box office|films?|movies?|actor|actress|singer|rapper|concert|celebrit\w+|album|oscars?|grammys?|netflix series|nfl|nba|nhl|mlb|premier league|world juniors|playoffs?|quarterback|touchdown|coach|goalie|football|soccer|cricket|tennis|golf|recipes?|horoscope|quiz|crossword|podcast|obituar\w+|in pictures|photos|year in review|best of|price of gold today|the papers|first up|top company headlines|live q&a|transcript for|gift guide|travel guide|weather forecast|snowfall|stabbing|stabbed|murder(?:ed)?|homicide|sexual\w*|kidnapp\w+|crash(?:es)? (?:leaves|kills)|collision|new year's eve|christmas|dementia|travel|recap|predictions|readers|tips|ways to|how to|things to|breakout|buy points?|analysts like|top dogs|stocks to|loved ones|what to watch)\b/i;


// ---------- 3. PUTTING HEADLINES ABOUT ONE EVENT TOGETHER ----------
const smallWords = new Set(("the a an and or but of to in on at for from by with as is are was were be been being has have had will would could should can may might not no nor its it " +
  "he she his her they their this that these those after before over under into out off up down about amid says say said new more most how why what who when where which than then you your " +
  "we our us i live updates update news video watch latest report reports first last year years day days week weeks month two three one people man woman monday tuesday wednesday thursday " +
  "friday saturday sunday now just get gets make makes back all also still here there during against between while if so do does did").split(" "));

function mainWords(title) {
  const words = title.toLowerCase().replace(/\bu\.s\.(?=\W|$)/g, "america").replace(/\bUS\b/g, "america").replace(/’/g, "'").match(/[\p{L}\p{N}][\p{L}\p{N}'&-]*/gu) || [];
  return new Set(words.map(function (word) {
    return word.replace(/'s$|'$/, "");
  }).filter(function (word) {
    return word.length > 1 && !smallWords.has(word);
  }).map(function (word) { // strikes, striking and strike count as one word
    return word.replace(/ies$/, "y").replace(/(?<=\w{3})(?:ings?|ed|es|s)$/, "").replace(/(?<=\w{3})e$/, "");
  }));
}

// Leaves out the site's own name at the end, such as "... | CBC News".
function tidyTitle(title) {
  return title.replace(/\s+[|–—]\s+[^|–—]{2,40}$/, "").replace(/\s+- (?:[A-Z][\w.&']*\s?){1,4}$/, "").trim();
}

// With seven days of news, two rate decisions or two storms in one week must not become one story.
// So one story covers at most two days. After that, news about it is a new story.
const longestStory = 2 * 24 * 3600000;

function groupEvents(stories) {
  const count = {};
  for (const story of stories) for (const word of story.words) count[word] = (count[word] || 0) + 1;
  const weight = function (word) { return Math.log(stories.length / count[word]) ** 2; }; // rare words say more
  for (const story of stories) {
    story.size = 0;
    for (const word of story.words) story.size += weight(word);
  }
  const alike = function (one, other) { // 0 is nothing in common, 1 is the same words
    let same = 0;
    for (const word of one.words) if (other.words.has(word)) same += weight(word);
    return same / Math.sqrt(one.size * other.size || 1);
  };
  const groups = [];
  for (const story of stories) {
    let best = null;
    let most = 0.27;
    for (const group of groups) {
      if (story.time - group[group.length - 1].time > 24 * 3600000) continue; // that event is over
      if (story.time - group[0].time > longestStory) continue;
      let sum = 0;
      let top = 0;
      for (const other of group) {
        const value = alike(story, other);
        sum += value;
        if (value > top) top = value;
      }
      const value = top * 0.6 + sum / group.length * 0.4;
      if (value > most) { most = value; best = group; }
    }
    if (best) best.push(story);
    else groups.push([story]);
  }
  return { groups: groups, alike: alike };
}

// One big story gets many different headlines, so it can end up in two groups. This joins
// groups that are close to each other, as long as at least two companies are in each.
function joinSameStory(groups, alike) {
  const big = groups.filter(function (group) { return new Set(group.map(function (story) { return story.owner; })).size >= 2; });
  for (let first = 0; first < big.length; first++) {
    for (let second = first + 1; second < big.length; second++) {
      const [one, other] = [big[first], big[second]];
      if (other[0].time - one[one.length - 1].time > 24 * 3600000) continue;
      if (Math.max(one[one.length - 1].time, other[other.length - 1].time) - one[0].time > longestStory) continue;
      let sum = 0;
      for (const a of one) for (const b of other) sum += alike(a, b);
      const value = sum / one.length / other.length;
      if (value < 0.125) continue;
      one.push(...other);
      one.sort(function (a, b) { return a.time - b.time; });
      groups.splice(groups.indexOf(other), 1);
      big.splice(second, 1);
      second = first; // compare the bigger group with the others again
    }
  }
}

// What the whole stock market did today is always important here, but every site words it
// differently ("Stock futures sink", "Dow falls", "Stocks slide"). So these headlines have their
// own rule: the same direction within 12 hours is one story. News about one company or one kind
// of company, such as "Chip stocks fall", doesn't fit this pattern.
const theMarket = "^(?:[^:]{0,40}: )?(?:(?:us|u\\.s\\.|canadian|canada's|american|north american|global|world) )?" +
  "(?:stocks?(?: futures| markets?| indexes)?|shares|futures|equities|wall street|bay street|markets|dow(?: jones)?(?: futures)?|s&p 500(?: futures)?|nasdaq(?: futures)?|tsx|s&p/tsx(?: composite)?) (?:[\\w']+ )?";
const marketDown = new RegExp(theMarket + "(?:falls?|fell|slips?|slipped|sinks?|sank|slides?|slid|drops?|dropped|declines?|tumbles?|tumbled|plunges?|plunged|lower|down|retreats?|loses?|lost)\\b", "i");
const marketUp = new RegExp(theMarket + "(?:rises?|rose|gains?|gained|climbs?|climbed|jumps?|jumped|rall(?:y|ies|ied)|surges?|surged|higher|up|advances?|rebounds?|soars?|soared|records?)\\b", "i");

function marketGroups(stories) {
  const groups = [];
  for (const pattern of [marketDown, marketUp]) {
    let group = [];
    for (const story of stories) {
      if (!pattern.test(story.title)) continue;
      if (group.length > 0 && story.time - group[0].time > 12 * 3600000) group = [];
      if (group.length === 0) groups.push(group);
      group.push(story);
    }
  }
  return groups;
}

// Gives back the important events, the newest first.
// "stories" are { title, link, site, name, date }, from the last seven days. News about money
// needs three companies, other serious news four, and anything else eight.
function bigNews(stories) {
  const seen = new Set();
  const usable = stories.map(function (story) {
    const title = tidyTitle(story.title);
    return { ...story, title: title, time: new Date(story.date).getTime(), owner: sameOwner[story.site] || story.site, words: mainWords(title) };
  }).filter(function (story) {
    const key = story.owner + " " + story.title.toLowerCase();
    if (!countsAsNews(story.name) || story.words.size < 3 || seen.has(key)) return false;
    seen.add(key);
    return true;
  }).sort(function (a, b) { return a.time - b.time; });

  const aboutMarket = marketGroups(usable);
  const { groups, alike } = groupEvents(usable.filter(function (story) { return !aboutMarket.flat().includes(story); }));
  joinSameStory(groups, alike);
  const events = [];
  for (const group of [...aboutMarket, ...groups]) {
    const isMarket = aboutMarket.includes(group);
    const ownersOf = function (list) { return new Set(list.map(function (story) { return story.owner; })).size; };
    if (ownersOf(group) < 2) continue;
    // The headline we show: one that is much like the others, from a site high on our list, and not old.
    const newest = group[group.length - 1].time;
    const ranked = group.map(function (story) {
      const place = firstChoice.indexOf(story.site);
      const like = isMarket ? 0 : group.reduce(function (sum, other) { return sum + alike(story, other); }, 0) / group.length;
      return { story: story, points: like + (place === -1 ? 0 : 0.25 - place * 0.008) - (newest - story.time) / 3600000 * 0.02 - (notHere.test(story.title) ? 1 : 0) };
    }).sort(function (a, b) { return b.points - a.points; });
    const lead = ranked[0].story;
    // Only sites whose headline is clearly about the same thing are counted.
    const same = ranked.map(function (one) { return one.story; }).filter(function (story) { return story === lead || isMarket || alike(story, lead) >= 0.25; });
    const sites = ownersOf(same);
    const about = function (pattern) { return same.filter(function (story) { return pattern.test(story.title); }).length >= same.length / 2; };
    if (!isMarket && (about(notHere) || notHere.test(lead.title))) continue;
    const needed = isMarket || about(aboutMoney) && aboutMoney.test(lead.title) ? 3 : about(aboutWorld) ? 4 : 8;
    if (sites < needed) continue;
    const others = [];
    for (const story of same) {
      if (story.owner !== lead.owner && !others.some(function (one) { return one.owner === story.owner; })) others.push(story);
    }
    events.push({
      title: lead.title, link: lead.link, from: lead.name, date: lead.date, sites: sites,
      started: new Date(Math.min(...same.map(function (story) { return story.time; }))).toISOString(),
      also: others.slice(0, 3).map(function (story) { return { from: story.name, link: story.link }; }),
      about: lead.about, // this story's own description only: one from another site can be about something else
    });
  }
  return events.sort(function (a, b) { return b.date.localeCompare(a.date); });
}

module.exports = { worldSites, countsAsNews, tidyTitle, bigNews };
