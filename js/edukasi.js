
/* =========================================
   BARDUKARI - EDUKASI.JS
========================================= */


/* =========================================
   SIDEBAR MOBILE
========================================= */

const sidebar = document.getElementById("sidebar");
const menuToggle = document.getElementById("menu-toggle");
const sidebarOverlay = document.getElementById("sidebar-overlay");

function openSidebar() {
    if (!sidebar || !menuToggle || !sidebarOverlay) return;

    sidebar.classList.add("active");
    sidebarOverlay.classList.add("active");
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.innerHTML = '<i class="ri-close-line"></i>';
}

function closeSidebar() {
    if (!sidebar || !menuToggle || !sidebarOverlay) return;

    sidebar.classList.remove("active");
    sidebarOverlay.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.innerHTML = '<i class="ri-menu-line"></i>';
}

if (sidebar && menuToggle && sidebarOverlay) {
    menuToggle.addEventListener("click", () => {
        if (sidebar.classList.contains("active")) {
            closeSidebar();
        } else {
            openSidebar();
        }
    });

    sidebarOverlay.addEventListener("click", closeSidebar);

    sidebar.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeSidebar);
    });

    window.addEventListener("resize", () => {
        if (window.innerWidth > 900) {
            closeSidebar();
        }
    });
}


/* =========================================
   DATA ARTIKEL
========================================= */

const articles = {
    kompos: {
        category: "PANDUAN SAMPAH ORGANIK",
        title: "Cara Mengolah Sampah Organik Menjadi Kompos",
        content: `
            <p>
                Sampah organik berasal dari bahan alami yang dapat
                terurai, seperti sisa sayuran, kulit buah, dan daun kering.
                Bahan tersebut dapat diolah menjadi kompos untuk membantu
                menyuburkan tanah.
            </p>

            <h3>Alat dan bahan</h3>
            <ul>
                <li>Wadah kompos dengan ventilasi.</li>
                <li>Sisa sayuran dan kulit buah yang belum tercampur minyak.</li>
                <li>Daun kering atau bahan organik kering.</li>
                <li>Tanah atau kompos matang sebagai starter jika tersedia.</li>
            </ul>

            <h3>Langkah pengolahan</h3>
            <ol>
                <li>Pisahkan sampah organik dari plastik dan sampah lainnya.</li>
                <li>Potong bahan organik menjadi bagian lebih kecil.</li>
                <li>Masukkan bahan basah dan daun kering secara bergantian.</li>
                <li>Jaga kelembapan agar bahan tidak terlalu kering atau basah.</li>
                <li>Aduk secara berkala agar udara masuk ke tumpukan.</li>
                <li>Tunggu hingga bahan berubah menjadi kompos matang.</li>
            </ol>

            <h3>Hal yang perlu diperhatikan</h3>
            <p>
                Hindari memasukkan plastik, bahan kimia, serta daging
                dan produk susu ke dalam kompos rumahan biasa.
            </p>
        `
    },

    organik: {
        category: "PENGETAHUAN DASAR",
        title: "Mengenal Sampah Organik dan Cara Mengolahnya",
        content: `
            <p>
                Sampah organik berasal dari makhluk hidup dan dapat
                mengalami penguraian biologis. Contohnya sisa sayuran,
                kulit buah, daun, dan sisa tanaman.
            </p>

            <h3>Contoh sampah organik</h3>
            <ul>
                <li>Sisa sayuran dan buah.</li>
                <li>Daun kering dan potongan rumput.</li>
                <li>Ampas kopi dan teh.</li>
            </ul>

            <h3>Bagaimana cara mengolahnya?</h3>
            <p>
                Sampah organik dapat diolah melalui pengomposan atau
                metode lain yang sesuai dengan jenis bahannya.
                Pemilahan sejak awal membantu proses pengolahan.
            </p>

            <h3>Manfaat pengolahan</h3>
            <p>
                Pengolahan yang tepat dapat mengurangi sampah yang
                dibuang dan menghasilkan kompos yang bermanfaat
                untuk tanaman.
            </p>
        `
    },

    plastik: {
        category: "LINGKUNGAN",
        title: "Mengapa Sampah Plastik Perlu Dikurangi?",
        content: `
            <p>
                Plastik banyak digunakan karena ringan dan praktis.
                Namun, sebagian jenis plastik membutuhkan waktu lama
                untuk terurai dan dapat mencemari lingkungan.
            </p>

            <h3>Dampak sampah plastik</h3>
            <ul>
                <li>Mencemari sungai, tanah, dan lingkungan pesisir.</li>
                <li>Membahayakan satwa yang menelan atau terjerat plastik.</li>
                <li>Dapat terpecah menjadi partikel plastik berukuran kecil.</li>
                <li>Menambah volume sampah yang harus dikelola.</li>
            </ul>

            <h3>Cara mengurangi sampah plastik</h3>
            <ol>
                <li>Bawa botol minum dan tas belanja yang dapat digunakan kembali.</li>
                <li>Kurangi barang sekali pakai jika tersedia alternatif.</li>
                <li>Pilih kemasan yang dapat digunakan kembali atau didaur ulang.</li>
                <li>Pisahkan plastik sesuai aturan pengumpulan setempat.</li>
            </ol>
        `
    },

    pilah: {
        category: "PANDUAN PENGELOLAAN",
        title: "Panduan Memilah Sampah Rumah Tangga",
        content: `
            <p>
                Pemilahan sampah membantu menentukan cara pengolahan
                yang tepat. Pisahkan sampah sebelum tercampur agar
                bahan yang masih bernilai dapat dimanfaatkan.
            </p>

            <h3>Kelompok sampah</h3>
            <ul>
                <li><strong>Organik:</strong> sisa sayuran, kulit buah, dan daun.</li>
                <li><strong>Anorganik:</strong> botol plastik, kardus, kertas, dan kaleng yang diterima fasilitas.</li>
                <li><strong>Residu:</strong> sampah yang tidak dapat diproses oleh fasilitas yang tersedia.</li>
                <li><strong>Limbah khusus:</strong> baterai, lampu tertentu, dan limbah elektronik.</li>
            </ul>

            <h3>Langkah pemilahan</h3>
            <ol>
                <li>Sediakan wadah terpisah dan beri label.</li>
                <li>Pisahkan sampah organik dan bahan daur ulang.</li>
                <li>Bersihkan kemasan jika diperlukan.</li>
                <li>Simpan bahan daur ulang dalam keadaan kering.</li>
                <li>Salurkan bahan ke bank sampah atau fasilitas yang menerimanya.</li>
            </ol>
        `
    },

    "daur-ulang": {
        category: "KREATIVITAS",
        title: "Mengenal Daur Ulang dan Manfaatnya",
        content: `
            <p>
                Daur ulang merupakan proses mengolah bahan bekas
                menjadi bahan baku atau produk baru. Prosesnya
                bergantung pada jenis material dan fasilitas yang tersedia.
            </p>

            <h3>Contoh bahan yang dapat didaur ulang</h3>
            <ul>
                <li>Kertas dan kardus yang bersih dan kering.</li>
                <li>Botol plastik tertentu.</li>
                <li>Kaleng logam.</li>
                <li>Kaca yang dikumpulkan sesuai ketentuan setempat.</li>
            </ul>

            <h3>Apakah semua barang bekas harus didaur ulang?</h3>
            <p>
                Tidak selalu. Mengurangi penggunaan barang dan memakai
                kembali barang yang masih layak dapat menjadi pilihan
                sebelum mendaur ulang.
            </p>
        `
    },

    "bank-sampah": {
        category: "MASYARAKAT",
        title: "Mengenal Bank Sampah dan Cara Kerjanya",
        content: `
            <p>
                Bank sampah merupakan fasilitas pengelolaan sampah
                yang mendorong masyarakat memilah dan mengumpulkan
                sampah yang memiliki nilai ekonomi.
            </p>

            <h3>Bagaimana cara kerjanya?</h3>
            <ol>
                <li>Masyarakat memilah sampah dari rumah.</li>
                <li>Sampah dikumpulkan sesuai jadwal.</li>
                <li>Petugas memeriksa dan menimbang sampah.</li>
                <li>Nilai sampah dicatat sesuai kebijakan bank sampah.</li>
                <li>Sampah disalurkan kepada pihak yang dapat memanfaatkannya.</li>
            </ol>

            <h3>Manfaat bank sampah</h3>
            <p>
                Bank sampah membantu meningkatkan kebiasaan memilah,
                memperpanjang pemanfaatan material, dan membuka peluang
                nilai ekonomi dari bahan yang sebelumnya dibuang.
            </p>
        `
    },

    kebiasaan: {
        category: "TIPS HARIAN",
        title: "5 Kebiasaan Sederhana untuk Mengurangi Sampah",
        content: `
            <p>
                Mengurangi sampah bisa dimulai dari kebiasaan sehari-hari.
                Pilih langkah yang sesuai dengan kebutuhan dan fasilitas
                yang tersedia di lingkunganmu.
            </p>

            <h3>Lima kebiasaan yang bisa diterapkan</h3>
            <ol>
                <li><strong>Bawa tas belanja sendiri.</strong> Kurangi kantong sekali pakai.</li>
                <li><strong>Gunakan botol isi ulang.</strong> Pilih wadah yang bisa digunakan kembali.</li>
                <li><strong>Rencanakan belanja makanan.</strong> Beli sesuai kebutuhan.</li>
                <li><strong>Pilah sampah.</strong> Pisahkan organik, bahan daur ulang, dan residu.</li>
                <li><strong>Gunakan kembali barang.</strong> Perbaiki atau manfaatkan sebelum membuang.</li>
            </ol>
        `
    }
};


/* =========================================
   MODAL ARTIKEL
========================================= */

const articleModal = document.getElementById("article-modal");
const modalTitle = document.getElementById("modal-title");
const modalCategory = document.getElementById("modal-category");
const modalBody = document.getElementById("modal-body");

function openArticle(articleId) {
    const article = articles[articleId];

    if (!article || !articleModal) return;

    modalTitle.textContent = article.title;
    modalCategory.textContent = article.category;
    modalBody.innerHTML = article.content;

    articleModal.hidden = false;
    articleModal.classList.add("show");
    document.body.style.overflow = "hidden";

    const modalContent = articleModal.querySelector(".modal-content");

    if (modalContent) {
        modalContent.scrollTop = 0;
    }
}

function closeArticleModal() {
    if (!articleModal) return;

    articleModal.hidden = true;
    articleModal.classList.remove("show");

    restorePageScroll();
}

document.querySelectorAll(".read-article").forEach(button => {
    button.addEventListener("click", () => {
        openArticle(button.dataset.article);
    });
});


/* =========================================
   DATA 3 VIDEO YOUTUBE
========================================= */

// GANTI setiap ID dengan ID video YouTube asli.
// Contoh link: https://www.youtube.com/watch?v=abc123XYZ00
// ID video adalah: abc123XYZ00

const videos = {
    kompos: {
        title: "Cara Membuat Kompos dari Sampah Dapur",
        description: "Pelajari cara mengolah sisa organik menjadi kompos.",
        id: "kwajGch9cKA"
    },

    pilah: {
        title: "Belajar Memilah Sampah dari Rumah",
        description: "Kenali cara memisahkan sampah berdasarkan jenisnya.",
        id: "TNLA3lMUiw8"
    },

    kerajinan: {
        title: "Membuat Kerajinan dari Barang Bekas",
        description: "Pelajari ide pemanfaatan barang bekas menjadi produk kreatif.",
        id: "VYoWF8Zsc0c"
    }
};


/* =========================================
   MODAL VIDEO
========================================= */

const videoModal = document.getElementById("video-modal");
const videoModalTitle = document.getElementById("video-modal-title");
const videoModalDescription = document.getElementById("video-modal-description");
const videoPlayer = document.getElementById("video-player");

function openVideo(videoId) {
    const video = videos[videoId];

    if (!video || !videoModal || !videoPlayer) return;

    videoModalTitle.textContent = video.title;
    videoModalDescription.textContent = video.description;

    // Kosongkan video sebelumnya agar tidak terus berjalan.
    videoPlayer.innerHTML = "";

    const isPlaceholder =
        !video.id ||
        video.id.startsWith("GANTI_ID_VIDEO_");

    if (!isPlaceholder) {
        const iframe = document.createElement("iframe");

        iframe.src =
            "https://www.youtube-nocookie.com/embed/" +
            encodeURIComponent(video.id) +
            "?autoplay=1&rel=0";

        iframe.title = video.title;
        iframe.allow =
            "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;
        iframe.loading = "lazy";

        videoPlayer.appendChild(iframe);
    } else {
        const message = document.createElement("div");

        message.className = "video-placeholder";

        message.innerHTML = `
            <i class="ri-video-line"></i>
            <strong>Video belum ditambahkan</strong>
            <span>
                Tambahkan ID YouTube pada bagian data videos di edukasi.js.
            </span>
        `;

        videoPlayer.appendChild(message);
    }

    videoModal.hidden = false;
    videoModal.classList.add("show");
    document.body.style.overflow = "hidden";
}

function closeVideoModal() {
    if (!videoModal) return;

    videoModal.hidden = true;
    videoModal.classList.remove("show");

    // Menghentikan pemutaran video ketika modal ditutup.
    if (videoPlayer) {
        videoPlayer.innerHTML = "";
    }

    restorePageScroll();
}

// Tombol pemutar video dan thumbnail.
document.querySelectorAll(".watch-video, .video-thumbnail").forEach(element => {
    element.addEventListener("click", () => {
        openVideo(element.dataset.video);
    });
});


/* =========================================
   TUTUP MODAL DAN PULIHKAN SCROLL
========================================= */

function restorePageScroll() {
    const articleIsOpen = articleModal && !articleModal.hidden;
    const videoIsOpen = videoModal && !videoModal.hidden;

    if (!articleIsOpen && !videoIsOpen) {
        document.body.style.overflow = "";
    }
}

document.querySelectorAll("[data-close-modal]").forEach(button => {
    button.addEventListener("click", () => {
        if (articleModal && articleModal.contains(button)) {
            closeArticleModal();
        }

        if (videoModal && videoModal.contains(button)) {
            closeVideoModal();
        }
    });
});

if (articleModal) {
    articleModal.addEventListener("click", event => {
        if (event.target === articleModal) {
            closeArticleModal();
        }
    });
}

if (videoModal) {
    videoModal.addEventListener("click", event => {
        if (event.target === videoModal) {
            closeVideoModal();
        }
    });
}

document.addEventListener("keydown", event => {
    if (event.key !== "Escape") return;

    if (articleModal && !articleModal.hidden) {
        closeArticleModal();
    }

    if (videoModal && !videoModal.hidden) {
        closeVideoModal();
    }

    if (sidebar && sidebar.classList.contains("active")) {
        closeSidebar();
    }
});


/* =========================================
   PENCARIAN DAN FILTER
========================================= */

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");

const categoryButtons = document.querySelectorAll(".category-card");
const articleCards = document.querySelectorAll(".article-card");
const videoCards = document.querySelectorAll(".video-card");

const articleCount = document.getElementById("article-count");
const emptyState = document.getElementById("empty-state");
const articleGrid = document.getElementById("article-grid");
const resetSearch = document.getElementById("reset-search");
const videoSection = document.getElementById("video");

let selectedCategory = "semua";

function filterContent() {
    if (!searchInput) return;

    const keyword = searchInput.value.toLowerCase().trim();

    let visibleArticles = 0;
    let visibleVideos = 0;

    articleCards.forEach(card => {
        const category = card.dataset.category || "semua";

        const searchableText =
            (card.dataset.search || "") + " " + card.textContent;

        const matchesCategory =
            selectedCategory === "semua" ||
            category === selectedCategory;

        const matchesSearch =
            searchableText.toLowerCase().includes(keyword);

        const isVisible = matchesCategory && matchesSearch;

        card.hidden = !isVisible;

        if (isVisible) {
            visibleArticles++;
        }
    });

    videoCards.forEach(card => {
        const category = card.dataset.category || "semua";

        const searchableText =
            (card.dataset.search || "") + " " + card.textContent;

        const matchesCategory =
            selectedCategory === "semua" ||
            category === selectedCategory;

        const matchesSearch =
            searchableText.toLowerCase().includes(keyword);

        const isVisible = matchesCategory && matchesSearch;

        card.hidden = !isVisible;

        if (isVisible) {
            visibleVideos++;
        }
    });

    if (articleCount) {
        articleCount.textContent = `${visibleArticles} Artikel`;
    }

    if (articleGrid) {
        articleGrid.hidden = visibleArticles === 0;
    }

    if (videoSection) {
        videoSection.hidden = visibleVideos === 0;
    }

    if (emptyState) {
        emptyState.hidden = visibleArticles > 0 || visibleVideos > 0;
    }
}

if (searchInput) {
    searchInput.addEventListener("input", filterContent);
}

if (searchForm) {
    searchForm.addEventListener("submit", event => {
        event.preventDefault();
        filterContent();
    });
}

categoryButtons.forEach(button => {
    button.addEventListener("click", () => {
        selectedCategory = button.dataset.category || "semua";

        categoryButtons.forEach(categoryButton => {
            categoryButton.classList.remove("active");
        });

        button.classList.add("active");

        filterContent();
    });
});

if (resetSearch) {
    resetSearch.addEventListener("click", () => {
        if (searchInput) {
            searchInput.value = "";
        }

        selectedCategory = "semua";

        categoryButtons.forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.category === "semua"
            );
        });

        filterContent();
    });
}


/* =========================================
   NAVIGASI SIDEBAR
========================================= */

document.querySelectorAll('.sidebar a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
        const targetId = link.getAttribute("href");
        const target = document.querySelector(targetId);

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});


/* =========================================
   ANIMASI KARTU
========================================= */

const animatedCards = document.querySelectorAll(
    ".article-card, .video-card, .category-card"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        (entries, currentObserver) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    currentObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.08
        }
    );

    animatedCards.forEach(card => {
        observer.observe(card);
    });
}


/* =========================================
   INISIALISASI
========================================= */

filterContent();
