
import Link from "next/link";
import { notFound } from "next/navigation";
import { senjata } from "../../../data/senjata";
import TombolFavorit from "../../../components/TombolFavorit";

export default async function DetailPasukan({ params }) {
  const { id } = await params;

  const item = senjata.find((data) => data.id === id);

  if (!item) {
    notFound();
  }

  return (
    <section className="detail">
      <div className="detail-icon">
        {item.ikon}
      </div>

      <div className="detail-info">
        <span className="label">INFORMASI PASUKAN</span>

        <h1>{item.nama}</h1>

        <p><strong>Kategori:</strong> {item.kategori}</p>
        <p><strong>Tipe:</strong> {item.level}</p>

        <h3>Deskripsi</h3>
        <p>{item.deskripsi}</p>

        <TombolFavorit nama={item.nama} />

        <br />

        <Link href="/pasukan" className="btn">
          ← Kembali ke Pasukan
        </Link>
      </div>
    </section>
  );
}
