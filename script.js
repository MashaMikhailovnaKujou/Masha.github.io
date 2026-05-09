// 1. Inisialisasi Elemen
const backToTopButton = document.getElementById("backToTop");
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');

// 2. Logika Dark Mode
// Cek status di localStorage saat halaman dimuat
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    if (themeIcon) themeIcon.textContent = '☀️'; 
}

// Event Listener untuk Tombol Dark Mode
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        
        // Simpan preferensi & ganti ikon
        if (document.body.classList.contains('dark-mode')) {
            localStorage.setItem('theme', 'dark');
            if (themeIcon) themeIcon.textContent = '☀️';
        } else {
            localStorage.setItem('theme', 'light');
            if (themeIcon) themeIcon.textContent = '🌙';
        }
    });
}

// 3. Logika Back to Top
// Fungsi untuk mendeteksi scroll
window.onscroll = function() {
    scrollFunction();
};

function scrollFunction() {
    if (backToTopButton) {
        // Tampilkan tombol jika user scroll ke bawah lebih dari 300px
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            backToTopButton.style.display = "block";
        } else {
            backToTopButton.style.display = "none";
        }
    }
}

// Fungsi untuk scroll ke atas (dipanggil via onclick di HTML)
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}