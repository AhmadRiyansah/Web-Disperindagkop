// Data berita dummy untuk front-end
const beritaData = [
    {
        id: 1,
        judul: "Peluncuran Program Bantuan UMKM 2025",
        bidang: "ukm",
        kategori: "berita-utama",
        tahun: "2025",
        featured: true,
        gambar: "img/galeri1.jpeg",
        excerpt: "Disperindagkop Kota Lhokseumawe meluncurkan program bantuan modal usaha bagi UMKM dengan total anggaran Rp 5 miliar.",
        tanggal: "2025-03-20",
        penulis: "Admin Disperindagkop",
        views: 1500
    },
    {
        id: 2,
        judul: "Sertifikasi Halal Gratis untuk 500 Pelaku Usaha",
        bidang: "perdagangan",
        kategori: "kegiatan",
        tahun: "2025",
        featured: true,
        gambar: "img/galeri2.jpeg",
        excerpt: "Disperindagkop bekerja sama dengan BPJPH memberikan sertifikasi halal gratis bagi 500 pelaku usaha UMKM.",
        tanggal: "2025-03-18",
        penulis: "Tim Halal Disperindagkop",
        views: 1200
    },
    {
        id: 3,
        judul: "Pameran Industri Kreatif Raup Rp 2,3 Miliar",
        bidang: "perindustrian",
        kategori: "prestasi",
        tahun: "2025",
        featured: true,
        gambar: "img/galeri3.jpeg",
        excerpt: "Pameran industri kreatif yang diselenggarakan Disperindagkop berhasil meraup transaksi senilai Rp 2,3 miliar.",
        tanggal: "2025-03-15",
        penulis: "Tim Event Disperindagkop",
        views: 892
    },
    {
        id: 4,
        judul: "Koperasi 'Sejahtera' Raih Penghargaan Nasional",
        bidang: "koperasi",
        kategori: "prestasi",
        tahun: "2025",
        featured: true,
        gambar: "img/galeri4.jpeg",
        excerpt: "Koperasi 'Sejahtera' dari Kota Lhokseumawe meraih penghargaan sebagai Koperasi Terbaik Tingkat Nasional 2025.",
        tanggal: "2025-03-12",
        penulis: "Bidang Koperasi",
        views: 756
    },
    {
        id: 5,
        judul: "Workshop Digital Marketing untuk Pelaku Usaha",
        bidang: "ukm",
        kategori: "kegiatan",
        tahun: "2024",
        featured: false,
        gambar: "img/galeri1.jpeg",
        excerpt: "Workshop digital marketing gratis untuk membantu pelaku usaha memasarkan produk secara online.",
        tanggal: "2024-11-10",
        penulis: "Tim UMKM Digital",
        views: 543
    },
    {
        id: 6,
        judul: "Pengawasan Pasar Tradisional Ketat Menjelang Lebaran",
        bidang: "perdagangan",
        kategori: "informasi",
        tahun: "2024",
        featured: false,
        gambar: "img/galeri2.jpeg",
        excerpt: "Disperindagkop meningkatkan pengawasan pasar tradisional untuk menjaga stabilitas harga.",
        tanggal: "2024-04-01",
        penulis: "Tim Pengawasan Pasar",
        views: 678
    },
    {
        id: 7,
        judul: "Peningkatan Daya Saing Industri",
        bidang: "perindustrian",
        kategori: "informasi",
        tahun: "2024",
        featured: false,
        gambar: "img/galeri3.jpeg",
        excerpt: "Strategi peningkatan daya saing industri di kancah global...",
        tanggal: "2024-01-09",
        penulis: "Tim Industri",
        views: 432
    },
    {
        id: 8,
        judul: "Peluang Ekspor Produk Lokal",
        bidang: "perdagangan", 
        kategori: "informasi",
        tahun: "2024",
        featured: false,
        gambar: "img/galeri4.jpeg",
        excerpt: "Peluang ekspor produk lokal ke pasar ASEAN semakin terbuka...", 
        tanggal: "2024-01-08",
        penulis: "Tim Ekspor",
        views: 389
    },
    {
        id: 9,
        judul: "Koperasi Syariah Tumbuh Pesat",
        bidang: "koperasi",
        kategori: "prestasi",
        tahun: "2024",
        featured: false,
        gambar: "img/galeri1.jpeg",
        excerpt: "Perkembangan koperasi syariah menunjukkan tren positif...",
        tanggal: "2024-01-07",
        penulis: "Tim Koperasi",
        views: 321
    },
    {
        id: 10,
        judul: "Digitalisasi Pasar Tradisional",
        bidang: "perdagangan",
        kategori: "kegiatan",
        tahun: "2024",
        featured: false,
        gambar: "img/galeri2.jpeg",
        excerpt: "Transformasi digital pasar tradisional dongkrak omzet...",
        tanggal: "2024-01-06",
        penulis: "Tim Digital",
        views: 456
    },
    {
        id: 11,
        judul: "Pelatihan Kewirausahaan Pemuda",
        bidang: "ukm",
        kategori: "kegiatan",
        tahun: "2024",
        featured: false,
        gambar: "img/galeri3.jpeg",
        excerpt: "Pelatihan kewirausahaan untuk generasi muda sukses...",
        tanggal: "2024-01-05",
        penulis: "Tim Pemuda",
        views: 298
    },
    {
        id: 12,
        judul: "Industri 4.0 di Sektor Manufaktur",
        bidang: "perindustrian",
        kategori: "informasi",
        tahun: "2024",
        featured: false,
        gambar: "img/galeri4.jpeg",
        excerpt: "Implementasi industri 4.0 tingkatkan efisiensi produksi...",
        tanggal: "2024-01-04",
        penulis: "Tim Manufaktur",
        views: 567
    }
];

// ========== PAGINATION CONFIG ==========
const itemsPerPage = 6;
let currentPage = 1;
let currentData = []; // Menyimpan data yang sedang difilter

// ========== FORMATTING FUNCTIONS ==========
function formatTanggal(tanggal) {
    const options = { day: 'numeric', month: 'long', year: 'numeric' };
    return new Date(tanggal).toLocaleDateString('id-ID', options);
}

function formatAngka(angka) {
    return angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// ========== PAGINATION FUNCTIONS ==========
function renderPagination() {
    const totalPages = Math.ceil(currentData.length / itemsPerPage);
    const paginationContainer = document.querySelector('.pagination');
    
    if (!paginationContainer) {
        console.error('Pagination container tidak ditemukan');
        return;
    }
    
    if (totalPages <= 1) {
        paginationContainer.innerHTML = '';
        return;
    }
    
    let paginationHTML = '';
    
    // Tombol Previous
    paginationHTML += `
        <li class="page-item ${currentPage === 1 ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="changePage(${currentPage - 1}); return false;">
                <i class="fas fa-chevron-left"></i>
                Sebelumnya
            </a>
        </li>
    `;
    
    // Tombol Nomor Halaman
    for (let i = 1; i <= totalPages; i++) {
        paginationHTML += `
            <li class="page-item ${currentPage === i ? 'active' : ''}">
                <a class="page-link" href="#" onclick="changePage(${i}); return false;">${i}</a>
            </li>
        `;
    }
    
    // Tombol Next
    paginationHTML += `
        <li class="page-item ${currentPage === totalPages ? 'disabled' : ''}">
            <a class="page-link" href="#" onclick="changePage(${currentPage + 1}); return false;">
                Selanjutnya
                <i class="fas fa-chevron-right"></i>
            </a>
        </li>
    `;
    
    paginationContainer.innerHTML = paginationHTML;
}

function changePage(page) {
    const totalPages = Math.ceil(currentData.length / itemsPerPage);
    
    if (page >= 1 && page <= totalPages) {
        currentPage = page;
        displayBerita(currentData);
        
        // Scroll ke atas sedikit untuk UX yang better
        window.scrollTo({
            top: document.querySelector('.featured-berita').offsetTop - 100,
            behavior: 'smooth'
        });
    }
    
    return false;
}

// ========== BERITA DISPLAY FUNCTION ==========
function displayBerita(data) {
    const container = document.querySelector('.featured-berita');
    currentData = data; // Simpan data current untuk pagination
    
    if (data.length === 0) {
        container.innerHTML = `
            <div class="no-data-message">
                <i class="fas fa-search fa-3x mb-3"></i>
                <h3>Tidak ada berita yang ditemukan</h3>
                <p>Coba ubah filter atau kata kunci pencarian Anda.</p>
            </div>
        `;
        // Sembunyikan pagination jika tidak ada data
        document.querySelector('.pagination').innerHTML = '';
        return;
    }

    // Hitung data untuk halaman current
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentPageData = data.slice(startIndex, endIndex);

    container.innerHTML = currentPageData.map(berita => `
        <div class="featured-card">
            <div class="featured-image">
                <img src="${berita.gambar}" alt="${berita.judul}">
                ${berita.featured ? '<div class="featured-badge">Featured</div>' : ''}
            </div>
            <div class="featured-content">
                <span class="berita-category category-${berita.kategori.split('-')[0]}">${berita.kategori.replace('-', ' ').toUpperCase()}</span>
                <h2 class="featured-title">${berita.judul}</h2>
                <p class="featured-excerpt">${berita.excerpt}</p>
                <div class="featured-meta">
                    <span class="berita-date">
                        <i class="far fa-calendar"></i>
                        ${formatTanggal(berita.tanggal)}
                    </span>
                    <span class="berita-author">
                        <i class="far fa-user"></i>
                        ${berita.penulis}
                    </span>
                    <span class="berita-views">
                        <i class="far fa-eye"></i>
                        ${formatAngka(berita.views)} dilihat
                    </span>
                </div>
                <a href="#" class="read-more featured-read-more" onclick="lihatDetail(${berita.id})">
                    Baca Selengkapnya
                    <i class="fas fa-arrow-right"></i>
                </a>
            </div>
        </div>
    `).join('');

    // Render pagination
    renderPagination();
}

// ========== FILTER FUNCTIONS ==========
function filterBerita() {
    const bidangFilter = document.getElementById('bidangFilter').value;
    const kategoriFilter = document.getElementById('kategoriFilter').value;
    const tahunFilter = document.getElementById('tahunFilter').value;
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    
    // Dapatkan bidang dari quick filter yang aktif
    const activeBidangFilter = document.querySelector('.bidang-filter-btn.active')?.dataset.bidang || 'semua';

    const filteredData = beritaData.filter(berita => {
        // Filter bidang (prioritaskan quick filter jika digunakan)
        const bidang = activeBidangFilter !== 'semua' ? activeBidangFilter : bidangFilter;
        const matchBidang = bidang === 'semua' || berita.bidang === bidang;
        
        // Filter kategori
        const matchKategori = kategoriFilter === 'semua' || berita.kategori === kategoriFilter;
        
        // Filter tahun
        const matchTahun = tahunFilter === 'semua' || berita.tahun === tahunFilter;
        
        // Filter pencarian
        const matchSearch = !searchTerm || 
            berita.judul.toLowerCase().includes(searchTerm) || 
            berita.excerpt.toLowerCase().includes(searchTerm) ||
            berita.penulis.toLowerCase().includes(searchTerm);

        return matchBidang && matchKategori && matchTahun && matchSearch;
    });

    // Reset ke halaman 1 ketika filter berubah
    currentPage = 1;
    displayBerita(filteredData);
}

// ========== SETUP FUNCTIONS ==========
function setupQuickFilter() {
    const quickFilterBtns = document.querySelectorAll('.bidang-filter-btn');
    
    quickFilterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Hapus active class dari semua button
            quickFilterBtns.forEach(b => b.classList.remove('active'));
            // Tambah active class ke button yang diklik
            this.classList.add('active');
            
            // Apply filter
            filterBerita();
        });
    });
}

function resetFilters() {
    // Reset dropdowns
    document.getElementById('bidangFilter').value = 'semua';
    document.getElementById('kategoriFilter').value = 'semua';
    document.getElementById('tahunFilter').value = 'semua';
    document.getElementById('searchInput').value = '';
    
    // Reset quick filter
    document.querySelectorAll('.bidang-filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector('.bidang-filter-btn[data-bidang="semua"]').classList.add('active');
    
    // Reset ke halaman 1 dan tampilkan semua berita
    currentPage = 1;
    displayBerita(beritaData);
}

function lihatDetail(id) {
    const berita = beritaData.find(b => b.id === id);
    if (berita) {
        alert(`Detail Berita: ${berita.judul}\n\nFitur detail berita akan dikembangkan kemudian.`);
    }
}

// ========== INITIALIZATION ==========
document.addEventListener('DOMContentLoaded', function() {
    // Tampilkan semua berita saat pertama kali load
    currentData = beritaData; // Set current data ke semua berita
    displayBerita(beritaData);
    
    // Setup quick filter
    setupQuickFilter();
    
    // Event listeners untuk filter dropdown
    document.getElementById('bidangFilter').addEventListener('change', filterBerita);
    document.getElementById('kategoriFilter').addEventListener('change', filterBerita);
    document.getElementById('tahunFilter').addEventListener('change', filterBerita);
    
    // Event listener untuk search input
    document.getElementById('searchInput').addEventListener('input', filterBerita);
    
    // Event listener untuk tombol search
    document.getElementById('searchButton').addEventListener('click', filterBerita);
    
    // Event listener untuk tombol reset
    document.getElementById('resetFilter').addEventListener('click', resetFilters);
    
    // Juga trigger search ketika tekan Enter di search input
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            filterBerita();
        }
    });
});

// Event listener untuk quick filter yang sudah ada di HTML
document.querySelectorAll('.bidang-filter-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.bidang-filter-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        filterBerita();
    });
});