function tampilkanWaktu() {
  const waktu = new Date();
  const jam = waktu.toLocaleString("id-ID");
  
  const elemenWaktu = document.getElementById("waktu");
  if (elemenWaktu) {
    elemenWaktu.innerHTML = "Waktu sekarang: " + jam;
  }
}

setInterval(tampilkanWaktu, 1000); 


const gambar = document.querySelectorAll(".gallery-item img");

gambar.forEach(img => {
  img.addEventListener("click", () => {
    alert("Ini adalah karakter dari SpongeBob SquarePants");
  });
});

const form = document.querySelector("form");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Terima kasih, pesan Anda telah dikirim.");
  });
}