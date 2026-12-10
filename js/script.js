
/* ==========================
   SOLESPACE JAVASCRIPT
========================== */

// JUMLAH KERANJANG
let cart = 0;

// FUNGSI TAMBAH PRODUK
function addToCart(productName) {

    cart++;

    // Update jumlah keranjang
    document.getElementById("cart-count").textContent = cart;

    // Notifikasi
    alert(
        productName +
        " berhasil ditambahkan ke keranjang!"
    );

}

// MENU NAVIGASI MOBILE
const menuToggle = document.getElementById("menu-toggle");

const navMenu = document.querySelector(".nav-menu");

// Membuka dan menutup menu
menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("active");

});

// Menutup menu setelah memilih halaman
document.querySelectorAll(".nav-menu a").forEach(function(link) {

    link.addEventListener("click", function() {

        navMenu.classList.remove("active");

    });

});
