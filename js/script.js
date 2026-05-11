// GREETING BERDASARKAN WAKTU
function getGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "🌅 Selamat pagi";
  if (hour >= 12 && hour < 15) return "☀️ Selamat siang";
  if (hour >= 15 && hour < 18) return "🌤️ Selamat sore";
  return "🌙 Selamat malam";
}

// TOAST NOTIFICATION
function showToast(title, message = "", type = "success") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const icons = { success: "✅", error: "❌", warning: "⚠️", info: "ℹ️" };
  const toast = document.createElement("div");
  toast.className = `toast ${type !== "success" ? type : ""}`;
  toast.innerHTML = `
    <div class="toast-icon">${icons[type] || "✅"}</div>
    <div class="toast-content">
      <div class="toast-title">${title}</div>
      ${message ? `<div class="toast-msg">${message}</div>` : ""}
    </div>
  `;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.animation = "slideInRight 0.3s reverse ease-in";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

// MODAL UTILS
function openModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.add("open"); document.body.style.overflow = "hidden"; }
}

function closeModal(id) {
  const el = document.getElementById(id);
  if (el) { el.classList.remove("open"); document.body.style.overflow = ""; }
}

// Close modal on overlay click
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal-overlay")) {
    e.target.classList.remove("open");
    document.body.style.overflow = "";
  }
});

// Close on Escape
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    document.querySelectorAll(".modal-overlay.open").forEach(m => {
      m.classList.remove("open");
      document.body.style.overflow = "";
    });
  }
});

// AUTH CHECK
function checkAuth() {
  const user = sessionStorage.getItem("sittaUser");
  if (!user && !window.location.pathname.endsWith("index.html") &&
      !window.location.pathname.endsWith("/")) {
    window.location.href = "index.html";
    return null;
  }
  return user ? JSON.parse(user) : null;
}

function logout() {
  sessionStorage.removeItem("sittaUser");
  showToast("Sampai jumpa!", "Anda telah keluar dari SITTA", "info");
  setTimeout(() => window.location.href = "index.html", 1200);
}

// NAVBAR SETUP
function setupNavbar() {
  const user = JSON.parse(sessionStorage.getItem("sittaUser") || "null");
  const greetEl = document.getElementById("navGreeting");
  const nameEl = document.getElementById("navUserName");
  const avatarEl = document.getElementById("navAvatar");

  if (greetEl) greetEl.textContent = getGreeting();
  if (user) {
    if (nameEl) nameEl.textContent = user.nama;
    if (avatarEl) avatarEl.textContent = user.nama.charAt(0).toUpperCase();
  }

  // Active link
  const currentPage = window.location.pathname.split("/").pop();
  document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {
    const href = link.getAttribute("href");
    if (href && (currentPage === href || (currentPage === "" && href === "index.html"))) {
      link.classList.add("active");
    }
  });
}

// RUPIAH FORMAT
function formatRupiah(num) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(num);
}

// DATE FORMAT
function formatDate(str) {
  if (!str) return "-";
  const d = new Date(str);
  return d.toLocaleDateString("id-ID", { day: "2-digit", month: "long", year: "numeric" });
}

// DOM READY
document.addEventListener("DOMContentLoaded", () => {
  // Setup navbar if exists
  if (document.querySelector(".navbar")) setupNavbar();

  // LOGIN PAGE
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value;
      const emailErr = document.getElementById("emailError");
      const passErr = document.getElementById("passError");

      // Reset
      emailErr.textContent = ""; passErr.textContent = "";
      document.getElementById("loginEmail").classList.remove("is-error");
      document.getElementById("loginPassword").classList.remove("is-error");

      let valid = true;

      if (!email) {
        emailErr.textContent = "Email tidak boleh kosong";
        document.getElementById("loginEmail").classList.add("is-error");
        valid = false;
      } else if (!email.includes("@")) {
        emailErr.textContent = "Format email tidak valid";
        document.getElementById("loginEmail").classList.add("is-error");
        valid = false;
      }

      if (!password) {
        passErr.textContent = "Password tidak boleh kosong";
        document.getElementById("loginPassword").classList.add("is-error");
        valid = false;
      }

      if (!valid) return;

      const user = dataUsers.find(u => u.email === email && u.password === password);
      if (!user) {
        emailErr.textContent = "Email/password yang anda masukkan salah";
        document.getElementById("loginEmail").classList.add("is-error");
        document.getElementById("loginPassword").classList.add("is-error");
        // ALERT sesuai spesifikasi
        alert("❌ Email/password yang anda masukkan salah. Silakan coba lagi.");
        return;
      }

      sessionStorage.setItem("sittaUser", JSON.stringify(user));
      showToast("Login berhasil!", `Selamat datang, ${user.nama}`);
      setTimeout(() => window.location.href = "dashboard.html", 1000);
    });
  }

  // DASHBOARD PAGE
  const dashGreeting = document.getElementById("dashGreeting");
  if (dashGreeting) {
    const user = checkAuth();
    if (!user) return;

    dashGreeting.textContent = `${getGreeting()}, ${user.nama}!`;

    // Stats
    const totalBahan = dataBahanAjar.reduce((s, i) => s + i.stok, 0);
    const totalTrx = dataHistoriTransaksi.length;
    const terkirim = dataHistoriTransaksi.filter(t => t.status === "Terkirim").length;
    const pending = dataHistoriTransaksi.filter(t => t.status === "Pending" || t.status === "Diproses").length;

    const el = (id) => document.getElementById(id);
    if (el("statTotalBahan")) el("statTotalBahan").textContent = totalBahan.toLocaleString("id-ID");
    if (el("statTotalTrx")) el("statTotalTrx").textContent = totalTrx;
    if (el("statTerkirim")) el("statTerkirim").textContent = terkirim;
    if (el("statPending")) el("statPending").textContent = pending;

    // Recent transactions table
    const tbody = document.getElementById("recentTrxBody");
    if (tbody) {
      tbody.innerHTML = "";
      dataHistoriTransaksi.slice(0, 5).forEach(t => {
        const statusBadge = {
          "Terkirim": "badge-green",
          "Dalam Pengiriman": "badge-blue",
          "Diproses": "badge-yellow",
          "Pending": "badge-gray"
        }[t.status] || "badge-gray";

        tbody.insertAdjacentHTML("beforeend", `
          <tr class="fade-in">
            <td class="td-code">${t.id}</td>
            <td>${t.namaMahasiswa}</td>
            <td class="td-code">${t.noDO}</td>
            <td>${t.paket}</td>
            <td><span class="badge ${statusBadge}">${t.status}</span></td>
            <td>${formatRupiah(t.total)}</td>
            <td>${formatDate(t.tanggal)}</td>
          </tr>
        `);
      });
    }
  }

  // TRACKING PAGE
  const trackingForm = document.getElementById("trackingForm");
  if (trackingForm) {
    checkAuth();

    const trackingResult = document.getElementById("trackingResult");

    trackingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("noDOInput").value.trim().toUpperCase();
      const errEl = document.getElementById("noDOError");

      errEl.textContent = "";
      document.getElementById("noDOInput").classList.remove("is-error");

      if (!input) {
        errEl.textContent = "Nomor DO/Billing tidak boleh kosong";
        document.getElementById("noDOInput").classList.add("is-error");
        return;
      }

      const data = dataTracking.find(t => t.noDO === input || t.noBilling === input);

      if (!data) {
        errEl.textContent = `Nomor "${input}" tidak ditemukan dalam sistem`;
        document.getElementById("noDOInput").classList.add("is-error");
        showToast("Tidak ditemukan", `Nomor DO/Billing "${input}" tidak ditemukan`, "warning");
        if (trackingResult) trackingResult.innerHTML = `
          <div class="empty-state fade-in">
            <div class="empty-icon">🔍</div>
            <strong>Data tidak ditemukan</strong>
            <p>Pastikan nomor DO atau Billing yang Anda masukkan sudah benar.</p>
          </div>`;
        return;
      }

      showToast("Data ditemukan!", `Menampilkan status pengiriman untuk ${data.namaMahasiswa}`, "success");
      renderTrackingResult(data);
    });

    function renderTrackingResult(data) {
      const latestStatus = data.riwayat[0];
      const isDelivered = latestStatus.ikon === "✅";

      trackingResult.innerHTML = `
        <div class="fade-in">
          <div class="tracking-card">
            <div class="tracking-name">${data.namaMahasiswa}</div>
            <div class="tracking-nim">${data.nim}</div>
            <div class="tracking-route">
              <span>📍 ${data.asal}</span>
              <span class="arrow">→</span>
              <span>📍 ${data.tujuan}</span>
            </div>
            <div class="tracking-address">📌 ${data.alamat}</div>
          </div>

          <div class="info-grid mb-6">
            <div class="info-item">
              <div class="info-label">Nomor DO</div>
              <div class="info-value td-code">${data.noDO}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Ekspedisi</div>
              <div class="info-value">🚚 ${data.ekspedisi}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Jenis Paket</div>
              <div class="info-value">${data.jenisPaket}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Total Pembayaran</div>
              <div class="info-value">${formatRupiah(data.totalPembayaran)}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Status</div>
              <div class="info-value">
                <span class="badge ${isDelivered ? 'badge-green' : 'badge-blue'}">
                  ${isDelivered ? '✅ Terkirim' : '🚚 Dalam Pengiriman'}
                </span>
              </div>
            </div>
            <div class="info-item">
              <div class="info-label">Tanggal Kirim</div>
              <div class="info-value">${formatDate(data.riwayat[data.riwayat.length - 1].tanggal)}</div>
            </div>
          </div>

          <div class="section-title">Perjalanan Paket</div>
          <div class="timeline">
            ${data.riwayat.map((r, i) => `
              <div class="timeline-item fade-in" style="animation-delay:${i * 0.08}s">
                <div class="timeline-left">
                  <div class="timeline-dot">${r.ikon}</div>
                  <div class="timeline-line"></div>
                </div>
                <div class="timeline-content">
                  <div class="timeline-status">${r.status}</div>
                  <div class="timeline-date">${formatDate(r.tanggal)} — ${r.waktu}</div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }
  }

  // STOK PAGE
  const stokPage = document.getElementById("stokPage");
  if (stokPage) {
    checkAuth();
    let stokData = [...dataBahanAjar];
    let sortField = "nama";
    let sortAsc = true;
    let searchQuery = "";

    function renderStok() {
      const tbody = document.getElementById("stokBody");
      if (!tbody) return;

      let filtered = stokData.filter(item =>
        item.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.kode.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.lokasi.toLowerCase().includes(searchQuery.toLowerCase())
      );

      filtered.sort((a, b) => {
        let va = a[sortField], vb = b[sortField];
        if (typeof va === "string") va = va.toLowerCase(), vb = vb.toLowerCase();
        return sortAsc ? (va > vb ? 1 : -1) : (va < vb ? 1 : -1);
      });

      // Update count
      const countEl = document.getElementById("stokCount");
      if (countEl) countEl.textContent = `${filtered.length} item`;

      tbody.innerHTML = "";
      if (!filtered.length) {
        tbody.innerHTML = `<tr><td colspan="7">
          <div class="empty-state"><div class="empty-icon">📦</div><strong>Tidak ada data</strong><p>Coba ubah kata kunci pencarian</p></div>
        </td></tr>`;
        return;
      }

      filtered.forEach((item, i) => {
        const stokClass = item.stok > 200 ? "stok-ok" : item.stok > 50 ? "stok-low" : "stok-empty";
        const stokLabel = item.stok > 200 ? "Aman" : item.stok > 50 ? "Terbatas" : "Kritis";
        tbody.insertAdjacentHTML("beforeend", `
          <tr class="fade-in" style="animation-delay:${i * 0.04}s" data-kode="${item.kode}">
            <td>${i + 1}</td>
            <td class="td-code">${item.lokasi}</td>
            <td class="td-code">${item.kode}</td>
            <td style="font-weight:600">${item.nama}</td>
            <td><span class="badge badge-blue">${item.jenis}</span></td>
            <td>Ed. ${item.edisi}</td>
            <td>
              <span class="${stokClass}" style="font-family:var(--mono);font-size:15px;font-weight:700">${item.stok.toLocaleString("id-ID")}</span>
              <span class="badge ${stokClass === 'stok-ok' ? 'badge-green' : stokClass === 'stok-low' ? 'badge-yellow' : 'badge-red'}" style="margin-left:6px">${stokLabel}</span>
            </td>
          </tr>
        `);
      });
    }

    // Search
    const searchInput = document.getElementById("stokSearch");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        searchQuery = e.target.value;
        renderStok();
      });
    }

    // Sort headers
    document.querySelectorAll("[data-sort]").forEach(th => {
      th.style.cursor = "pointer";
      th.addEventListener("click", () => {
        const field = th.dataset.sort;
        if (sortField === field) sortAsc = !sortAsc;
        else { sortField = field; sortAsc = true; }
        renderStok();
      });
    });

    // Add stok form
    const tambahForm = document.getElementById("tambahStokForm");
    if (tambahForm) {
      tambahForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const kode = document.getElementById("inputKode").value.trim().toUpperCase();
        const nama = document.getElementById("inputNama").value.trim();
        const jenis = document.getElementById("inputJenis").value;
        const edisi = parseInt(document.getElementById("inputEdisi").value);
        const stok = parseInt(document.getElementById("inputStok").value);
        const lokasi = document.getElementById("inputLokasi").value.trim().toUpperCase();

        // Validasi
        const errors = {};
        if (!kode) errors.inputKode = "Kode tidak boleh kosong";
        if (!nama) errors.inputNama = "Nama barang tidak boleh kosong";
        if (!stok || stok < 0) errors.inputStok = "Stok harus berupa angka positif";
        if (!lokasi) errors.inputLokasi = "Kode lokasi tidak boleh kosong";

        // Reset errors
        document.querySelectorAll("[data-err]").forEach(el => el.textContent = "");
        document.querySelectorAll("#tambahStokForm .form-control").forEach(el => el.classList.remove("is-error"));

        if (Object.keys(errors).length) {
          Object.entries(errors).forEach(([id, msg]) => {
            const input = document.getElementById(id);
            if (input) { input.classList.add("is-error"); }
            const errEl = document.querySelector(`[data-err="${id}"]`);
            if (errEl) errEl.textContent = msg;
          });
          return;
        }

        // Check duplicate
        const existing = stokData.find(s => s.kode === kode);
        if (existing) {
          existing.stok += stok;
          showToast("Stok diperbarui!", `${existing.nama} +${stok} unit (total: ${existing.stok})`, "success");
        } else {
          stokData.push({ kode, nama, jenis, edisi: edisi || 1, stok, lokasi });
          showToast("Barang ditambahkan!", `${nama} berhasil ditambahkan ke daftar stok`, "success");
        }

        closeModal("modalTambahStok");
        tambahForm.reset();
        renderStok();
      });
    }

    renderStok();
  }

  // HISTORI TRANSAKSI PAGE
  const historiPage = document.getElementById("historiPage");
  if (historiPage) {
    checkAuth();

    function renderHistori(data) {
      const tbody = document.getElementById("historiBody");
      if (!tbody) return;
      tbody.innerHTML = "";
      if (!data.length) {
        tbody.innerHTML = `<tr><td colspan="8"><div class="empty-state"><div class="empty-icon">📋</div><strong>Tidak ada transaksi</strong></div></td></tr>`;
        return;
      }
      data.forEach((t, i) => {
        const statusBadge = {
          "Terkirim": "badge-green",
          "Dalam Pengiriman": "badge-blue",
          "Diproses": "badge-yellow",
          "Pending": "badge-gray"
        }[t.status] || "badge-gray";

        tbody.insertAdjacentHTML("beforeend", `
          <tr class="fade-in" style="animation-delay:${i * 0.05}s">
            <td class="td-code">${t.id}</td>
            <td>${formatDate(t.tanggal)}</td>
            <td>${t.namaMahasiswa}<br><small style="color:var(--gray-400);font-family:var(--mono)">${t.nim}</small></td>
            <td>${t.paket}</td>
            <td style="text-align:center;font-weight:700">${t.jumlah}</td>
            <td style="font-weight:600">${formatRupiah(t.total)}</td>
            <td><span class="badge ${statusBadge}">${t.status}</span></td>
            <td class="td-code">${t.noDO}</td>
          </tr>
        `);
      });
    }

    // Filter
    const filterInput = document.getElementById("historiSearch");
    const filterStatus = document.getElementById("filterStatus");

    function applyFilter() {
      const q = filterInput ? filterInput.value.toLowerCase() : "";
      const s = filterStatus ? filterStatus.value : "";
      const filtered = dataHistoriTransaksi.filter(t =>
        (!q || t.namaMahasiswa.toLowerCase().includes(q) || t.noDO.toLowerCase().includes(q) || t.id.toLowerCase().includes(q)) &&
        (!s || t.status === s)
      );
      renderHistori(filtered);
    }

    if (filterInput) filterInput.addEventListener("input", applyFilter);
    if (filterStatus) filterStatus.addEventListener("change", applyFilter);

    renderHistori(dataHistoriTransaksi);
  }
});
