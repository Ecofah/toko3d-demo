// Komponen yang dipakai semua halaman: menu samping dan kartu produk
const MENU = [
    ['index', 'Home', 'grid-fill'],
    ['catalog', 'Catalog', 'collection-play-fill'],
    ['services', 'Services', 'layers-fill'],
    ['track', 'Track Order', 'search'],
    ['admin', 'Admin Demo', 'speedometer2']
];

document.getElementById('navbar').innerHTML = `
    <div class="sidebar">
        <div class="px-4 mb-3"><h2 class="fw-bold mb-0"><span style="color:#FFD700">NK</span> STUDIO</h2></div>
        <nav class="nav flex-column">
            ${MENU.map(([page, label, icon]) => `
                <a class="nav-link ${document.body.dataset.page === page ? 'active' : ''}" href="${page}.html">
                    <i class="bi bi-${icon} me-2"></i>${label}
                </a>`).join('')}
        </nav>
    </div>`;

const productCard = p => `
    <div class="col-sm-6 col-lg-3">
        <div class="card border-0 rounded-0 shadow-sm h-100">
            <img class="thumb" src="${p.image}" alt="${p.name}">
            <div class="card-body">
                <h5 class="fw-bold text-uppercase">${p.name}</h5>
                <div class="d-flex justify-content-between align-items-center">
                    <span class="fw-bold">${rupiah(p.price)}</span>
                    <a class="btn btn-sm btn-dark rounded-0" href="product.html?id=${p.id}" aria-label="Lihat ${p.name}"><i class="bi bi-arrow-right"></i></a>
                </div>
            </div>
        </div>
    </div>`;

const pageHeader = (title, text) => `
    <div class="bg-dark text-white py-5 border-bottom border-warning border-3">
        <div class="container"><h1 class="fw-bold">${title}</h1><p class="mb-0 text-white-50">${text}</p></div>
    </div>`;
