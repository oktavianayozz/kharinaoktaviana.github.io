
// Menampilkan pesan ketika website dibuka
document.addEventListener("DOMContentLoaded", function () {
    console.log("Website Portfolio berhasil dibuka!");
});

// Pesan ketika menu navigasi diklik
const menuLinks = document.querySelectorAll(".navbar a");

menuLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        console.log("Menu dibuka: " + link.textContent);
    });
});