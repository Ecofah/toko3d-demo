document.getElementById('app').innerHTML = pageHeader('Track Order', 'Coba ketik "Budi" atau nama dari pesanan simulasi Anda.') + `
    <div class="container py-5">
        <form id="track" class="input-group mb-4">
            <input id="name" class="form-control" placeholder="Nama pembeli" aria-label="Nama pembeli" required>
            <button class="btn btn-dark">Check Status</button>
        </form>
        <div id="result" class="table-responsive"></div>
    </div>`;

document.getElementById('track').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim().toLowerCase();
    const rows = getOrders().filter(o => o.buyer.toLowerCase().includes(name));
    document.getElementById('result').innerHTML = rows.length ? `
        <table class="table table-bordered bg-white">
            <thead class="table-dark"><tr><th>Date</th><th>Item</th><th>Price</th><th>Status</th></tr></thead>
            <tbody>${rows.map(o => `<tr><td>${esc(o.date)}</td><td>${esc(o.product)}</td><td>${rupiah(o.price)}</td><td>${STATUS[o.status]}</td></tr>`).join('')}</tbody>
        </table>` : '<div class="alert alert-danger">Data tidak ditemukan.</div>';
});
