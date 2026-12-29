document.getElementById('app').innerHTML = `
    <header class="bg-white py-5">
        <div class="container">
            <div class="row align-items-center">
                <div class="col-lg-6">
                    <h1 class="display-2 fw-bold">Reality<br>Redefined</h1>
                    <p class="lead text-secondary mb-4">Studio untuk 3D Modeling, Animasi Karakter, dan Texturing.</p>
                    <a class="btn btn-dark btn-lg rounded-0" href="catalog.html">Explore Assets</a>
                </div>
                <div class="col-lg-6 text-center"><img class="img-fluid hero-img" src="images/hero.png" alt="Avatar 3D"></div>
            </div>
        </div>
    </header>
    <section class="container py-5">
        <h2 class="fw-bold mb-4">Premium Assets</h2>
        <div class="row g-4">${PRODUCTS.map(productCard).join('')}</div>
    </section>`;
