const id = Number(new URLSearchParams(location.search).get('id'));
const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];

document.getElementById('app').innerHTML = `
    <div class="container py-5">
        <a class="btn btn-outline-secondary mb-4" href="catalog.html">Kembali ke Katalog</a>
        <div class="row g-4">
            <div class="col-md-6"><img class="thumb shadow" src="${product.image}" alt="${product.name}"></div>
            <div class="col-md-6">
                <h1 class="fw-bold">${product.name}</h1>
                <p class="fs-3 fw-bold text-primary">${rupiah(product.price)}</p>
                <p class="lead">${product.description}</p>
                <form id="buy">
                    <label class="form-label" for="buyer">Nama samaran (jangan pakai data asli)</label>
                    <input id="buyer" class="form-control mb-3" required>
                    <button class="btn btn-success">Simulasi Beli</button>
                </form>
                <div id="message" role="status"></div>
            </div>
        </div>
    </div>`;

document.getElementById('buy').addEventListener('submit', e => {
    e.preventDefault();
    const buyer = document.getElementById('buyer').value.trim();
    if (!buyer) return;
    saveOrders([{ buyer, product: product.name, price: product.price, status: 'pending', date: new Date().toLocaleDateString('sv') }, ...getOrders()]);
    e.target.reset();
    document.getElementById('message').innerHTML = '<div class="alert alert-success mt-3">Pesanan simulasi dibuat. Cek di <a href="track.html">Track Order</a>.</div>';
});
