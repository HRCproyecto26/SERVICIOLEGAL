import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, ShieldCheck } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#1a2744] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <Link to="/" className="text-2xl font-bold tracking-tight">
              ABOGADO <span className="text-[#e8a020]">DIGITAL</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Soluciones legales claras y digitales desde Bogotá para toda Colombia. 
              Asesoría 100% online en lenguaje sencillo.
            </p>
            <div className="flex items-center gap-2 text-[#e8a020] text-sm font-medium">
              <ShieldCheck size={18} />
              <span>Asesoría 100% Confidencial</span>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 border-b border-white/10 pb-2">Enlaces</h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><Link to="/" className="hover:text-[#e8a020] transition-colors">Inicio</Link></li>
              <li><Link to="/servicios" className="hover:text-[#e8a020] transition-colors">Servicios Legales</Link></li>
              <li><Link to="/quienes-somos" className="hover:text-[#e8a020] transition-colors">Quiénes Somos</Link></li>
              <li><Link to="/contacto" className="hover:text-[#e8a020] transition-colors">Contacto</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 border-b border-white/10 pb-2">Contacto</h4>
            <ul className="space-y-4 text-gray-400 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="text-[#e8a020] shrink-0" size={18} />
                <span>Cl. 23 # 68-59, Bogotá, Colombia</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-[#e8a020] shrink-0" size={18} />
                <span>+57 321 313 7357</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-[#e8a020] shrink-0" size={18} />
                <span>contacto@abogadodigital.co</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 border-b border-white/10 pb-2">Legal</h4>
            <div className="text-gray-400 text-xs space-y-2">
              <p>Razón Social: ACIM SAS</p>
              <p>NIT: 900.657.973</p>
              <p className="mt-4">
                Tu información es confidencial. Solo la usaremos para analizar tu caso y darte una respuesta jurídica clara.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-xs">
          <p>© {new Date().getFullYear()} ABOGADO DIGITAL. Todos los derechos reservados.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Términos y Condiciones</a>
            <a href="#" className="hover:text-white">Política de Privacidad</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;