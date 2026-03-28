import { ShieldCheck, Award, Globe, Users2, Building } from "lucide-react";

const QuienesSomos = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Page Hero */}
      <section className="bg-gradient-to-br from-[#1a2744] to-[#2c3e6b] py-20 text-center text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Quiénes Somos</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Abogados bogotanos rompiendo las barreras de la justicia tradicional.
          </p>
        </div>
      </section>

      {/* Historia y Misión */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#1a2744] mb-6">Justicia al alcance de un clic</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Nacimos en Bogotá con una visión clara: el derecho no tiene por qué ser complicado, lento ni costoso. 
                Entendemos que el mundo cambió y que los ciudadanos necesitan respuestas inmediatas sin tener que 
                desplazarse a una oficina física.
              </p>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Combinamos la experiencia jurídica tradicional con herramientas de <strong>LegalTech</strong> para 
                ofrecer una atención 100% virtual, eficiente y transparente. Atendemos a personas y pymes en 
                cada rincón de Colombia, desde San Andrés hasta Leticia.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center gap-3">
                  <div className="bg-[#e8a020]/10 p-2 rounded-lg">
                    <Award className="text-[#e8a020]" size={24} />
                  </div>
                  <span className="font-bold text-[#1a2744] text-sm">Excelencia Legal</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="bg-[#e8a020]/10 p-2 rounded-lg">
                    <Globe className="text-[#e8a020]" size={24} />
                  </div>
                  <span className="font-bold text-[#1a2744] text-sm">Cobertura Nacional</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-[#f7f8fc] rounded-3xl p-8 aspect-square flex items-center justify-center overflow-hidden shadow-inner">
                <div className="text-center">
                  <div className="w-32 h-32 bg-[#1a2744] rounded-full mx-auto mb-6 flex items-center justify-center text-white text-4xl font-black">
                    AD
                  </div>
                  <h3 className="text-2xl font-bold text-[#1a2744]">Equipo Abogado Digital</h3>
                  <p className="text-[#e8a020] font-medium">Expertos en Derecho Digital</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#e8a020] p-6 rounded-2xl shadow-xl hidden md:block">
                <p className="text-[#1a2744] font-black text-3xl">10+</p>
                <p className="text-[#1a2744] text-xs font-bold uppercase">Años de Experiencia</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Información Legal y Transparencia */}
      <section className="py-20 bg-[#f7f8fc]">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white p-10 rounded-[12px] shadow-sm border border-gray-100">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-[#1a2744] p-3 rounded-xl">
                <ShieldCheck className="text-[#e8a020]" size={32} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-[#1a2744]">Información Legal y Transparencia</h2>
                <p className="text-gray-500 text-sm">Seguridad jurídica para nuestros clientes</p>
              </div>
            </div>
            
            <p className="text-gray-600 mb-8">
              Para su seguridad y tranquilidad, somos una empresa legalmente constituida en Colombia. 
              Puedes verificar nuestra existencia y representación legal en la Cámara de Comercio de Bogotá.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Building className="text-[#e8a020] shrink-0" size={20} />
                  <div>
                    <p className="text-xs text-gray-400 uppercase font-bold">Razón Social</p>
                    <p className="text-[#1a2744] font-bold">ACIM SAS</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <FileCheck className="text-[#e8a020] shrink-0" size={20} />
                  <div>
                    <p className="text-xs text-gray-400 uppercase font-bold">NIT</p>
                    <p className="text-[#1a2744] font-bold">900.657.973</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="text-[#e8a020] shrink-0" size={20} />
                  <div>
                    <p className="text-xs text-gray-400 uppercase font-bold">Dirección Física</p>
                    <p className="text-[#1a2744] font-bold">Cl. 23 # 68-59, Bogotá, Colombia</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="text-[#e8a020] shrink-0" size={20} />
                  <div>
                    <p className="text-xs text-gray-400 uppercase font-bold">Teléfonos</p>
                    <p className="text-[#1a2744] font-bold">313 454 1185 — 321 313 7357</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Claridad", desc: "Explicamos tu situación legal sin palabras difíciles. Queremos que entiendas cada paso." },
              { title: "Cercanía", desc: "Aunque somos digitales, nuestra atención es humana y personalizada. No eres un número más." },
              { title: "Confidencialidad", desc: "Tu información está protegida bajo secreto profesional y altos estándares de seguridad digital." },
            ].map((v, i) => (
              <div key={i} className="text-center">
                <div className="w-12 h-12 bg-[#f7f8fc] rounded-full flex items-center justify-center mx-auto mb-6">
                  <div className="w-3 h-3 bg-[#e8a020] rounded-full"></div>
                </div>
                <h3 className="text-xl font-bold text-[#1a2744] mb-4">{v.title}</h3>
                <p className="text-gray-600 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const FileCheck = ({ className, size }: { className?: string, size?: number }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size || 24} 
    height={size || 24} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><path d="m9 15 2 2 4-4"/>
  </svg>
);

const MapPin = ({ className, size }: { className?: string, size?: number }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size || 24} 
    height={size || 24} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>
  </svg>
);

const Phone = ({ className, size }: { className?: string, size?: number }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size || 24} 
    height={size || 24} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);

export default QuienesSomos;