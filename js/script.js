const rupiah = n => 'Rp' + n.toLocaleString('id-ID');
const pesanan = {};

function tampilkanPesanan() {
  const daftar = document.getElementById('daftar');
  daftar.innerHTML = '';
  let total = 0;
  for (const [nama, item] of Object.entries(pesanan)) {
    const li = document.createElement('li');
    li.textContent = `${nama} x${item.jumlah} = ${rupiah(item.jumlah * item.harga)}`;
    daftar.appendChild(li);
    total += item.jumlah * item.harga;
  }
  document.getElementById('total').textContent = rupiah(total);
}

// Tambahkan harga dan tombol ke setiap menu
document.querySelectorAll('article').forEach(kartu => {
  const nama = kartu.querySelector('h3').textContent;
  const harga = Number(kartu.dataset.harga);
  kartu.insertAdjacentHTML('beforeend',
    `<p class="harga">${rupiah(harga)}</p><button>Tambah ke pesanan</button>`);
  kartu.querySelector('button').addEventListener('click', () => {
    pesanan[nama] ??= { harga, jumlah: 0 };
    pesanan[nama].jumlah++;
    tampilkanPesanan();
  });
});

// Saring menu per kategori
const tombolFilter = document.querySelectorAll('[data-filter]');
tombolFilter.forEach(tombol => {
  tombol.addEventListener('click', () => {
    const pilihan = tombol.dataset.filter;
    tombolFilter.forEach(t => t.setAttribute('aria-pressed', t === tombol));
    document.querySelectorAll('section[data-kategori]').forEach(s => {
      s.hidden = pilihan !== 'semua' && s.dataset.kategori !== pilihan;
    });
  });
});

document.getElementById('kosongkan').addEventListener('click', () => {
  Object.keys(pesanan).forEach(nama => delete pesanan[nama]);
  tampilkanPesanan();
});
