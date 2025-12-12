// GENERATE CAPTCHA
function generateCaptcha() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
    let captcha = '';
    for (let i = 0; i < 6; i++) {
        captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    document.getElementById('captchaText').textContent = captcha;
    document.getElementById('captchaCode').value = captcha;
}

// FILE UPLOAD HANDLER
document.addEventListener('DOMContentLoaded', function() {
    // Initialize captcha
    generateCaptcha();
    
    // File upload preview
    const fileInput = document.getElementById('foto');
    const fileName = document.querySelector('.file-name');
    
    if (fileInput && fileName) {
        fileInput.addEventListener('change', function() {
            if (this.files.length > 0) {
                fileName.textContent = this.files[0].name;
            } else {
                fileName.textContent = 'Belum ada file dipilih';
            }
        });
    }
    
    // Refresh captcha button
    const refreshBtn = document.querySelector('.btn-refresh-captcha');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            generateCaptcha();
        });
    }
    
    // Captcha help link
    const captchaHelp = document.querySelector('.captcha-help a');
    if (captchaHelp) {
        captchaHelp.addEventListener('click', function(e) {
            e.preventDefault();
            generateCaptcha();
        });
    }
    
    // Form validation - HANYA UNTUK CAPTCHA
    const form = document.querySelector('.form-saran');
    if (form) {
        form.addEventListener('submit', function(e) {
            const captchaInput = document.getElementById('captchaInput').value;
            const captchaCode = document.getElementById('captchaCode').value;
            
            if (captchaInput !== captchaCode) {
                e.preventDefault(); // HANYA PREVENT JIKA CAPTCHA SALAH
                alert('❌ Kode captcha tidak sesuai! Silakan coba lagi.');
                generateCaptcha();
                document.getElementById('captchaInput').value = '';
                return false;
            }
            
            // Jika captcha benar, form akan submit normal ke proses-form.php
            console.log('✅ Captcha valid, form akan dikirim ke PHP');
        });
    }
});