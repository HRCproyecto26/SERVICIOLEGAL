import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Scale } from "lucide-react";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Cerrar menú al cambiar de ruta
  useEffect(() => setIsOpen(false), [location]);

  const navLinks = [
    { name: "Inicio", path: "/" },
    { name: "Servicios", path: "/servicios" },
    { name: "Quiénes Somos", path: "/quienes-somos" },
    { name: "Contacto", path: "/contacto" },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled ? "bg-white/95 backdrop-blur-md shadow-md py-3" : "bg-white py-5"
      )}
    >
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-[#1a2744] p-1.5 rounded-lg group-hover:bg-[#e8a020] transition-colors">
            <Scale className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold tracking-tight text-[#1a2744]">
            ABOGADO <span className="text-[#e8a020]">DIGITAL</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-[#e8a020]",
                location.pathname === link.path ? "text-[#e8a020]" : "text-[#1a2744]"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contacto"
            className="bg-[#e8a020] text-[#1a2744] px-5 py-2.5 rounded-full font-bold text-sm hover:bg-[#d18e1a] transition-all shadow-sm"
          >
            CUÉNTAME TU CASO
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden text-[#1a2744]" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-t shadow-xl animate-in slide-in-from-top duration-300">
          <div className="flex flex-col p-6 gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-lg font-semibold py-2",
                  location.pathname === link.path ? "text-[#e8a020]" : "text-[#1a2744]"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contacto"
              className="bg-[#e8a020] text-[#1a2744] text-center py-4 rounded-xl font-bold mt-2"
            >
              CUÉNTAME TU CASO
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;