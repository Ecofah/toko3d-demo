// Pengganti database. Tambah atau ubah produk di sini.
const PRODUCTS = [
    { id: 1, name: 'Karakter Syal Merah', category: 'models', price: 150000, image: 'images/karakter.png', description: 'Contoh model karakter 3D untuk game.' },
    { id: 2, name: 'Sci-Fi Crate', category: 'models', price: 75000, image: 'images/kubus.svg', description: 'Properti kotak low poly untuk level game.' },
    { id: 3, name: 'Crystal Idle Animation', category: 'animations', price: 90000, image: 'images/kristal.svg', description: 'Animasi kristal melayang yang bisa diulang.' },
    { id: 4, name: 'Metal Texture Pack', category: 'textures', price: 50000, image: 'images/tekstur.svg', description: 'Paket tekstur PBR logam.' }
];

const rupiah = n => 'Rp ' + n.toLocaleString('id-ID');

// Teks dari pengguna harus di-escape sebelum dimasukkan ke HTML
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');

// Pesanan disimpan di browser pengunjung saja (localStorage)
const SAMPLE_ORDERS = [
    { buyer: 'Budi Contoh', product: 'Sci-Fi Crate', price: 75000, status: 'lunas', date: '2026-12-01' },
    { buyer: 'Sari Contoh', product: 'Metal Texture Pack', price: 50000, status: 'pending', date: '2026-12-02' }
];
function getOrders() {
    try { return JSON.parse(localStorage.getItem('toko3d-orders')) || SAMPLE_ORDERS; }
    catch (e) { return SAMPLE_ORDERS; }
}
function saveOrders(orders) {
    try { localStorage.setItem('toko3d-orders', JSON.stringify(orders)); } catch (e) {}
}
const STATUS = {
    lunas: '<span class="badge bg-success">COMPLETED</span>',
    pending: '<span class="badge bg-warning text-dark">PENDING</span>',
    batal: '<span class="badge bg-danger">CANCELED</span>'
};
