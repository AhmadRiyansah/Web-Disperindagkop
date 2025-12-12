// ===== PELAYANAN.JS - CLEAN VERSION =====
document.addEventListener('DOMContentLoaded', function () {
    console.log('Pelayanan JS Loaded');

    // Initialize semua fungsi
    initializeSidebarNavigation();
    initializeFormValidation();
    initializeFileValidation();
    initializeInputFormatting();
});

// ===== SIDEBAR NAVIGATION =====
function initializeSidebarNavigation() {
    const sidebarLinks = document.querySelectorAll('.sidebar-link');
    const contentSections = document.querySelectorAll('.content-section');
    const defaultContent = document.getElementById('default-content');

    // Reset state
    sidebarLinks.forEach(link => link.classList.remove('active'));
    contentSections.forEach(section => section.classList.remove('active'));
    
    if (defaultContent) defaultContent.classList.add('active');

    // Show content function
    function showContent(targetId) {
        contentSections.forEach(section => section.classList.remove('active'));
        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.classList.add('active');
        } else if (defaultContent) {
            defaultContent.classList.add('active');
        }
    }

    // Set active link
    function setActiveLink(clickedLink) {
        sidebarLinks.forEach(link => link.classList.remove('active'));
        clickedLink.classList.add('active');
    }

    // Add click events
    sidebarLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            setActiveLink(this);
            showContent(targetId);
            window.location.hash = targetId;
        });
    });

    // Handle URL hash
    function handleInitialLoad() {
        const hash = window.location.hash.substring(1);
        const targetLink = document.querySelector(`.sidebar-link[href="#${hash}"]`);
        if (targetLink) {
            setActiveLink(targetLink);
            showContent(hash);
        }
    }

    handleInitialLoad();
    window.addEventListener('hashchange', handleInitialLoad);
}

// ===== FORM VALIDATION =====
function initializeFormValidation() {
    const forms = document.querySelectorAll('form');

    forms.forEach(form => {
        if (!form.classList.contains('needs-validation')) {
            form.classList.add('needs-validation');
        }

        form.addEventListener('submit', function (event) {
            validateAllFields(form);

            if (!form.checkValidity()) {
                event.preventDefault();
                event.stopPropagation();
                showFormError(form);
            } else {
                handleFormSubmission(event, form);
            }

            form.classList.add('was-validated');
        });

        // Real-time validation
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            ['input', 'blur', 'change'].forEach(event => {
                input.addEventListener(event, () => validateField(input));
            });
        });
    });
}

function validateAllFields(form) {
    const inputs = form.querySelectorAll('input, select, textarea');
    inputs.forEach(input => validateField(input));
}

function validateField(field) {
    if (field.disabled) return;

    const isValid = field.checkValidity();
    const feedback = field.parentElement.querySelector('.invalid-feedback');

    if (field.type === 'file') {
        validateFile(field);
        return;
    }

    if (!isValid) {
        field.classList.add('is-invalid');
        field.classList.remove('is-valid');
        
        if (feedback) {
            feedback.style.display = 'block';
            if (field.validity.valueMissing) {
                feedback.textContent = field.getAttribute('data-required-message') || 'Field ini wajib diisi.';
            } else if (field.validity.typeMismatch && field.type === 'email') {
                feedback.textContent = 'Format email tidak valid. Contoh: nama@perusahaan.com';
            } else if (field.validity.patternMismatch) {
                feedback.textContent = field.getAttribute('title') || 'Format tidak sesuai.';
            }
        }
    } else {
        field.classList.remove('is-invalid');
        field.classList.add('is-valid');
        if (feedback) feedback.style.display = 'none';
    }
}

function showFormError(form) {
    const firstInvalidField = form.querySelector('.is-invalid');
    if (firstInvalidField) firstInvalidField.focus();

    const existingAlert = form.parentElement.querySelector('.form-error-alert');
    if (!existingAlert) {
        const errorAlert = `
            <div class="alert alert-danger alert-dismissible fade show mt-3 form-error-alert" role="alert">
                <i class="fas fa-exclamation-triangle me-2"></i>
                <strong>Terjadi Kesalahan:</strong> Harap perbaiki field yang ditandai dengan warna merah.
                <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
            </div>
        `;
        form.insertAdjacentHTML('afterend', errorAlert);
    }
}

// ===== FILE VALIDATION =====
function initializeFileValidation() {
    const fileInputs = document.querySelectorAll('input[type="file"]');
    fileInputs.forEach(input => {
        input.addEventListener('change', function () {
            validateFile(this);
        });
    });
}

function validateFile(fileInput) {
    const maxSize = fileInput.getAttribute('data-max-size') || 5242880;
    const files = fileInput.files;
    const feedback = fileInput.parentElement.querySelector('.invalid-feedback');

    if (files.length > 0) {
        let allValid = true;
        let errorMessage = '';

        for (let file of files) {
            if (file.size > maxSize) {
                allValid = false;
                errorMessage = `File "${file.name}" terlalu besar (${(file.size / (1024 * 1024)).toFixed(2)}MB). Maksimal 5MB.`;
                break;
            }

            const allowedTypes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];
            if (!allowedTypes.includes(file.type)) {
                allValid = false;
                errorMessage = `File "${file.name}" harus berupa PDF, JPG, atau PNG.`;
                break;
            }
        }

        if (!allValid) {
            fileInput.classList.add('is-invalid');
            fileInput.classList.remove('is-valid');
            fileInput.setCustomValidity(errorMessage);
            if (feedback) {
                feedback.textContent = errorMessage;
                feedback.style.display = 'block';
            }
        } else {
            fileInput.classList.remove('is-invalid');
            fileInput.classList.add('is-valid');
            fileInput.setCustomValidity('');
            if (feedback) feedback.style.display = 'none';
        }
    } else if (fileInput.hasAttribute('required')) {
        fileInput.classList.add('is-invalid');
        fileInput.classList.remove('is-valid');
        if (feedback) {
            feedback.textContent = 'Harap pilih file yang diperlukan.';
            feedback.style.display = 'block';
        }
    } else {
        fileInput.classList.remove('is-invalid', 'is-valid');
        fileInput.setCustomValidity('');
        if (feedback) feedback.style.display = 'none';
    }
}

// ===== INPUT FORMATTING =====
function initializeInputFormatting() {
    // Phone format
    const phoneInputs = document.querySelectorAll('input[type="tel"]');
    phoneInputs.forEach(input => {
        input.addEventListener('input', function (e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.startsWith('0')) value = '62' + value.substring(1);
            if (value.startsWith('62')) e.target.value = '+' + value;
        });
    });

    // NPWP format
    const npwpInputs = document.querySelectorAll('input[pattern*="\\d{2}\\.\\d{3}\\.\\d{3}\\.\\d{1}-\\d{3}\\.\\d{3}"]');
    npwpInputs.forEach(input => {
        input.addEventListener('input', function (e) {
            let value = e.target.value.replace(/\D/g, '');
            const parts = [
                value.substring(0, 2),
                value.substring(2, 5),
                value.substring(5, 8),
                value.substring(8, 9),
                value.substring(9, 12),
                value.substring(12, 15)
            ].filter(part => part);
            
            e.target.value = parts[0] + 
                (parts[1] ? '.' + parts[1] : '') +
                (parts[2] ? '.' + parts[2] : '') +
                (parts[3] ? '.' + parts[3] : '') +
                (parts[4] ? '-' + parts[4] : '') +
                (parts[5] ? '.' + parts[5] : '');
        });
    });

    // Uppercase fields
    const uppercaseFields = document.querySelectorAll('input[data-uppercase]');
    uppercaseFields.forEach(input => {
        input.addEventListener('input', function (e) {
            e.target.value = e.target.value.toUpperCase();
        });
    });
}

// ===== FORM SUBMISSION HANDLER =====
function handleFormSubmission(event, form) {
    event.preventDefault();
    console.log('🔵 FORM SUBMISSION STARTED');

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    // Loading state
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Mengirim...';
    submitBtn.disabled = true;

    // Hapus existing alerts
    const existingAlerts = form.parentElement.querySelectorAll('.alert');
    existingAlerts.forEach(alert => alert.remove());

    // PAKAI FormData LANGSUNG
    const formData = new FormData(form);

    // Tambah form_type ke FormData - FIX: Ambil dari attribute form
    const formType = form.getAttribute('data-form-type');
    console.log('📋 Form Type:', formType); // Debug log
    
    if (!formType) {
        showErrorMessage(form, 'Error: Form type tidak ditemukan');
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        return;
    }
    
    formData.append('form_type', formType);

    // DEBUG: Log data yang dikirim
    console.log('📦 Data yang dikirim untuk:', formType);
    console.log('📁 Files count:', formData.getAll('dokumen').length);
    
    for (let [key, value] of formData.entries()) {
        if (value instanceof File) {
            console.log(`📁 ${key}:`, value.name, `(${value.size} bytes, ${value.type})`);
        } else {
            console.log(`📝 ${key}:`, value);
        }
    }

    // Kirim ke server
    fetch('../backend/save_industrial.php', {
        method: 'POST',
        body: formData
    })
    .then(response => {
        console.log('📡 Response status:', response.status);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        console.log('✅ Response server:', data);
        if (data.success) {
            showSuccessMessage(form, {
                id: data.reference_number,
                formType: data.form_type,
                files_uploaded: data.files_uploaded || 0
            });
            resetForm(form);
        } else {
            throw new Error(data.message || 'Unknown server error');
        }
    })
    .catch(error => {
        console.error('❌ Fetch error:', error);
        showErrorMessage(form, 'Error: ' + error.message);
    })
    .finally(() => {
        // Reset button state
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    });
}
// ===== UI FUNCTIONS =====
function showSuccessMessage(form, data) {
    const successHTML = `
        <div class="alert alert-success alert-dismissible fade show mt-4" role="alert">
            <div class="d-flex">
                <div class="flex-shrink-0">
                    <i class="fas fa-check-circle fa-2x text-success"></i>
                </div>
                <div class="flex-grow-1 ms-3">
                    <h5 class="alert-heading">Permohonan Berhasil Dikirim!</h5>
                    <p class="mb-2"><strong>No. Referensi:</strong> <code>${data.id}</code></p>
                    <p class="mb-2"><strong>Jenis Permohonan:</strong> ${data.formType}</p>
                    <p class="mb-2"><strong>Waktu Submit:</strong> ${new Date().toLocaleDateString('id-ID')} ${new Date().toLocaleTimeString('id-ID', {
                        hour: '2-digit', minute: '2-digit', hour12: false
                    })}</p>
                    <p class="mb-2"><strong>File Terupload:</strong> ${data.files_uploaded} file</p>
                    <hr>
                    <p class="mb-0 small">
                        <i class="fas fa-info-circle me-1"></i>
                        Status permohonan akan diperiksa dalam 1-3 hari kerja. 
                        Simpan nomor referensi untuk tracking.
                    </p>
                </div>
            </div>
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;

    form.insertAdjacentHTML('afterend', successHTML);
    form.nextElementSibling?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function showErrorMessage(form, message) {
    const errorHTML = `
        <div class="alert alert-danger alert-dismissible fade show mt-4" role="alert">
            <i class="fas fa-exclamation-triangle me-2"></i>
            <strong>Gagal Mengirim:</strong> ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>
    `;
    form.insertAdjacentHTML('afterend', errorHTML);
}

function resetForm(form) {
    setTimeout(() => {
        form.reset();
        form.classList.remove('was-validated');
        form.querySelectorAll('input, select, textarea').forEach(input => {
            input.classList.remove('is-valid', 'is-invalid');
        });
    }, 1000);
}

// ===== UTILITY FUNCTIONS =====
function generateReferenceNumber(prefix = 'REF') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).substr(2, 5)}`.toUpperCase();
}