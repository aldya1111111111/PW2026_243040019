
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const menu = [
    { nama: "Home", link: "/" },
    { nama: "Panduan", link: "/panduan" },
    { nama: "Pasukan", link: "/pasukan" },
    { nama: "Tentang", link: "/tentang" }
  ];

  return (
    <nav className="navbar">
      <Link href="/" className="logo">
        ⚔️ Clash<span>Pedia</span>
      </Link>

      <div className="nav-menu">
        {menu.map((item) => {
          const aktif =
            item.link === "/"
              ? pathname === "/"
              : pathname.startsWith(item.link);

          return (
            <Link
              key={item.link}
              href={item.link}
              className={aktif ? "aktif" : ""}
            >
              {item.nama}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
