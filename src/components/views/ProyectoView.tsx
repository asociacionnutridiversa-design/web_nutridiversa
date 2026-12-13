import React, { useState } from 'react';
import {
  Smile,
  Frown,
  HandHelping,
  PauseCircle,
  CheckCircle2,
  Calendar,
  MapPin,
  Users,
} from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { PILOT_STEPS_HOME } from '../../data/associationData';

export const ProyectoView: React.FC = () => {
  const { navigateTo } = useAccessibility();
  const [emailAdulto, setEmailAdulto] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [activeBoard, setActiveBoard] = useState<string | null>(null);

  const visualBoardItems = [
    {
      id: 'me-gusta',
      label: 'Me gusta',
      phrase: 'Este alimento me gusta y me siento cómodo comiéndolo.',
      icon: <Smile className="w-5 h-5 text-[#1D3532]" aria-hidden="true" />,
    },
    {
      id: 'no-me-gusta',
      label: 'No me gusta',
      phrase: 'Prefiero no comer este alimento ahora.',
      icon: <Frown className="w-5 h-5 text-[#D96820]" aria-hidden="true" />,
    },
    {
      id: 'necesito-ayuda',
      label: 'Necesito ayuda',
      phrase: 'Necesito ayuda con el plato, los cubiertos o la comida.',
      icon: <HandHelping className="w-5 h-5 text-[#1D3532]" aria-hidden="true" />,
    },
    {
      id: 'necesito-pausa',
      label: 'Necesito una pausa',
      phrase: 'Necesito descansar un momento durante la comida.',
      icon: <PauseCircle className="w-5 h-5 text-[#1D3532]" aria-hidden="true" />,
    },
  ];

  const handleNoticeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!privacyAccepted) return;
    setSubmitted(true);
  };

  return (
    <div className="w-full h-full flex flex-col justify-between py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-4">
      {/* Cabecera del proyecto */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1D3532]/15 pb-4">
        <div className="space-y-1.5 max-w-3xl">
          <div className="flex items-center gap-2">
            <span className="uppercase tracking-[0.08em] text-xs font-bold text-[#A94F1D]">
              Proyecto Piloto en Preparación
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#EAF5EF] text-[#1D3532] border border-[#1D3532]/20">
              Alicante 2026
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1D3532] leading-tight">
            Alimentación y autismo en familias de menores y jóvenes de 6 a 17 años
          </h1>
          <p className="text-xs sm:text-sm text-[#20282E] leading-relaxed">
            Actividad de educación alimentaria en grupo para familias y personas cuidadoras.
            Espacio formativo y de intercambio, no consulta médica ni pauta individualizada.
          </p>
        </div>
      </div>

      {/* Contenido principal en 2 columnas equilibradas */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch flex-grow">
        {/* Columna Izquierda: Fases del proyecto y Tablero de comunicación */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-3">
          <div className="bg-white rounded-2xl border border-[#1D3532]/20 p-4 space-y-3 shadow-2xs">
            <h2 className="text-sm sm:text-base font-bold text-[#1D3532]">
              Fases de preparación en Alicante
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {PILOT_STEPS_HOME.map((step) => (
                <div key={step.step} className="bg-[#F7F3EB] rounded-xl p-3 border border-[#1D3532]/10 space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="w-5 h-5 rounded-full bg-[#1D3532] text-white text-[11px] font-bold flex items-center justify-center">
                      {step.step}
                    </span>
                    <span className="text-[11px] font-bold text-[#A94F1D] uppercase">
                      {step.timeline}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-[#1D3532]">{step.title}</p>
                  <p className="text-[11px] text-[#20282E] leading-snug">{step.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mini tablero anticipatorio accesible */}
          <div className="bg-[#EAF5EF] rounded-2xl border border-[#1D3532]/20 p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="text-xs sm:text-sm font-bold text-[#1D3532]">
                Recurso anticipatorio visual para la mesa (Lectura fácil)
              </h2>
              <span className="text-[11px] text-[#A94F1D] font-bold">Haz clic para probar</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {visualBoardItems.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveBoard(item.phrase)}
                  className={`p-2.5 rounded-xl border flex flex-col items-center justify-center text-center gap-1 transition-all ${
                    activeBoard === item.phrase
                      ? 'bg-white border-[#1D3532] shadow-xs'
                      : 'bg-white/80 border-[#1D3532]/15 hover:bg-white'
                  }`}
                >
                  {item.icon}
                  <span className="text-xs font-bold text-[#1D3532]">{item.label}</span>
                </button>
              ))}
            </div>
            {activeBoard && (
              <p className="text-xs font-semibold text-[#1D3532] bg-white p-2 rounded-lg border border-[#1D3532]/15">
                «{activeBoard}»
              </p>
            )}
          </div>
        </div>

        {/* Columna Derecha: Formulario de aviso de participación */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#1D3532]/20 border-t-4 border-t-[#D96820] p-5 flex flex-col justify-between shadow-2xs">
          <div className="space-y-3">
            <h2 className="text-base sm:text-lg font-bold text-[#1D3532]">
              ¿Quieres recibir aviso cuando se abra la participación?
            </h2>
            <p className="text-xs text-[#20282E] leading-relaxed">
              Déjanos tu correo electrónico para avisarte cuando se abran los grupos en Alicante.
              Por tu privacidad, no incluyas ningún dato médico ni de salud en este formulario.
            </p>

            {submitted ? (
              <div className="bg-[#EAF5EF] p-4 rounded-xl border border-[#1D3532]/20 text-[#1D3532] space-y-2 text-xs sm:text-sm">
                <div className="flex items-center gap-2 font-bold">
                  <CheckCircle2 className="w-5 h-5 text-[#1D3532]" />
                  Aviso registrado correctamente
                </div>
                <p>
                  Te avisaremos a <strong>{emailAdulto}</strong> cuando se convoquen las sesiones en Alicante.
                </p>
              </div>
            ) : (
              <form onSubmit={handleNoticeSubmit} className="space-y-3">
                <div>
                  <label htmlFor="pilot-email" className="block text-xs font-bold text-[#1D3532] mb-1">
                    Correo electrónico de la persona adulta *
                  </label>
                  <input
                    id="pilot-email"
                    type="email"
                    required
                    value={emailAdulto}
                    onChange={(e) => setEmailAdulto(e.target.value)}
                    placeholder="ejemplo@correo.es"
                    className="w-full px-3 py-2 rounded-xl border border-[#1D3532]/30 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1D3532]"
                  />
                </div>

                <div className="flex items-start gap-2 pt-1">
                  <input
                    id="pilot-privacy"
                    type="checkbox"
                    required
                    checked={privacyAccepted}
                    onChange={(e) => setPrivacyAccepted(e.target.checked)}
                    className="w-4 h-4 mt-0.5 rounded border-[#1D3532]/30 text-[#1D3532] focus:ring-[#1D3532]"
                  />
                  <label htmlFor="pilot-privacy" className="text-[11px] text-[#20282E] leading-tight">
                    He leído y acepto la{' '}
                    <button
                      type="button"
                      onClick={() => navigateTo('/privacidad')}
                      className="underline font-bold text-[#1D3532]"
                    >
                      política de privacidad
                    </button>
                    . Finalidad exclusiva: recibir aviso de convocatoria.
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={!privacyAccepted || !emailAdulto}
                  className="w-full min-h-[44px] py-2.5 px-4 rounded-xl bg-[#A94F1D] hover:bg-[#1D3532] text-white font-bold text-xs sm:text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Avísame cuando se abra la participación
                </button>
              </form>
            )}
          </div>

          <div className="pt-3 border-t border-[#1D3532]/10 text-[11px] text-[#20282E]/80 flex justify-between">
            <span>Sede: Alicante (España)</span>
            <span>Contacto: info@nutridiversa.org</span>
          </div>
        </div>
      </div>
    </div>
  );
};
