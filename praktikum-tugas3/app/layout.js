
import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata = {
  title: "ClashPedia",
  description: "Informasi pasukan Clash of Clans"
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
