
import Link from "next/link";
import { senjata } from "../data/senjata";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div>
          <span className="label">CLASH OF CLANS DATABASE</span>

          <h1>
            WELCOME TO
            <br />
            <span>CLASHPEDIA!</span>
          </h1>

          <p>
            Kenali berbagai pasukan, pelajari strategi,
            dan bangun kerajaan terkuat di Clash of Clans.
          </p>

          <Link href="/pasukan" className="btn">
            Lihat Pasukan →
          </Link>
        </div>

        <div className="hero-icon">🏰</div>
      </section>

      <section className="container">
        <h2>Pasukan Populer</h2>

        <div className="grid">
          {senjata.slice(0, 3).map((item) => (
            <div className="card" key={item.id}>
              <div className="card-icon">{item.ikon}</div>
              <h3>{item.nama}</h3>
              <p>{item.kategori}</p>

              <Link href={`/pasukan/${item.id}`}>
                Detail Pasukan →
              </Link>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
