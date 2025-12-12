<?php
// Konfigurasi error reporting
ini_set('display_errors', 0);
ini_set('log_errors', 1);
ini_set('error_log', __DIR__ . '/php_errors.log');

// Headers untuk CORS
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight request
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// Koneksi database
$host = 'localhost';
$dbname = 'disperindagkop';
$username = 'root';
$password = '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    error_log("Database connection failed: " . $e->getMessage());
    echo json_encode(['success' => false, 'message' => 'Koneksi database gagal: ' . $e->getMessage()]);
    exit;
}

// Hanya handle POST request
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    try {
        $form_type = $_POST['form_type'] ?? '';

        if (empty($form_type)) {
            throw new Exception('Form type tidak ditemukan');
        }

        // Generate reference number
        $reference_number = 'REF_' . date('YmdHis') . '_' . rand(1000, 9999);

        // Handle file upload
        $dokumen_path = '';
        $uploadedFiles = [];
        $uploadedCount = 0;

        if (isset($_FILES['dokumen']) && $_FILES['dokumen']['error'] !== UPLOAD_ERR_NO_FILE) {
            $uploadDir = $_SERVER['DOCUMENT_ROOT'] . '/Web_Disperindagkop/backend/uploads/';

            // Pastikan folder uploads ada
            if (!is_dir($uploadDir) && !mkdir($uploadDir, 0755, true)) {
                throw new Exception('Tidak bisa membuat folder upload');
            }

            // Tentukan prefix berdasarkan form type
            $formPrefix = match ($form_type) {
                'Izin Industri' => 'izin_',
                'Sinas' => 'sinas_',
                'Baristan' => 'baristan_',
                'Pameran Perdagangan' => 'pameran_',
                'Sarana Distribusi' => 'sarana_',
                'Pendirian Koperasi' => 'koperasi_',
                'Bantuan Sosial UMKM' => 'bantuan_',
                'Rapat Tahunan Koperasi' => 'rapat_',
                'Tera Ulang Pasar' => 'tera_pasar_',
                'Tera Ulang Nozzle SPBU' => 'tera_nozzle_',
                'Tera Ulang Tanki Mobil' => 'tera_tanki_',
                'Retribusi Pasar' => 'retribusi_',
                'Pemetaan Pasar' => 'pemetaan_',
                default => 'doc_'
            };

            // Handle upload - multiple files (dokumen[])
            if (is_array($_FILES['dokumen']['name'])) {
                for ($i = 0; $i < count($_FILES['dokumen']['name']); $i++) {
                    if ($_FILES['dokumen']['error'][$i] === UPLOAD_ERR_OK) {
                        $originalName = $_FILES['dokumen']['name'][$i];
                        $fileSize = $_FILES['dokumen']['size'][$i];
                        $fileType = $_FILES['dokumen']['type'][$i];
                        $fileExtension = strtolower(pathinfo($originalName, PATHINFO_EXTENSION));

                        // Validasi tipe file
                        $allowedTypes = ['pdf', 'jpg', 'jpeg', 'png'];
                        $allowedMimes = ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'];

                        if (!in_array($fileExtension, $allowedTypes) || !in_array($fileType, $allowedMimes)) {
                            continue; // Skip invalid files
                        }

                        // Validasi ukuran file (5MB max)
                        if ($fileSize > 5 * 1024 * 1024) {
                            continue; // Skip oversized files
                        }

                        // Upload file
                        $fileName = $formPrefix . $reference_number . '_' . $i . '.' . $fileExtension;
                        $uploadPath = $uploadDir . $fileName;

                        if (move_uploaded_file($_FILES['dokumen']['tmp_name'][$i], $uploadPath)) {
                            $uploadedFiles[] = 'uploads/' . $fileName;
                            $uploadedCount++;
                        }
                    }
                }
            }

            // Gabungkan path file untuk database
            if (!empty($uploadedFiles)) {
                $dokumen_path = implode(',', $uploadedFiles);
            }
        }

        // Simpan ke database berdasarkan form type
        switch ($form_type) {
            case 'Izin Industri':
                $stmt = $pdo->prepare("
                    INSERT INTO izin_industri 
                    (nama_perusahaan, jenis_industri, alamat, telepon, email, jenis_izin, npwp, dokumen_path, reference_number, status) 
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
                ");
                $stmt->execute([
                    $_POST['nama_perusahaan'] ?? '',
                    $_POST['jenis_industri'] ?? '',
                    $_POST['alamat'] ?? '',
                    $_POST['telepon'] ?? '',
                    $_POST['email'] ?? '',
                    $_POST['jenis_izin'] ?? '',
                    $_POST['npwp'] ?? '',
                    $dokumen_path,
                    $reference_number
                ]);
                break;

            case 'Sinas':
                $stmt = $pdo->prepare("
                    INSERT INTO sinas_requests 
                    (nama_institusi, jenis_akses, tujuan_penggunaan, periode_data, contact_person, reference_number, status) 
                    VALUES (?, ?, ?, ?, ?, ?, 'pending')
                ");
                $stmt->execute([
                    $_POST['nama_institusi'] ?? '',
                    $_POST['jenis_akses'] ?? '',
                    $_POST['tujuan_penggunaan'] ?? '',
                    $_POST['periode_data'] ?? '',
                    $_POST['contact_person'] ?? '',
                    $reference_number
                ]);
                break;

            case 'Baristan':
                $stmt = $pdo->prepare("
                    INSERT INTO baristan_requests 
                    (nama_produk, kategori_produk, merek_dagang, spesifikasi_teknis, jenis_sertifikasi, dokumen_path, reference_number, status) 
                    VALUES (?, ?, ?, ?, ?, ?, ?, 'pending')
                ");
                $stmt->execute([
                    $_POST['nama_produk'] ?? '',
                    $_POST['kategori_produk'] ?? '',
                    $_POST['merek_dagang'] ?? '',
                    $_POST['spesifikasi_teknis'] ?? '',
                    $_POST['jenis_sertifikasi'] ?? '',
                    $dokumen_path,
                    $reference_number
                ]);
                break;

            case 'Pameran Perdagangan':
                $stmt = $pdo->prepare("
                    INSERT INTO permohonan_pameran_perdagangan 
                    (nama_perusahaan, jenis_usaha, jenis_pameran, tanggal_pameran, lokasi_pameran, produk_dipamerkan, dokumen_path, reference_number, status) 
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending')
                ");
                $stmt->execute([
                    $_POST['nama_perusahaan'] ?? '',
                    $_POST['jenis_usaha'] ?? '',
                    $_POST['jenis_pameran'] ?? '',
                    $_POST['tanggal_pameran'] ?? '',
                    $_POST['lokasi_pameran'] ?? '',
                    $_POST['produk_dipamerkan'] ?? '',
                    $dokumen_path,
                    $reference_number
                ]);
                break;

            case 'Sarana Distribusi':
                $stmt = $pdo->prepare("
                    INSERT INTO permohonan_sarana_distribusi 
                    (nama_perusahaan, jenis_sarana, alamat_sarana, luas_lahan, luas_bangunan, kapasitas_penyimpanan, jenis_komoditas, dokumen_path, reference_number, status) 
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
                ");
                $stmt->execute([
                    $_POST['nama_perusahaan'] ?? '',
                    $_POST['jenis_sarana'] ?? '',
                    $_POST['alamat_sarana'] ?? '',
                    $_POST['luas_lahan'] ?? 0,
                    $_POST['luas_bangunan'] ?? 0,
                    $_POST['kapasitas_penyimpanan'] ?? '',
                    $_POST['jenis_komoditas'] ?? '',
                    $dokumen_path,
                    $reference_number
                ]);
                break;

            case 'Pendirian Koperasi':
                $stmt = $pdo->prepare("
                    INSERT INTO pendirian_koperasi 
                    (nama_koperasi, jenis_koperasi, alamat_koperasi, jumlah_anggota, modal_awal, bidang_usaha, dokumen_path, reference_number, status) 
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending')
                ");
                $stmt->execute([
                    $_POST['nama_koperasi'] ?? '',
                    $_POST['jenis_koperasi'] ?? '',
                    $_POST['alamat_koperasi'] ?? '',
                    $_POST['jumlah_anggota'] ?? 0,
                    $_POST['modal_awal'] ?? 0,
                    $_POST['bidang_usaha'] ?? '',
                    $dokumen_path,
                    $reference_number
                ]);
                break;

            case 'Bantuan Sosial UMKM':
                $stmt = $pdo->prepare("
                    INSERT INTO bantuan_sosial_umkm 
                    (nama_pemohon, jenis_usaha, nama_usaha, alamat_usaha, jenis_bantuan, besaran_bantuan, deskripsi_usaha, dokumen_path, reference_number, status) 
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
                ");
                $stmt->execute([
                    $_POST['nama_pemohon'] ?? '',
                    $_POST['jenis_usaha'] ?? '',
                    $_POST['nama_usaha'] ?? '',
                    $_POST['alamat_usaha'] ?? '',
                    $_POST['jenis_bantuan'] ?? '',
                    $_POST['besaran_bantuan'] ?? 0,
                    $_POST['deskripsi_usaha'] ?? '',
                    $dokumen_path,
                    $reference_number
                ]);
                break;

            case 'Rapat Tahunan Koperasi':
                $stmt = $pdo->prepare("
                    INSERT INTO rapat_tahunan_koperasi 
                    (nama_koperasi, nomor_badan_hukum, rapat_ke, tahun_berdiri, tanggal_rapat, waktu_rapat, tempat_rapat, jumlah_peserta, jenis_fasilitas, agenda_rapat, dokumen_path, reference_number, status) 
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
                ");
                $stmt->execute([
                    $_POST['nama_koperasi'] ?? '',
                    $_POST['nomor_badan_hukum'] ?? '',
                    $_POST['rapat_ke'] ?? 0,
                    $_POST['tahun_berdiri'] ?? 0,
                    $_POST['tanggal_rapat'] ?? '',
                    $_POST['waktu_rapat'] ?? '',
                    $_POST['tempat_rapat'] ?? '',
                    $_POST['jumlah_peserta'] ?? 0,
                    $_POST['jenis_fasilitas'] ?? '',
                    $_POST['agenda_rapat'] ?? '',
                    $dokumen_path,
                    $reference_number
                ]);
                break;

            case 'Tera Ulang Pasar':
                $stmt = $pdo->prepare("
                    INSERT INTO tera_ulang_pasar 
                    (nama_pemohon, nama_pasar, alamat_kios, jenis_alat_ukur, jumlah_alat, kapasitas_alat, tanggal_pengajuan, dokumen_path, reference_number, status) 
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
                ");
                $stmt->execute([
                    $_POST['nama_pemohon'] ?? '',
                    $_POST['nama_pasar'] ?? '',
                    $_POST['alamat_kios'] ?? '',
                    $_POST['jenis_alat_ukur'] ?? '',
                    $_POST['jumlah_alat'] ?? 0,
                    $_POST['kapasitas_alat'] ?? '',
                    $_POST['tanggal_pengajuan'] ?? '',
                    $dokumen_path,
                    $reference_number
                ]);
                break;

            case 'Tera Ulang Nozzle SPBU':
                $stmt = $pdo->prepare("
                    INSERT INTO tera_ulang_nozzle 
                    (nama_spbu, lokasi_spbu, alamat_spbu, jumlah_nozzle, jenis_bahan_bakar, merek_dispenser, tanggal_pengajuan, periode_tera_sebelumnya, keterangan_tambahan, dokumen_path, reference_number, status) 
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
                ");
                $stmt->execute([
                    $_POST['nama_spbu'] ?? '',
                    $_POST['lokasi_spbu'] ?? '',
                    $_POST['alamat_spbu'] ?? '',
                    $_POST['jumlah_nozzle'] ?? 0,
                    $_POST['jenis_bahan_bakar'] ?? '',
                    $_POST['merek_dispenser'] ?? '',
                    $_POST['tanggal_pengajuan'] ?? '',
                    $_POST['periode_tera_sebelumnya'] ?? '',
                    $_POST['keterangan_tambahan'] ?? '',
                    $dokumen_path,
                    $reference_number
                ]);
                break;

            case 'Tera Ulang Tanki Mobil':
                $stmt = $pdo->prepare("
                    INSERT INTO tera_ulang_tanki_mobil 
                    (nama_perusahaan, nomor_polisi, alamat_perusahaan, merek_tanki, kapasitas_tanki, jenis_cairan, tanggal_pengajuan, lokasi_tanki, dokumen_path, reference_number, status) 
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
                ");
                $stmt->execute([
                    $_POST['nama_perusahaan'] ?? '',
                    $_POST['nomor_polisi'] ?? '',
                    $_POST['alamat_perusahaan'] ?? '',
                    $_POST['merek_tanki'] ?? '',
                    $_POST['kapasitas_tanki'] ?? 0,
                    $_POST['jenis_cairan'] ?? '',
                    $_POST['tanggal_pengajuan'] ?? '',
                    $_POST['lokasi_tanki'] ?? '',
                    $dokumen_path,
                    $reference_number
                ]);
                break;

            // ===== PASAR UPTD - FORM BARU =====
            case 'Retribusi Pasar':
                $stmt = $pdo->prepare("
        INSERT INTO retribusi_pasar 
        (reference_number, nama_pedagang, nama_pasar, nomor_kios, jenis_usaha, periode_retribusi, besaran_retribusi, metode_pembayaran, status) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending')
    ");
                $stmt->execute([
                    $reference_number,
                    $_POST['nama_pedagang'] ?? '',
                    $_POST['nama_pasar'] ?? '',
                    $_POST['nomor_kios'] ?? '',
                    $_POST['jenis_usaha'] ?? '',
                    $_POST['periode_retribusi'] ?? '',
                    $_POST['besaran_retribusi'] ?? 0,
                    $_POST['metode_pembayaran'] ?? ''
                ]);
                break;

            case 'Pemetaan Pasar':
                $stmt = $pdo->prepare("
        INSERT INTO pemetaan_pasar 
        (reference_number, nama_pemohon, jenis_identitas, nomor_identitas, telepon, pasar_diminati, jenis_usaha_direncanakan, luas_kios_diinginkan, budget_sewa, tujuan_permohonan, status) 
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'diproses')
    ");
                $stmt->execute([
                    $reference_number,
                    $_POST['nama_pemohon'] ?? '',
                    $_POST['jenis_identitas'] ?? '',
                    $_POST['nomor_identitas'] ?? '',
                    $_POST['telepon'] ?? '',
                    $_POST['pasar_diminati'] ?? '',
                    $_POST['jenis_usaha_direncanakan'] ?? '',
                    $_POST['luas_kios_diinginkan'] ?? null,
                    $_POST['budget_sewa'] ?? null,
                    $_POST['tujuan_permohonan'] ?? ''
                ]);
                break;

            default:
                throw new Exception('Jenis form tidak dikenali: ' . $form_type);
        }

        // Response sukses
        echo json_encode([
            'success' => true,
            'message' => 'Data berhasil disimpan',
            'reference_number' => $reference_number,
            'form_type' => $form_type,
            'dokumen_path' => $dokumen_path,
            'files_uploaded' => $uploadedCount
        ]);

    } catch (Exception $e) {
        error_log("ERROR: " . $e->getMessage());
        echo json_encode([
            'success' => false,
            'message' => 'Error: ' . $e->getMessage()
        ]);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Method tidak diizinkan. Gunakan POST.']);
}
?>