<?php
// AKTIFKAN ERROR REPORTING
error_reporting(E_ALL);
ini_set('display_errors', 1);

// KONEKSI DATABASE
$host = "localhost";
$user = "root";
$pass = "";
$db = "disperindagkop";

// HEADER UNTUK CEK METHOD
header('Content-Type: text/html; charset=utf-8');

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    echo "<h1>✅ FORM BERHASIL DITERIMA!</h1>";

    $conn = mysqli_connect($host, $user, $pass, $db);

    if (!$conn) {
        die("<script>
            alert('Koneksi database gagal: " . mysqli_connect_error() . "');
            window.history.back();
        </script>");
    }

    // AMBIL DATA DARI FORM
    $nama = mysqli_real_escape_string($conn, $_POST['nama']);
    $email = mysqli_real_escape_string($conn, $_POST['email']);
    $pesan = mysqli_real_escape_string($conn, $_POST['pesan']);
    $captcha_input = mysqli_real_escape_string($conn, $_POST['captcha_input']);
    $captcha_code = mysqli_real_escape_string($conn, $_POST['captcha_code']);

    // DEBUG: TAMPILKAN DATA YANG DITERIMA
    echo "<h3>Data yang diterima:</h3>";
    echo "<p>Nama: $nama</p>";
    echo "<p>Email: $email</p>";
    echo "<p>Pesan: $pesan</p>";
    echo "<p>Captcha Input: $captcha_input</p>";
    echo "<p>Captcha Code: $captcha_code</p>";

    // VALIDASI CAPTCHA
    if ($captcha_input !== $captcha_code) {
        echo "<script>
            alert('❌ Kode captcha tidak sesuai!');
            window.history.back();
        </script>";
        exit();
    }

    // SIMPAN KE DATABASE
    $sql = "INSERT INTO pesan_masuk (nama, email, pesan, captcha_code) 
            VALUES ('$nama', '$email', '$pesan', '$captcha_code')";

    if (mysqli_query($conn, $sql)) {
        echo "<script>
            alert('✅ Pesan berhasil dikirim! Terima kasih.');
            window.location.href = 'kontak.html';
        </script>";
    } else {
        echo "<script>
            alert('❌ Gagal: " . mysqli_error($conn) . "');
            window.history.back();
        </script>";
    }

    mysqli_close($conn);
} else {
    // JIKA BUKAN METHOD POST
    echo "<h1>❌ ERROR: Method tidak diizinkan</h1>";
    echo "<p>Hanya method POST yang diizinkan untuk form ini.</p>";
    echo "<p><a href='kontak.html'>Kembali ke Form Kontak</a></p>";
}
?>