
/* JAVASCRIPT WEBSITE PENGADUAN MASYARAKAT */

// 1. TOMBOL BUAT PENGADUAN
const tombolPengaduan = document.querySelector(".tombol");

if (tombolPengaduan) {
    tombolPengaduan.addEventListener("click", function(event) {
        event.preventDefault();

        window.location.href = "pengaduan.html";
    });
}


// 2. KONFIRMASI PENGIRIMAN PENGADUAN
const formPengaduan = document.querySelector("form");

if (formPengaduan) {
    formPengaduan.addEventListener("submit", function(event) {

        const konfirmasi = confirm(
            "Apakah Anda yakin ingin mengirim pengaduan ini?"
        );

        if (!konfirmasi) {
            event.preventDefault();
            alert("Pengiriman pengaduan dibatalkan.");
        }

    });
}


// 3. VALIDASI NIK
const inputNIK = document.querySelector('input[name="nik"]');

if (inputNIK) {
    inputNIK.addEventListener("input", function() {
        this.value = this.value.replace(/[^0-9]/g, "");

        if (this.value.length > 16) {
            this.value = this.value.slice(0, 16);
        }
    });
}


// 4. VALIDASI NOMOR TELEPON
const inputTelepon = document.querySelector('input[name="telepon"]');

if (inputTelepon) {
    inputTelepon.addEventListener("input", function() {
        this.value = this.value.replace(/[^0-9+]/g, "");
    });
}


// 5. PEMBERITAHUAN RESET FORMULIR
const tombolReset = document.querySelector('button[type="reset"]');

if (tombolReset) {
    tombolReset.addEventListener("click", function(event) {

        const konfirmasi = confirm(
            "Apakah Anda yakin ingin menghapus semua isian formulir?"
        );

        if (!konfirmasi) {
            event.preventDefault();
        }

    });
}
