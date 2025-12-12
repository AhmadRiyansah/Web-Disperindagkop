// Filter functionality for Pengumuman page
document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const filterBtns = document.querySelectorAll('.bidang-filter-btn');
    const bidangSelect = document.getElementById('bidangFilter');
    const kategoriSelect = document.getElementById('kategoriFilter');
    const tahunSelect = document.getElementById('tahunFilter');
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.querySelector('.search-btn');
    const pengumumanCards = document.querySelectorAll('.pengumuman-card');
    const kategoriLinks = document.querySelectorAll('.kategori-list a');

    // Current filter state
    let currentFilters = {
        bidang: 'semua',
        kategori: 'semua',
        tahun: 'semua',
        search: ''
    };

    // Apply all filters function
    function applyFilters() {
        let hasVisibleCards = false;
        
        pengumumanCards.forEach(card => {
            const cardBidang = card.getAttribute('data-bidang');
            const cardKategori = card.getAttribute('data-kategori');
            const cardTahun = card.getAttribute('data-tahun');
            const cardTitle = card.querySelector('.pengumuman-title').textContent.toLowerCase();
            const cardExcerpt = card.querySelector('.pengumuman-excerpt').textContent.toLowerCase();
            const searchTerm = currentFilters.search.toLowerCase();

            // Check if card matches all active filters
            const matchesBidang = currentFilters.bidang === 'semua' || cardBidang === currentFilters.bidang;
            const matchesKategori = currentFilters.kategori === 'semua' || cardKategori === currentFilters.kategori;
            const matchesTahun = currentFilters.tahun === 'semua' || cardTahun === currentFilters.tahun;
            const matchesSearch = !searchTerm || 
                                cardTitle.includes(searchTerm) || 
                                cardExcerpt.includes(searchTerm);

            // Show or hide card based on filters
            if (matchesBidang && matchesKategori && matchesTahun && matchesSearch) {
                card.classList.remove('hidden');
                hasVisibleCards = true;
            } else {
                card.classList.add('hidden');
            }
        });

        // Show no results message if needed
        showNoResultsMessage(!hasVisibleCards);
        
        // Update active states
        updateActiveStates();
    }

    // Show/hide no results message
    function showNoResultsMessage(show) {
        let noResultsMsg = document.querySelector('.no-results');
        
        if (show && !noResultsMsg) {
            noResultsMsg = document.createElement('div');
            noResultsMsg.className = 'no-results';
            noResultsMsg.innerHTML = `
                <i class="fas fa-search"></i>
                <h3>Tidak ada pengumuman yang ditemukan</h3>
                <p>Coba ubah filter pencarian atau kata kunci</p>
            `;
            document.querySelector('.pengumuman-list').appendChild(noResultsMsg);
        } else if (!show && noResultsMsg) {
            noResultsMsg.remove();
        }
    }

    // Update active filter states
    function updateActiveStates() {
        // Update quick filter buttons
        filterBtns.forEach(btn => {
            if (btn.getAttribute('data-bidang') === currentFilters.bidang) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        // Update dropdowns
        if (bidangSelect) bidangSelect.value = currentFilters.bidang;
        if (kategoriSelect) kategoriSelect.value = currentFilters.kategori;
        if (tahunSelect) tahunSelect.value = currentFilters.tahun;
    }

    // Reset all filters
    function resetFilters() {
        currentFilters = {
            bidang: 'semua',
            kategori: 'semua',
            tahun: 'semua',
            search: ''
        };
        applyFilters();
    }

    // Event listeners for bidang filter buttons
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            currentFilters.bidang = this.getAttribute('data-bidang');
            applyFilters();
        });
    });

    // Event listener for kategori sidebar links
    kategoriLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            currentFilters.kategori = this.getAttribute('data-kategori');
            applyFilters();
        });
    });

    // Event listeners for dropdowns
    if (bidangSelect) {
        bidangSelect.addEventListener('change', function() {
            currentFilters.bidang = this.value;
            applyFilters();
        });
    }

    if (kategoriSelect) {
        kategoriSelect.addEventListener('change', function() {
            currentFilters.kategori = this.value;
            applyFilters();
        });
    }

    if (tahunSelect) {
        tahunSelect.addEventListener('change', function() {
            currentFilters.tahun = this.value;
            applyFilters();
        });
    }

    // Event listeners for search
    if (searchInput) {
        // Search on button click
        if (searchBtn) {
            searchBtn.addEventListener('click', function() {
                currentFilters.search = searchInput.value;
                applyFilters();
            });
        }

        // Search on Enter key
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                currentFilters.search = this.value;
                applyFilters();
            }
        });

        // Real-time search (optional - bisa diaktifkan jika diinginkan)
        // searchInput.addEventListener('input', function() {
        //     currentFilters.search = this.value;
        //     applyFilters();
        // });
    }

    // Add reset filter functionality
    const resetBtn = document.createElement('button');
    resetBtn.textContent = 'Reset Filter';
    resetBtn.className = 'reset-filter-btn';
    resetBtn.style.cssText = `
        padding: 8px 16px;
        border: 1px solid #dc3545;
        background: white;
        color: #dc3545;
        border-radius: 6px;
        cursor: pointer;
        font-size: 0.9rem;
        transition: all 0.3s;
        margin-left: auto;
    `;
    
    resetBtn.addEventListener('mouseenter', function() {
        this.style.background = '#dc3545';
        this.style.color = 'white';
    });
    
    resetBtn.addEventListener('mouseleave', function() {
        this.style.background = 'white';
        this.style.color = '#dc3545';
    });
    
    resetBtn.addEventListener('click', resetFilters);

    // Add reset button to filter section
    const filterGroup = document.querySelector('.filter-group');
    if (filterGroup) {
        filterGroup.appendChild(resetBtn);
    }

    // Initialize
    applyFilters();
});