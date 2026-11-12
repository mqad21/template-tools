/**
 * FASIH Questionnaire Quick Helper & Diagnostic Snippet
 * Dapat dijalankan langsung di Browser Console (DevTools F12) pada halaman FASIH
 */

(function () {
  console.log("=== FASIH Questionnaire Diagnostic & Filler Helper ===");

  if (!window.fasihForm) {
    console.warn("window.fasihForm belum terdeteksi. Mencari komponen DOM #fasih-form...");
  }

  window.FasihHelper = {
    // 1. Dapatkan instance form engine jika tersedia di window
    getEngine: function () {
      return window.fasihForm;
    },

    // 2. Dapatkan ringkasan status kuesioner (Galat, Peringatan, Kosong, Terjawab)
    getSummary: function () {
      if (window.fasihForm && typeof window.fasihForm.getSummary === "function") {
        return window.fasihForm.getSummary();
      }
      
      // Fallback: hitung dari DOM
      const errors = document.querySelectorAll(".tw\\:text-destructive");
      const warnings = document.querySelectorAll(".tw\\:text-warning");
      return {
        errorCount: errors.length,
        warningCount: warnings.length,
        notes: "Dihitung dari DOM rendered"
      };
    },

    // 3. Cek apakah kuesioner clean (0 error)
    isClean: function () {
      const summary = this.getSummary();
      if (summary && summary.error) {
        return summary.error.length === 0;
      }
      if (typeof summary.errorCount === "number") {
        return summary.errorCount === 0;
      }
      return false;
    },

    // 4. Daftar rincian error saat ini beserta pesan dan selector ID-nya
    listErrors: function () {
      const summary = this.getSummary();
      if (summary && summary.error && summary.error.length > 0) {
        console.table(summary.error.map(e => ({
          dataKey: e.dataKey,
          section: e.section,
          label: e.label?.replace(/<[^>]*>/g, '').trim(),
          selector: `#${e.dataKey}`
        })));
        return summary.error;
      }

      const domErrors = [];
      document.querySelectorAll("[id]").forEach(el => {
        const errEl = el.querySelector(".tw\\:text-destructive");
        if (errEl && errEl.textContent.trim()) {
          domErrors.push({
            dataKey: el.id,
            message: errEl.textContent.trim(),
            selector: `#${el.id}`
          });
        }
      });

      if (domErrors.length > 0) {
        console.table(domErrors);
      } else {
        console.log("✅ Kuesioner CLEAN (0 error)!");
      }
      return domErrors;
    },

    // 5. Scroll & sorot pertanyaan berdasarkan dataKey
    focusQuestion: function (dataKey) {
      const el = document.getElementById(dataKey);
      if (!el) {
        console.warn(`Elemen #${dataKey} tidak ditemukan di seksi aktif saat ini.`);
        return false;
      }
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.classList.add("tw:animate-blink-blink");
      setTimeout(() => el.classList.remove("tw:animate-blink-blink"), 2000);
      const input = el.querySelector("input, textarea, [role='combobox'], [role='radio'], button");
      if (input) input.focus();
      return true;
    },

    // 6. Isi input teks/angka pada selector ID
    fillInput: function (dataKey, value) {
      const wrapper = document.getElementById(dataKey);
      if (!wrapper) {
        console.warn(`Wrapper #${dataKey} tidak ditemukan.`);
        return false;
      }
      const input = wrapper.querySelector("input, textarea");
      if (!input) {
        console.warn(`Input di dalam #${dataKey} tidak ditemukan.`);
        return false;
      }
      input.focus();
      input.value = value;
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.dispatchEvent(new Event("change", { bubbles: true }));
      input.blur();
      return true;
    },

    // 7. Pilih opsi radio pada selector ID
    selectRadio: function (dataKey, optionValueOrIndex) {
      const wrapper = document.getElementById(dataKey);
      if (!wrapper) return false;

      // Cari input radio dengan value
      let radio = wrapper.querySelector(`input[type="radio"][value="${optionValueOrIndex}"]`);
      if (radio) {
        radio.click();
        return true;
      }

      // Cari radio Kobalte role
      const radios = wrapper.querySelectorAll("[role='radio']");
      if (radios.length > 0) {
        const idx = typeof optionValueOrIndex === "number" ? optionValueOrIndex : 0;
        if (radios[idx]) {
          radios[idx].click();
          return true;
        }
      }
      return false;
    },

    // 8. Navigasi Next & Prev
    nextSection: function () {
      const btn = document.getElementById("fasih-form-nav-next-button");
      if (btn && btn.offsetParent !== null) {
        btn.click();
        return true;
      }
      console.warn("Tombol Berikutnya tidak ditemukan atau sudah di seksi akhir.");
      return false;
    },

    prevSection: function () {
      const btn = document.getElementById("fasih-form-nav-prev-button");
      if (btn && btn.offsetParent !== null) {
        btn.click();
        return true;
      }
      return false;
    },

    // 9. Buka Modal Ringkasan / Submit
    openSummaryModal: function () {
      const submitNav = document.getElementById("fasih-form-nav-submit-button");
      if (submitNav && submitNav.offsetParent !== null) {
        submitNav.click();
        return true;
      }
      // Top bar header button
      const headerBtns = Array.from(document.querySelectorAll("header button, .tw\\:container button"));
      const summaryBtn = headerBtns.find(b => b.textContent.includes("Ringkasan") || b.textContent.includes("Kirim") || b.textContent.includes("Summary"));
      if (summaryBtn) {
        summaryBtn.click();
        return true;
      }
      return false;
    }
  };

  console.log("FasihHelper terpasang! Ketik `FasihHelper.listErrors()` untuk melihat daftar galat.");
})();
