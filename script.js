// Kode untuk menu hamburger (toggle)
let menuicon = document.querySelector("#menu-icon");
let navbar = document.querySelector(".navbar");

menuicon.onclick = () => {
  menuicon.classList.toggle("bx-x");
  navbar.classList.toggle("active");
};

// Kode untuk active link saat scroll
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("header .navbar a");

window.onscroll = () => {
  sections.forEach((sec) => {
    let top = window.scrollY;
    let offset = sec.offsetTop - 150;
    let height = sec.offsetHeight;
    let id = sec.getAttribute("id");

    if (top >= offset && top < offset + height) {
      // Hapus kelas 'active' dari semua link
      navLinks.forEach((links) => {
        links.classList.remove("active");
      });

      // Tambah kelas 'active' ke link yang cocok
      document
        .querySelector("header .navbar a[href*=" + id + "]")
        .classList.add("active");
    }
  });

  // Menutup menu mobile saat salah satu link di-klik atau saat scroll
  menuicon.classList.remove("bx-x");
  navbar.classList.remove("active");
};
