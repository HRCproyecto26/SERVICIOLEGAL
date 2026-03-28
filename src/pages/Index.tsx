import { Link } from "react-router-dom";
import { 
  Briefcase, 
  Heart, 
  CreditCard, 
  FileText, 
  ArrowRight, 
  CheckCircle2, 
  MessageSquare, 
  Search, 
  Map 
} from "lucide-react";

const Index = () => {
  const problemas = [
    {
      title: "Me despidieron",
      desc: "Revisamos tu liquidación y defendemos tus derechos laborales para que recibas lo justo.",
      icon: <Briefcase className="text-[#e8a020]" size={32} />,
    },
    {
      title: "Problemas con mi pensión",
      desc: "Te ayudamos con trámites ante Colpensiones o fondos privados para asegurar tu futuro.",
      icon: <Heart className="text-[#e8a020]" size={32} />,
    },
    {
      title: "Quiero divorciarme",
      desc: "Asesoría humana y clara para procesos de familia, cuota alimentaria y divorcios.",
      icon: <MessageSquare className="text-[#e8a020]" size={32} />,
    },
    {
      title: "Tengo deudas o cobros",
      desc: "Analizamos procesos ejecutivos y buscamos soluciones para proteger tu patrimonio.",
      icon: <CreditCard className="text-[#e8a020]" size={32} />,
    },
    {
      title: "Revisar un contrato",
      desc: "Leemos la letra pequeña por ti para que firmes con total seguridad y sin riesgos.",
      icon: <FileText className="text-[#e8a020]" size={32} />,
    },
    {
      title: "Temas de Impuestos",
      desc: "Orientación frente a requerimientos de la DIAN o temas tributarios básicos.",
      icon: <Search className="text-[#e8a020]" size={32} />,
    },
  ];

  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#1a2744] to-[#2c3e6b] py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#e8a020] rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tight drop-shadow-md">
            ABOGADO <span className="text-[#e8a020]">DIGITAL</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-10 font-medium leading-relaxed drop-shadow-sm">
            Soluciones legales claras y digitales desde Bogotá para toda Colombia
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/contacto"
              className="bg-[#e8a020] text-[#1a2744] px-10 py-4 rounded-full font-black text-lg hover:bg-[#d18e1a] hover:scale-105 transition-all shadow-xl"
            >
              CUÉNTAME TU CASO
            </Link>
            <Link
              to="/servicios"
              className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all"
            >
              VER SERVICIOS
            </Link>
          </div>
          <p className="mt-8 text-white/60 text-sm font-medium">
            Asesoría 100% online • Lenguaje sencillo • Sin jerga jurídica
          </p>
        </div>
      </section>

      {/* Problemas Section */}
      <section className="py-20 bg-[#f7f8fc]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2744] mb-4">¿Qué problema tienes?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              No hablamos en códigos, hablamos de soluciones. Selecciona tu situación y recibe orientación clara.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {problemas.map((p, i) => (
              <div 
                key={i} 
                className="bg-white p-8 rounded-[12px] shadow-[0_2px_12px_rgba(0,0,0,0.07)] hover:shadow-xl transition-all border border-transparent hover:border-[#e8a020]/20 group"
              >
                <div className="mb-6 bg-[#f7f8fc] w-16 h-16 rounded-2xl flex items-center justify-center group-hover:bg-[#e8a020]/10 transition-colors">
                  {p.icon}
                </div>
                <h3 className="text-xl font-bold text-[#1a2744] mb-3">{p.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{p.desc}</p>
                <Link 
                  to="/contacto" 
                  className="text-[#1a2744] font-bold flex items-center gap-2 hover:text-[#e8a020] transition-colors"
                >
                  Consultar ahora <ArrowRight size={18} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2744] mb-4">Cómo funciona</h2>
            <p className="text-gray-600">Tu solución legal en tres pasos simples</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { step: "1", title: "Nos cuentas tu caso", desc: "Diligencias nuestro formulario o nos escribes por WhatsApp con los detalles básicos.", icon: <MessageSquare className="text-white" /> },
              { step: "2", title: "Analizamos tu situación", desc: "Un abogado experto revisa la información y determina la viabilidad legal de tu caso.", icon: <Search className="text-white" /> },
              { step: "3", title: "Ruta legal clara", desc: "Te proponemos una estrategia concreta, tiempos y costos sin sorpresas.", icon: <Map className="text-white" /> },
            ].map((item, i) => (
              <div key={i} className="text-center relative">
                <div className="bg-[#1a2744] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg relative z-10">
                  {item.icon}
                  <span className="absolute -top-2 -right-2 bg-[#e8a020] text-[#1a2744] w-8 h-8 rounded-full flex items-center justify-center font-black text-sm border-4 border-white">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-[#1a2744] mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonios */}
      <section className="py-20 bg-[#f7f8fc]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2744] mb-4">Confianza y Resultados</h2>
            <p className="text-gray-600">Lo que dicen quienes ya confiaron en nosotros</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Carlos R.", city: "Bogotá", text: "Excelente atención. Me explicaron mi liquidación laboral paso a paso y logré que la empresa me pagara lo que era." },
              { name: "Marta L.", city: "Medellín", text: "Tenía un problema con mi pensión que llevaba años. Con la asesoría virtual todo fue rápido y ya tengo mi resolución." },
              { name: "Andrés G.", city: "Cali", text: "Revisaron un contrato de arrendamiento para mi local. Me salvaron de una cláusula abusiva que no había visto." },
            ].map((t, i) => (
              <div key={i} className="bg-white p-8 rounded-[12px] shadow-sm border border-gray-100 italic">
                <div className="flex gap-1 mb-4">
                  {[1,2,3,4,5].map(s => <span key={s} className="text-[#e8a020]">★</span>)}
                </div>
                <p className="text-gray-700 mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#1a2744] rounded-full flex items-center justify-center text-white font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-[#1a2744] font-bold text-sm">{t.name}</p>
                    <p className="text-gray-500 text-xs">{t.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="bg-[#1a2744] rounded-3xl p-12 text-center text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#e8a020]/10 rounded-full translate-x-1/2 -translate-y-1/2"></div>
            <h2 className="text-3xl md:text-4xl font-bold mb-6 relative z-10">¿Listo para resolver tu situación legal?</h2>
            <p className="text-white/80 mb-10 max-w-2xl mx-auto relative z-10">
              No dejes pasar más tiempo. Una consulta a tiempo puede ahorrarte meses de preocupaciones y dinero.
            </p>
            <Link
              to="/contacto"
              className="inline-block bg-[#e8a020] text-[#1a2744] px-12 py-4 rounded-full font-black text-lg hover:bg-[#d18e1a] transition-all relative z-10"
            >
              INICIAR CONSULTA AHORA
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;