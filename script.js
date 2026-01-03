const API_KEY = '54029667-91a788afffd06b22a358141b5';
const BASE_URL = 'https://pixabay.com/api/';

const gallery = document.getElementById('gallery');
const loadMoreBtn = document.getElementById('loadMore');

let page = 1;
const perPage = 10;

async function fetchImages() {
  try {
    const response = await fetch(
      `${BASE_URL}?key=${API_KEY}&editors_choice=true&image_type=photo&page=${page}&per_page=${perPage}`
    );
    const data = await response.json();

    renderImages(data.hits);
    page += 1;
  } catch (error) {
    console.error('Помилка:', error);
  }
}

function renderImages(images) {
  images.forEach(img => {
    const card = document.createElement('div');
    card.classList.add('card');

    const image = document.createElement('img');
    image.src = img.webformatURL;
    image.alt = img.tags;

    card.appendChild(image);
    gallery.appendChild(card);
  });
}

loadMoreBtn.addEventListener('click', fetchImages);

// перше завантаження
fetchImages();
