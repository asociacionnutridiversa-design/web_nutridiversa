import React, { useState } from 'react';
import { MessageSquareHeart, CheckCircle2, ShieldCheck, ArrowLeft, Trash2 } from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';

export const TeEscuchaView: React.FC = () => {
  const { navigateTo } = useAccessibility();

  // Pregunta 1: selección única
  const [q1, setQ1] = useState<string>('');
  // Pregunta 2: selección única
  const [q2, setQ2] = useState<string>('');
  // Pregunta 3: selección múltiple (hasta 2 opciones)
  const [q3, setQ3] = useState<string[]>([]);
  // Campo Otro tema con límite de 50 caracteres
  const [otherTopicText, setOtherTopicText] = useState<string>('');

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Registro anónimo local para validación y comprobación
  const [storedRecord, setStoredRecord] = useState<any | null>(null);

  const q1Options = [
    'Para mí.',
    'Para un familiar.',
    'Para otra persona a la que acompaño o apoyo.',
    'Para varias personas.',
    'Prefiero no responder.',
  ];

  const q2Options = [
    'Sí, casi siempre.',
    'A veces.',
    'Casi nunca.',
    'Todavía no he buscado información.',
  ];

  const q3Options = [
    'Qué comprar para las comidas de cada día.',
    'Cómo preparar comidas sencillas.',
    'Cómo llevar una alimentación variada y equilibrada.',
    'Cómo afrontar dificultades a la hora de comer.',
    'Otro tema.',
  ];

  const handleQ3Toggle = (option: string) => {
    setErrorMsg(null);
    if (q3.includes(option)) {
      const next = q3.filter((item) => item !== option);
      setQ3(next);
      if (option === 'Otro tema.') {
        setOtherTopicText(''); // Si se desmarca, se oculta y descarta contenido
      }
    } else {
      if (q3.length >= 2) {
        setErrorMsg('Puedes marcar un máximo de dos opciones en la pregunta 3.');
        return;
      }
      setQ3([...q3, option]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!q1) {
      setErrorMsg('Por favor, responde a la pregunta 1.');
      return;
    }
    if (!q2) {
      setErrorMsg('Por favor, responde a la pregunta 2.');
      return;
    }
    if (q3.length === 0) {
      setErrorMsg('Por favor, selecciona al menos una opción en la pregunta 3 (máximo 2).');
      return;
    }
    if (q3.includes('Otro tema.') && !otherTopicText.trim()) {
      setErrorMsg('Has seleccionado «Otro tema». Por favor, escribe el nombre del tema (máx. 50 caracteres).');
      return;
    }
    if (q3.includes('Otro tema.') && otherTopicText.length > 50) {
      setErrorMsg('El campo «¿Cuál?» supera el límite máximo de 50 caracteres.');
      return;
    }

    const payload = {
      timestamp: new Date().toISOString(),
      q1_paraQuien: q1,
      q2_informacionFacil: q2,
      q3_temas: q3.map((item) => (item === 'Otro tema.' ? `Otro tema: ${otherTopicText.trim()}` : item)),
    };

    // Guardado local para comprobación en vista previa
    try {
      localStorage.setItem('nutridiversa_encuesta_ultima_prueba', JSON.stringify(payload));
    } catch {}

    const apiKey = import.meta.env.VITE_WEB3FORMS_KEY || '';
    if (!apiKey) {
      setStoredRecord(payload);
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
          subject: 'Respuesta anónima — NutriDiversa te escucha',
          from_name: 'NutriDiversa te escucha (Anónimo)',
          message: [
            'Nueva respuesta del cuestionario «NutriDiversa te escucha» (sin nombre ni correo electrónico):',
            '',
            `1. ¿Para quién buscas información sobre alimentación?: ${payload.q1_paraQuien}`,
            `2. ¿Encuentras información fácil de entender?: ${payload.q2_informacionFacil}`,
            `3. ¿Sobre qué temas te gustaría encontrar información?: ${payload.q3_temas.join(' | ')}`,
          ].join('\n'),
        }),
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setStoredRecord(payload);
        setSubmitted(true);
      } else {
        setErrorMsg(
          data.message ||
            'No se pudo enviar tu respuesta en este momento. Puedes intentarlo de nuevo o escribirnos a info@nutridiversa.org.'
        );
      }
    } catch {
      setErrorMsg(
        'Error de conexión. Puedes intentarlo de nuevo o escribirnos a info@nutridiversa.org.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClearTestResponse = () => {
    try {
      localStorage.removeItem('nutridiversa_encuesta_ultima_prueba');
    } catch {}
    setStoredRecord(null);
    setSubmitted(false);
    setQ1('');
    setQ2('');
    setQ3([]);
    setOtherTopicText('');
  };

  return (
    <div className="w-full flex flex-col justify-between py-5 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-4">
      {/* Encabezado */}
      <div className="border-b border-[#1D3532]/15 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1.5 max-w-3xl">
          <div className="flex items-center gap-2 text-[#A94F1D]">
            <MessageSquareHeart className="w-5 h-5" aria-hidden="true" />
            <span className="text-xs font-bold uppercase tracking-wider">
              Escucha comunitaria
            </span>
          </div>
          <h1 className="text-[clamp(1.65rem,4vw,2.5rem)] font-bold text-[#1D3532] leading-tight">
            NutriDiversa te escucha
          </h1>
          <p className="text-base text-[#20282E] leading-relaxed max-w-[65ch]">
            ¿Qué dudas sobre alimentación aparecen en tu día a día? Queremos conocer qué temas te
            interesan para preparar recursos y actividades informativas.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigateTo('/participa')}
          className="inline-flex items-center min-h-[44px] text-sm font-bold text-[#1D3532] hover:text-[#A94F1D] underline self-start sm:self-auto shrink-0 px-2 py-1 focus:outline-none focus:ring-2 focus:ring-[#1D3532] rounded"
        >
          <ArrowLeft className="w-4 h-4 mr-1" aria-hidden="true" />
          Volver a Participa
        </button>
      </div>

      {/* Aviso de privacidad provisional visible */}
      <div className="bg-[#EAF5EF] border border-[#1D3532]/20 rounded-xl px-4 py-3 flex items-start sm:items-center gap-2.5 text-sm text-[#1D3532]">
        <ShieldCheck className="w-5 h-5 text-[#1D3532] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
        <p className="font-semibold leading-snug">
          Este cuestionario no pide tu nombre ni tu correo electrónico.
        </p>
      </div>

      {/* Contenedor del cuestionario o de confirmación */}
      <div className="flex-grow">
        {submitted ? (
          <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-[#1D3532]/20 p-6 sm:p-8 space-y-5 shadow-sm text-center">
            <div className="w-14 h-14 bg-[#EAF5EF] text-[#1D3532] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
            </div>

            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-bold text-[#1D3532]">
                ¡Muchas gracias por tu respuesta!
              </h2>
              <p className="text-sm text-[#20282E] leading-relaxed">
                Tus respuestas nos ayudarán a elegir los temas de los próximos recursos y actividades.
                Este cuestionario no ha registrado tu nombre, tu correo ni ninguna dirección IP.
              </p>
            </div>

            {/* Panel de transparencia para la comprobación en vista previa */}
            {storedRecord && (
              <div className="bg-[#FAF7F0] rounded-xl border border-[#1D3532]/15 p-4 text-left text-xs space-y-2">
                <div className="flex items-center justify-between border-b border-[#1D3532]/10 pb-1.5">
                  <span className="font-bold text-[#1D3532]">
                    Comprobación en vista previa (Registro local anónimo):
                  </span>
                  <span className="text-[11px] text-[#20282E]/70">{storedRecord.timestamp}</span>
                </div>
                <p>
                  <strong>1. Para quién:</strong> {storedRecord.q1_paraQuien}
                </p>
                <p>
                  <strong>2. Dudas y comprensión:</strong> {storedRecord.q2_informacionFacil}
                </p>
                <p>
                  <strong>3. Temas seleccionados:</strong> {storedRecord.q3_temas.join(', ')}
                </p>

                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={handleClearTestResponse}
                    className="inline-flex items-center text-xs font-bold text-red-700 hover:underline"
                  >
                    <Trash2 className="w-3.5 h-3.5 mr-1" />
                    Borrar respuesta de prueba y volver a empezar
                  </button>
                </div>
              </div>
            )}

            <div className="pt-3">
              <button
                type="button"
                onClick={() => navigateTo('/biblioteca')}
                className="inline-flex items-center justify-center min-h-[46px] px-6 py-2.5 rounded-xl bg-[#1D3532] hover:bg-[#A94F1D] text-white font-bold text-sm transition-colors shadow-xs"
              >
                Ir a la Biblioteca NutriDiversa
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="max-w-4xl mx-auto space-y-5">
            {errorMsg && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm font-semibold">
                {errorMsg}
              </div>
            )}

            {/* En escritorio: Preguntas 1 y 2 lado a lado; en móvil: vertical */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
              {/* Pregunta 1 (enunciado dentro de la tarjeta con el mismo padding que Q3) */}
              <div
                role="radiogroup"
                aria-labelledby="q1-heading"
                className="min-w-0 w-full bg-white rounded-2xl border border-[#1D3532]/20 p-4 sm:p-5 flex flex-col justify-between space-y-3 shadow-2xs"
              >
                <div className="space-y-1">
                  <h2 id="q1-heading" className="text-sm sm:text-base font-bold text-[#1D3532] leading-snug">
                    1. ¿Para quién buscas información sobre alimentación?
                  </h2>
                  <p className="text-xs text-[#A94F1D] font-semibold">Marca una opción.</p>
                </div>

                <div className="space-y-2 pt-1">
                  {q1Options.map((opt) => (
                    <label
                      key={opt}
                      className={`flex items-center gap-2.5 min-h-[44px] px-3 py-2.5 rounded-xl border text-sm cursor-pointer transition-colors ${
                        q1 === opt
                          ? 'bg-[#EAF5EF] border-[#1D3532] font-semibold text-[#1D3532]'
                          : 'bg-white border-[#1D3532]/15 text-[#20282E] hover:bg-[#F7F3EB]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="q1"
                        value={opt}
                        checked={q1 === opt}
                        onChange={() => setQ1(opt)}
                        className="w-4 h-4 shrink-0 text-[#1D3532] focus:ring-[#1D3532]"
                      />
                      <span className="leading-snug break-words">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Pregunta 2 (enunciado dentro de la tarjeta con el mismo padding que Q3) */}
              <div
                role="radiogroup"
                aria-labelledby="q2-heading"
                className="min-w-0 w-full bg-white rounded-2xl border border-[#1D3532]/20 p-4 sm:p-5 flex flex-col justify-between space-y-3 shadow-2xs"
              >
                <div className="space-y-1">
                  <h2 id="q2-heading" className="text-sm sm:text-base font-bold text-[#1D3532] leading-snug">
                    2. Cuando tienes dudas sobre alimentación, ¿encuentras información fácil de entender?
                  </h2>
                  <p className="text-xs text-[#A94F1D] font-semibold">Marca una opción.</p>
                </div>

                <div className="space-y-2 pt-1">
                  {q2Options.map((opt) => (
                    <label
                      key={opt}
                      className={`flex items-center gap-2.5 min-h-[44px] px-3 py-2.5 rounded-xl border text-sm cursor-pointer transition-colors ${
                        q2 === opt
                          ? 'bg-[#EAF5EF] border-[#1D3532] font-semibold text-[#1D3532]'
                          : 'bg-white border-[#1D3532]/15 text-[#20282E] hover:bg-[#F7F3EB]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="q2"
                        value={opt}
                        checked={q2 === opt}
                        onChange={() => setQ2(opt)}
                        className="w-4 h-4 shrink-0 text-[#1D3532] focus:ring-[#1D3532]"
                      />
                      <span className="leading-snug break-words">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Pregunta 3 a todo el ancho */}
            <div
              role="group"
              aria-labelledby="q3-heading"
              className="min-w-0 w-full bg-white rounded-2xl border border-[#1D3532]/20 p-4 sm:p-5 space-y-3 shadow-2xs"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h2 id="q3-heading" className="text-sm sm:text-base font-bold text-[#1D3532] leading-snug">
                  3. ¿Sobre qué temas te gustaría encontrar información?
                </h2>
                <span className="text-xs text-[#A94F1D] font-bold">
                  Puedes marcar hasta dos opciones. ({q3.length} de 2 seleccionadas)
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                {q3Options.map((opt) => {
                  const isChecked = q3.includes(opt);
                  const isDisabled = !isChecked && q3.length >= 2;
                  return (
                    <label
                      key={opt}
                      className={`flex items-start gap-2.5 min-h-[44px] px-3 py-2.5 rounded-xl border text-sm transition-colors ${
                        isDisabled
                          ? 'opacity-50 cursor-not-allowed bg-gray-50 border-gray-200 text-gray-500'
                          : isChecked
                          ? 'bg-[#E5EEE4] border-[#1D3532] font-semibold text-[#1D3532] cursor-pointer'
                          : 'bg-white border-[#1D3532]/15 text-[#20282E] hover:bg-[#F6F8F2] cursor-pointer'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        disabled={isDisabled}
                        onChange={() => handleQ3Toggle(opt)}
                        className="w-4 h-4 mt-0.5 shrink-0 rounded border-[#1D3532]/30 text-[#1D3532] focus:ring-[#1D3532] disabled:cursor-not-allowed"
                      />
                      <span className="leading-snug break-words">{opt}</span>
                    </label>
                  );
                })}
              </div>

              {/* Campo dinámico cuando se marca 'Otro tema.' con contador de 50 caracteres */}
              {q3.includes('Otro tema.') && (
                <div className="mt-3 p-3.5 rounded-xl bg-[#FAF7F0] border border-[#1D3532]/20 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <label htmlFor="other-topic-input" className="font-bold text-[#1D3532]">
                      ¿Cuál?
                    </label>
                    <span
                      className={`font-semibold ${
                        otherTopicText.length >= 50 ? 'text-red-700 font-bold' : 'text-[#20282E]/70'
                      }`}
                    >
                      {otherTopicText.length} de 50 caracteres
                    </span>
                  </div>

                  <input
                    id="other-topic-input"
                    type="text"
                    maxLength={50}
                    value={otherTopicText}
                    onChange={(e) => setOtherTopicText(e.target.value.slice(0, 50))}
                    placeholder="Escribe el nombre del tema"
                    className="w-full px-3 py-2 rounded-xl border border-[#1D3532]/30 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#1D3532]"
                  />

                  <p className="text-[11px] text-[#A94F1D] font-medium">
                    Indica solo el tema. Evita incluir datos personales o de salud.
                  </p>
                </div>
              )}
            </div>

            {/* Botón de envío e indicaciones */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-2">
              <div className="flex items-start sm:items-center gap-2 text-xs sm:text-sm text-[#20282E]/90">
                <ShieldCheck className="w-4 h-4 text-[#1D3532] shrink-0 mt-0.5 sm:mt-0" aria-hidden="true" />
                <span>
                  Este cuestionario no pide tu nombre ni tu correo electrónico. Consulta nuestra{' '}
                  <a
                    href="/privacidad"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('/privacidad');
                    }}
                    className="underline font-bold text-[#1D3532] hover:text-[#A94F1D]"
                  >
                    Política de privacidad
                  </a>
                  .
                </span>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto min-h-[46px] px-8 py-2.5 rounded-xl bg-[#1D3532] hover:bg-[#A94F1D] text-white font-bold text-sm sm:text-base transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-[#1D3532] disabled:opacity-50"
              >
                {isSubmitting ? 'Enviando...' : 'Enviar respuesta'}
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Pie informativo */}
      <div className="pt-2 border-t border-[#1D3532]/15 text-xs text-[#20282E] flex flex-wrap items-center justify-between gap-2">
        <span>NutriDiversa te escucha · Recurso de escucha comunitaria</span>
        <span>Sede en Alicante</span>
      </div>
    </div>
  );
};
