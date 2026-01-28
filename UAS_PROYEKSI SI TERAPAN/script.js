function filterMenu(kategori) {
  const cards = document.querySelectorAll(".card");
  const buttons = document.querySelectorAll(".filter button");

  buttons.forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");

  cards.forEach(card => {
    if (kategori === "all" || card.classList.contains(kategori)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }

  })
  function pesanMenu(nama, harga) {
  let pesan = `Halo, saya ingin memesan:
Menu: ${nama}
Harga: Rp ${harga.toLocaleString()}`;

  let url = "https://wa.me/6281234567890?text=" + encodeURIComponent(pesan);
  window.open(url, "_blank");
}
let keranjang = [];
let totalHarga = 0;

function tambahKeranjang(nama, harga) {
  keranjang.push({ nama, harga });
  totalHarga += harga;

  document.getElementById("kosong").style.display = "none";

  let list = document.getElementById("daftar-keranjang");
  let item = document.createElement("li");
  item.textContent = nama + " - Rp " + harga.toLocaleString();
  list.appendChild(item);

  document.getElementById("total").textContent =
    "Total: Rp " + totalHarga.toLocaleString();
}
};
