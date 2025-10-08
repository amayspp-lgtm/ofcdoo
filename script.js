document.addEventListener('DOMContentLoaded', () => {
    const viewProductsBtn = document.getElementById('view-products-btn');
    const productList = document.getElementById('product-list');

    // Data produk
    const products = [
        { name: 'PANEL BOT 1GB', price: 'Rp 2.000', specs: ['Masa Aktif: 1 Bulan', 'Garansi: 10 Hari', 'RAM: 1000 MB', 'Disk: 1000 MB', 'CPU: 40%'] },
        { name: 'PANEL BOT 1.5GB', price: 'Rp 3.000', specs: ['Masa Aktif: 1 Bulan', 'Garansi: 10 Hari', 'RAM: 1500 MB', 'Disk: 1500 MB', 'CPU: 60%'] },
        { name: 'PANEL BOT 2GB', price: 'Rp 4.000', specs: ['Masa Aktif: 1 Bulan', 'Garansi: 10 Hari', 'RAM: 2000 MB', 'Disk: 2000 MB', 'CPU: 80%'] },
        { name: 'PANEL BOT 2.5GB', price: 'Rp 5.000', specs: ['Masa Aktif: 1 Bulan', 'Garansi: 10 Hari', 'RAM: 2500 MB', 'Disk: 2500 MB', 'CPU: 100%'] },
        { name: 'PANEL BOT 3GB', price: 'Rp 6.000', specs: ['Masa Aktif: 1 Bulan', 'Garansi: 10 Hari', 'RAM: 3000 MB', 'Disk: 3000 MB', 'CPU: 120%'] },
        { name: 'PANEL BOT 3.5GB', price: 'Rp 7.000', specs: ['Masa Aktif: 1 Bulan', 'Garansi: 10 Hari', 'RAM: 3500 MB', 'Disk: 3500 MB', 'CPU: 140%'] },
        { name: 'PANEL BOT 4GB', price: 'Rp 8.000', specs: ['Masa Aktif: 1 Bulan', 'Garansi: 10 Hari', 'RAM: 4000 MB', 'Disk: 4000 MB', 'CPU: 160%'] },
        { name: 'PANEL BOT 4.5GB', price: 'Rp 9.000', specs: ['Masa Aktif: 1 Bulan', 'Garansi: 10 Hari', 'RAM: 4500 MB', 'Disk: 4500 MB', 'CPU: 180%'] },
        { name: 'PANEL BOT 5GB', price: 'Rp 10.000', specs: ['Masa Aktif: 1 Bulan', 'Garansi: 10 Hari', 'RAM: 5000 MB', 'Disk: 5000 MB', 'CPU: 200%'] },
        { name: 'PANEL BOT 5.5GB', price: 'Rp 11.000', specs: ['Masa Aktif: 1 Bulan', 'Garansi: 10 Hari', 'RAM: 5500 MB', 'Disk: 5500 MB', 'CPU: 220%'] },
        { name: 'PANEL BOT 6GB', price: 'Rp 12.000', specs: ['Masa Aktif: 1 Bulan', 'Garansi: 10 Hari', 'RAM: 6000 MB', 'Disk: 6000 MB', 'CPU: 240%'] },
        { name: 'PANEL BOT 6.5GB', price: 'Rp 13.000', specs: ['Masa Aktif: 1 Bulan', 'Garansi: 10 Hari', 'RAM: 6500 MB', 'Disk: 6500 MB', 'CPU: 260%'] },
        { name: 'PANEL BOT 7GB', price: 'Rp 14.000', specs: ['Masa Aktif: 1 Bulan', 'Garansi: 10 Hari', 'RAM: 7000 MB', 'Disk: 7000 MB', 'CPU: 280%'] },
        { name: 'PANEL BOT UNLIMITED', price: 'Rp 15.000', specs: ['Masa Aktif: 1 Bulan', 'Garansi: 10 Hari', 'RAM: Unlimited', 'Disk: Unlimited', 'CPU: Unlimited'] },
    ];
    
    viewProductsBtn.addEventListener('click', () => {
        // Scroll ke bagian produk
        productList.scrollIntoView({ behavior: 'smooth' });
        
        // Hapus konten yang ada
        productList.innerHTML = '';
        
        // Tampilkan semua produk
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.classList.add('product-card');

            const specsList = product.specs.map(spec => `<li>${spec}</li>`).join('');

            productCard.innerHTML = `
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">${product.price}</p>
                <ul class="specs-list">${specsList}</ul>
                <button class="buy-button">BELI SEKARANG</button>
            `;
            productList.appendChild(productCard);
        });
        // Pastikan bagian produk terlihat
        productList.classList.add('visible');
    });
});