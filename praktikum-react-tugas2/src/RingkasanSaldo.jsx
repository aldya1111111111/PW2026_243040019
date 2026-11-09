import { formatRupiah } from './format';

function RingkasanSaldo({ saldo, totalMasuk, totalKeluar }) {
  return (
    <section className="saldo-kartu">
      <p className="saldo-label">Saldo Saat Ini</p>
      <p className={saldo < 0 ? 'saldo saldo-minus' : 'saldo'}>
        {saldo < 0 ? '- ' : ''}{formatRupiah(saldo)}
      </p>

      <div className="rekap">
        <div className="rekap-item">
          <span className="ikon masuk" aria-hidden="true">↓</span>
          <div>
            <span>Pemasukan</span>
            <strong>{formatRupiah(totalMasuk)}</strong>
          </div>
        </div>

        <div className="rekap-item">
          <span className="ikon keluar" aria-hidden="true">↑</span>
          <div>
            <span>Pengeluaran</span>
            <strong>{formatRupiah(totalKeluar)}</strong>
          </div>
        </div>
      </div>
    </section>
  );
}

export default RingkasanSaldo;