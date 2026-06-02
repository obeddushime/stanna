import { Link, useLocation } from "react-router-dom";

const links = [
  { to: "/spareparts", label: "Spare Parts" },
  { to: "/stockin", label: "Stock In" },
  { to: "/stockout", label: "Stock Out" },
  { to: "/report", label: "Report" },
];

export default function Navbar() {
  const { pathname } = useLocation();

  return (
    <nav className="bg-white border-b">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-12">
        <Link to="/spareparts" className="font-bold text-gray-800">SIMS</Link>
        <div className="flex items-center gap-1">
          {links.map((link) => (
            <Link key={link.to} to={link.to}
              className={`px-3 py-1.5 text-sm rounded ${
                pathname.startsWith(link.to)
                  ? "bg-purple-50 text-purple-700"
                  : "text-gray-600 hover:bg-gray-50"
              }`}>
              {link.label}
            </Link>
          ))}
          <Link to="/login" className="px-3 py-1.5 text-sm text-gray-500 hover:text-red-600">Logout</Link>
        </div>
      </div>
    </nav>
  );
}
