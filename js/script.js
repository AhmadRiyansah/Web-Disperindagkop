// ===== CAROUSEL + TEXT ANIMATION =====
(function(){
  const slides = document.querySelectorAll(".slide");
  const heroContent = document.querySelector(".hero-content");
  let current = 0;
  const duration = 7000; // 6s tampil + 1s transisi

  function nextSlide(){
    let oldSlide = slides[current];
    current = (current + 1) % slides.length;
    let newSlide = slides[current];

    // Slide baru aktif dulu (di belakang)
    newSlide.classList.add("active");

    // Slide lama keluar
    oldSlide.classList.add("exiting");

    setTimeout(() => {
      oldSlide.classList.remove("active", "exiting");
    }, 1000);

    // ==== Text sinkron ====
    heroContent.classList.remove("active");
    heroContent.classList.add("exiting");

    setTimeout(() => {
      heroContent.classList.remove("exiting");
      heroContent.classList.add("active");
    }, 330); // muncul setelah fade out selesai
  }

   window.addEventListener("load", () => {
    if (slides.length > 0) {
      slides[0].classList.add("active");
      setTimeout(nextSlide, duration);
      setInterval(nextSlide, duration);
    }

    if (heroContent) {
      heroContent.classList.add("active");
    }
  });
})();

// ===== NAVBAR + TOPBAR BEHAVIOR =====
(function(){
  const navbar = document.querySelector(".navbar");
  const topbar = document.querySelector(".top-bar");

  function updateNavbar(){
    if(window.scrollY > 150){
      navbar.classList.add("scrolled","at-top");
      topbar.classList.add("hidden");
    } else {
      navbar.classList.remove("scrolled","at-top");
      topbar.classList.remove("hidden");
    }
  }

  window.addEventListener("DOMContentLoaded", updateNavbar);
  window.addEventListener("load", updateNavbar);
  window.addEventListener("scroll", updateNavbar);
})();

// ==== ANIMASI FADE-IN SAAT DI-SCROLL ====
document.addEventListener("DOMContentLoaded", () => {
  const fadeEls = document.querySelectorAll('.fade-in');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
      }
    });
  }, { threshold: 0.2 });

  fadeEls.forEach(el => observer.observe(el));
});

// === GALERI: AUTO-SCROLL TANPA BALIK (INFINITE KE KANAN) ===
document.addEventListener("DOMContentLoaded", () => {
  const gallerySlider = document.querySelector(".gallery-slider");
  const prevBtn = document.querySelector(".prev-gallery");
  const nextBtn = document.querySelector(".next-gallery");

  if (!gallerySlider) return;

  // Gandakan isi galeri di awal
  gallerySlider.innerHTML += gallerySlider.innerHTML;

  let scrollSpeed = 0.6;
  let isPaused = false;

  function autoScroll() {
    if (!isPaused) {
      gallerySlider.scrollLeft += scrollSpeed;

      // Kalau sudah mendekati ujung, gandakan lagi supaya tak pernah habis
      if (gallerySlider.scrollLeft >= gallerySlider.scrollWidth - gallerySlider.clientWidth - 5) {
        gallerySlider.innerHTML += gallerySlider.innerHTML;
      }
    }
    requestAnimationFrame(autoScroll);
  }

  requestAnimationFrame(autoScroll);

  // Pause saat hover
  gallerySlider.addEventListener("mouseenter", () => (isPaused = true));
  gallerySlider.addEventListener("mouseleave", () => (isPaused = false));

  // Fungsi scroll manual tombol
  function manualScroll(delta) {
    isPaused = true;
    gallerySlider.scrollBy({ left: delta, behavior: "smooth" });
    setTimeout(() => (isPaused = false), 800);
  }

  const firstCard = gallerySlider.querySelector(".gallery-card");
  const gap = parseFloat(getComputedStyle(gallerySlider).gap || 20);
  const step = firstCard ? firstCard.getBoundingClientRect().width + gap : 300;

  nextBtn?.addEventListener("click", () => manualScroll(step));
  prevBtn?.addEventListener("click", () => manualScroll(-step));
});

// ==== Interaksi klik pada bagian Pelayanan ====
document.querySelectorAll('.layanan-item').forEach(item => {
  const title = item.querySelector('.layanan-title');
  title.addEventListener('click', () => {
    // Tutup item lain
    document.querySelectorAll('.layanan-item').forEach(i => {
      if (i !== item) i.classList.remove('active');
    });
    // Toggle item aktif
    item.classList.toggle('active');
  });
});

// Function untuk bagikan konten
function bagikanKeMediaSosial(platform) {
  const judul = 'Visi dan Misi DISPERINDAGKOP Kota Lhokseumawe';
  const url = window.location.href;
  const teks = 'Lihat Visi dan Misi DISPERINDAGKOP Kota Lhokseumawe';
  
  let shareUrl = '';
  
  switch(platform) {
    case 'facebook':
      shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
      break;
    case 'twitter':
      shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(teks)}&url=${encodeURIComponent(url)}`;
      break;
    case 'whatsapp':
      shareUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(teks + ' ' + url)}`;
      break;
    case 'linkedin':
      shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`;
      break;
    case 'email':
      shareUrl = `mailto:?subject=${encodeURIComponent(judul)}&body=${encodeURIComponent(teks + '\n' + url)}`;
      break;
  }
  
  if (shareUrl) {
    window.open(shareUrl, '_blank', 'width=600,height=400');
  }
}

// Event listeners untuk tombol bagikan
document.addEventListener('DOMContentLoaded', function() {
  const bagikanButtons = document.querySelectorAll('.bagikan-btn');
  
  bagikanButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      const platform = this.classList[1]; // facebook, twitter, etc.
      bagikanKeMediaSosial(platform);
    });
  });
});

// Tambahkan di file script.js atau sebelum </body>
document.addEventListener('DOMContentLoaded', function() {
    // Check download links availability
    const downloadLinks = document.querySelectorAll('.download-item');
    
    downloadLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Optional: Add loading state
            const originalText = this.querySelector('.download-title').textContent;
            this.querySelector('.download-title').textContent = 'Memuat...';
            
            setTimeout(() => {
                this.querySelector('.download-title').textContent = originalText;
            }, 2000);
        });
        
        // Check if file exists (optional - bisa di-comment jika tidak perlu)
        checkFileExists(link.href).then(exists => {
            if (!exists) {
                link.classList.add('error');
                const status = document.createElement('span');
                status.className = 'download-status status-unavailable';
                status.textContent = 'File tidak tersedia';
                link.querySelector('.download-info').appendChild(status);
            }
        });
    });
    
    // Function to check file existence (optional)
    async function checkFileExists(url) {
        try {
            const response = await fetch(url, { method: 'HEAD' });
            return response.ok;
        } catch (error) {
            return false;
        }
    }
});

// ===== MODAL GALERI SIMPLIFIED FUNCTIONS =====
let currentImageIndex = 0;
let galleryImages = [];
let isZoomed = false;

function openModal(element) {
    const modal = document.getElementById("galleryModal");
    const modalImg = document.getElementById("modalImage");
    const caption = document.getElementById("modalCaption");
    const counter = document.getElementById("modalCounter");
    const loading = document.querySelector(".modal-loading");
    
    // Kumpulkan semua gambar galeri
    galleryImages = Array.from(document.querySelectorAll('.gallery-card img'));
    currentImageIndex = galleryImages.indexOf(element);
    
    // Reset zoom state
    isZoomed = false;
    modalImg.classList.remove("zoomed");
    
    // Show loading
    loading.classList.add("show");
    
    // Tampilkan gambar yang diklik
    modal.style.display = "block";
    
    // Reset src dulu untuk force reload event
    modalImg.src = "";
    
    // Pakai setTimeout untuk kasih waktu reset
    setTimeout(() => {
        modalImg.src = element.src;
        caption.innerHTML = `<strong>${element.dataset.title}</strong><br>${element.dataset.desc}`;
        updateCounter();
        
        // Force check jika gambar sudah cached
        if (modalImg.complete) {
            imageLoaded();
        }
    }, 50);
    
    // Prevent body scroll
    document.body.style.overflow = "hidden";
}

function closeModal() {
    const modal = document.getElementById("galleryModal");
    modal.style.display = "none";
    document.body.style.overflow = "auto";
    isZoomed = false;
}

function changeImage(direction) {
    currentImageIndex += direction;
    
    // Loop around
    if (currentImageIndex >= galleryImages.length) {
        currentImageIndex = 0;
    } else if (currentImageIndex < 0) {
        currentImageIndex = galleryImages.length - 1;
    }
    
    const modalImg = document.getElementById("modalImage");
    const caption = document.getElementById("modalCaption");
    const loading = document.querySelector(".modal-loading");
    const currentImage = galleryImages[currentImageIndex];
    
    // Reset zoom
    isZoomed = false;
    modalImg.classList.remove("zoomed");
    
    // Show loading
    loading.classList.add("show");
    
    // Reset src dulu
    modalImg.src = "";
    
    setTimeout(() => {
        modalImg.src = currentImage.src;
        caption.innerHTML = `<strong>${currentImage.dataset.title}</strong><br>${currentImage.dataset.desc}`;
        updateCounter();
        
        // Force check jika gambar sudah cached
        if (modalImg.complete) {
            imageLoaded();
        }
    }, 50);
}

function updateCounter() {
    const counter = document.getElementById("modalCounter");
    counter.textContent = `${currentImageIndex + 1} / ${galleryImages.length}`;
}

function imageLoaded() {
    const loading = document.querySelector(".modal-loading");
    loading.classList.remove("show");
}

function zoomImage() {
    const modalImg = document.getElementById("modalImage");
    isZoomed = !isZoomed;
    modalImg.classList.toggle("zoomed", isZoomed);
}

// Event Listeners untuk Modal
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById("galleryModal");
    if (!modal) return;
    
    const modalImg = document.getElementById("modalImage");
    const closeBtn = document.querySelector(".modal-close");
    const prevBtn = document.querySelector(".modal-prev");
    const nextBtn = document.querySelector(".modal-next");
    const loading = document.querySelector(".modal-loading");
    
    // Close modal
    closeBtn.addEventListener("click", closeModal);
    
    // Navigation
    prevBtn.addEventListener("click", () => changeImage(-1));
    nextBtn.addEventListener("click", () => changeImage(1));
    
    // Close modal ketika klik di luar gambar
    modal.addEventListener("click", function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Zoom on click image
    modalImg.addEventListener("click", function(e) {
        if (e.target === modalImg) {
            zoomImage();
        }
    });
    
    // Image load event
    modalImg.addEventListener('load', imageLoaded);
    
    // Image error event (fallback)
    modalImg.addEventListener('error', function() {
        loading.classList.remove("show");
    });
    
    // Keyboard navigation
    document.addEventListener("keydown", function(e) {
        if (modal.style.display === "block") {
            if (e.key === "Escape") closeModal();
            if (e.key === "ArrowLeft") changeImage(-1);
            if (e.key === "ArrowRight") changeImage(1);
            if (e.key === " " || e.key === "z") zoomImage();
        }
    });
    
    // Swipe support untuk mobile
    let touchStartX = 0;
    let touchEndX = 0;
    
    modal.addEventListener('touchstart', e => {
        touchStartX = e.changedTouches[0].screenX;
    });
    
    modal.addEventListener('touchend', e => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    });
    
    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                changeImage(1); // Swipe kiri -> next
            } else {
                changeImage(-1); // Swipe kanan -> prev
            }
        }
    }
    
    // Safety timeout - hide loading setelah 3 detik maksimal
    modal.addEventListener('show', function() {
        setTimeout(() => {
            loading.classList.remove("show");
        }, 3000);
    });
});