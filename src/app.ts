// Estado inicial de nuestra aplicación
interface AppState {
  cartCount: number;
  searchQuery: string;
}

const state: AppState = {
  cartCount: 0,
  searchQuery: ''
};

// Selección de elementos del DOM con tipado estricto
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

// Inicializar cuando cargue el DOM
function initHeroButtons(): void {
  const btnCatalogo = document.getElementById('btn-catalogo') as HTMLButtonElement | null;
  const btnNovedades = document.getElementById('btn-novedades') as HTMLButtonElement | null;

  btnCatalogo?.addEventListener('click', () => {
    const destacadosSection = document.getElementById('libros-destacados');
    destacadosSection?.scrollIntoView({ behavior: 'smooth' });
  });

  btnNovedades?.addEventListener('click', () => {
    const aventuraSection = document.getElementById('nueva-aventura');
    aventuraSection?.scrollIntoView({ behavior: 'smooth' });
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

// Actualiza tu listener al final del archivo:
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHeroButtons();
  initCarousel();
  initNewsletter();
});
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

let currentSlideIndex: number = 0;

function renderShowcaseSlide(index: number): void {
  const book = showcaseBooks[index];
  if (!book) return;

  // Elementos de la portada
  const coverBox = document.getElementById('carousel-cover') as HTMLElement | null;
  const coverTitle = document.getElementById('cover-title') as HTMLElement | null;
  const coverAuthor = document.getElementById('cover-author') as HTMLElement | null;

  // Elementos de detalle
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

  // Formatear contador tipo "01 / 03"
  if (counterEl) {
    const currentFormatted = String(index + 1).padStart(2, '0');
    const totalFormatted = String(showcaseBooks.length).padStart(2, '0');
    counterEl.textContent = `${currentFormatted} / ${totalFormatted}`;
  }

  // Actualizar indicadores (dots)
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
