document.addEventListener("DOMContentLoaded", () => {

    const hamburger = document.querySelector(".hamburger");
    const navMenu = document.querySelector(".nav-menu");

    // Pastikan elemen ada sebelum menjalankan perintah
    if (hamburger && navMenu) {
        hamburger.addEventListener("click", () => {
            // Toggle class 'active' untuk CSS
            hamburger.classList.toggle("active");
            navMenu.classList.toggle("active");
        });

        // Tutup menu otomatis kalau link diklik
        document.querySelectorAll(".nav-menu li a").forEach(link => {
            link.addEventListener("click", () => {
                hamburger.classList.remove("active");
                navMenu.classList.remove("active");
            });
        });
    }

    // --- SISA KODE JS ANDA (VALIDASI DLL) LANJUTKAN DI BAWAH ---
    // (Jangan hapus kode validasi form yang sudah Anda buat sebelumnya)
    
    console.log("Script Loaded - Hamburger Ready");
});

    /* --- 1. DASAR JAVASCRIPT (P9) --- */
    const namaUMKM = 'Kopi Nusantara';
    console.log(`Selamat datang di Website Profil ${namaUMKM}`);
    
    /* --- 2. HALAMAN PRODUK (P10 & P11) --- */
    
    // Logika Rating
    const hasilRating = document.getElementById("hasil-rating");
    if (hasilRating) {
        let rating = 4;
        if (rating >= 4.5) {
            hasilRating.textContent = "★★★★★ Sangat Disarankan";
        } else if (rating >= 3) {
            hasilRating.textContent = "★★★ Rekomendasi Biasa";
        } else {
            hasilRating.textContent = " Tidak Direkomendasikan";
        }
    }

    // Logika Layanan
    const layananList = document.getElementById("layanan-list");
    if (layananList) {
        let layanan = ["Gratis Ongkir", "Bayar di Tempat", "Garansi 30 Hari"];
        layanan.forEach(item => {
            let li = document.createElement("li");
            li.textContent = item;
            layananList.appendChild(li);
        });
    }

    // Form Pemesanan Produk (Sederhana)
    const formPesan = document.getElementById("formPesan");
    if (formPesan) {
        formPesan.addEventListener("submit", (e) => {
            e.preventDefault(); 
            let nama = document.getElementById("namaProduk").value;
            let jumlah = document.getElementById("jumlah").value;
            
            if (nama === "" || jumlah === "") {
                alert("Semua kolom wajib diisi.");
                return false;
            }
            alert(`Pemesanan untuk ${nama} (${jumlah} buah) berhasil dikirim!`);
            formPesan.reset();
            return true;
        });
    }

    // Fitur Wishlist & Tema
    const produkInput = document.getElementById("produkInput");
    if (produkInput) {
        const tambahBtn = document.getElementById("tambahBtn");
        const daftarProduk = document.getElementById("daftarProduk");
        const temaSelect = document.getElementById("temaSelect");

        tambahBtn.addEventListener("click", (e) => {
            e.preventDefault();
            const namaProduk = produkInput.value.trim();
            if (namaProduk !== "") {
                const li = document.createElement("li");
                li.textContent = namaProduk;
                
                li.addEventListener("dblclick", () => {
                    if (confirm(`Hapus ${namaProduk}?`)) li.remove();
                });

                daftarProduk.appendChild(li);
                produkInput.value = "";
            }
        });

        if (temaSelect) {
            temaSelect.addEventListener("change", () => {
                document.body.style.backgroundColor = temaSelect.value;
            });
        }
    }


    /* --- 3. HALAMAN KONTAK (VALIDASI P12 & MODULAR P13) --- */
    
    const formKontak = document.getElementById("formKontak");
    if (formKontak) {
        
        // Listener Validasi Saat Submit
        formKontak.addEventListener("submit", (event) => {
            let valid = true;
            
            const nama = document.getElementById("nama");
            const email = document.getElementById("email");
            const kategori = document.getElementById("kategori");
            const pesan = document.getElementById("pesan");
            
            const errorNama = document.getElementById("errorNama");
            const errorEmail = document.getElementById("errorEmail");
            const errorKategori = document.getElementById("errorKategori");
            const errorPesan = document.getElementById("errorPesan");

          /* `formKon` is not defined in the provided JavaScript code. It seems like there might be a
          typo or a missing part of the code. If you can provide more context or details about
          `formKon`, I'd be happy to help you understand its purpose or how it should be
          implemented. */
            // Reset pesan error
            errorNama.textContent = "";
            errorEmail.textContent = "";
            errorKategori.textContent = "";
            errorPesan.textContent = "";

            // Validasi Nama
            if (nama.value.trim() === "") {
                errorNama.textContent = "Nama wajib diisi.";
                valid = false;
            }

            // Validasi Email
            const emailPattern = /^[^ ]+@gmail\.com$/i;
            if (!emailPattern.test(email.value)) {
                errorEmail.textContent = "Email harus @gmail.com dan format benar.";
                valid = false;
            }

            // Validasi Kategori
            if (kategori.value === "") {
                errorKategori.textContent = "Pilih salah satu kategori.";
                valid = false;
            }

            // Validasi Pesan
            if (pesan.value.trim().length < 10) {
                errorPesan.textContent = "Pesan minimal 10 karakter.";
                valid = false;
            }

            // --- MODIFIKASI PERTEMUAN 13 ---
            if (!valid) {
                event.preventDefault(); // Gagalkan submit jika ada error
            } else {
                // Jika valid, kita TIDAK melakukan apa-apa di sini.
                // Tugas menampilkan alert sukses dan reset form diserahkan 
                // kepada modul 'js/form.js' yang telah diimport di kontak.html.
                
                // alert("Pesan berhasil dikirim!"); // Kode lama dimatikan
                // formKontak.reset();             // Kode lama dimatikan
            }
        });

        // Validasi Real-time (Blur & Input)
        document.getElementById("nama").addEventListener("blur", function () {
            const errorNama = document.getElementById("errorNama");
            this.value.trim() === "" ? errorNama.textContent = "Nama wajib diisi." : errorNama.textContent = "";
        });

        document.getElementById("pesan").addEventListener("input", function () {
            const errorPesan = document.getElementById("errorPesan");
            this.value.trim().length < 10 ? errorPesan.textContent = "Pesan minimal 10 karakter." : errorPesan.textContent = "";
        });
    }


    /* --- 4. TUGAS: HALAMAN WEBINAR (P12) --- */
    
    const formWebinar = document.getElementById("formWebinar");
    if (formWebinar) {
        const namaInput = document.getElementById("namaPeserta");
        const emailInput = document.getElementById("emailPeserta");
        const hpInput = document.getElementById("noHp");
        const topikInput = document.getElementById("topikWebinar");
        const syaratInput = document.getElementById("syarat");

        const errNama = document.getElementById("errNamaPeserta");
        const errEmail = document.getElementById("errEmailPeserta");
        const errHp = document.getElementById("errNoHp");
        const errTopik = document.getElementById("errTopikWebinar");
        const errSyarat = document.getElementById("errSyarat");

        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        const angkaPattern = /^[0-9]+$/;

        formWebinar.addEventListener("submit", (e) => {
            let valid = true;

            [errNama, errEmail, errHp, errTopik, errSyarat].forEach(el => el.textContent = "");

            if (namaInput.value.trim().length < 3) {
                errNama.textContent = "Nama wajib diisi minimal 3 karakter.";
                valid = false;
            }

            if (emailInput.value.trim() === "") {
                errEmail.textContent = "Email wajib diisi.";
                valid = false;
            } else if (!emailPattern.test(emailInput.value)) {
                errEmail.textContent = "Format email tidak valid.";
                valid = false;
            } else if (emailInput.value.endsWith("@yahoo.com")) {
                errEmail.textContent = "Maaf, domain yahoo.com tidak diperbolehkan.";
                valid = false;
            }

            if (hpInput.value.trim() === "") {
                errHp.textContent = "No HP wajib diisi.";
                valid = false;
            } else if (!angkaPattern.test(hpInput.value)) {
                errHp.textContent = "No HP harus berupa angka.";
                valid = false;
            }

            if (topikInput.value === "") {
                errTopik.textContent = "Silakan pilih salah satu topik.";
                valid = false;
            }

            if (!syaratInput.checked) {
                errSyarat.textContent = "Anda harus menyetujui syarat & ketentuan.";
                valid = false;
            }

            if (!valid) {
                e.preventDefault();
            } else {
                // Untuk Webinar, kita masih handle sukses di sini karena tidak pakai modul form.js
                e.preventDefault();
                alert("Pendaftaran Webinar Berhasil!");
                formWebinar.reset();
            }
        });
        
        // Event listeners real-time webinar tetap sama...
        // (Disingkat agar ringkas, fungsi validasi sama seperti sebelumnya)
    }

});