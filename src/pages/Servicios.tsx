import { Link } from "react-router-dom";
import { 
  CheckCircle2, 
  Video, 
  FileSearch, 
  Scale, 
  Users, 
  Building2, 
  Gavel, 
  ShieldAlert,
  Heart
} from "lucide-react";

const Servicios = () => {
  const serviciosDetallados = [
    {
      title: "Derecho Laboral",
      items: ["Despidos injustificados", "Liquidaciones", "Acoso laboral", "Contratos de trabajo"],
      icon: <Users className="text-[#e8a020]" />
    },
    {
      title: "Pensiones",
      items: ["Traslados de fondo", "Cálculo actuarial", "Pensión de vejez/invalidez", "Retroactivos"],
      icon: <ShieldAlert className="text-[#e8a020]" />
    },
    {
      title: "Derecho de Familia",
      items: ["Divorcios", "Cuota alimentaria", "Sucesiones", "Custodia de menores"],
      icon: <Heart className="text-[#e8a020]" />
    },
    {
      title: "Derecho Civil y Deudas",
      items: ["Procesos ejecutivos", "Embargos", "Insolvencia", "Contratos de compraventa"],
      icon: <Gavel className="text-[#e8a020]" />
    },
    {
      title: "Derecho Tributario",
      items: ["Requerimientos DIAN", "Planeación tributaria", "Sanciones", "Devolución de saldos"],
      icon: <Building2 className="text-[#e8a020]" />
    }
  ];

  const planes = [
    {
      name: "Consulta Inicial en Línea",
      price: "Anticipo: A convenir según el caso",
      features: [
        "1 videollamada de 30–45 min",
        "Análisis preliminar del caso",
        "Orientación sobre opciones legales",
        "Respuesta formal por email o WhatsApp"
      ],
      icon: <Video className="w-12 h-12 text-[#1a2744]" />,
      popular: false
    },
    {
      name: "Revisión de Documentos",
      price: "Anticipo: A convenir según complejidad",
      features: [
        "Revisión de 1 a 3 documentos",
        "Informe escrito de hallazgos",
        "Explicación de cláusulas riesgosas",
        "1 videollamada de seguimiento"
      ],
      icon: <FileSearch className="w-12 h-12 text-[#1a2744]" />,
      popular: true
    },
    {
      name: "Acompañamiento Completo",
      price: "Anticipo: A convenir — precio según el proceso",
      features: [
        "Representación jurídica completa",
        "Reuniones ilimitadas",
        "Gestión ante tribunales/entidades",
        "Comunicación directa por WhatsApp",
        "Sin límite de documentos"
      ],
      icon: <Scale className="w-12 h-12 text-[#1a2744]" />,
      popular: false
    }
  ];

  return (
    <div className="animate-in fade-in duration-700">
      {/* Page Hero */}
      <section className="bg-gradient-to-br from-[#1a2744] to-[#2c3e6b] py-20 text-center text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Nuestros Servicios Legales</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Soluciones jurídicas integrales con enfoque digital y humano.
          </p>
        </div>
      </section>

      {/* Listado Detallado */}
      <section className="py-20 bg-[#f7f8fc]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {serviciosDetallados.map((s, i) => (
              <div key={i} className="bg-white p-8 rounded-[12px] shadow-sm border border-gray-100">
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-[#f7f8fc] p-3 rounded-xl">
                    {s.icon}
                  </div>
                  <h3 className="text-xl font-bold text-[#1a2744]">{s.title}</h3>
                </div>
                <ul className="space-y-3">
                  {s.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-gray-600 text-sm">
                      <CheckCircle2 className="text-[#e8a020] shrink-0 mt-0.5" size={16} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Planes y Tarifas */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2744] mb-4">Planes y Tarifas Orientativas</h2>
            <p className="text-gray-600">Transparencia desde el primer momento</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {planes.map((plan, i) => (
              <div 
                key={i} 
                className={`relative bg-white p-8 rounded-[12px] border-2 transition-all ${
                  plan.popular ? "border-[#e8a020] shadow-xl scale-105 z-10" : "border-gray-100 shadow-sm"
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#e8a020] text-[#1a2744] px-4 py-1 rounded-full text-xs font-black uppercase tracking-wider">
                    Más Popular
                  </span>
                )}
                <div className="mb-6 flex justify-center">{plan.icon}</div>
                <h3 className="text-2xl font-bold text-[#1a2744] text-center mb-2">{plan.name}</h3>
                <p className="text-[#e8a020] font-bold text-center mb-8 text-sm">{plan.price}</p>
                
                <ul className="space-y-4 mb-10">
                  {plan.features.map((f, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-gray-600 text-sm">
                      <CheckCircle2 className="text-[#1a2744] shrink-0 mt-0.5" size={16} />
                      {f}
                    </li>
                  ))}
                </ul>

                <Link
                  to="/contacto"
                  className={`block text-center py-4 rounded-xl font-bold transition-all ${
                    plan.popular 
                      ? "bg-[#e8a020] text-[#1a2744] hover:bg-[#d18e1a]" 
                      : "bg-[#1a2744] text-white hover:bg-[#2c3e6b]"
                  }`}
                >
                  SOLICITAR PLAN
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-12 bg-[#f7f8fc] p-6 rounded-2xl text-center max-w-3xl mx-auto">
            <p className="text-gray-500 text-sm italic">
              * El anticipo y honorarios finales se definen después de conocer los detalles de tu caso en la consulta inicial. 
              Todos nuestros procesos incluyen contrato de prestación de servicios para tu seguridad.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Servicios;