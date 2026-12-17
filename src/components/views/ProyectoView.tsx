import React, { useState } from 'react';
import {
  Smile,
  Frown,
  HandHelping,
  PauseCircle,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  ShieldAlert,
} from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';

export const ProyectoView: React.FC = () => {
  const { navigateTo } = useAccessibility();

  // Estado del aviso plegable (desplegado/plegado, por defecto plegado al entrar)
  const [isNoticeOpen, setIsNoticeOpen] = useState<boolean>(false);
  const [emailAdulto, setEmailAdulto] = useState<string>('');
  const [wantsNotice, setWantsNotice] = useState<boolean>(false); // desmarcada por defecto
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<string | null>(null);

  // Recurso visual para la mesa
  const [activeBoardMsg, setActiveBoardMsg] = useState<string | null>(null);

  // 2. Cómo funcionará el proyecto: 4 fases exactas
  const projectPhases = [
    {
      step: '1. Escuchar',
      desc: 'Recogeremos las experiencias y prioridades de las familias y personas cuidadoras sobre las dificultades con la alimentación, los malestares digestivos y las rutinas en las comidas.',
    },
    {
      step: '2. Preparar',
      desc: 'Prepararemos materiales informativos claros y accesibles a partir de las necesidades que nos cuenten las familias y personas cuidadoras.',
    },
    {
      step: '3. Compartir',
      desc: 'Realizaremos una actividad informativa en grupo sobre los temas que las familias hayan señalado como prioritarios.',
    },
    {
      step: '4. Mejorar',
      desc: 'Preguntaremos a las personas participantes si la información les ha resultado clara y útil. Sus respuestas nos ayudarán a mejorar los materiales y las próximas actividades.',
    },
  ];

  // 4. Tarjetas del recurso visual para la mesa
  const visualCards = [
    {
      id: 'me-gusta',
      label: 'Me gusta',
      message: 'Este alimento me gusta y me siento cómodo o cómoda comiéndolo.',
      icon: <Smile className="w-8 h-8 text-[#1D3532]" aria-hidden="true" />,
    },
    {
      id: 'no-me-gusta',
      label: 'No me gusta',
      message: 'Prefiero no comer este alimento ahora.',
      icon: <Frown className="w-8 h-8 text-[#D96820]" aria-hidden="true" />,
    },
    {
      id: 'necesito-ayuda',
      label: 'Necesito ayuda',
      message: 'Necesito ayuda con el plato, los cubiertos o la comida.',
      icon: <HandHelping className="w-8 h-8 text-[#1D3532]" aria-hidden="true" />,
    },
    {
      id: 'necesito-pausa',
      label: 'Necesito una pausa',
      message: 'Necesito descansar un momento durante la comida.',
      icon: <PauseCircle className="w-8 h-8 text-[#1D3532]" aria-hidden="true" />,
    },
  ];

  // Validación y envío del formulario (Web3Forms -> info@nutridiversa.org si hay VITE_WEB3FORMS_KEY)
  const handleNoticeSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEmailError(null);

    const emailTrimmed = emailAdulto.trim();
    // Validación de correo bien formado y no vacío
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailTrimmed || !emailRegex.test(emailTrimmed)) {
      setEmailError('Por favor, introduce un correo electrónico válido (ejemplo@correo.es).');
      return;
    }

    if (!wantsNotice) {
      setEmailError('Debes marcar la casilla para recibir el aviso de apertura.');
      return;
    }

    const apiKey = import.meta.env.VITE_WEB3FORMS_KEY || '';
    if (!apiKey) {
      // Registro en vista previa (confirmación local sin clave Web3Forms configurada)
      setSubmitted(true);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: apiKey,
          subject: 'Aviso de apertura — Proyecto piloto Alicante',
          from_name: 'Web NutriDiversa (Proyecto piloto)',
          replyto: emailTrimmed,
          email: emailTrimmed,
          message: `Solicitud de aviso de apertura del proyecto piloto (Alimentación y autismo 6-17 años, Alicante).\nCorreo electrónico: ${emailTrimmed}\nConsentimiento de aviso marcado: Sí`,
        }),
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setSubmitted(true);
      } else {
        setEmailError(
          data.message ||
            'No se pudo registrar el aviso en este momento. Puedes escribirnos directamente a info@nutridiversa.org.'
        );
      }
    } catch {
      setEmailError(
        'Error de conexión. Puedes solicitar el aviso escribiendo directamente a info@nutridiversa.org.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full flex flex-col py-5 sm:py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
      <div className="border-b border-[#1D3532]/15 pb-4 space-y-2">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="uppercase tracking-[0.08em] text-xs font-bold text-[#A94F1D]">
            Primer proyecto piloto · Alicante
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#EAF5EF] text-[#1D3532] border border-[#1D3532]/20">
            En preparación
          </span>
        </div>

        <h1 className="text-[clamp(1.5rem,4vw,2.5rem)] font-bold text-[#1D3532] leading-tight">
          Alimentación y autismo en familias de menores y jóvenes de 6 a 17 años
        </h1>

        <p className="text-base text-[#20282E] leading-relaxed max-w-[65ch]">
          Estamos preparando en Alicante un proyecto para conocer qué dificultades relacionadas con la alimentación encuentran las familias y personas cuidadoras de niños, niñas y adolescentes autistas de 6 a 17 años. A partir de sus respuestas, prepararemos materiales y una actividad informativa en grupo.
        </p>
      </div>

      {/* Flujo vertical natural sin restricciones de altura ni scroll interno */}
      <div className="w-full space-y-6">
        {/* 2. Cómo funcionará el proyecto */}
        <section aria-labelledby="fases-heading" className="space-y-3">
          <h2 id="fases-heading" className="text-[1.25rem] lg:text-[1.375rem] font-bold text-[#1D3532] leading-snug">
            Cómo funcionará el proyecto
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 items-stretch">
            {projectPhases.map((phase) => (
              <div
                key={phase.step}
                className="bg-white rounded-2xl border border-[#1D3532]/20 p-5 flex flex-col justify-start space-y-3 shadow-2xs hover:border-[#1D3532] transition-colors"
              >
                <h3 className="text-xl lg:text-[24px] font-bold text-[#1D3532] leading-snug">
                  {phase.step}
                </h3>
                <p className="text-sm sm:text-base lg:text-[16px] text-[#20282E] leading-relaxed">
                  {phase.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Aviso de apertura: Franja plegable con enlace a Contacto a la derecha */}
        <section
          aria-labelledby="aviso-heading"
          className="bg-white rounded-2xl border border-[#1D3532]/20 shadow-2xs overflow-hidden"
        >
          {/* Barra de cabecera del aviso */}
          <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#FFFDF9]">
            <button
              id="aviso-heading"
              type="button"
              onClick={() => setIsNoticeOpen((prev) => !prev)}
              aria-expanded={isNoticeOpen}
              aria-controls="panel-aviso-participacion"
              className="flex items-center justify-between sm:justify-start gap-2.5 min-h-[44px] w-full sm:w-auto text-left font-bold text-sm sm:text-base text-[#1D3532] hover:text-[#A94F1D] focus:outline-none focus:ring-2 focus:ring-[#1D3532] rounded-lg p-1 transition-colors"
            >
              <span className="leading-snug break-words">¿Quieres recibir aviso cuando se abra la participación?</span>
              {isNoticeOpen ? (
                <ChevronUp className="w-5 h-5 text-[#A94F1D] shrink-0" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-5 h-5 text-[#A94F1D] shrink-0" aria-hidden="true" />
              )}
            </button>

            {/* Enlace independiente a Contacto a la derecha */}
            <a
              href="/contacto"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/contacto');
              }}
              className="inline-flex items-center min-h-[44px] text-xs sm:text-sm font-bold text-[#A94F1D] hover:text-[#1D3532] underline hover:no-underline shrink-0 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[#1D3532] rounded self-start sm:self-auto"
            >
              Contacto
            </a>
          </div>

          {/* Panel desplegado */}
          {isNoticeOpen && (
            <div
              id="panel-aviso-participacion"
              className="p-4 sm:p-5 border-t border-[#1D3532]/10 bg-[#FAF7F0] space-y-3.5"
            >
              <div className="space-y-1 text-xs sm:text-sm text-[#20282E]">
                <p className="font-semibold text-[#1D3532]">
                  Déjanos tu correo electrónico y te avisaremos cuando se abra la participación.
                </p>
                <p className="text-[#A94F1D] font-bold text-xs">
                  No incluyas datos médicos, diagnósticos, informes clínicos ni otros datos de salud.
                </p>
              </div>

              {submitted ? (
                <div className="bg-[#EAF5EF] p-4 rounded-xl border border-[#1D3532]/20 text-[#1D3532] space-y-2 text-xs sm:text-sm">
                  <div className="flex items-center gap-2 font-bold">
                    <CheckCircle2 className="w-5 h-5 text-[#1D3532]" />
                    Aviso registrado en modo vista previa
                  </div>
                  <p>
                    Te avisaremos a <strong>{emailAdulto}</strong> cuando se abra la participación
                    en Alicante.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleNoticeSubmit} noValidate className="space-y-3 max-w-xl">
                  {emailError && (
                    <div className="p-2.5 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-semibold">
                      {emailError}
                    </div>
                  )}

                  <div>
                    <label
                      htmlFor="pilot-adult-email"
                      className="block text-xs font-bold text-[#1D3532] mb-1"
                    >
                      Correo electrónico *
                    </label>
                    <input
                      id="pilot-adult-email"
                      type="email"
                      required
                      value={emailAdulto}
                      onChange={(e) => {
                        setEmailAdulto(e.target.value);
                        if (emailError) setEmailError(null);
                      }}
                      placeholder="ejemplo@correo.es"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-[#1D3532]/30 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1D3532] bg-white"
                    />
                  </div>

                  {/* Casilla desmarcada por defecto */}
                  <div className="flex items-start gap-2 pt-1">
                    <input
                      id="pilot-consent"
                      type="checkbox"
                      checked={wantsNotice}
                      onChange={(e) => {
                        setWantsNotice(e.target.checked);
                        if (emailError) setEmailError(null);
                      }}
                      className="w-4 h-4 mt-0.5 rounded border-[#1D3532]/30 text-[#1D3532] focus:ring-[#1D3532]"
                    />
                    <label htmlFor="pilot-consent" className="text-xs text-[#20282E] leading-snug">
                      Quiero recibir el aviso de apertura (consulta la{' '}
                      <a
                        href="/privacidad"
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo('/privacidad');
                        }}
                        className="underline font-bold text-[#1D3532]"
                      >
                        política de privacidad
                      </a>
                      ).
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center text-center min-h-[44px] px-5 py-2.5 rounded-xl bg-[#A94F1D] hover:bg-[#1D3532] text-white font-bold text-xs sm:text-sm transition-colors shadow-2xs focus:outline-none focus:ring-2 focus:ring-[#1D3532] disabled:opacity-50"
                  >
                    {isSubmitting ? 'Enviando...' : 'Avísame cuando se abra la participación'}
                  </button>
                </form>
              )}
            </div>
          )}
        </section>

        {/* 4. Recurso visual para la mesa */}
        <section
          aria-labelledby="recurso-visual-heading"
          className="bg-[#E5EEE4] rounded-2xl border border-[#1D3532]/20 p-4 sm:p-6 space-y-4"
        >
          <div className="space-y-1.5">
            <h2 id="recurso-visual-heading" className="text-[1.25rem] lg:text-[1.375rem] font-bold text-[#1D3532] leading-snug">
              Recurso visual para la mesa
            </h2>
            <p className="text-sm sm:text-base text-[#20282E]">
              Un ejemplo para expresar lo que necesitas durante la comida. Elige una tarjeta para leer su mensaje.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-3.5">
            {visualCards.map((card) => {
              const isSelected = activeBoardMsg === card.message;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setActiveBoardMsg(card.message)}
                  className={`min-w-0 p-3.5 sm:p-5 rounded-2xl border flex flex-col items-center justify-center text-center gap-2.5 transition-all min-h-[120px] focus:outline-none focus:ring-2 focus:ring-[#1D3532] ${
                    isSelected
                      ? 'bg-white border-[#1D3532] shadow-sm ring-2 ring-[#1D3532]/30'
                      : 'bg-white/90 border-[#1D3532]/20 hover:bg-white'
                  }`}
                >
                  {card.icon}
                  <span className="text-sm sm:text-base font-bold text-[#1D3532] leading-snug break-words">
                    {card.label}
                  </span>
                </button>
              );
            })}
          </div>

          {activeBoardMsg && (
            <div className="bg-white p-3.5 rounded-xl border border-[#1D3532]/20 text-sm text-[#1D3532] font-semibold">
              Mensaje seleccionado: «{activeBoardMsg}»
            </div>
          )}
        </section>
      </div>

      {/* 5. Alcance del proyecto */}
      <section
        aria-labelledby="alcance-proyecto-heading"
        className="bg-[#FFFDF9] rounded-xl border border-[#1D3532]/15 p-4 sm:p-5 flex items-start gap-3 text-sm sm:text-base text-[#20282E] shrink-0"
      >
        <ShieldAlert className="w-5 h-5 text-[#A94F1D] shrink-0 mt-1" aria-hidden="true" />
        <div className="space-y-1">
          <h2 id="alcance-proyecto-heading" className="text-[1.25rem] lg:text-[1.375rem] font-bold text-[#1D3532] leading-snug">
            Alcance del proyecto
          </h2>
          <p className="leading-relaxed">
            Compartimos información general sobre alimentación. Las consultas sobre dietas, diagnósticos o tratamientos individuales corresponden al equipo sanitario que conoce el caso.
          </p>
        </div>
      </section>
    </div>
  );
};
