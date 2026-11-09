import { useState, useEffect } from 'react';
import './App.css';
import Kartu from './Kartu';
import FormTransaksi from './FormTransaksi';
import ItemTransaksi from './ItemTransaksi';
import RingkasanSaldo from './RingkasanSaldo';

const KUNCI = 'catatan-keuangan';

// Data contoh, dipakai hanya saat localStorage masih kosong
const DATA_AWAL = [
  { id: 3, keterangan: 'Beli buku', nominal: 45000, jenis: 'pengeluaran' },
  { id: 2, keterangan: 'Makan siang', nominal: 15000, jenis: 'pengeluaran' },
  { id: 1, keterangan: 'Uang saku bulanan', nominal: 500000, jenis: 'pemasukan' },
];

function App() {
  const [daftarTransaksi, setDaftarTransaksi] = useState(() => {
    try {
      const data = localStorage.getItem(KUNCI);
      if (data !== null) {
        const hasil = JSON.parse(data);
        if (Array.isArray(hasil)) return hasil;
      }
    } catch {
      // isi localStorage rusak -> abaikan, pakai data contoh
    }
    return DATA_AWAL;
  });

  useEffect(() => {
    localStorage.setItem(KUNCI, JSON.stringify(daftarTransaksi));
  }, [daftarTransaksi]);

  const tambahTransaksi = (data) => {
    const baru = { id: Date.now(), ...data };
    setDaftarTransaksi([baru, ...daftarTransaksi]);
  };

  const hapusTransaksi = (id) => {
    setDaftarTransaksi(daftarTransaksi.filter((t) => t.id !== id));
  };

  const totalMasuk = daftarTransaksi
    .filter((t) => t.jenis === 'pemasukan')
    .reduce((jumlah, t) => jumlah + t.nominal, 0);

  const totalKeluar = daftarTransaksi
    .filter((t) => t.jenis === 'pengeluaran')
    .reduce((jumlah, t) => jumlah + t.nominal, 0);

  const saldo = totalMasuk - totalKeluar;

  return (
    <div className="wadah">
      <h1 className="judul">Catatan Keuangan Mini</h1>
      <p className="subjudul">Laboratorium Teknik Informatika</p>

      <RingkasanSaldo saldo={saldo} totalMasuk={totalMasuk} totalKeluar={totalKeluar} />

      <Kartu judul="Tambah Transaksi">
        <FormTransaksi onTambah={tambahTransaksi} />
      </Kartu>

      <Kartu judul="Riwayat Transaksi">
        {daftarTransaksi.length === 0 ? (
          <p className="kosong">Belum ada transaksi. Catat pemasukan atau pengeluaran pertamamu!</p>
        ) : (
          <ul className="daftar">
            {daftarTransaksi.map((t) => (
              <ItemTransaksi key={t.id} transaksi={t} onHapus={hapusTransaksi} />
            ))}
          </ul>
        )}
      </Kartu>
    </div>
  );
}

export default App;