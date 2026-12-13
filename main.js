// const KEY = '6ecf01a3';
// const URL = 'https://www.omdbapi.com/';

const searchInput = document.getElementById('searchInput');
const statusMessage = document.getElementById('statusMessage');
const moviesGrid = document.getElementById('moviesGrid');

let timer;

searchInput.addEventListener('input', (e) => {
  const query = e.target.value.trim();

  clearTimeout(timer);

  if (!query) {
    moviesGrid.innerHTML = '';
    statusMessage.textContent = 'Почніть вводити назву фільму для пошуку';
    return;
  }

  if (query.length < 3) {
    moviesGrid.innerHTML = '';
    statusMessage.textContent = 'Введіть щонайменше 3 символи!';
    return;
  }

  timer = setTimeout(() => {
    fetchMovies(query);
  }, 200);
});

async function fetchMovies(query) {
  statusMessage.textContent = 'Завантаження...';
  moviesGrid.innerHTML = '';

  try {
    // const response = await fetch(`${URL}?apikey=${KEY}&s=${query}`);
    const response = await fetch(`https://www.omdbapi.com/?apikey=6ecf01a3&s=${query}`);

    if (!response.ok) {
      throw new Error(`Помилка сервера: ${response.status}`);
    }
    const data = await response.json();
    statusMessage.textContent = ''; 
    renderMovies(data.Search);
  } catch (error) {
    console.error('Помилка під час пошуку:', error);
    statusMessage.textContent = 'Не вдалося завантажити дані';
  }
}

function renderMovies(movies) {
  moviesGrid.innerHTML = movies.map((movie) => {
    const poster = movie.Poster;
    return `
      <div class="flex flex-col w-full sm:w-64 bg-dark rounded-md p-3 border border-transparent hover:border-purple">
          <img src="${poster}" alt="${movie.Title}" class="w-full h-72 object-cover rounded mb-2">
          <h3 class="font-bold mb-1">${movie.Title}</h3>
          <p class="text-sm text-gray mt-auto">${movie.Year} • ${movie.Type}</p>
      </div>
    `;
  }).join('');
}