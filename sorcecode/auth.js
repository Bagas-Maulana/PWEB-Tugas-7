/* ==========================================================
   Halaman Masuk / Daftar
   - Validasi form memakai Constraint Validation API + class Bootstrap
   - Tampil/sembunyi password
   - Pindah tab Masuk <-> Daftar
   Catatan: ini hanya demo di sisi klien, belum terhubung ke server.
   ========================================================== */
(() => {
  "use strict";

  const alertBox   = document.getElementById("auth-alert");
  const tabLogin   = document.getElementById("tab-login");
  const tabRegister = document.getElementById("tab-register");
  const formLogin  = document.getElementById("form-login");
  const formReg    = document.getElementById("form-register");
  const regPass    = document.getElementById("reg-password");
  const regConfirm = document.getElementById("reg-confirm");
  const regNrp     = document.getElementById("reg-nrp");

  /* ---------- Alert ---------- */
  function showAlert(message, type = "success") {
    const icon = type === "success" ? "bi-check-circle-fill" : "bi-exclamation-triangle-fill";
    alertBox.className = `alert alert-${type} d-flex align-items-center gap-2`;
    alertBox.innerHTML = `<i class="bi ${icon}"></i><div></div>`;
    alertBox.lastElementChild.textContent = message; // textContent: aman dari HTML
  }

  function hideAlert() {
    alertBox.className = "alert d-none";
    alertBox.textContent = "";
  }

  /* ---------- Tab ---------- */
  function showTab(name) {
    const trigger = name === "register" ? tabRegister : tabLogin;
    bootstrap.Tab.getOrCreateInstance(trigger).show();
  }

  document.querySelectorAll("[data-switch]").forEach((btn) => {
    btn.addEventListener("click", () => showTab(btn.dataset.switch));
  });

  // Pesan lama dihapus setiap kali tab berganti
  [tabLogin, tabRegister].forEach((tab) => {
    tab.addEventListener("show.bs.tab", hideAlert);
  });

  // auth.html#register langsung membuka tab Daftar
  function syncTabWithHash() {
    if (location.hash === "#register") showTab("register");
    else if (location.hash === "#login") showTab("login");
  }
  syncTabWithHash();
  window.addEventListener("hashchange", syncTabWithHash);

  /* ---------- Tampil / sembunyi password ---------- */
  document.querySelectorAll("[data-toggle-password]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.togglePassword);
      const show = input.type === "password";
      input.type = show ? "text" : "password";
      btn.querySelector("i").className = show ? "bi bi-eye-slash" : "bi bi-eye";
      btn.setAttribute("aria-label", show ? "Sembunyikan password" : "Tampilkan password");
    });
  });

  /* ---------- Validasi khusus ---------- */
  regNrp.addEventListener("input", () => {
    regNrp.value = regNrp.value.replace(/\D/g, ""); // hanya angka
  });

  function checkConfirm() {
    const same = regConfirm.value === regPass.value;
    regConfirm.setCustomValidity(same ? "" : "Konfirmasi password tidak sama.");
  }
  regPass.addEventListener("input", checkConfirm);
  regConfirm.addEventListener("input", checkConfirm);

  /* ---------- Submit ---------- */
  function handleSubmit(form, onValid) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (form === formReg) checkConfirm();

      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        const firstInvalid = form.querySelector(":invalid");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      onValid();
      form.reset();
      form.classList.remove("was-validated");
    });
  }

  handleSubmit(formLogin, () => {
    const email = document.getElementById("login-email").value.trim();
    showAlert(`Login berhasil (demo). Selamat datang, ${email}.`);
  });

  handleSubmit(formReg, () => {
    const nama = document.getElementById("reg-nama").value.trim();
    showTab("login");
    showAlert(`Akun ${nama} berhasil dibuat. Silakan masuk.`);
  });
})();
