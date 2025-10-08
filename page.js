"use client";

import { useState } from 'react';

const produkData = {
  'Paket Express': [
    { name: "Panel 1GB / Unli", price: 8500, features: ["Masa Aktif +1 Bulan", "Garansi 10 Hari", "RAM: 1000 MB", "Disk: 10000 MB", "CPU: Unlimited"] },
    { name: "Panel 2GB / Unli", price: 9500, features: ["Masa Aktif +1 Bulan", "Garansi 10 Hari", "RAM: 2000 MB", "Disk: 10000 MB", "CPU: Unlimited"] },
    { name: "Panel 3GB / Unli", price: 10500, features: ["Masa Aktif +1 Bulan", "Garansi 10 Hari", "RAM: 3000 MB", "Disk: 10000 MB", "CPU: Unlimited"] }
  ],
  'Paket Normal': [
    { name: "Panel 1GB", price: 2000, features: ["Masa Aktif +1 Bulan", "Garansi 10 Hari", "RAM: 1000 MB", "Disk: 10000 MB", "CPU: 40%"] },
    { name: "Panel 1.5GB", price: 3000, features: ["Masa Aktif +1 Bulan", "Garansi 10 Hari", "RAM: 1500 MB", "Disk: 10000 MB", "CPU: 50%"] },
    { name: "Panel 2GB", price: 4000, features: ["Masa Aktif +1 Bulan", "Garansi 10 Hari", "RAM: 2000 MB", "Disk: 10000 MB", "CPU: 60%"] },
    { name: "Panel 2.5GB", price: 5000, features: ["Masa Aktif +1 Bulan", "Garansi 10 Hari", "RAM: 2500 MB", "Disk: 2500 MB", "CPU: 100%"] },
    { name: "Panel 3GB", price: 6000, features: ["Masa Aktif +1 Bulan", "Garansi 10 Hari", "RAM: 3000 MB", "Disk: 3000 MB", "CPU: 120%"] },
    { name: "Panel 3.5GB", price: 7000, features: ["Masa Aktif +1 Bulan", "Garansi 10 Hari", "RAM: 3500 MB", "Disk: 3500 MB", "CPU: 140%"] },
    { name: "Panel 4GB", price: 8000, features: ["Masa Aktif +1 Bulan", "Garansi 10 Hari", "RAM: 4000 MB", "Disk: 4000 MB", "CPU: 160%"] },
    { name: "Panel 4.5GB", price: 9000, features: ["Masa Aktif +1 Bulan", "Garansi 10 Hari", "RAM: 4500 MB", "Disk: 4500 MB", "CPU: 180%"] },
    { name: "Panel 5GB", price: 10000, features: ["Masa Aktif +1 Bulan", "Garansi 10 Hari", "RAM: 5000 MB", "Disk: 5000 MB", "CPU: 200%"] },
    { name: "Panel 5.5GB", price: 11000, features: ["Masa Aktif +1 Bulan", "Garansi 10 Hari", "RAM: 5500 MB", "Disk: 5500 MB", "CPU: 220%"] },
    { name: "Panel 6GB", price: 12000, features: ["Masa Aktif +1 Bulan", "Garansi 10 Hari", "RAM: 6000 MB", "Disk: 6000 MB", "CPU: 240%"] },
    { name: "Panel 6.5GB", price: 13000, features: ["Masa Aktif +1 Bulan", "Garansi 10 Hari", "RAM: 6500 MB", "Disk: 6500 MB", "CPU: 260%"] },
    { name: "Panel 7GB", price: 14000, features: ["Masa Aktif +1 Bulan", "Garansi 10 Hari", "RAM: 7000 MB", "Disk: 7000 MB", "CPU: 280%"] }
  ],
  'Paket Unlimited': [
    { name: "Panel Unlimited", price: 15000, features: ["Masa Aktif +1 Bulan", "Garansi 10 Hari", "RAM: Unlimited", "Disk: Unlimited", "CPU: Unlimited"] }
  ]
};

const views = {
  HOME: 'home',
  PRODUCTS: 'products',
  CONFIRMATION: 'confirmation',
  PAYMENT: 'payment',
};

export default function HomePage() {
  const [currentView, setCurrentView] = useState(views.HOME);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleBuyButtonClick = (product) => {
    setSelectedProduct(product);
    setCurrentView(views.CONFIRMATION);
  };

  const handleConfirmClick = () => {
    setCurrentView(views.PAYMENT);
  };

  const renderView = () => {
    switch (currentView) {
      case views.HOME:
        return (
          <div className="home-container">
            {/* Bagian Beranda */}
            <section id="beranda" className="dashboard-hero">
              <div className="hero-container">
                <div className="logo-container">
                  <div className="circular-logo">
                    <i className="fas fa-robot"></i>
                  </div>
                </div>
                <div className="hero-content">
                  <h1>OFCDOO</h1>
                  <h2>Layanan Hosting Bot Terbaik untuk Kebutuhan Digitalmu 🚀</h2>
                  <p className="summary-points">
                    <span><i className="fas fa-bolt"></i> Performa Unggul</span>
                    <span><i className="fas fa-shield-alt"></i> Keamanan Terjamin</span>
                    <span><i className="fas fa-headset"></i> Support 24/7</span>
                    <span><i className="fas fa-money-bill-wave"></i> Harga Bersaing</span>
                  </p>
                  <p className="tagline">Bangun bot impianmu tanpa batas, dengan stabilitas dan kecepatan maksimal.</p>
                  <a href="#" className="cta-button" onClick={() => setCurrentView(views.PRODUCTS)}>
                    <i className="fas fa-box-open"></i> Lihat Semua Paket
                  </a>
                </div>
              </div>
            </section>
            
            {/* Bagian Fitur */}
            <section className="features">
              <h3>Kenapa Memilih OFCDOO?</h3>
              <div className="features-grid">
                <div className="feature-card">
                  <i className="fas fa-tachometer-alt icon-feature"></i>
                  <h4>Kecepatan Ekstrem</h4>
                  <p>Server dioptimalkan untuk performa bot terbaik.</p>
                </div>
                <div className="feature-card">
                  <i className="fas fa-shield-alt icon-feature"></i>
                  <h4>Proteksi DDoS</h4>
                  <p>Keamanan tingkat lanjut menjaga botmu dari serangan.</p>
                </div>
                <div className="feature-card">
                  <i className="fas fa-headset icon-feature"></i>
                  <h4>Dukungan Profesional</h4>
                  <p>Tim ahli siap membantumu kapan saja.</p>
                </div>
                <div className="feature-card">
                  <i className="fas fa-wallet icon-feature"></i>
                  <h4>Harga Bersahabat</h4>
                  <p>Berbagai pilihan paket sesuai budgetmu.</p>
                </div>
              </div>
            </section>
          </div>
        );
      case views.PRODUCTS:
        return (
          <section className="packages-page">
            <div className="page-title-section">
              <h1 className="page-title">Daftar Paket Bot Hosting</h1>
              <p className="page-subtitle">Pilih paket yang paling sesuai dengan kebutuhan botmu. Mulai dari paket harian hingga tanpa batas.</p>
            </div>
            {Object.keys(produkData).map(groupTitle => (
              <section key={groupTitle} className="package-group">
                <h2 className="group-title">⚡ {groupTitle}</h2>
                <div className="package-grid">
                  {produkData[groupTitle].map(paket => (
                    <div key={paket.name} className="package-card">
                      <h3>{paket.name}</h3>
                      <p className="price">Rp {paket.price.toLocaleString('id-ID')}</p>
                      <ul className="features-list">
                        {paket.features.map((feature, index) => (
                          <li key={index}>
                            <i className="fas fa-check-circle"></i> {feature}
                          </li>
                        ))}
                      </ul>
                      <a href="#" className="buy-button" onClick={() => handleBuyButtonClick(paket)}>Beli Sekarang</a>
                    </div>
                  ))}
                </div>
              </section>
            ))}
          </section>
        );
      case views.CONFIRMATION:
        return (
          <section className="konfirmasi-page">
            <div className="konfirmasi-card">
              <h2 className="title"><i className="fas fa-receipt"></i> Konfirmasi Pembelian</h2>
              <p>Pastikan detail di bawah ini sudah benar sebelum melanjutkan ke pembayaran.</p>
              <div className="detail-group">
                <div className="detail-item">
                  <span className="label">Nama Paket:</span>
                  <span className="value">{selectedProduct?.name}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Total Harga:</span>
                  <span className="value">Rp {selectedProduct?.price.toLocaleString('id-ID')}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Waktu Transaksi:</span>
                  <span className="value">{new Date().toLocaleString('id-ID')}</span>
                </div>
              </div>
              <a href="#" className="cta-button" onClick={handleConfirmClick}>Lanjutkan ke Pembayaran</a>
            </div>
          </section>
        );
      case views.PAYMENT:
        const whatsappText = `Halo admin, saya ingin konfirmasi pembayaran.\n\nDetail Transaksi:\n- Nama Paket: ${selectedProduct?.name}\n- Jumlah Pembayaran: Rp ${selectedProduct?.price.toLocaleString('id-ID')}\n- Metode Pembayaran: DANA`;
        return (
          <section className="pembayaran-page">
            <div className="pembayaran-card">
              <h2 className="title"><i className="fas fa-wallet"></i> Halaman Pembayaran</h2>
              <p className="summary">Detail Pembelian: <strong>{selectedProduct?.name}</strong></p>
              <p className="summary">Total Pembayaran: <strong>Rp {selectedProduct?.price.toLocaleString('id-ID')}</strong></p>
              <div className="metode-pembayaran-info">
                <h3>Instruksi Pembayaran</h3>
                <div className="payment-method">
                  <div className="method-header">
                    <i className="fas fa-wallet dana-icon"></i>
                    <h4>Pembayaran via DANA</h4>
                  </div>
                  <ul className="payment-details">
                    <li><span>Nomor DANA:</span> <strong>082172992548</strong></li>
                    <li><span>Atas Nama:</span> <strong>******</strong></li>
                  </ul>
                  <p className="instruction">
                    Silakan transfer sesuai total harga yang tertera di atas.
                  </p>
                </div>
              </div>
              <a href={`https://wa.me/6282172992548?text=${encodeURIComponent(whatsappText)}`} className="cta-button konfirmasi-button" target="_blank">
                <i className="fab fa-whatsapp"></i> Konfirmasi Pembayaran
              </a>
              <p className="note">Setelah bayar, silakan klik tombol di atas untuk mengirim bukti transfer ke Admin.</p>
            </div>
          </section>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <div className="overlay-blur"></div>
      <div className="overlay-gradient"></div>
      
      {/* Navigasi dan Footer */}
      <header className="header">
        <nav className="navbar">
          <a href="#" className="nav-logo" onClick={() => setCurrentView(views.HOME)}>OFCDOO</a>
          <ul className="nav-links">
            <li><a href="#" onClick={() => setCurrentView(views.HOME)}>Beranda</a></li>
            <li><a href="#" onClick={() => setCurrentView(views.PRODUCTS)}>Paket & Harga</a></li>
            <li><a href="#">Testimoni</a></li>
            <li><a href="#">Kontak</a></li>
          </ul>
        </nav>
      </header>

      <main className="page-container">
        {renderView()}
      </main>
      
      <footer className="footer">
        <p>&copy; 2025 OFCDOO. Semua Hak Dilindungi.</p>
      </footer>
    </>
  );
}