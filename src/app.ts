interface AppState {
  cartCount: number;
  searchQuery: string;
}

interface ShowcaseBook {
  category: string;
  title: string;
  author: string;
  synopsis: string;
  price: string;
  stock: string;
  edition: string;
  coverColor: string;
}

interface FeaturedBook {
  id: number;
  title: string;
  author: string;
  price: string;
  category: string;
  coverColor: string;
}

const state: AppState = {
  cartCount: 0,
  searchQuery: ''
};

const showcaseBooks: ShowcaseBook[] = [
  {
    category: 'NOVELA CONTEMPORÁNEA',
    title: 'Donde empieza el mar',
    author: 'Lucía Vidal',
    synopsis: 'Un regreso inesperado a la costa. Una carta que nunca llegó. Y una historia sobre volver a empezar.',
    price: '18,90 €',
    stock: 'Disponible · ejemplo',
    edition: 'Edición impresa · selección de ejemplo',
    coverColor: '#0d2b45'
  },
  {
    category: 'CIENCIA Y TECNOLOGÍA',
    title: 'Arquitectura del mañana',
    author: 'Mateo Valdés',
    synopsis: 'Un recorrido fascinante por los algoritmos, sistemas distribuidos y las mentes que diseñan el futuro digital.',
    price: '22,50 €',
    stock: 'Disponible · envío inmediato',
    edition: 'Edición tapa dura · selección de ejemplo',
    coverColor: '#1d5a96'
  },
  {
    category: 'NOVELA HISTÓRICA',
    title: 'El último cartógrafo',
    author: 'Clara Montes',
    synopsis: 'En el siglo XVI, un joven trazador de mapas descubre una isla que no figura en los archivos reales.',
    price: '19,90 €',
    stock: 'Últimas unidades · ejemplo',
    edition: 'Edición bolsillo · selección de ejemplo',
    coverColor: '#1b3b2b'
  }
];

const featuredBooks: FeaturedBook[] = [
  {
    id: 1,
    title: '[Título del libro]',
    author: '[Autor]',
    price: '[PRECIO]',
    category: 'Novela',
    coverColor: '#1a66b8'
  },
  {
    id: 2,
    title: '[Título del libro]',
    author: '[Autor]',
    price: '[PRECIO]',
    category: 'Ciencia y tecnología',
    coverColor: '#0f2c4c'
  },
  {
    id: 3,
    title: '[Título del libro]',
    author: '[Autor]',
    price: '[PRECIO]',
    category: 'Historia',
    coverColor: '#4287d6'
  },
  {
    id: 4,
    title: '[Título del libro]',
    author: '[Autor]',
    price: '[PRECIO]',
    category: 'Desarrollo personal',
    coverColor: '#255489'
  }
];

let currentSlideIndex: number = 0;

const searchInput = document.getElementById('search-input') as HTMLInputElement | null;
const cartCountBadge = document.getElementById('cart-count') as HTMLSpanElement | null;

function initNavbar(): void {
  if (!searchInput) return;

  searchInput.addEventListener('input', (event: Event) => {
    const target = event.target as HTMLInputElement;
    state.searchQuery = target.value.trim();
    console.log(`Buscando: "${state.searchQuery}"`);
  });
}

function initHeroButtons(): void {
  const btnCatalogo = document.getElementById('btn-catalogo') as HTMLButtonElement | null;
  const btnNovedades = document.getElementById('btn-novedades') as HTMLButtonElement | null;

  btnCatalogo?.addEventListener('click', () => {
    document.getElementById('libros-destacados')?.scrollIntoView({ behavior: 'smooth' });
  });

  btnNovedades?.addEventListener('click', () => {
    document.getElementById('nueva-aventura')?.scrollIntoView({ behavior: 'smooth' });
  });
}

function renderShowcaseSlide(index: number): void {
  const book = showcaseBooks[index];
  if (!book) return;

  const coverBox = document.getElementById('carousel-cover') as HTMLElement | null;
  const coverTitle = document.getElementById('cover-title') as HTMLElement | null;
  const coverAuthor = document.getElementById('cover-author') as HTMLElement | null;

  const categoryEl = document.getElementById('carousel-category') as HTMLElement | null;
  const titleEl = document.getElementById('carousel-title') as HTMLElement | null;
  const authorEl = document.getElementById('carousel-author') as HTMLElement | null;
  const synopsisEl = document.getElementById('carousel-synopsis') as HTMLElement | null;
  const priceEl = document.getElementById('carousel-price') as HTMLElement | null;
  const stockEl = document.getElementById('carousel-stock') as HTMLElement | null;
  const editionEl = document.getElementById('carousel-edition') as HTMLElement | null;
  const counterEl = document.getElementById('carousel-counter') as HTMLElement | null;

  if (coverBox) coverBox.style.backgroundColor = book.coverColor;
  if (coverTitle) coverTitle.textContent = book.title;
  if (coverAuthor) coverAuthor.textContent = book.author;

  if (categoryEl) categoryEl.textContent = book.category;
  if (titleEl) titleEl.textContent = book.title;
  if (authorEl) authorEl.textContent = book.author;
  if (synopsisEl) synopsisEl.textContent = book.synopsis;
  if (priceEl) priceEl.textContent = book.price;
  if (stockEl) stockEl.textContent = book.stock;
  if (editionEl) editionEl.textContent = book.edition;

  if (counterEl) {
    const currentFormatted = String(index + 1).padStart(2, '0');
    const totalFormatted = String(showcaseBooks.length).padStart(2, '0');
    counterEl.textContent = `${currentFormatted} / ${totalFormatted}`;
  }

  const dots = document.querySelectorAll<HTMLElement>('#carousel-dots .dot');
  dots.forEach((dot, idx) => {
    dot.classList.toggle('active', idx === index);
  });
}

function initCarousel(): void {
  const btnPrev = document.getElementById('btn-prev') as HTMLButtonElement | null;
  const btnNext = document.getElementById('btn-next') as HTMLButtonElement | null;
  const dots = document.querySelectorAll<HTMLElement>('#carousel-dots .dot');

  btnPrev?.addEventListener('click', () => {
    currentSlideIndex = (currentSlideIndex - 1 + showcaseBooks.length) % showcaseBooks.length;
    renderShowcaseSlide(currentSlideIndex);
  });

  btnNext?.addEventListener('click', () => {
    currentSlideIndex = (currentSlideIndex + 1) % showcaseBooks.length;
    renderShowcaseSlide(currentSlideIndex);
  });

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.index);
      if (!isNaN(idx)) {
        currentSlideIndex = idx;
        renderShowcaseSlide(currentSlideIndex);
      }
    });
  });
}

function addToCart(): void {
  state.cartCount += 1;
  if (cartCountBadge) {
    cartCountBadge.textContent = String(state.cartCount);
  }
}

function renderFeaturedBooks(books: FeaturedBook[]): void {
  const grid = document.getElementById('featured-books-grid') as HTMLElement | null;
  if (!grid) return;

  grid.innerHTML = books
    .map(
      (book) => `
      <article class="book-card">
        <div class="book-card-cover" style="background-color: ${book.coverColor}">
          <span class="book-card-cover-author">${book.author.toUpperCase()}</span>
          <h3 class="book-card-cover-title">${book.title}</h3>
        </div>
        <h4 class="book-card-title">${book.title}</h4>
        <p class="book-card-author">${book.author}</p>
        <span class="book-card-price">${book.price}</span>
        <button class="btn-add-cart" data-book-id="${book.id}">
          Agregar al carrito
        </button>
      </article>
    `
    )
    .join('');

  const addButtons = grid.querySelectorAll<HTMLButtonElement>('.btn-add-cart');
  addButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      addToCart();
      const originalText = btn.textContent;
      btn.textContent = '¡Agregado! ✓';
      setTimeout(() => {
        btn.textContent = originalText;
      }, 900);
    });
  });
}

function initCatalog(): void {
  renderFeaturedBooks(featuredBooks);

  const categoryButtons = document.querySelectorAll<HTMLButtonElement>('.category-card');
  const viewAllBtn = document.getElementById('btn-ver-todos');

  categoryButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      categoryButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderFeaturedBooks(featuredBooks);
    });
  });

  viewAllBtn?.addEventListener('click', (e: Event) => {
    e.preventDefault();
    renderFeaturedBooks(featuredBooks);
  });
}

function initNewsletter(): void {
  const form = document.getElementById('newsletter-form') as HTMLFormElement | null;
  const emailInput = document.getElementById('newsletter-email') as HTMLInputElement | null;
  const feedback = document.getElementById('newsletter-feedback') as HTMLElement | null;

  if (!form || !emailInput || !feedback) return;

  form.addEventListener('submit', (event: Event) => {
    event.preventDefault();
    const email = emailInput.value.trim();

    if (!email || !email.includes('@')) {
      feedback.textContent = 'Por favor, ingresa un correo electrónico válido.';
      feedback.style.color = '#ffd2d2';
      return;
    }

    feedback.textContent = `¡Gracias! Hemos registrado ${email} para recibir novedades.`;
    feedback.style.color = '#d4f7e2';
    emailInput.value = '';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHeroButtons();
  initCarousel();
  initCatalog();
  initNewsletter();
});