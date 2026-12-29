const SERVICES = [
    ['box-seam', 'Custom 3D Modeling', 'Aset hard surface dan organic sesuai desain.'],
    ['controller', 'Game Rigging', 'Struktur tulang agar karakter siap dianimasikan.'],
    ['code-slash', 'Scripting Support', 'Bantuan C# untuk mekanik game Unity.']
];
document.getElementById('app').innerHTML = pageHeader('Service Protocols', 'Contoh layanan studio.') + `
    <div class="container py-5">
        <div class="row g-4">
            ${SERVICES.map(([icon, title, text]) => `
                <div class="col-md-4">
                    <div class="card h-100 border-0 shadow-sm rounded-0"><div class="card-body p-4">
                        <i class="bi bi-${icon} display-5 text-warning"></i>
                        <h3 class="fw-bold mt-3">${title}</h3>
                        <p class="text-muted mb-0">${text}</p>
                    </div></div>
                </div>`).join('')}
        </div>
    </div>`;
