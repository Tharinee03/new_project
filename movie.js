const statusText = document.getElementById("status");
const container = document.getElementById("movie");
const page = new URLSearchParams(location.search);

document.getElementById("back").href =
  "index.html?q=" + encodeURIComponent(page.get("q") || "");

async function showMovie() {
  // Local catalog entries can be opened without an API key.
  if (page.get("id")?.startsWith("local-")) {
    const title = page.get("title") || "Movie";
    const year = page.get("year") || "";
    document.title = title;
    statusText.textContent = "";

    const info = make("div");
    info.append(make("h1", title), make("p", year),
      make("p", "This film is from the built-in catalogue. Add an OMDb key for full plots and ratings."));

    const save = make("button");
    const movie = { imdbID: page.get("id"), Title: title, Year: year, Poster: "N/A" };
    const isSaved = () => getFavourites().some(f => f.imdbID === movie.imdbID);
    const label = () => save.textContent = isSaved() ? "Remove from favourites" : "Add to favourites";
    save.onclick = () => {
      const others = getFavourites().filter(f => f.imdbID !== movie.imdbID);
      if (!isSaved()) others.push(movie);
      localStorage.setItem("favourites", JSON.stringify(others));
      label();
    };
    label();

    const trailer = makeTrailerLink(title, year);
    const fullMovie = makeFullMovieLink(title, year);

    const actions = make("div", "", "tools");
    actions.append(save, trailer, fullMovie);
    info.append(actions);
    container.append(makePoster(movie), info);
    return;
  }

  try {
    const movie = await askOmdb({ i: page.get("id"), plot: "full" });
    document.title = movie.Title;
    statusText.textContent = "";

    const info = make("div");
    info.append(make("h1", movie.Title), make("p", movie.Year), make("p", movie.Plot));

    const list = make("dl");
    const facts = [
      ["Genre", movie.Genre],
      ["Language", movie.Language],
      ["Runtime", movie.Runtime],
      ["Awards", movie.Awards],
      ["Director", movie.Director],
      ["Cast", movie.Actors],
      ["IMDb rating", movie.imdbRating],
      ...(movie.Ratings || []).filter(r => r.Source !== "Internet Movie Database")
                              .map(r => [r.Source, r.Value])
    ];
    for (const [label, value] of facts) {
      list.append(make("dt", label), make("dd", value));
    }

    const save = make("button");
    const isSaved = () => getFavourites().some(f => f.imdbID === movie.imdbID);
    const label = () => save.textContent = isSaved() ? "Remove from favourites" : "Add to favourites";
    save.onclick = () => {
      const others = getFavourites().filter(f => f.imdbID !== movie.imdbID);
      const { imdbID, Title, Year, Poster } = movie;
      if (!isSaved()) others.push({ imdbID, Title, Year, Poster });
      localStorage.setItem("favourites", JSON.stringify(others));
      label();
    };
    label();

    const trailer = makeTrailerLink(movie.Title, movie.Year);
    const fullMovie = makeFullMovieLink(movie.Title, movie.Year);

    const actions = make("div", "", "tools");
    const stars = make("select");
    stars.setAttribute("aria-label", "My rating");
    ["My rating", "1 star", "2 stars", "3 stars", "4 stars", "5 stars"]
      .forEach((text, n) => stars.add(new Option(text, n)));
    stars.value = localStorage.getItem("rating-" + movie.imdbID) || 0;
    stars.onchange = () => localStorage.setItem("rating-" + movie.imdbID, stars.value);

    // Keep the last 10 movies you opened
    const { imdbID, Title, Year, Poster } = movie;
    const old = JSON.parse(localStorage.getItem("recent") || "[]").filter(m => m.imdbID !== imdbID);
    localStorage.setItem("recent", JSON.stringify([{ imdbID, Title, Year, Poster }, ...old].slice(0, 10)));

    actions.append(save, stars, trailer, fullMovie);
    info.append(actions, list);
    container.append(makePoster(movie), info);
  } catch (error) {
    statusText.textContent = "Could not load this movie: " + error.message;
  }
}

showMovie();
