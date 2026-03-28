import { useState } from "react";
import { 
  MessageSquare, 
  Video, 
  Send, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight, 
  ArrowLeft 
} from "lucide-react";
import { showSuccess } from "@/utils/toast";

const Contacto = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    tipoProblema: "",
    ciudad: "",
    urgencia: "",
    descripcion: "",
    nombre: "",
    email: "",
    whatsapp: ""
  });

  const handleNext = () => setStep(step + 1);
  const handlePrev = () => setStep(step - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showSuccess("¡Caso enviado con éxito! Un abogado te contactará pronto.");
    setStep(4); // Paso de éxito
  };

  const updateField = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  return (
    <div className="animate-in fade-in duration-700">
      {/* Page Hero */}
      <section className="bg-gradient-to-br from-[#1a2744] to-[#2c3e6b] py-20 text-center text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Cuéntanos tu caso</h1>
          <p className="text-xl text-white/80 max-w-2xl mx-auto">
            Estamos listos para escucharte y darte una ruta legal clara.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#f7f8fc]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contacto Rápido */}
            <div className="lg:col-span-1 space-y-6">
              <h2 className="text-2xl font-bold text-[#1a2744] mb-6">Contacto Rápido</h2>
              
              <a
                href="https://wa.me/573213137357"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all group"
              >
                <div className="bg-[#25D366] p-3 rounded-xl group-hover:scale-110 transition-transform">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-400 font-bold uppercase">WhatsApp</p>
                  <p className="text-[#1a2744] font-bold">321 313 7357</p>
                </div>
              </a>

              <button className="w-full flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all group">
                <div className="bg-[#1a2744] p-3 rounded-xl group-hover:scale-110 transition-transform">
                  <Video className="text-[#e8a020] w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="text-xs text-gray-400 font-bold uppercase">Videollamada</p>
                  <p className="text-[#1a2744] font-bold">Agendar Cita Virtual</p>
                </div>
              </button>

              <div className="bg-[#1a2744] p-8 rounded-2xl text-white">
                <ShieldCheck className="text-[#e8a020] mb-4" size={32} />
                <h3 className="font-bold mb-2">Tu privacidad es ley</h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  Tu información es confidencial. Solo la usaremos para analizar tu caso y darte una respuesta jurídica clara.
                </p>
              </div>
            </div>

            {/* Formulario Guiado */}
            <div className="lg:col-span-2">
              <div className="bg-white p-8 md:p-12 rounded-[12px] shadow-sm border border-gray-100">
                {step < 4 && (
                  <div className="mb-10">
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-xs font-black text-[#1a2744] uppercase tracking-widest">Paso {step} de 3</span>
                      <span className="text-xs font-bold text-gray-400">{Math.round((step / 3) * 100)}% completado</span>
                    </div>
                    <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-[#e8a020] transition-all duration-500" 
                        style={{ width: `${(step / 3) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  {step === 1 && (
                    <div className="animate-in slide-in-from-right duration-300">
                      <h2 className="text-2xl font-bold text-[#1a2744] mb-8">¿En qué podemos ayudarte?</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                        {[
                          "Despido / Laboral", 
                          "Pensión", 
                          "Familia / Divorcio", 
                          "Deudas / Cobros", 
                          "Contratos", 
                          "Otro tema"
                        ].map((tipo) => (
                          <button
                            key={tipo}
                            type="button"
                            onClick={() => updateField("tipoProblema", tipo)}
                            className={`p-4 rounded-xl border-2 text-left font-bold transition-all ${
                              formData.tipoProblema === tipo 
                                ? "border-[#e8a020] bg-[#e8a020]/5 text-[#1a2744]" 
                                : "border-gray-100 hover:border-gray-200 text-gray-500"
                            }`}
                          >
                            {tipo}
                          </button>
                        ))}
                      </div>
                      <button
                        type="button"
                        disabled={!formData.tipoProblema}
                        onClick={handleNext}
                        className="w-full bg-[#1a2744] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        Siguiente <ArrowRight size={18} />
                      </button>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="animate-in slide-in-from-right duration-300">
                      <h2 className="text-2xl font-bold text-[#1a2744] mb-8">Detalles del caso</h2>
                      <div className="space-y-6 mb-8">
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">Ciudad</label>
                          <input
                            type="text"
                            placeholder="Ej: Bogotá, Medellín, Cali..."
                            className="w-full p-4 rounded-xl border-2 border-gray-100 focus:border-[#e8a020] outline-none transition-all"
                            value={formData.ciudad}
                            onChange={(e) => updateField("ciudad", e.target.value)}
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">Descripción breve</label>
                          <textarea
                            rows={4}
                            placeholder="Cuéntanos qué sucedió..."
                            className="w-full p-4 rounded-xl border-2 border-gray-100 focus:border-[#e8a020] outline-none transition-all"
                            value={formData.descripcion}
                            onChange={(e) => updateField("descripcion", e.target.value)}
                            required
                          ></textarea>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={handlePrev}
                          className="flex-1 border-2 border-gray-100 py-4 rounded-xl font-bold text-gray-500 flex items-center justify-center gap-2"
                        >
                          <ArrowLeft size={18} /> Atrás
                        </button>
                        <button
                          type="button"
                          disabled={!formData.ciudad || !formData.descripcion}
                          onClick={handleNext}
                          className="flex-[2] bg-[#1a2744] text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                          Siguiente <ArrowRight size={18} />
                        </button>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="animate-in slide-in-from-right duration-300">
                      <h2 className="text-2xl font-bold text-[#1a2744] mb-8">Tus datos de contacto</h2>
                      <div className="space-y-6 mb-8">
                        <div>
                          <label className="block text-sm font-bold text-gray-700 mb-2">Nombre completo</label>
                          <input
                            type="text"
                            className="w-full p-4 rounded-xl border-2 border-gray-100 focus:border-[#e8a020] outline-none transition-all"
                            value={formData.nombre}
                            onChange={(e) => updateField("nombre", e.target.value)}
                            required
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Correo electrónico</label>
                            <input
                              type="email"
                              className="w-full p-4 rounded-xl border-2 border-gray-100 focus:border-[#e8a020] outline-none transition-all"
                              value={formData.email}
                              onChange={(e) => updateField("email", e.target.value)}
                              required
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">WhatsApp</label>
                            <input
                              type="tel"
                              className="w-full p-4 rounded-xl border-2 border-gray-100 focus:border-[#e8a020] outline-none transition-all"
                              value={formData.whatsapp}
                              onChange={(e) => updateField("whatsapp", e.target.value)}
                              required
                            />
                          </div>
                        </div>
                      </div>
                      <div className="flex gap-4">
                        <button
                          type="button"
                          onClick={handlePrev}
                          className="flex-1 border-2 border-gray-100 py-4 rounded-xl font-bold text-gray-500 flex items-center justify-center gap-2"
                        >
                          <ArrowLeft size={18} /> Atrás
                        </button>
                        <button
                          type="submit"
                          disabled={!formData.nombre || !formData.email || !formData.whatsapp}
                          className="flex-[2] bg-[#e8a020] text-[#1a2744] py-4 rounded-xl font-black flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                          ENVIAR CASO <Send size={18} />
                        </button>
                      </div>
                    </div>
                  )}

                  {step === 4 && (
                    <div className="text-center py-12 animate-in zoom-in duration-500">
                      <div className="bg-[#e8a020]/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
                        <CheckCircle2 className="text-[#e8a020]" size={48} />
                      </div>
                      <h2 className="text-3xl font-bold text-[#1a2744] mb-4">¡Recibimos tu caso!</h2>
                      <p className="text-gray-600 mb-10 max-w-md mx-auto">
                        Gracias por confiar en nosotros, <strong>{formData.nombre}</strong>. 
                        Un abogado experto analizará tu situación y te contactará por WhatsApp o correo en menos de 24 horas hábiles.
                      </p>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="bg-[#1a2744] text-white px-10 py-4 rounded-xl font-bold"
                      >
                        VOLVER AL INICIO
                      </button>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contacto;