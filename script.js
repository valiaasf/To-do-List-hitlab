const input = document.querySelector("#input-tugas");
const btnTambah = document.querySelector("#btn-tambah");
const pesanError = document.querySelector("#pesan-error");
const daftar = document.querySelector("#daftar");
const pesanKosong = document.querySelector("#pesan-kosong");

// Tampilkan / sembunyikan teks "belum ada tugas"
function perbaruiPesanKosong() {
  const adaTugas = daftar.children.length > 0;
  pesanKosong.classList.toggle("sembunyi", adaTugas);
}

// CREATE: buat satu elemen tugas lalu masukkan ke daftar
function buatTugas(teks) {
  const item = document.createElement("li");
  item.classList.add("tugas");

  // Label + checkbox + teks (UPDATE: tandai selesai / batalkan)
  const label = document.createElement("label");

  const centang = document.createElement("input");
  centang.type = "checkbox";
  centang.addEventListener("change", () => {
    item.classList.toggle("selesai", centang.checked);
  });

  const isi = document.createElement("span");
  isi.classList.add("teks-tugas");
  isi.textContent = teks;

  label.appendChild(centang);
  label.appendChild(isi);

  // DELETE: hapus tugas dari daftar
  const btnHapus = document.createElement("button");
  btnHapus.classList.add("btn-hapus");
  btnHapus.textContent = "Hapus";
  btnHapus.addEventListener("click", () => {
    item.remove();
    perbaruiPesanKosong();
  });

  item.appendChild(label);
  item.appendChild(btnHapus);
  daftar.appendChild(item);
}

function tambahTugas() {
  const teks = input.value.trim(); // spasi saja dianggap kosong

  // Validasi: tolak teks kosong, tampilkan pesan di halaman (bukan alert)
  if (teks === "") {
    pesanError.textContent = "Tugas tidak boleh kosong!";
    input.classList.add("invalid");
    input.focus();
    return;
  }

  pesanError.textContent = "";
  input.classList.remove("invalid");
  buatTugas(teks);
  perbaruiPesanKosong();
  input.value = "";
  input.focus();
}

btnTambah.addEventListener("click", tambahTugas);

// Tekan Enter di kolom isian = klik "Tambah"
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") tambahTugas();
});

// Hapus pesan error begitu pengguna mulai mengetik lagi
input.addEventListener("input", () => {
  if (pesanError.textContent !== "") {
    pesanError.textContent = "";
    input.classList.remove("invalid");
  }
});

perbaruiPesanKosong();