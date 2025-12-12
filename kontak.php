<!DOCTYPE html>
<html lang="id">

<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Kontak | Disperindagkop Kota Lhokseumawe</title>

  <!-- ===== CSS ===== -->
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css">
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
  <link rel="stylesheet" href="css/kontak.css">
</head>

<body class="kontak-page">
  <!-- ===== TOP BAR ===== -->
  <div class="top-bar text-white d-flex align-items-center">
    <div class="container d-flex justify-content-between align-items-center">
      <span>DISPERINDAGKOP | Dinas Perindustrian, Perdagangan, Koperasi, dan Usaha Kecil Menengah (UKM)</span>
      <div>
        <a href="mailto:disperindagkop@lhokseumawekota.go.id" class="text-white me-3">
          <i class="fa-solid fa-envelope me-1"></i> disperindagkop@lhokseumawekota.go.id</a>
      </div>
    </div>
  </div>

  <!-- NAVBAR -->
  <nav class="navbar navbar-expand-lg">
    <div class="container">
      <a class="navbar-brand d-flex align-items-center" href="#">
        <img src="img/logo.png" alt="Logo" height="56">
        <div class="brand-text ms-2">
          <div class="brand-name">DISPERINDAGKOP</div>
          <div class="brand-fullname">Dinas Perindustrian, Perdagangan, Koperasi, dan Usaha Kecil Menengah (UKM)</div>
        </div>
      </a>

      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
        <span class="navbar-toggler-icon"></span>
      </button>

      <div class="collapse navbar-collapse" id="navbarNav">
        <ul class="navbar-nav ms-auto align-items-center">
          <li class="nav-item"><a class="nav-link" href="index.html">Beranda</a></li>

          <li class="nav-item dropdown">
            <a href="#" class="nav-link">Profil</a>
            <ul class="dropdown-menu">
              <li><a href="profil/profil-visimisi.html">Visi dan Misi</a></li>
              <li><a href="profil/profil-tentangkami.html">Tentang Kami</a></li>
              <li><a href="profil/profil-struktur.html">Struktur Organisasi</a></li>
              <li><a href="profil/profil-tupoksi.html">Tupoksi</a></li>
            </ul>
          </li>

          <!-- DROPDOWN PELAYANAN YANG BARU -->
          <li class="nav-item dropdown">
            <a href="#" class="nav-link">Pelayanan</a>
            <ul class="dropdown-menu">
              <li><a class="dropdown-item" href="pelayanan/perindustrian.html">Perindustrian</a></li>
              <li><a class="dropdown-item" href="pelayanan/perdagangan.html">Perdagangan</a></li>
              <li><a class="dropdown-item" href="pelayanan/koperasi-ukm.html">Koperasi & UKM</a></li>
              <li><a class="dropdown-item" href="pelayanan/metrologi-uptd.html">Metrologi UPTD</a></li>
              <li><a class="dropdown-item" href="pelayanan/pasar-uptd.html">Pasar UPTD</a></li>
            </ul>
          </li>

          <li class="nav-item"><a class="nav-link" href="pengumuman.html">Pengumuman</a></li>
          <li class="nav-item"><a class="nav-link" href="berita.html">Berita</a></li>
          <li class="nav-item"><a class="nav-link active" href="kontak.php">Kontak</a></li>
        </ul>
      </div>
    </div>
  </nav>

  <!-- ===== KONTEN KONTAK ===== -->
  <section class="kontak-simple">
    <div class="container">
      <div class="content-wrapper">

        <!-- MAIN CONTENT - FORM KOTAK SARAN -->
        <div class="main-content">
          <div class="content-header">
            <h1>Kotak Saran</h1>
            <p>Silakan sampaikan saran, kritik, atau pertanyaan Anda melalui form di bawah ini</p>
          </div>

          <div class="form-kontak-simple">


            <!--  BAGIAN FORM  -->
            <form class="form-saran" action="" method="POST">
              <div class="form-group">
                <!-- TAMBAHKAN PHP CODE  -->
                <?php
                if ($_SERVER["REQUEST_METHOD"] == "POST") {
                  // PROSES FORM LANGSUNG DI HALAMAN INI
                  $host = "localhost";
                  $user = "root";
                  $pass = "";
                  $db = "disperindagkop";

                  $conn = mysqli_connect($host, $user, $pass, $db);

                  if ($conn) {
                    $nama = mysqli_real_escape_string($conn, $_POST['nama']);
                    $email = mysqli_real_escape_string($conn, $_POST['email']);
                    $pesan = mysqli_real_escape_string($conn, $_POST['pesan']);

                    $sql = "INSERT INTO pesan_masuk (nama, email, pesan) VALUES ('$nama', '$email', '$pesan')";

                    if (mysqli_query($conn, $sql)) {
                      $show_success = true; // TANDA KALAU BERHASIL
                    } else {
                      $show_error = "Gagal menyimpan data: " . mysqli_error($conn);
                    }
                    mysqli_close($conn);
                  }
                }
                ?>

                <!-- ALERT DI ATAS FORM -->
                <?php if (isset($show_success)): ?>
                  <div class="alert alert-success alert-dismissible fade show mt-4" role="alert" id="successAlert">
                    <i class="fas fa-check-circle me-2"></i>
                    <strong>Berhasil!</strong> Pesan Anda telah dikirim. Terima kasih atas saran dan kritiknya.
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                  </div>

                  <script>
                    // AUTO SCROLL KE ALERT SETELAH BERHASIL
                    document.addEventListener('DOMContentLoaded', function () {
                      const alert = document.getElementById('successAlert');
                      if (alert) {
                        // Scroll ke alert dengan efek smooth
                        alert.scrollIntoView({
                          behavior: 'smooth',
                          block: 'center'
                        });

                        // Highlight alert
                        alert.style.boxShadow = '0 0 20px rgba(40, 167, 69, 0.3)';
                        setTimeout(() => {
                          alert.style.boxShadow = 'none';
                        }, 2000);
                      }
                    });
                  </script>
                <?php endif; ?>

                <?php if (isset($show_error)): ?>
                  <div class="alert alert-danger alert-dismissible fade show mt-4" role="alert" id="errorAlert">
                    <i class="fas fa-exclamation-circle me-2"></i>
                    <strong>Error!</strong> <?php echo $show_error; ?>
                    <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
                  </div>

                  <script>
                    // AUTO SCROLL KE ALERT ERROR
                    document.addEventListener('DOMContentLoaded', function () {
                      const alert = document.getElementById('errorAlert');
                      if (alert) {
                        alert.scrollIntoView({
                          behavior: 'smooth',
                          block: 'center'
                        });
                      }
                    });
                  </script>
                <?php endif; ?>
                <label for="nama">Nama Pengirim Pesan *</label>
                <input type="text" id="nama" name="nama" required>
              </div>

              <div class="form-group">
                <label for="email">Email Pengirim Pesan *</label>
                <input type="email" id="email" name="email" required>
              </div>

              <div class="form-group">
                <label for="pesan">Ketikkan Pesan Disini *</label>
                <textarea id="pesan" name="pesan" rows="6" required></textarea>
              </div>

              <div class="form-group">
                <button type="submit" class="btn btn-primary btn-kirim">
                  <i class="fas fa-paper-plane me-2"></i>
                  Kirim Pesan
                </button>
              </div>
            </form>
          </div>
        </div>

        <!-- SIDEBAR - INFORMASI KONTAK & LOKASI -->
        <div class="sidebar">
          <!-- Informasi Kontak Widget -->
          <div class="sidebar-widget info-kontak-widget">
            <div class="widget-header">
              <i class="fas fa-info-circle"></i>
              <h3>Informasi Kontak</h3>
            </div>
            <div class="widget-content">
              <div class="info-item">
                <div class="info-icon">
                  <i class="fas fa-map-marker-alt"></i>
                </div>
                <div class="info-detail">
                  <h4>Alamat Kantor</h4>
                  <p>Jl. Merdeka No. 10<br>Kota Lhokseumawe, Aceh 24351</p>
                </div>
              </div>

              <div class="info-item">
                <div class="info-icon">
                  <i class="fas fa-phone"></i>
                </div>
                <div class="info-detail">
                  <h4>Telepon</h4>
                  <p>(0645) 123456<br>(0645) 123457</p>
                </div>
              </div>

              <div class="info-item">
                <div class="info-icon">
                  <i class="fas fa-envelope"></i>
                </div>
                <div class="info-detail">
                  <h4>Email</h4>
                  <p>disperindagkop@lhokseumawekota.go.id<br>info@disperindagkop-lsm.go.id</p>
                </div>
              </div>
            </div>
          </div>

          <!-- Map Widget -->
          <div class="sidebar-widget map-widget">
            <div class="widget-header">
              <i class="fas fa-map-marked-alt"></i>
              <h3>Lokasi Kantor</h3>
            </div>
            <div class="widget-content">
              <div class="map-container">
                <!-- Google Maps Embed - Replace with your actual embed code -->
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2498.590785952092!2d97.
                13135734113041!3d5.169625798607933!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.
                1!3m3!1m2!1s0x304782dc1886500d%3A0xa726e85b252d645b!2sDinas%20Perindustrian%2C%20Perdagangan%20dan%20Koperasi%20Kota%20Lhokseumawe!5e0!3m2!1sen!2sid!4v1759844641887!5m2!1sen!2sid"
                  width="100%" height="250" style="border:0;" allowfullscreen="" loading="lazy"
                  referrerpolicy="no-referrer-when-downgrade">
                </iframe>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>

  <!-- ===== FOOTER ===== -->
  <footer class="footer">
    <div class="footer-top">
      <div class="footer-left">
        <img src="img/logo.png" alt="Logo Disperindagkop" class="footer-logo">
        <div class="footer-info">
          <h3>DINAS PERDAGANGAN, PERINDUSTRIAN DAN KOPERASI</h3>
          <p>Jl. Merdeka No. 10, Kota Lhokseumawe, Aceh<br>
            Telp: (0645) 123456<br>
            <a href="mailto:disperindagkop@lhokseumawekota.go.id">disperindagkop@lhokseumawekota.go.id</a>
          </p>
        </div>
      </div>

      <div class="footer-right">
        <h2>#MulaiDariUsahaKecil</h2>
        <div class="footer-social">
          <a href="#"><i class="fa-brands fa-facebook-f"></i></a>
          <a href="#"><i class="fa-brands fa-twitter"></i></a>
          <a href="#"><i class="fa-brands fa-instagram"></i></a>
          <a href="#"><i class="fa-brands fa-youtube"></i></a>
        </div>

        <ul class="footer-menu">
          <li><a href="#">Peta Situs</a></li>
          <li><a href="#">F.A.Q</a></li>
          <li><a href="#">Lapor!</a></li>
          <li><a href="profil/profil-tentangkami.html">Tentang Kami</a></li>
        </ul>
      </div>
    </div>

    <div class="footer-bottom">
      <p>© 2025 Dinas Perdagangan, Perindustrian, dan Koperasi Kota Lhokseumawe. All Rights Reserved.</p>
    </div>
  </footer>

  <!-- ===== JS ===== -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
  <script src="js/script.js"></script>
  <script src="js/kontak.js"></script>
</body>

</html>