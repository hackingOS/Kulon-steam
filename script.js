const form = document.getElementById("bookingForm");

// GANTI NOMOR INI KE NOMOR WHATSAPP ADMIN LU.
// Format pakai 62, contoh: 6281234567890
const nomorAdmin = "6281234567890";

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nama = document.getElementById("nama").value;
  const wa = document.getElementById("wa").value;
  const kendaraan = document.getElementById("kendaraan").value;
  const paket = document.getElementById("paket").value;
  const tanggal = document.getElementById("tanggal").value;
  const jam = document.getElementById("jam").value;
  const bayar = document.getElementById("bayar").value;
  const catatan = document.getElementById("catatan").value || "-";

  const pesan =
`Halo admin Riki Steam, saya mau booking.

Nama: ${nama}
No. WhatsApp: ${wa}
Kendaraan: ${kendaraan}
Paket: ${paket}
Tanggal datang: ${tanggal}
Jam datang: ${jam}
Metode bayar: ${bayar}
Catatan: ${catatan}

Mohon dikonfirmasi ya.`;

  const url = `https://wa.me/${nomorAdmin}?text=${encodeURIComponent(pesan)}`;
  window.open(url, "_blank");
});
