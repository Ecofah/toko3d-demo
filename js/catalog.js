document.getElementById('app').innerHTML = pageHeader('Asset Library', 'Koleksi 3D model, animasi, dan texture.') + `
    <div class="container py-4">
        <div class="d-flex flex-wrap gap-2 mb-3">
            ${['all', 'models', 'animations', 'textures'].map(c =>
                `<button class="btn btn-outline-dark btn-sm rounded-0 ${c === 'all' ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('')}
        </div>
        <input id="search" class="form-control rounded-0 border-dark mb-4" placeholder="Cari aset..." aria-label="Cari aset">
        <div id="list" class="row g-4"></div>
    </div>`;

let category = 'all';
function render() {
    const keyword = document.getElementById('search').value.toLowerCase();
    const found = PRODUCTS.filter(p =>
        (category === 'all' || p.category === category) && p.name.toLowerCase().includes(keyword));
    document.getElementById('list').innerHTML = found.map(productCard).join('') || '<p class="text-muted">Data tidak ditemukan.</p>';
}
document.querySelectorAll('[data-cat]').forEach(button => button.addEventListener('click', () => {
    category = button.dataset.cat;
    document.querySelectorAll('[data-cat]').forEach(b => b.classList.toggle('active', b === button));
    render();
}));
document.getElementById('search').addEventListener('input', render);
render();
