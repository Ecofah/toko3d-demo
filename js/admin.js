// Di aplikasi asli halaman ini dilindungi login. Di demo sengaja dibuka tanpa password.
function render() {
    const orders = getOrders();
    const revenue = orders.filter(o => o.status === 'lunas').reduce((total, o) => total + o.price, 0);
    const stats = [['Total Revenue', rupiah(revenue)], ['Total Pesanan', orders.length], ['Asset Database', PRODUCTS.length]];

    document.getElementById('app').innerHTML = pageHeader('Overview', 'Dashboard admin (demo).') + `
        <div class="container py-4">
            <div class="row g-3 mb-4">
                ${stats.map(([label, value]) => `<div class="col-md-4"><div class="card bg-dark text-white p-4"><small>${label}</small><h2 class="mb-0">${value}</h2></div></div>`).join('')}
            </div>
            <div class="table-responsive">
                <table class="table table-dark align-middle">
                    <thead><tr><th>Client</th><th>Asset</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
                    <tbody>${orders.map((o, i) => `
                        <tr><td>${esc(o.buyer)}</td><td>${esc(o.product)}</td><td>${rupiah(o.price)}</td><td>${STATUS[o.status]}</td>
                        <td>${o.status === 'pending' ? `
                            <button class="btn btn-sm btn-outline-success" data-i="${i}" data-status="lunas" aria-label="Setujui"><i class="bi bi-check-lg"></i></button>
                            <button class="btn btn-sm btn-outline-danger" data-i="${i}" data-status="batal" aria-label="Tolak"><i class="bi bi-x-lg"></i></button>` : '-'}</td></tr>`).join('')}
                    </tbody>
                </table>
            </div>
        </div>`;

    document.querySelectorAll('[data-status]').forEach(button => button.addEventListener('click', () => {
        orders[button.dataset.i].status = button.dataset.status;
        saveOrders(orders);
        render();
    }));
}
render();
