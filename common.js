// Code used by both pages.

// Ask OMDb for data. When no OMDb key is configured, use free Wikidata data instead.
async function askOmdb(params, signal) {
  const key = API_KEY.trim();
  if (!key || key === "PASTE_YOUR_KEY_HERE") {
    throw new Error("No API key configured. Built-in catalogue is available without an API key.");
  }
  const query = new URLSearchParams({ apikey: key, ...params });
  let data;
  try {
    const response = await fetch(API_URL + "?" + query, { signal });
    data = await response.json();
  } catch (error) {
    if (error.name === "AbortError") throw error;
    throw new Error("Could not reach OMDb. Check your internet connection.");
  }
  if (data.Response === "False") throw new Error(data.Error);
  return data;
}

function wikiImage(value) {
  if (!value) return "N/A";
  const filename = value.split("/").pop();
  return "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(filename) + "?width=600";
}

function movieFromRow(row) {
  const year = row.date ? String(row.date.value).slice(0, 4) : "N/A";
  return {
    Response: "True",
    imdbID: row.imdb?.value || "",
    Title: row.label?.value || row.title?.value || "Untitled",
    Year: year,
    Rated: "N/A",
    Released: row.date?.value?.slice(0, 10) || "N/A",
    Runtime: row.runtime?.value ? row.runtime.value + " min" : "N/A",
    Genre: row.genre?.value || "N/A",
    Director: row.director?.value || "N/A",
    Actors: row.actor?.value || "N/A",
    Plot: row.plot?.value || "Details sourced from Wikidata.",
    Language: row.language?.value || "Tamil",
    Country: row.country?.value || "N/A",
    Awards: "N/A",
    Poster: wikiImage(row.image?.value),
    Ratings: [],
    imdbRating: "N/A",
    Type: "movie"
  };
}

async function askWikidata(params, signal) {
  let where = "";
  let filter = "";
  let limit = 20;

  if (params.i) {
    filter = `FILTER(?imdb = "${params.i}" && STRSTARTS(?imdb, "tt"))`;
    limit = 1;
  } else if (params.t) {
    const title = params.t.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
    filter = `FILTER(LCASE(STR(?label)) = LCASE("${title}"))`;
    if (params.y) filter += ` FILTER(YEAR(?date) = ${Number(params.y) || 0})`;
    limit = 10;
  } else if (params.s) {
    const title = params.s.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
    filter = `FILTER(CONTAINS(LCASE(STR(?label)), LCASE("${title}")))`;
    limit = 10 * (Number(params.page) || 1);
  }

  const sparql = `SELECT DISTINCT ?film ?imdb ?label ?date ?image
    (SAMPLE(?runtimeValue) AS ?runtime)
    (SAMPLE(?genreLabel) AS ?genre)
    (SAMPLE(?directorLabel) AS ?director)
    (SAMPLE(?actorLabel) AS ?actor)
    (SAMPLE(?languageLabel) AS ?language)
    (SAMPLE(?countryLabel) AS ?country)
    WHERE {
      ?film wdt:P345 ?imdb; rdfs:label ?label.
      FILTER(LANG(?label) = "en")
      ${filter}
      OPTIONAL { ?film wdt:P577 ?date. }
      OPTIONAL { ?film wdt:P18 ?image. }
      OPTIONAL { ?film wdt:P2047 ?runtimeValue. }
      OPTIONAL { ?film wdt:P136/rdfs:label ?genreLabel. FILTER(LANG(?genreLabel)="en") }
      OPTIONAL { ?film wdt:P57/rdfs:label ?directorLabel. FILTER(LANG(?directorLabel)="en") }
      OPTIONAL { ?film wdt:P161/rdfs:label ?actorLabel. FILTER(LANG(?actorLabel)="en") }
      OPTIONAL { ?film wdt:P364/rdfs:label ?languageLabel. FILTER(LANG(?languageLabel)="en") }
      OPTIONAL { ?film wdt:P495/rdfs:label ?countryLabel. FILTER(LANG(?countryLabel)="en") }
    }
    GROUP BY ?film ?imdb ?label ?date ?image
    ORDER BY DESC(?date)
    LIMIT ${limit}`;

  const response = await fetch("https://query.wikidata.org/sparql?format=json&query=" + encodeURIComponent(sparql), { signal });
  if (!response.ok) throw new Error("Wikidata is unavailable. Check your internet connection.");
  const data = await response.json();
  const rows = data.results.bindings;
  if (!rows.length) throw new Error(params.i ? "Movie not found!" : "Movie not found!");

  const movies = rows.map(row => movieFromRow({ ...row, imdb: row.imdb }));
  if (params.i) return movies[0];
  if (params.t) return movies[0];

  const start = 0;
  const pageSize = 10;
  const page = Number(params.page) || 1;
  const pageRows = movies.slice((page - 1) * pageSize, page * pageSize);
  if (!pageRows.length) throw new Error("Movie not found!");
  return { Search: pageRows, totalResults: String(movies.length) };
}

// Favourites are saved in this browser
function getFavourites() {
  try { return JSON.parse(localStorage.getItem("favourites")) || []; }
  catch { return []; }
}

// Create an HTML element with some text inside it
function make(tag, text, className) {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

// Show the poster, or a plain box if there is none
function makePoster(movie) {
  const box = make("div", "🎬 " + movie.Title, "poster");
  const hue = [...movie.Title].reduce((n, c) => n + c.charCodeAt(0) * 7, 0) % 360;
  box.style.background = `linear-gradient(160deg, hsl(${hue} 70% 40%), hsl(${hue + 60} 70% 20%))`;

  // Built-in catalogue entries: load posters slowly in the background, without blocking cards.
  if (String(movie.imdbID).startsWith("local-")) {
    queuePoster(movie, box);
    return box;
  }

  const showImage = url => {
    if (!url || url === "N/A") return false;
    const image = make("img");
    image.alt = "Poster of " + movie.Title;
    image.loading = "lazy";
    image.decoding = "async";
    image.onload = () => box.replaceChildren(image);
    image.onerror = () => {
      findWikiPoster(movie).then(wikiUrl => {
        if (!wikiUrl) return;
        const fallback = make("img");
        fallback.alt = "Poster of " + movie.Title;
        fallback.loading = "lazy";
        fallback.decoding = "async";
        fallback.onload = () => box.replaceChildren(fallback);
        fallback.src = wikiUrl;
      }).catch(() => {});
    };
    image.src = url;
    return true;
  };

  if (!showImage(movie.Poster)) {
    findWikiPoster(movie).then(url => {
      if (url) showImage(url);
    }).catch(() => {});
  }
  return box;
}

const posterCache = {};
const posterQueue = [];
let posterRunning = 0;

function queuePoster(movie, box) {
  const key = movie.Title + "|" + movie.Year;
  if (posterCache[key]) {
    const image = make("img");
    image.src = posterCache[key];
    image.alt = "Poster of " + movie.Title;
    image.onload = () => box.replaceChildren(image);
    return;
  }
  posterQueue.push({ movie, box, key });
  processPosterQueue();
}

function processPosterQueue() {
  if (posterRunning >= 3 || !posterQueue.length) return;
  const job = posterQueue.shift();
  posterRunning++;
  findWikiPoster(job.movie).then(url => {
    if (url) {
      posterCache[job.key] = url;
      const image = make("img");
      image.src = url;
      image.alt = "Poster of " + job.movie.Title;
      image.loading = "lazy";
      image.decoding = "async";
      image.onload = () => job.box.replaceChildren(image);
    }
  }).catch(() => {}).finally(() => {
    posterRunning--;
    processPosterQueue();
  });
}

async function findWikiPoster(movie) {
  const query = new URLSearchParams({
    action: "query", format: "json", origin: "*", generator: "search",
    gsrsearch: movie.Title + " " + parseInt(movie.Year) + " film", gsrlimit: 10,
    prop: "pageimages", piprop: "thumbnail", pithumbsize: 500, pilicense: "any"
  });
  const response = await fetch("https://en.wikipedia.org/w/api.php?" + query);
  const data = await response.json();
  const plain = text => text.toLowerCase().replace(/\(.*\)/, "").replace(/[^a-z0-9]/g, "");
  const pages = Object.values(data.query?.pages || {});
  const target = plain(movie.Title);
  const page = pages.find(p => plain(p.title) === target && p.thumbnail) ||
               pages.find(p => p.thumbnail);
  return page?.thumbnail.source;
}

// Build a YouTube trailer search link. It opens the matching trailer results
// rather than assuming an unverified video ID.
function getTrailerUrl(title, year) {
  const query = [title, year, "official trailer"]
    .filter(Boolean)
    .join(" ");
  return "https://www.youtube.com/results?search_query=" + encodeURIComponent(query);
}

function makeTrailerLink(title, year) {
  const trailer = make("a", "Watch trailer on YouTube", "trailer-link");
  trailer.href = getTrailerUrl(title, year);
  trailer.target = "_blank";
  trailer.rel = "noopener noreferrer";
  return trailer;
}

// Build a YouTube search for the complete movie. YouTube search is used
// because an exact, legally available full-video URL cannot be guaranteed.
function getFullMovieUrl(title, year) {
  const query = [title, year, "full movie", "Tamil"]
    .filter(Boolean)
    .join(" ");
  return "https://www.youtube.com/results?search_query=" + encodeURIComponent(query);
}

function makeFullMovieLink(title, year) {
  const link = make("a", "Watch full movie on YouTube", "full-movie-link");
  link.href = getFullMovieUrl(title, year);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}
