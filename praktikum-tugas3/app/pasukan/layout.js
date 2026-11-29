
export default function PasukanLayout({ children }) {
  return (
    <main className="container">
      <div className="page-heading">
        <span>CLASH OF CLANS</span>
        <h1>Katalog Pasukan</h1>
        <p>
          Temukan informasi berbagai pasukan
          yang tersedia di Clash of Clans.
        </p>
      </div>

      {children}
    </main>
  );
}
