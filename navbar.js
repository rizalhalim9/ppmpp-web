/*
 * navbar.js — inject consistent nav into every page
 * Usage: <script src="navbar.js"><\/script>  (after <header> open tag, before content)
 * Set  window.ACTIVE_PAGE  before this script to highlight the correct menu item.
 * Values: 'home' | 'about' | 'quality' | 'report' | 'layanan' | 'document' | 'hse' | 'reachus'
 */
(function () {
    const p = window.ACTIVE_PAGE || '';
    const a = (key) => p === key ? ' class="active"' : '';
    const html = `
<div class="header-container">
  <div class="logo-area">
    <img src="image/logo_polines.png" alt="Logo Polines">
    <div class="logo-text"><h1>PPMPP POLINES</h1></div>
  </div>
  <nav><ul>
    <li><a href="index.html"${a('home')}>Home</a></li>
    <li><a href="about.html"${a('about')}>About</a></li>
    <li><a href="#"${a('quality')}>Quality ▾
      <div class="dropdown">
        <a href="ami.html"><i class="fas fa-search-plus fa-fw" style="margin-right:8px"></i>Audit Mutu Internal (AMI)</a>
        <a href="rtm.html"><i class="fas fa-users fa-fw" style="margin-right:8px"></i>Rapat Tinjauan Manajemen (RTM)</a>
      </div>
    </a></li>
    <li><a href="#"${a('report')}>Executive Report ▾
      <div class="dropdown">
        <a href="lakin.html"><i class="fas fa-chart-line fa-fw" style="margin-right:8px"></i>Laporan Kinerja (LAKIN)</a>
        <a href="akreditasi.html"><i class="fas fa-award fa-fw" style="margin-right:8px"></i>Akreditasi</a>
        <a href="edom.html"><i class="fas fa-chalkboard-teacher fa-fw" style="margin-right:8px"></i>Survei Dosen (EDOM)</a>
        <a href="survei_internal.html"><i class="fas fa-building fa-fw" style="margin-right:8px"></i>Survei Layanan Internal</a>
        <a href="survei_eksternal.html"><i class="fas fa-handshake fa-fw" style="margin-right:8px"></i>Survei Layanan Eksternal</a>
      </div>
    </a></li>
    <li><a href="#"${a('layanan')}>Layanan ▾
      <div class="dropdown">
        <span class="sub-label"><i class="fas fa-building fa-fw"></i>&nbsp;Layanan Internal</span>
        <a href="layanan_bkd.html"><i class="fas fa-file-alt fa-fw" style="margin-right:8px"></i>BKD (Beban Kerja Dosen)</a>
        <a href="layanan_serdos.html"><i class="fas fa-certificate fa-fw" style="margin-right:8px"></i>Sertifikasi Dosen (Serdos)</a>
        <span class="sub-label"><i class="fas fa-globe fa-fw"></i>&nbsp;Layanan Eksternal</span>
        <a href="layanan_pekerti.html"><i class="fas fa-graduation-cap fa-fw" style="margin-right:8px"></i>Pelatihan PEKERTI/AA</a>
        <a href="layanan_buku.html"><i class="fas fa-book fa-fw" style="margin-right:8px"></i>Penerbitan Buku</a>
      </div>
    </a></li>
    <li><a href="#"${a('document')}>Document ▾
      <div class="dropdown">
        <a href="dokumen_mutu.html"><i class="fas fa-folder-open fa-fw" style="margin-right:8px"></i>Dokumen Mutu (SPMI)</a>
        <a href="pedoman.html"><i class="fas fa-book-open fa-fw" style="margin-right:8px"></i>Pedoman &amp; Panduan</a>
      </div>
    </a></li>
    <li><a href="hse.html"${a('hse')}>HSE</a></li>
    <li><a href="#reach-us"${a('reachus')}>Reach Us</a></li>
  </ul></nav>
</div>`;
    const header = document.querySelector('header');
    if (header) header.innerHTML = html;
})();
