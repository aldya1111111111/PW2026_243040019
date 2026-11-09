import { formatRupiah } from './format';

function ItemTransaksi({ transaksi, onHapus }) {
  const masuk = transaksi.jenis === 'pemasukan';

  return (
    <li className="item">
      <span className={masuk ? 'ikon masuk' : 'ikon keluar'} aria-hidden="true">
        {masuk ? '↓' : '↑'}
      </span>

      <div className="info">
        <span className="ket">{transaksi.keterangan}</span>
        <span className="jenis">{masuk ? 'Pemasukan' : 'Pengeluaran'}</span>
      </div>

      {/* className dinamis: hijau = pemasukan, merah = pengeluaran */}
      <strong className={masuk ? 'nominal hijau' : 'nominal merah'}>
        {masuk ? '+' : '-'} {formatRupiah(transaksi.nominal)}
      </strong>

      <button className="tombol-hapus" onClick={() => onHapus(transaksi.id)}>
        Hapus
      </button>
    </li>
  );
}

export default ItemTransaksi;