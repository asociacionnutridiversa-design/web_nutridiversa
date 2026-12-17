import React, { useState, useEffect } from 'react';
import { Mail, ArrowRight, CheckCircle2, ShieldAlert } from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { INSTITUTIONAL_DATA } from '../../data/associationData';

type ContactMotivo = 'general' | 'ayudar' | 'socio' | 'colaboracion';

export const ContactoView: React.FC = () => {
  const { navigateTo } = useAccessibility();

  // Detección del motivo desde URL (?motivo= o ?perfil=)
  const [motivo, setMotivo] = useState<ContactMotivo>('general');

  // Campos de formulario
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  // Estados de envío
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const urlMotivo = params.get('motivo');
      const urlPerfil = params.get('perfil');

      if (urlMotivo === 'ayudar' || urlPerfil === 'ayudar') {
        setMotivo('ayudar');
      } else if (urlMotivo === 'socio' || urlPerfil === 'socio') {
        setMotivo('socio');
      } else if (urlMotivo === 'colaboracion' || urlPerfil === 'entidad' || urlMotivo === 'entidad') {
        setMotivo('colaboracion');
      } else {
        setMotivo('general');
      }
    }
  }, []);

  const handleMotivoChange = (newMotivo: ContactMotivo) => {
    setMotivo(newMotivo);
    setErrorMsg(null);
    setSubmitted(false);
    try {
      if (newMotivo === 'general') {
        window.history.replaceState({}, '', '/contacto');
      } else {
        window.history.replaceState({}, '', `/contacto?motivo=${newMotivo}`);
      }
    } catch {}
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const emailTrimmed = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailTrimmed || !emailRegex.test(emailTrimmed)) {
      setErrorMsg('Por favor, introduce un correo electrónico válido.');
      return;
    }

    if (motivo !== 'socio' && !mensaje.trim()) {
      setErrorMsg('Por favor, escribe tu mensaje o propuesta.');
      return;
    }

    if (motivo !== 'socio' && mensaje.length > 500) {
      setErrorMsg('El mensaje supera el límite máximo de 500 caracteres.');
      return;
    }

    if (!privacyAccepted) {
      setErrorMsg('Debes aceptar la política de privacidad para enviar la solicitud.');
      return;
    }

    setIsSubmitting(true);

    // Configuración según el motivo especificado
    let subject = 'Contacto desde la web de NutriDiversa';
    let motivoTexto = 'Consulta general';
    let contentBody = mensaje.trim();

    if (motivo === 'ayudar') {
      subject = 'Quiero ayudar en NutriDiversa';
      motivoTexto = 'Quiero ayudar';
    } else if (motivo === 'socio') {
      subject = 'Solicitud de información para asociarse';
      motivoTexto = 'Quiero ser socio';
      contentBody = 'Solicitud de información sobre cómo asociarse a NutriDiversa.';
    } else if (motivo === 'colaboracion') {
      subject = 'Propuesta de colaboración o actividad';
      motivoTexto = 'Proponer una colaboración';
    }

    const apiKey = import.meta.env.VITE_WEB3FORMS_KEY || '';

    const payload = {
      access_key: apiKey,
      subject: subject,
      from_name: nombre.trim() ? nombre.trim() : 'Web NutriDiversa',
      replyto: emailTrimmed,
      email: emailTrimmed,
      motivo: motivoTexto,
      message: `Motivo: ${motivoTexto}\nNombre: ${nombre.trim() || 'No indicado'}\nCorreo: ${emailTrimmed}\n\nMensaje:\n${contentBody}`,
    };

    // Almacenamiento local para comprobación en vista previa
    try {
      localStorage.setItem('nutridiversa_contacto_ultimo_envio', JSON.stringify({
        ...payload,
        timestamp: new Date().toISOString(),
      }));
    } catch {}

    // Si no hay API key configurada (entorno de vista previa sin clave Web3Forms), se simula con éxito
    if (!apiKey) {
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitted(true);
      }, 400);
      return;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setIsSubmitting(false);
        setSubmitted(true);
      } else {
        setIsSubmitting(false);
        setErrorMsg(
          data.message ||
            'No se pudo enviar el mensaje en este momento. Puedes escribirnos directamente a info@nutridiversa.org.'
        );
      }
    } catch {
      setIsSubmitting(false);
      setErrorMsg(
        'Error de conexión. Tus datos se han conservado; puedes escribirnos directamente a info@nutridiversa.org.'
      );
    }
  };

  return (
    <div className="w-full flex flex-col justify-between py-5 sm:py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
      {/* Título único con línea divisoria fina */}
      <div className="border-b border-[#1D3532]/15 pb-4">
        <h1 className="text-[clamp(1.65rem,4vw,2.5rem)] font-bold text-[#1D3532] leading-tight">
          Contacto
        </h1>
      </div>

      {/* Contenedor en 2 columnas: izquierda estrecha (~35%), derecha ancha (~65%) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start flex-grow">
        {/* Columna Izquierda: Datos de contacto + Recuadro Participa y colabora */}
        <div className="lg:col-span-4 space-y-5">
          {/* 1. Tarjeta «Datos de contacto» */}
          <div className="bg-white rounded-2xl border border-[#1D3532]/20 p-5 sm:p-6 shadow-2xs space-y-4">
            <h2 className="text-lg font-bold text-[#1D3532]">
              Datos de contacto
            </h2>

            <div>
              <a
                href="mailto:info@nutridiversa.org"
                className="text-base sm:text-lg font-bold text-[#1D3532] hover:text-[#A94F1D] underline"
              >
                info@nutridiversa.org
              </a>
            </div>

            {/* Logotipo cuadrado centrado con proporciones originales */}
            <div className="pt-2 flex justify-center">
              <img
                src={INSTITUTIONAL_DATA.squareLogoUrl}
                alt="Logotipo oficial de la Asociación NutriDiversa"
                className="w-28 sm:w-32 h-auto object-contain select-none"
              />
            </div>
          </div>

          {/* 2. Recuadro «Participa y colabora» pulsable hacia /participa */}
          <a
            href="/participa"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/participa');
            }}
            className="block bg-white rounded-2xl border-2 border-[#A94F1D] p-5 shadow-2xs hover:bg-[#FFF9F3] transition-colors group focus:outline-none focus:ring-2 focus:ring-[#A94F1D]"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="text-lg font-bold text-[#1D3532] group-hover:text-[#A94F1D] transition-colors">
                Participa y colabora
              </span>
              <span className="text-2xl font-bold text-[#A94F1D] transition-transform group-hover:translate-x-1" aria-hidden="true">
                →
              </span>
            </div>
          </a>
        </div>

        {/* Columna Derecha: Tarjeta «Envíanos un mensaje» */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-[#1D3532]/20 p-5 sm:p-7 shadow-2xs">
          <div className="border-b border-[#1D3532]/10 pb-4 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1D3532]">
                Envíanos un mensaje
              </h2>
              {motivo !== 'general' && (
                <p className="text-xs sm:text-sm text-[#A94F1D] font-bold mt-0.5">
                  {motivo === 'ayudar' && 'Motivo: Quiero ayudar'}
                  {motivo === 'socio' && 'Motivo: Quiero ser socio'}
                  {motivo === 'colaboracion' && 'Motivo: Proponer una colaboración'}
                </p>
              )}
            </div>

            {motivo !== 'general' && (
              <button
                type="button"
                onClick={() => handleMotivoChange('general')}
                className="text-xs font-bold text-[#1D3532] hover:text-[#A94F1D] underline self-start sm:self-auto"
              >
                ← Volver al formulario general
              </button>
            )}
          </div>

          {submitted ? (
            <div className="py-8 bg-[#E5EEE4] p-6 rounded-2xl border border-[#1D3532]/20 text-[#1D3532] text-center space-y-3">
              <CheckCircle2 className="w-10 h-10 text-[#1D3532] mx-auto" />
              <h3 className="text-xl font-bold">
                {motivo === 'socio' ? 'Solicitud de información registrada' : 'Mensaje enviado correctamente'}
              </h3>
              <p className="text-sm text-[#20282E] max-w-lg mx-auto">
                {motivo === 'socio'
                  ? `Te enviaremos a ${email} la información sobre cómo asociarte.`
                  : `Hemos recibido tu mensaje con remitente ${email}. Nos pondremos en contacto contigo a la mayor brevedad.`}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setEmail('');
                  setMensaje('');
                  setNombre('');
                }}
                className="mt-4 px-5 py-2.5 bg-[#1D3532] text-white text-xs sm:text-sm font-bold rounded-xl hover:bg-[#A94F1D] transition-colors"
              >
                Enviar otro mensaje
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {errorMsg && (
                <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-800 text-xs sm:text-sm font-semibold">
                  {errorMsg}
                </div>
              )}

              {/* 1. Nombre (opcional) — oculto en motivo=socio, donde solo se solicita correo electrónico */}
              {motivo !== 'socio' && (
                <div>
                  <label htmlFor="contact-nombre-input" className="block text-xs font-bold text-[#1D3532] mb-1">
                    Nombre (opcional)
                  </label>
                  <input
                    id="contact-nombre-input"
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Tu nombre o alias"
                    className="w-full px-3.5 py-2 rounded-xl border border-[#1D3532]/30 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1D3532] bg-white"
                  />
                </div>
              )}

              {/* 2. Correo electrónico (obligatorio) */}
              <div>
                <label htmlFor="contact-email-input" className="block text-xs font-bold text-[#1D3532] mb-1">
                  Correo electrónico *
                </label>
                <input
                  id="contact-email-input"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder="ejemplo@correo.es"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#1D3532]/30 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1D3532] bg-white"
                />
              </div>

              {/* Campos dinámicos según motivo */}
              {motivo === 'socio' && (
                <div className="bg-[#E5EEE4] p-4 rounded-xl border border-[#1D3532]/20 text-xs sm:text-sm text-[#1D3532] space-y-1">
                  <p className="font-bold">Te enviaremos información sobre cómo asociarte.</p>
                  <p className="text-[#20282E]">
                    No es necesario que aportes más datos ahora. Te remitiremos por correo los estatutos,
                    las actividades de participación y las cuotas de la asociación.
                  </p>
                </div>
              )}

              {/* 3. Mensaje (obligatorio) */}
              {motivo !== 'socio' && (
                <div>
                  <label htmlFor="contact-msg-input" className="block text-xs font-bold text-[#1D3532] mb-1">
                    {motivo === 'ayudar'
                      ? '¿Cómo te gustaría ayudar? *'
                      : motivo === 'colaboracion'
                      ? '¿Qué colaboración propones? *'
                      : 'Mensaje *'}
                  </label>
                  <textarea
                    id="contact-msg-input"
                    required
                    rows={4}
                    maxLength={500}
                    value={mensaje}
                    onChange={(e) => {
                      setMensaje(e.target.value.slice(0, 500));
                      if (errorMsg) setErrorMsg(null);
                    }}
                    placeholder={
                      motivo === 'ayudar'
                        ? 'Cuéntanos en qué áreas o tareas te gustaría colaborar...'
                        : motivo === 'colaboracion'
                        ? 'Describe la entidad y la propuesta colaborativa o divulgativa...'
                        : 'Escribe aquí tu consulta o sugerencia...'
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-[#1D3532]/30 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#1D3532] bg-white resize-y"
                  />

                  {/* Contador debajo del mensaje, alineado a la derecha */}
                  <div className="flex justify-end text-[11px] font-semibold text-[#20282E]/70 mt-1">
                    <span>{mensaje.length}/500 caracteres</span>
                  </div>

                  {/* Aviso bajo el contador */}
                  <p className="text-[11px] text-[#A94F1D] leading-tight mt-1">
                    No incluyas diagnósticos, informes médicos ni datos que identifiquen a menores u otras personas.
                  </p>
                </div>
              )}

              {/* Enlace visible a Política de privacidad */}
              <div className="flex items-start gap-2 pt-1">
                <input
                  id="contact-privacy-checkbox"
                  type="checkbox"
                  required
                  checked={privacyAccepted}
                  onChange={(e) => {
                    setPrivacyAccepted(e.target.checked);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  className="w-4 h-4 mt-0.5 rounded border-[#1D3532]/30 text-[#1D3532] focus:ring-[#1D3532]"
                />
                <label htmlFor="contact-privacy-checkbox" className="text-xs text-[#20282E] leading-snug">
                  He leído y acepto la{' '}
                  <a
                    href="/privacidad"
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo('/privacidad');
                    }}
                    className="underline font-bold text-[#1D3532]"
                  >
                    Política de privacidad
                  </a>
                  . Los datos se emplean únicamente para atender esta solicitud.
                </label>
              </div>

              {/* Botón a la izquierda en verde oscuro */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center min-h-[46px] px-7 py-2.5 rounded-xl bg-[#1D3532] hover:bg-[#A94F1D] text-white font-bold text-sm transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-[#1D3532] disabled:opacity-50"
                >
                  {isSubmitting
                    ? 'Enviando...'
                    : motivo === 'socio'
                    ? 'Solicitar información'
                    : motivo === 'colaboracion'
                    ? 'Enviar propuesta'
                    : 'Enviar mensaje'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
