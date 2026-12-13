import React, { useState } from 'react';
import {
  MessageSquareHeart,
  CheckCircle2,
  Users,
  Building2,
  HeartHandshake,
  ArrowRight,
} from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';

export const TeEscuchaView: React.FC = () => {
  const { navigateTo } = useAccessibility();
  const [selectedTopic, setSelectedTopic] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const topics = [
    'Poca variedad de alimentos o rechazo a texturas/sabores',
    'Apetito o cantidad que come el menor',
    'Rutinas, anticipación y malestar durante las comidas',
    'Dificultades motoras para masticar o tragar',
    'Molestias digestivas habituales',
    'Orientación para saber a qué profesional o servicio acudir',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedTopic) return;
    setSubmitted(true);
  };

  return (
    <div className="w-full h-full flex flex-col justify-between py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-4">
      {/* Cabecera */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1D3532]/15 pb-4">
        <div className="space-y-1.5 max-w-3xl">
          <p className="uppercase tracking-[0.08em] text-xs font-bold text-[#A94F1D]">
            Participa · NutriDiversa te escucha
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1D3532] leading-tight">
            ¿Qué dudas sobre alimentación aparecen en vuestro día a día?
          </h1>
          <p className="text-xs sm:text-sm text-[#20282E] leading-relaxed">
            Queremos conocer qué necesidades tienen las familias de personas autistas o con discapacidad
            para orientar nuestras actividades educativas y guías.
          </p>
        </div>
      </div>

      {/* Grid con Imagen 'escucha' + Encuesta y Vías de participación */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch flex-grow">
        {/* Columna Izquierda: Imagen + Vías de participación */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-3">
          <div className="rounded-2xl overflow-hidden border border-[#1D3532]/15 shadow-sm bg-white h-48 sm:h-56">
            <img
              src="/images/escucha.webp"
              alt="Un grupo de madres y padres conversan en círculo en una sala luminosa de la asociación, mientras una profesional escucha y toma notas en una libreta"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-white rounded-xl border border-[#1D3532]/20 p-3.5 space-y-1.5 shadow-2xs">
              <div className="flex items-center gap-2 text-[#1D3532] font-bold text-xs sm:text-sm">
                <Users className="w-4 h-4 text-[#D96820]" />
                Familias y cuidadores
              </div>
              <p className="text-xs text-[#20282E] leading-relaxed">
                Comparte tus inquietudes o apúntate para los próximos talleres en grupo.
              </p>
              <button
                onClick={() => navigateTo('/contacto?perfil=familia')}
                className="text-xs font-bold text-[#A94F1D] hover:underline block pt-1"
              >
                Formulario para familias →
              </button>
            </div>

            <div className="bg-white rounded-xl border border-[#1D3532]/20 p-3.5 space-y-1.5 shadow-2xs">
              <div className="flex items-center gap-2 text-[#1D3532] font-bold text-xs sm:text-sm">
                <Building2 className="w-4 h-4 text-[#1D3532]" />
                Entidades y proyectos
              </div>
              <p className="text-xs text-[#20282E] leading-relaxed">
                Colabora con NutriDiversa en iniciativas formativas o de investigación social.
              </p>
              <button
                onClick={() => navigateTo('/contacto?perfil=entidad')}
                className="text-xs font-bold text-[#1D3532] hover:underline block pt-1"
              >
                Proponer colaboración →
              </button>
            </div>
          </div>
        </div>

        {/* Columna Derecha: Micro-encuesta anónima sin scroll */}
        <div className="lg:col-span-6 bg-white rounded-2xl border border-[#1D3532]/20 border-t-4 border-t-[#D96820] p-5 flex flex-col justify-between shadow-2xs">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <MessageSquareHeart className="w-5 h-5 text-[#D96820]" />
              <h2 className="text-base sm:text-lg font-bold text-[#1D3532]">
                Sondeo rápido de intereses (Anónimo)
              </h2>
            </div>
            <p className="text-xs text-[#20282E]">
              ¿Qué tema te resultaría más útil tratar en una sesión informativa o guía breve?
            </p>

            {submitted ? (
              <div className="bg-[#EAF5EF] p-4 rounded-xl border border-[#1D3532]/20 text-[#1D3532] space-y-2 text-xs sm:text-sm">
                <div className="flex items-center gap-2 font-bold">
                  <CheckCircle2 className="w-5 h-5 text-[#1D3532]" />
                  ¡Gracias por tu aportación!
                </div>
                <p>
                  Tu respuesta nos ayuda a priorizar los contenidos y materiales de los próximos meses.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-2">
                <div className="space-y-1.5">
                  {topics.map((t) => (
                    <label
                      key={t}
                      className={`flex items-center gap-2 p-2 rounded-lg border text-xs cursor-pointer transition-colors ${
                        selectedTopic === t
                          ? 'bg-[#EAF5EF] border-[#1D3532] font-semibold text-[#1D3532]'
                          : 'bg-[#F7F3EB]/60 border-[#1D3532]/15 text-[#20282E] hover:bg-[#F7F3EB]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="topic"
                        value={t}
                        checked={selectedTopic === t}
                        onChange={() => setSelectedTopic(t)}
                        className="text-[#1D3532] focus:ring-[#1D3532]"
                      />
                      <span className="leading-tight">{t}</span>
                    </label>
                  ))}
                </div>

                <button
                  type="submit"
                  disabled={!selectedTopic}
                  className="w-full min-h-[42px] py-2 px-4 rounded-xl bg-[#A94F1D] hover:bg-[#1D3532] text-white font-bold text-xs sm:text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                >
                  Enviar respuesta anónima
                </button>
              </form>
            )}
          </div>

          <div className="pt-2 border-t border-[#1D3532]/10 text-[11px] text-[#20282E]/70 flex justify-between">
            <span>Simulación local 100% privada</span>
            <span>Sin almacenamiento en servidores externos</span>
          </div>
        </div>
      </div>
    </div>
  );
};
