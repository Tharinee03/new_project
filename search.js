const $ = id => document.getElementById(id);
const input = $("search"), statusText = $("status"), results = $("results");

// Starter list shown before you search: [title, year]. Edit it as you like.
const PICKS = [["Nayakan", 1987], ["Anbe Sivam", 2003], ["Vada Chennai", 2018],
  ["Ratsasan", 2018], ["Super Deluxe", 2019], ["Asuran", 2019], ["Kaithi", 2019],
  ["Soorarai Pottru", 2020], ["Jai Bhim", 2021], ["Vikram", 2022], ["Maharaja", 2024], ["Dude", 2025], ["Irandu Vaanam", 2026],
  ["Thevar Magan", 1992], ["Iruvar", 1997], ["Visaranai", 2015], ["Thani Oruvan", 2015], ["Pariyerum Perumal", 2018], ["Karnan", 2021], ["Ponniyin Selvan: Part One", 2022]];
PICKS.push(["Moondram Pirai",1982],["Mouna Ragam",1986],["Agni Natchathiram",1988],["Apoorva Sagodharargal",1989],["Michael Madana Kama Rajan",1990],["Anjali",1990],["Thalapathi",1991],["Gunaa",1991],["Chinna Thambi",1991],["Roja",1992],["Annamalai",1992],["Gentleman",1993],["Mahanadi",1994],["Kadhalan",1994],["Baasha",1995],["Bombay",1995],["Muthu",1995],["Sathi Leelavathi",1995],["Indian",1996],["Kadhal Kottai",1996],["Minsara Kanavu",1997],["Kadhalukku Mariyadhai",1997],["Jeans",1998],["Padayappa",1999],["Sethu",1999],["Mudhalvan",1999],["Vaali",1999],["Alaipayuthey",2000],["Hey Ram",2000],["Kandukondain Kandukondain",2000],["Kushi",2000],["Aalavandhan",2001],["Minnale",2001],["Dhill",2001],["Kannathil Muthamittal",2002],["Run",2002],["Ramanaa",2002],["Panchathanthiram",2002],["Pithamagan",2003],["Kaakha Kaakha",2003],["Saamy",2003],["Virumaandi",2004],["7G Rainbow Colony",2004],["Autograph",2004],["Ghilli",2004],["Chandramukhi",2005],["Anniyan",2005],["Ghajini",2005],["Pudhupettai",2006],["Vettaiyaadu Vilaiyaadu",2006],["Veyil",2006],["Paruthiveeran",2007],["Sivaji",2007],["Mozhi",2007],["Polladhavan",2007],["Billa",2007],["Subramaniapuram",2008],["Vaaranam Aayiram",2008],["Dasavathaaram",2008],["Naan Kadavul",2009],["Ayan",2009],["Pasanga",2009],["Naadodigal",2009],["Enthiran",2010],["Vinnaithaandi Varuvaayaa",2010],["Aayirathil Oruvan",2010],["Mynaa",2010],["Madrasapattinam",2010],["Aadukalam",2011],["Mankatha",2011],["Engeyum Eppodhum",2011],["Vaagai Sooda Vaa",2011],["Thuppakki",2012],["Pizza",2012],["Vazhakku Enn 18/9",2012],["Naduvula Konjam Pakkatha Kaanom",2012],["Soodhu Kavvum",2013],["Paradesi",2013],["Thanga Meenkal",2013],["Jigarthanda",2014],["Madras",2014],["Mundasupatti",2014],["Velaiilla Pattathari",2014],["Kaththi",2014],["Kaaka Muttai",2015],["Papanasam",2015],["Irudhi Suttru",2016],["Kuttrame Thandanai",2016],["Joker",2016],["Vikram Vedha",2017],["Aruvi",2017],["Theeran Adhigaaram Ondru",2017],["Maanagaram",2017],["96",2018],["Merku Thodarchi Malai",2018],["Kanaa",2018],["Peranbu",2019],["Maanaadu",2021],["Sarpatta Parambarai",2021],["Mandela",2021]);
PICKS.push(
  ["Thulluvadho Ilamai",2002],["Kaadhal Kondein",2003],["Pudhukottaiyilirundhu Saravanan",2004],
  ["Sullan",2004],["Dreams",2004],["Devathayai Kanden",2005],["Adhu Oru Kana Kaalam",2005],
  ["Pudhupettai",2006],["Parattai Engira Azhagu Sundaram",2007],["Polladhavan",2007],
  ["Yaaradi Nee Mohini",2008],["Padikkadavan",2009],["Kutty",2010],["Uthamaputhiran",2010],
  ["Aadukalam",2011],["Mappillai",2011],["Venghai",2011],["Mayakkam Enna",2011],
  ["3",2012],["Raanjhanaa",2013],["Maryan",2013],["Naiyaandi",2013],
  ["Velaiilla Pattathari",2014],["Anegan",2015],["Shamitabh",2015],["Maari",2015],
  ["Thanga Magan",2015],["Kodi",2016],["Pa Paandi",2017],["Velaiilla Pattathari 2",2017],
  ["Maari 2",2018],["Asuran",2019],["Enai Noki Paayum Thota",2019],["Karnan",2021],
  ["Jagame Thandhiram",2021],["Atrangi Re",2021],["Maaran",2022],["Thiruchitrambalam",2022],
  ["Naane Varuvean",2022],["Vaathi",2023],["Captain Miller",2024],["Raayan",2024],
  ["Kuberaa",2025],["Idly Kadai",2025],["Tere Ishk Mein",2025]
);
const ENGLISH = [["Batman Begins", 2005], ["The Dark Knight", 2008], ["The Dark Knight Rises", 2012], ["Batman", 1989], ["Batman Returns", 1992], ["Batman Forever", 1995], ["Batman & Robin", 1997], ["The Godfather", 1972], ["Jurassic Park", 1993], ["The Shawshank Redemption", 1994], ["Forrest Gump", 1994], ["Titanic", 1997], ["The Matrix", 1999], ["Gladiator", 2000], ["Inception", 2010], ["Interstellar", 2014], ["Whiplash", 2014]];

let timer;
let run = 0;        // goes up on every new view, so old answers are ignored
let movies = [];    // movies currently loaded
let page = 1;
const cache = {};   // movie details already fetched

function startView() {
  clearTimeout(timer);
  movies = [];
  results.replaceChildren();
  $("more").hidden = true;
  return ++run;
}

function show() {
  const order = $("sort").value;
  const list = [...movies];
  if (order) list.sort((a, b) =>
    (order === "new" ? -1 : 1) * (parseInt(a.Year) - parseInt(b.Year)));

  results.replaceChildren(...list.map(movie => {
    const card = make("a", "", "card");
    card.href = String(movie.imdbID).startsWith("local-")
      ? "movie.html?id=" + encodeURIComponent(movie.imdbID) +
        "&title=" + encodeURIComponent(movie.Title) +
        "&year=" + encodeURIComponent(movie.Year) +
        "&q=" + encodeURIComponent(input.value.trim())
      : "movie.html?id=" + movie.imdbID + "&q=" + encodeURIComponent(input.value.trim());

    card.append(makePoster(movie), make("h2", movie.Title), make("p", movie.Year));
    return card;
  }));
}

// Search results don't include language, so we look up each movie
async function isTamil(movie) {
  try {
    cache[movie.imdbID] ||= await askOmdb({ i: movie.imdbID });
    return cache[movie.imdbID].Language.includes("Tamil");
  } catch { return false; }
}

async function search(newSearch = true) {
  const text = input.value.trim();
  history.replaceState(null, "", "?q=" + encodeURIComponent(text));
  if (newSearch) { startView(); page = 1; }
  if (!text) return showPicks();

  // Search the built-in catalogue with case-insensitive, typo-tolerant matching.
  if (!API_KEY.trim() || API_KEY.trim() === "PASTE_YOUR_KEY_HERE") {
    const normalizeTitle = title => String(title).toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]/g, "")
      .replace(/h/g, "")
      .replace(/(.)\1+/g, "$1");
    const needle = normalizeTitle(text);
    const matches = [...PICKS, ...RECENT, ...ENGLISH]
      .filter(([title]) => normalizeTitle(title).includes(needle));
    movies = matches.map(([Title, Year]) => ({
      imdbID: "local-" + encodeURIComponent(Title),
      Title,
      Year: String(Year),
      Poster: "N/A",
      Type: "movie"
    }));
    show();
    $("more").hidden = true;
    statusText.textContent = movies.length
      ? movies.length + " films found in the built-in catalogue"
      : "No films found in the built-in catalogue. Try another title.";
    return;
  }

  const mine = run;
  loadMore = () => { page++; search(false); };
  statusText.textContent = "Searching…";
  $("more").hidden = true;
  try {
    // Very short names (like "Up" or "96") only work as an exact title lookup
    const data = text.length < 3
      ? { Search: [await askOmdb({ t: text, type: "movie" })], totalResults: 1 }
      : await askOmdb({ s: text, type: "movie", page });
    let found = data.Search;
    if ($("tamil").checked) {
      const keep = await Promise.all(found.map(isTamil));
      found = found.filter((_, i) => keep[i]);
    }
    if (mine !== run) return;
    movies.push(...found);
    show();
    $("more").hidden = page * 10 >= Number(data.totalResults);
    statusText.textContent = movies.length ? "" : "No Tamil movies found yet. Try Load more or another name.";
  } catch (error) {
    if (mine !== run) return;
    const messages = {
      "Movie not found!": "No movies found. Check the spelling or try another name.",
      "Too many results.": "Too many matches. Type more of the movie name."
    };
    statusText.textContent = messages[error.message] || "Could not show results: " + error.message;
  }
}

let loadMore;          // what the "Load more" button does right now
const pickCache = {};  // so a movie is only requested once

async function showPicks(list = PICKS, name = "Tamil picks", count = 20) {
  const mine = startView();
  statusText.textContent = "Loading " + name + "…";

  // If there is no OMDb key, use the built-in catalog immediately.
  if (!API_KEY.trim() || API_KEY.trim() === "PASTE_YOUR_KEY_HERE") {
    movies = list.slice(0, count).map(([Title, Year]) => ({
      imdbID: "local-" + encodeURIComponent(Title),
      Title,
      Year: String(Year),
      Poster: "N/A",
      Type: "movie"
    }));
    show();
    loadMore = () => showPicks(list, name, count + 20);
    $("more").hidden = count >= list.length;
    statusText.textContent = movies.length ? name + " (built-in catalog)" : "No films found.";
    return;
  }

  const answers = await Promise.allSettled(list.slice(0, count).map(async ([t, y]) =>
    pickCache[t] ||= await askOmdb({ t, y })));
  if (mine !== run) return;
  movies = answers.filter(a => a.status === "fulfilled").map(a => a.value);
  show();
  loadMore = () => showPicks(list, name, count + 20);
  $("more").hidden = count >= list.length;
  statusText.textContent = movies.length ? name : "Could not load picks: " +
    (answers.find(a => a.status === "rejected")?.reason.message || "nothing returned.");
}

input.addEventListener("input", () => {
  startView();
  timer = setTimeout(search, 150);
});
$("tamil").onchange = () => search();
$("sort").onchange = show;
$("more").onclick = () => loadMore();
$("home").onclick = () => { input.value = ""; search(); };
$("new").onclick = () => {
  input.value = "";
  history.replaceState(null, "", "?q=");
  showPicks(RECENT, "New releases");
};
const RECENT = [["The Odyssey",2026],["Project Hail Mary",2026],["Weapons",2025],["Superman",2025],["F1",2025],["Sinners",2025],["Jailer 2",2026],["Mandaadi",2026],["Jana Nayagan",2026],["Karuppu",2026],["Thaai Kizhavi",2026],["Parasakthi",2026],["Bison Kaalamaadan",2025],["Coolie",2025],["Thug Life",2025],["Tourist Family",2025],["Retro",2025],["Good Bad Ugly",2025],["Dragon",2025],["Kudumbasthan",2025]];
// OMDb cannot search by actor or genre, so we check the films in our own lists.
// Details are saved in this browser, so each film is only downloaded once.
$("find").onclick = async () => {
  const genre = $("genre").value;
  const actor = $("actor").value.trim().toLowerCase();
  if (actor) return searchActor(actor, genre);
  if (!genre) { statusText.textContent = "Choose a genre or type an actor name."; return; }

  input.value = "";
  history.replaceState(null, "", "?q=");
  const mine = startView();
  statusText.textContent = "Checking film genres…";

  if (!API_KEY.trim() || API_KEY.trim() === "PASTE_YOUR_KEY_HERE") {
    movies = await searchGenreOffline(genre);
    if (mine !== run) return;
    show();
    $("more").hidden = true;
    statusText.textContent = movies.length
      ? `${movies.length} films found for ${genre}`
      : `No films found for ${genre} in the checked catalogue.`;
    return;
  }

  let saved = {};
  try { saved = JSON.parse(localStorage.getItem("catalog")) || {}; } catch {}
  const todo = [...PICKS, ...RECENT, ...ENGLISH].filter(([t]) => !saved[t]);
  let problem = "";
  for (let i = 0; i < todo.length; i += 10) {
    statusText.textContent = `Checking film genres (${i} of ${todo.length})…`;
    await Promise.all(todo.slice(i, i + 10).map(async ([t, y]) => {
      try { saved[t] = await askOmdb({ t, y }); }
      catch (error) { if (error.message !== "Movie not found!") problem = error.message; }
    }));
    try { localStorage.setItem("catalog", JSON.stringify(saved)); } catch {}
    if (mine !== run) return;
  }

  movies = Object.values(saved).filter(movie => {
    const genres = (movie.Genre || "").split(",").map(value => value.trim());
    return genres.includes(genre);
  });
  show();
  $("more").hidden = true;
  statusText.textContent = (movies.length ? `${movies.length} films found for ${genre}` : `No films found for ${genre}.`) +
    (problem ? " (Some details did not load.)" : "");
};

$("english").onclick = () => {
  input.value = "";
  history.replaceState(null, "", "?q=");
  showPicks(ENGLISH, "English picks");
};
$("surprise").onclick = () => {
  const all = [...PICKS, ...ENGLISH];
  const [t, y] = all[Math.floor(Math.random() * all.length)];
  input.value = "";
  showPicks([[t, y]], "Your surprise movie");
};
$("recent").onclick = () => {
  input.value = "";
  history.replaceState(null, "", "?q=");
  startView();
  movies = JSON.parse(localStorage.getItem("recent") || "[]");
  show();
  statusText.textContent = movies.length ? "Recently viewed" : "Open a movie and it will appear here.";
};
$("favs").onclick = () => {
  input.value = "";
  history.replaceState(null, "", "?q=");
  startView();
  movies = getFavourites();
  show();
  statusText.textContent = movies.length ? "My favourites" : "No favourites yet. Open a movie and add it.";
};

// Load up to 500 recent Tamil films from Wikidata, in batches of 20.
let tamil500Rows = [];
let tamil500Index = 0;

async function loadTamil500() {
  input.value = "";
  history.replaceState(null, "", "?q=");
  const mine = run;
  statusText.textContent = "Loading recent Tamil films…";

  if (!API_KEY.trim() || API_KEY.trim() === "PASTE_YOUR_KEY_HERE") {
    const builtIn = [];
    for (const item of [...RECENT, ...PICKS]) {
      if (!builtIn.some(([title]) => title === item[0])) builtIn.push(item);
    }
    const batch = builtIn.slice(tamil500Index, tamil500Index + 20);
    movies.push(...batch.map(([Title, Year]) => ({
      imdbID: "local-" + encodeURIComponent(Title),
      Title,
      Year: String(Year),
      Poster: "N/A",
      Type: "movie"
    })));
    tamil500Index += batch.length;
    show();
    loadMore = loadTamil500;
    $("more").hidden = tamil500Index >= builtIn.length;
    statusText.textContent = `${tamil500Index} Tamil films loaded from the built-in catalogue`;
    return;
  }

  try {
    if (!tamil500Rows.length) {
      const sparql = `SELECT DISTINCT ?film ?imdb ?date WHERE {
        ?film wdt:P31/wdt:P279* wd:Q11424;
              wdt:P364 wd:Q5885;
              wdt:P345 ?imdb;
              wdt:P577 ?date.
        FILTER(STRSTARTS(?imdb, "tt") && ?date >= "2018-01-01T00:00:00Z"^^xsd:dateTime)
      } ORDER BY DESC(?date) LIMIT 500`;
      const response = await fetch("https://query.wikidata.org/sparql?format=json&query=" + encodeURIComponent(sparql));
      const data = await response.json();
      tamil500Rows = data.results.bindings;
      tamil500Index = 0;
    }

    const batch = tamil500Rows.slice(tamil500Index, tamil500Index + 20);
    if (!batch.length) {
      statusText.textContent = "All 500 recent Tamil films have been loaded.";
      return;
    }

    statusText.textContent = `Loading recent Tamil films (${tamil500Index + 1}–${tamil500Index + batch.length})…`;
    const answers = await Promise.allSettled(batch.map(row =>
      pickCache[row.imdb.value] ||= askOmdb({ i: row.imdb.value })));
    if (mine !== run) return;

    movies.push(...answers.filter(a => a.status === "fulfilled").map(a => a.value)
      .filter(movie => movie.Type === "movie"));
    tamil500Index += batch.length;
    show();
    loadMore = loadTamil500;
    $("more").hidden = tamil500Index >= tamil500Rows.length;
    statusText.textContent = `${movies.length} recent Tamil films loaded`;
  } catch (error) {
    if (mine === run) statusText.textContent = "Could not load the Tamil 500 list: " + error.message;
  }
}

$("tamil500").onclick = () => {
  startView();
  tamil500Rows = [];
  tamil500Index = 0;
  movies = [];
  loadTamil500();
};

input.value = new URLSearchParams(location.search).get("q") || "";
search();

// Curated fallback for popular films if Wikidata is temporarily unavailable.
const FALLBACK_GENRES = {
  "Nayakan":"Crime, Drama", "Anbe Sivam":"Comedy, Drama", "Vada Chennai":"Action, Crime, Drama",
  "Ratsasan":"Crime, Horror, Thriller", "Super Deluxe":"Comedy, Crime, Drama",
  "Asuran":"Action, Drama", "Kaithi":"Action, Crime, Thriller", "Soorarai Pottru":"Drama",
  "Jai Bhim":"Crime, Drama", "Vikram":"Action, Crime, Thriller", "Maharaja":"Crime, Drama",
  "Dude":"Comedy, Romance", "Irandu Vaanam":"Drama, Romance",
  "Thevar Magan":"Drama", "Iruvar":"Drama", "Visaranai":"Crime, Drama",
  "Thani Oruvan":"Action, Crime, Thriller", "Pariyerum Perumal":"Drama, Romance",
  "Karnan":"Action, Drama", "Ponniyin Selvan: Part One":"Action, Adventure, Drama",
  "Ghilli":"Action, Romance", "Indian":"Action, Drama", "Anniyan":"Action, Sci-Fi, Thriller",
  "Enthiran":"Action, Sci-Fi", "Soodhu Kavvum":"Comedy, Crime", "Jigarthanda":"Crime, Comedy",
  "96":"Drama, Romance", "Master":"Action, Crime, Drama", "Jailer":"Action, Comedy, Crime",
  "Leo":"Action, Crime, Thriller", "Coolie":"Action, Drama", "Retro":"Action, Romance",
  "Tourist Family":"Comedy, Drama", "Dragon":"Comedy, Drama", "Good Bad Ugly":"Action, Comedy",
  "Thug Life":"Action, Crime, Drama", "Bison Kaalamaadan":"Drama", "Kudumbasthan":"Comedy, Drama",
  "Thulluvadho Ilamai":"Drama, Romance", "Kaadhal Kondein":"Romance, Thriller",
  "Pudhukottaiyilirundhu Saravanan":"Comedy, Drama", "Sullan":"Action, Drama", "Dreams":"Drama",
  "Devathayai Kanden":"Romance", "Adhu Oru Kana Kaalam":"Drama, Romance",
  "Pudhupettai":"Action, Crime, Drama", "Parattai Engira Azhagu Sundaram":"Action, Drama",
  "Polladhavan":"Action, Crime, Drama", "Yaaradi Nee Mohini":"Romance, Drama",
  "Padikkadavan":"Action, Comedy", "Kutty":"Romance, Drama", "Uthamaputhiran":"Romance, Comedy",
  "Aadukalam":"Action, Drama", "Mappillai":"Action, Comedy", "Venghai":"Action, Drama",
  "Mayakkam Enna":"Drama, Romance", "3":"Drama, Romance, Thriller", "Raanjhanaa":"Drama, Romance",
  "Maryan":"Drama, Romance, Adventure", "Naiyaandi":"Romance, Comedy", "Velaiilla Pattathari":"Action, Comedy, Drama",
  "Anegan":"Action, Romance, Thriller", "Shamitabh":"Drama", "Maari":"Action, Comedy",
  "Thanga Magan":"Drama, Romance", "Kodi":"Action, Drama, Thriller", "Pa Paandi":"Drama",
  "Velaiilla Pattathari 2":"Comedy, Drama", "Maari 2":"Action, Comedy", "Asuran":"Action, Drama",
  "Enai Noki Paayum Thota":"Action, Romance, Thriller", "Jagame Thandhiram":"Action, Crime",
  "Atrangi Re":"Drama, Romance", "Maaran":"Action, Thriller", "Thiruchitrambalam":"Drama, Romance, Comedy",
  "Naane Varuvean":"Horror, Thriller", "Vaathi":"Drama", "Captain Miller":"Action, Adventure, Drama",
  "Raayan":"Action, Crime, Drama", "Kuberaa":"Crime, Drama, Thriller", "Idly Kadai":"Drama",
  "Tere Ishk Mein":"Drama, Romance",
  "Marina":"Drama", "Manam Kothi Paravai":"Comedy, Romance", "Kedi Billa Killadi Ranga":"Comedy, Romance",
  "Ethir Neechal":"Comedy, Drama", "Varuthapadatha Valibar Sangam":"Comedy, Romance",
  "Maan Karate":"Action, Romance", "Kaaki Sattai":"Action, Comedy", "Rajini Murugan":"Comedy, Romance",
  "Remo":"Comedy, Romance", "Velaikkaran":"Action, Drama", "Seema Raja":"Action, Comedy",
  "Mr. Local":"Comedy, Romance", "Hero":"Action, Drama", "Doctor":"Comedy, Action, Thriller",
  "Don":"Comedy, Drama", "Prince":"Comedy, Romance", "Maaveeran":"Action, Fantasy",
  "Ayalaan":"Sci-Fi, Adventure", "Amaran":"Action, Drama", "Madharaasi":"Action, Thriller",
  "Parasakthi":"Drama, Action"
};

function classifyGenre(labels) {
  const text = labels.join(" ").toLowerCase().replace(/[^a-z ]/g, " ");
  const groups = {
    Action: /(^| )action( |$)/,
    Comedy: /comedy|satire|romantic comedy/,
    Crime: /crime|gangster|film noir/,
    Drama: /drama|social|biographical/,
    Romance: /romance|romantic|love/,
    Thriller: /thriller|suspense|mystery/,
    Horror: /horror/,
    "Sci-Fi": /science fiction|sci fi|sci-fi|science-fiction/,
    Adventure: /adventure/
  };
  return Object.entries(groups).filter(([, pattern]) => pattern.test(text)).map(([genre]) => genre);
}

async function searchGenreOffline(genre) {
  const allTitles = [...PICKS, ...RECENT, ...ENGLISH];
  const unique = [];
  for (const [title, year] of allTitles) {
    if (!unique.some(item => item[0].toLowerCase() === title.toLowerCase())) {
      unique.push([title, year]);
    }
  }

  const found = [];
  for (const [title, year] of unique) {
    const labels = (FALLBACK_GENRES[title] || "").split(",").map(value => value.trim()).filter(Boolean);
    if (labels.some(label => label.toLowerCase() === genre.toLowerCase())) {
      found.push({
        imdbID: "local-" + encodeURIComponent(title),
        Title: title,
        Year: String(year),
        Poster: "N/A",
        Type: "movie"
      });
    }
  }
  return found;
}
