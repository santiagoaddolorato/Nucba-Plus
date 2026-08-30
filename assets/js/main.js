const cardsContainer = document.querySelector(".cards-container");
const prevBtn = document.querySelector(".left");
const nextBtn = document.querySelector(".right");
const pageNumber = document.querySelector(".page-number");

const ImgBaseUrl = `https://image.tmdb.org/t/p/original/`;

const appState = {
  page: null,
  total: null,
  searchParameter: POPULAR,
};

const showMovies = async () => {
  cardsContainer.innerHTML = renderLoaders();
  const movies = await fetchMovies(appState.searchParameter);
  appState.total = movies.total_pages;
  appState.page = movies.page;
  console.log(movies);
  setPaginationState();
  renderCards(movies.results);
};

const createCardTemplate = (movie) => {
  const { title, poster_path, vote_average, release_date } = movie;
  return `
    <div class="card">
        <img
          loading="lazy"
          src= ${poster_path ? ImgBaseUrl + poster_path : "./assets/img/placeholder.png"}
          alt="${title}"
          class="card-img"
        />
        <div class="card-popularity">${formatVoteAverage(vote_average)}% de popularidad</div>
        <div class="card-content">
          <h2>${title}</h2>
          <p>Fecha de estreno: ${formatDate(release_date)}</p>
        </div>
      </div>
    
    
    `;
};

const formatDate = (date) => {
  const [year, month, day] = date.split("-");
  return `${day}/${month}/${year}`;
};

const formatVoteAverage = (voteaverage) => {
  return Math.floor(voteaverage * 10);
};

const renderCards = (movies) => {
  cardsContainer.innerHTML = movies
    .map((movie) => createCardTemplate(movie))
    .join("");
};

const setPaginationState = () => {
  pageNumber.innerHTML = appState.page;
  togglePreviousBtn(appState.page);
  toggleNextBtn(appState.page, appState.total);
};

const togglePreviousBtn = (page) => {
  if (page === 1) {
    prevBtn.classList.add("disabled");
  } else {
    prevBtn.classList.remove("disabled");
  }
};

const toggleNextBtn = (page, total) => {
  if (page === total) {
    nextBtn.classList.add("disabled");
  } else {
    nextBtn.classList.remove("disabled");
  }
};

const renderLoaders = () => {
  return `
    <div class="lds-ring">
        <div></div>
        <div></div>
        <div></div>
        <div></div>
    </div>
    `;
};

const init = () => {
  window.addEventListener("DOMContentLoaded", showMovies);
};

init();
