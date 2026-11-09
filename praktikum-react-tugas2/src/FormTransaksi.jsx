import { useState } from 'react';

function FormTransaksi({ onTambah }) {
  // Tiga input terkendali
  const [keterangan, setKeterangan] = useState('');
  const [nominal, setNominal] = useState('');
  const [jenis, setJenis] = useState('pemasukan');

  const angka = Number(nominal); // nilai input selalu teks -> ubah ke angka
  const nominalTidakValid = nominal === '' || Number.isNaN(angka) || angka <= 0;
  const tidakValid = keterangan.trim() === '' || nominalTidakValid;

  const tanganiKirim = (event) => {
    event.preventDefault();
    if (tidakValid) return;

    onTambah({ keterangan: keterangan.trim(), nominal: angka, jenis });

    setKeterangan('');
    setNominal('');
    setJenis('pemasukan');
  };

  return (
    <form onSubmit={tanganiKirim} className="form">
      <label>
        Keterangan
        <input
          className="input"
          type="text"
          placeholder="Contoh: Uang saku bulanan"
          value={keterangan}
          onChange={(e) => setKeterangan(e.target.value)}
        />
      </label>

      <label>
        Nominal
        <div className="input-rp">
          <span>Rp</span>
          <input
            className="input"
            type="number"
            min="0"
            placeholder="0"
            value={nominal}
            onChange={(e) => setNominal(e.target.value)}
          />
        </div>
      </label>

      <div className="segmen" role="group" aria-label="Jenis transaksi">
        <button
          type="button"
          className={jenis === 'pemasukan' ? 'segmen-btn aktif-masuk' : 'segmen-btn'}
          onClick={() => setJenis('pemasukan')}
        >
          Pemasukan
        </button>
        <button
          type="button"
          className={jenis === 'pengeluaran' ? 'segmen-btn aktif-keluar' : 'segmen-btn'}
          onClick={() => setJenis('pengeluaran')}
        >
          Pengeluaran
        </button>
      </div>

      {nominal !== '' && nominalTidakValid && (
        <p className="galat">Nominal harus berupa angka lebih dari 0.</p>
      )}

      <button className="tombol" type="submit" disabled={tidakValid}>
        Tambah Transaksi
      </button>
    </form>
  );
}

export default FormTransaksi;