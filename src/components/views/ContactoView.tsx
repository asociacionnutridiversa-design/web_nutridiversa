import React, { useState } from 'react';
import {
  Users,
  Building2,
  UserPlus,
  CheckCircle2,
  Info,
  Mail,
  MapPin,
} from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { ContactProfileTab } from '../../types';

export const ContactoView: React.FC = () => {
  const { contactProfile, setContactProfile, navigateTo, easyReading } = useAccessibility();

  // Formulario 1: Aviso del proyecto piloto (Familias)
  const [emailFamilia, setEmailFamilia] = useState('');
  const [checkFamilia, setCheckFamilia] = useState(false); // SIEMPRE DESMARCADA POR DEFECTO
  const [sentFamilia, setSentFamilia] = useState(false);

  // Formulario 2: Proponer una colaboración (Entidades y actividades educativas)
  const [emailEntidad, setEmailEntidad] = useState('');
  const [entidadNombre, setEntidadNombre] = useState('');
  const [mensajeEntidad, setMensajeEntidad] = useState('');
  const [checkEntidad, setCheckEntidad] = useState(false); // SIEMPRE DESMARCADA POR DEFECTO
  const [checkComunicacionesEntidad, setCheckComunicacionesEntidad] = useState(false); // OPCIONAL DESMARCADA
  const [sentEntidad, setSentEntidad] = useState(false);

  // Formulario 3: Asociarse
  const [nombreSocio, setNombreSocio] = useState('');
  const [emailSocio, setEmailSocio] = useState('');
  const [telefonoSocio, setTelefonoSocio] = useState('');
  const [tipoSolicitud, setTipoSolicitud] = useState(
    'Alta como Persona Asociada (Cuota promocional fundacional 2026: 10 €/año)'
  );
  const [checkSocio, setCheckSocio] = useState(false); // SIEMPRE DESMARCADA POR DEFECTO
  const [checkComunicacionesSocio, setCheckComunicacionesSocio] = useState(false); // OPCIONAL DESMARCADA
  const [sentSocio, setSentSocio] = useState(false);

  const handleTabSelect = (tab: ContactProfileTab) => {
    setContactProfile(tab);
    try {
      window.history.replaceState({}, '', `/contacto?perfil=${tab}`);
    } catch {}
  };

  const handlePrivacyLink = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigateTo('/privacidad');
  };

  return (
    <div className="w-full bg-white">
      {easyReading && (
        <section
          aria-label="Resumen sencillo de contacto"
          className="bg-[#EAF5EF] border-b border-[#1D3532]/20 py-5 px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-5xl mx-auto flex items-start gap-3">
            <Info className="w-6 h-6 text-[#1D3532] shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 text-[#20282E]">
              <p className="font-bold text-base text-[#1D3532]">
                Resumen sencillo de esta página:
              </p>
              <p className="text-base leading-relaxed max-w-[65ch]">
                Aquí tienes 3 formularios independientes en modo vista previa: uno para recibir
                aviso cuando se abra el proyecto piloto en Alicante, otro para proponer una
                colaboración educativa y otro para solicitar el alta como persona asociada. Por
                favor, no incluyas datos de salud ni datos de terceras personas.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Cabecera de Contacto */}
      <section className="bg-[#F7F3EB] border-b border-[#E6E2D8] py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <p className="uppercase tracking-[0.1em] text-xs sm:text-[0.85rem] font-bold text-[#A94F1D]">
            ATENCIÓN DIFERENCIADA POR PERFIL
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#1D3532] leading-[1.15]">
            Contacto para familias, entidades y personas asociadas
          </h1>
          <p className="text-base sm:text-[1.1rem] text-[#20282E] leading-[1.6] max-w-[65ch]">
            Selecciona el formulario que corresponde a tu perfil. También puedes escribirnos al
            correo general de la asociación.
          </p>

          <div className="flex flex-wrap items-center gap-6 pt-2 text-sm sm:text-base text-[#20282E]">
            <span className="inline-flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#1D3532]" aria-hidden="true" />
              <a
                href="mailto:info@nutridiversa.org"
                className="font-bold underline text-[#1D3532]"
              >
                info@nutridiversa.org
              </a>
            </span>
            <span className="inline-flex items-center gap-2 text-[#20282E]">
              <MapPin className="w-4 h-4 text-[#1D3532]" aria-hidden="true" />
              <span>Sede en Alicante</span>
            </span>
          </div>
        </div>
      </section>

      {/* Selector de 3 formularios independientes */}
      <section className="py-12 sm:py-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div
            role="tablist"
            aria-label="Seleccionar tipo de formulario de contacto"
            className="grid grid-cols-1 md:grid-cols-3 gap-3"
          >
            <button
              type="button"
              role="tab"
              id="tab-familia"
              aria-selected={contactProfile === 'familia'}
              aria-controls="panel-familia"
              onClick={() => handleTabSelect('familia')}
              className={`min-h-[56px] p-4 rounded-2xl border text-left flex items-center gap-3.5 transition-colors ${
                contactProfile === 'familia'
                  ? 'bg-[#1D3532] text-white border-[#1D3532] font-bold shadow-xs'
                  : 'bg-[#FFFDF8] text-[#20282E] border-[#E6E2D8] hover:bg-[#F7F3EB]'
              }`}
            >
              <Users
                className={`w-5 h-5 shrink-0 ${
                  contactProfile === 'familia' ? 'text-[#EAF5EF]' : 'text-[#1D3532]'
                }`}
                aria-hidden="true"
              />
              <div>
                <span className="block text-base font-bold">1. Familias</span>
                <span
                  className={`block text-xs ${
                    contactProfile === 'familia' ? 'text-white/90' : 'text-[#4A5560]'
                  }`}
                >
                  Aviso de apertura en Alicante
                </span>
              </div>
            </button>

            <button
              type="button"
              role="tab"
              id="tab-entidad"
              aria-selected={contactProfile === 'entidad'}
              aria-controls="panel-entidad"
              onClick={() => handleTabSelect('entidad')}
              className={`min-h-[56px] p-4 rounded-2xl border text-left flex items-center gap-3.5 transition-colors ${
                contactProfile === 'entidad'
                  ? 'bg-[#1D3532] text-white border-[#1D3532] font-bold shadow-xs'
                  : 'bg-[#FFFDF8] text-[#20282E] border-[#E6E2D8] hover:bg-[#F7F3EB]'
              }`}
            >
              <Building2
                className={`w-5 h-5 shrink-0 ${
                  contactProfile === 'entidad' ? 'text-[#EAF5EF]' : 'text-[#1D3532]'
                }`}
                aria-hidden="true"
              />
              <div>
                <span className="block text-base font-bold">2. Colaboración</span>
                <span
                  className={`block text-xs ${
                    contactProfile === 'entidad' ? 'text-white/90' : 'text-[#4A5560]'
                  }`}
                >
                  Proponer una colaboración
                </span>
              </div>
            </button>

            <button
              type="button"
              role="tab"
              id="tab-socio"
              aria-selected={contactProfile === 'socio'}
              aria-controls="panel-socio"
              onClick={() => handleTabSelect('socio')}
              className={`min-h-[56px] p-4 rounded-2xl border text-left flex items-center gap-3.5 transition-colors ${
                contactProfile === 'socio'
                  ? 'bg-[#1D3532] text-white border-[#1D3532] font-bold shadow-xs'
                  : 'bg-[#FFFDF8] text-[#20282E] border-[#E6E2D8] hover:bg-[#F7F3EB]'
              }`}
            >
              <UserPlus
                className={`w-5 h-5 shrink-0 ${
                  contactProfile === 'socio' ? 'text-[#EAF5EF]' : 'text-[#1D3532]'
                }`}
                aria-hidden="true"
              />
              <div>
                <span className="block text-base font-bold">3. Asociarse</span>
                <span
                  className={`block text-xs ${
                    contactProfile === 'socio' ? 'text-white/90' : 'text-[#4A5560]'
                  }`}
                >
                  Solicitud de alta como persona asociada
                </span>
              </div>
            </button>
          </div>

          {/* Tarjeta destacada de NutriDiversa te escucha en Participa con imagen local */}
          <div className="bg-[#EAF5EF] rounded-2xl border border-[#1D3532]/25 overflow-hidden shadow-xs grid grid-cols-1 md:grid-cols-12 items-stretch">
            <div className="md:col-span-5 min-h-[200px]">
              <img
                src="/images/escucha.webp"
                alt="Un grupo de madres y padres conversan en círculo en una sala luminosa de la asociación, mientras una profesional escucha y toma notas en una libreta"
                className="w-full h-full min-h-[200px] max-h-[300px] md:max-h-none object-cover"
              />
            </div>
            <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-2.5">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-white text-[#1D3532] border border-[#1D3532]/15">
                  Participación de familias
                </span>
                <h2 className="font-serif text-2xl font-bold text-[#1D3532]">
                  NutriDiversa te escucha
                </h2>
                <p className="text-base text-[#20282E] leading-relaxed">
                  ¿Qué dudas sobre alimentación aparecen en vuestro día a día? Queremos conocer qué
                  temas interesan a las familias para preparar recursos y actividades educativas.
                  Empezamos por la alimentación y el autismo.
                </p>
              </div>
              <div>
                <a
                  href="/nutridiversa-te-escucha"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/nutridiversa-te-escucha');
                  }}
                  className="inline-flex items-center justify-center w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-xl bg-[#A94F1D] hover:bg-[#1D3532] text-white font-bold text-base transition-colors"
                >
                  Ver la encuesta sobre alimentación y autismo
                </a>
              </div>
            </div>
          </div>

          {/* FORMULARIO 1: FAMILIAS (Mismo aviso de apertura que /proyecto) */}
          {contactProfile === 'familia' && (
            <div
              id="panel-familia"
              role="tabpanel"
              aria-labelledby="tab-familia"
              className="bg-white rounded-2xl border border-[#E6E2D8] p-6 sm:p-10 shadow-2xs space-y-6"
            >
              <div className="space-y-2 border-b border-[#E6E2D8] pb-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#A94F1D]">
                    FORMULARIO 1 · AVISO DEL PROYECTO PILOTO
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-[#EAF5EF] text-[#1D3532] border border-[#1D3532]/20">
                    En preparación
                  </span>
                </div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1D3532]">
                  Avísame cuando se abra la participación
                </h2>
                <p className="text-base text-[#20282E]">
                  Para madres, padres, tutores legales y personas cuidadoras de niños, niñas y
                  adolescentes autistas de <strong>6 a 17 años</strong> en la provincia de Alicante.
                </p>
              </div>

              {sentFamilia ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="bg-[#EAF5EF] border border-[#1D3532] rounded-xl p-6 text-[#1D3532] flex items-start gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-[#1D3532] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="font-bold text-base sm:text-lg leading-relaxed">
                      Hemos registrado tu solicitud de aviso sobre la apertura de la participación en
                      el proyecto piloto de Alicante.
                    </p>
                    <p className="text-xs sm:text-sm text-[#20282E]">
                      Simulación en modo vista previa: no se han almacenado ni enviado datos
                      personales reales.
                    </p>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!checkFamilia) return;
                    setSentFamilia(true);
                  }}
                  className="space-y-5"
                >
                  <div>
                    <label
                      htmlFor="id_email_adulto"
                      className="block text-sm font-bold text-[#20282E] mb-1.5"
                    >
                      Correo electrónico de la persona adulta{' '}
                      <span className="text-[#A94F1D]">*</span>
                    </label>
                    <input
                      id="id_email_adulto"
                      name="email_adulto"
                      type="email"
                      autoComplete="email"
                      required
                      value={emailFamilia}
                      onChange={(e) => setEmailFamilia(e.target.value)}
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[#1D3532]/25 bg-[#FFFDF8] text-[#20282E]"
                    />
                  </div>

                  {/* Casilla de consentimiento obligatoria (desmarcada por defecto) */}
                  <div className="flex items-start gap-3">
                    <input
                      id="id_check_familia"
                      name="acepta_privacidad_familia"
                      type="checkbox"
                      required
                      checked={checkFamilia}
                      onChange={(e) => setCheckFamilia(e.target.checked)}
                      className="mt-1 w-5 h-5 rounded border-[#1D3532]/30 text-[#1D3532] shrink-0"
                    />
                    <label
                      htmlFor="id_check_familia"
                      className="text-sm text-[#20282E] leading-relaxed cursor-pointer"
                    >
                      Usaremos tu correo para avisarte cuando se abra la participación en el
                      proyecto piloto de Alicante. Puedes consultar cómo tratamos tus datos en la{' '}
                      <a
                        href="/privacidad"
                        onClick={handlePrivacyLink}
                        className="underline font-bold text-[#1D3532]"
                      >
                        Política de privacidad
                      </a>
                      . <span className="text-[#A94F1D] font-bold">*</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-xl bg-[#A94F1D] hover:bg-[#1D3532] text-white font-bold text-base transition-colors"
                  >
                    Avísame cuando se abra la participación
                  </button>
                </form>
              )}
            </div>
          )}

          {/* FORMULARIO 2: PROPONER UNA COLABORACIÓN */}
          {contactProfile === 'entidad' && (
            <div
              id="panel-entidad"
              role="tabpanel"
              aria-labelledby="tab-entidad"
              className="bg-white rounded-2xl border border-[#E6E2D8] p-6 sm:p-10 shadow-2xs space-y-6"
            >
              <div className="space-y-2 border-b border-[#E6E2D8] pb-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#A94F1D]">
                  FORMULARIO 2 · COLABORACIÓN
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1D3532]">
                  Proponer una colaboración
                </h2>
                <p className="text-base text-[#20282E] leading-relaxed">
                  Si representas a una entidad o quieres proponer una actividad divulgativa o
                  educativa, puedes enviarnos tu propuesta. El envío no supone vinculación con
                  NutriDiversa.
                </p>
              </div>

              {sentEntidad ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="bg-[#EAF5EF] border border-[#1D3532] rounded-xl p-6 text-[#1D3532] flex items-start gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-[#1D3532] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="font-bold text-base sm:text-lg leading-relaxed">
                      Hemos registrado tu propuesta de colaboración para revisión por NutriDiversa.
                    </p>
                    <p className="text-xs sm:text-sm text-[#20282E]">
                      Simulación en modo vista previa: no se han almacenado ni enviado datos
                      personales reales.
                    </p>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!checkEntidad) return;
                    setSentEntidad(true);
                  }}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="id_email_entidad"
                        className="block text-sm font-bold text-[#20282E] mb-1.5"
                      >
                        Correo electrónico de contacto <span className="text-[#A94F1D]">*</span>
                      </label>
                      <input
                        id="id_email_entidad"
                        name="email_entidad"
                        type="email"
                        autoComplete="email"
                        required
                        value={emailEntidad}
                        onChange={(e) => setEmailEntidad(e.target.value)}
                        className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[#1D3532]/25 bg-[#FFFDF8] text-[#20282E]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="id_entidad_nombre"
                        className="block text-sm font-bold text-[#20282E] mb-1.5"
                      >
                        Entidad (si procede)
                      </label>
                      <input
                        id="id_entidad_nombre"
                        name="entidad_nombre"
                        type="text"
                        autoComplete="organization"
                        value={entidadNombre}
                        onChange={(e) => setEntidadNombre(e.target.value)}
                        className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[#1D3532]/25 bg-[#FFFDF8] text-[#20282E]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="id_mensaje_entidad"
                      className="block text-sm font-bold text-[#20282E] mb-1.5"
                    >
                      Descripción breve de la propuesta <span className="text-[#A94F1D]">*</span>
                    </label>
                    <textarea
                      id="id_mensaje_entidad"
                      name="mensaje_entidad"
                      rows={4}
                      required
                      value={mensajeEntidad}
                      onChange={(e) => setMensajeEntidad(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#1D3532]/25 bg-[#FFFDF8] text-[#20282E]"
                    />
                  </div>

                  <div className="bg-[#F7F3EB] border border-[#E6E2D8] border-l-4 border-l-[#D96820] rounded-xl p-4 text-sm text-[#20282E] leading-relaxed">
                    <strong>
                      Por favor, no incluyas datos de salud ni datos personales de terceras
                      personas, ni adjuntes archivos en este formulario.
                    </strong>
                  </div>

                  {/* Casilla de consentimiento obligatoria (desmarcada por defecto) */}
                  <div className="flex items-start gap-3">
                    <input
                      id="id_check_entidad"
                      name="acepta_privacidad_entidad"
                      type="checkbox"
                      required
                      checked={checkEntidad}
                      onChange={(e) => setCheckEntidad(e.target.checked)}
                      className="mt-1 w-5 h-5 rounded border-[#1D3532]/30 text-[#1D3532] shrink-0"
                    />
                    <label
                      htmlFor="id_check_entidad"
                      className="text-sm text-[#20282E] leading-relaxed cursor-pointer"
                    >
                      He leído y acepto la{' '}
                      <a
                        href="/privacidad"
                        onClick={handlePrivacyLink}
                        className="underline font-bold text-[#1D3532]"
                      >
                        Política de Privacidad
                      </a>{' '}
                      y consiento el tratamiento de mis datos para valorar mi propuesta.{' '}
                      <span className="text-[#A94F1D] font-bold">*</span>
                    </label>
                  </div>

                  {/* Casilla adicional separada y opcional (nunca premarcada) */}
                  <div className="flex items-start gap-3">
                    <input
                      id="id_comunicaciones_entidad"
                      name="comunicaciones_futuras_entidad"
                      type="checkbox"
                      checked={checkComunicacionesEntidad}
                      onChange={(e) => setCheckComunicacionesEntidad(e.target.checked)}
                      className="mt-1 w-5 h-5 rounded border-[#1D3532]/30 text-[#1D3532] shrink-0"
                    />
                    <label
                      htmlFor="id_comunicaciones_entidad"
                      className="text-sm text-[#20282E] leading-relaxed cursor-pointer"
                    >
                      Deseo recibir comunicaciones periódicas sobre futuras actividades y recursos
                      de NutriDiversa.
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-xl bg-[#1D3532] hover:bg-[#A94F1D] text-white font-bold text-base transition-colors"
                  >
                    Proponer una colaboración
                  </button>
                </form>
              )}
            </div>
          )}

          {/* FORMULARIO 3: ASOCIARSE */}
          {contactProfile === 'socio' && (
            <div
              id="panel-socio"
              role="tabpanel"
              aria-labelledby="tab-socio"
              className="bg-white rounded-2xl border border-[#E6E2D8] p-6 sm:p-10 shadow-2xs space-y-6"
            >
              <div className="space-y-2 border-b border-[#E6E2D8] pb-5">
                <span className="text-xs font-bold uppercase tracking-wider text-[#A94F1D]">
                  FORMULARIO 3 · ASOCIARSE
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1D3532]">
                  Solicitud de alta como Persona Asociada
                </h2>
                <p className="text-base text-[#20282E]">
                  Inicia el primer contacto para tramitar tu solicitud de admisión como persona
                  asociada de NutriDiversa.
                </p>
              </div>

              {sentSocio ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="bg-[#EAF5EF] border border-[#1D3532] rounded-xl p-6 text-[#1D3532] flex items-start gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-[#1D3532] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="font-bold text-base sm:text-lg leading-relaxed">
                      Hemos registrado tu solicitud de primer contacto para el alta como persona
                      asociada.
                    </p>
                    <p className="text-xs sm:text-sm text-[#20282E]">
                      Simulación en modo vista previa: no se han almacenado ni enviado datos
                      personales reales.
                    </p>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!checkSocio) return;
                    setSentSocio(true);
                  }}
                  className="space-y-5"
                >
                  <div>
                    <label
                      htmlFor="id_nombre_socio"
                      className="block text-sm font-bold text-[#20282E] mb-1.5"
                    >
                      Nombre y apellidos <span className="text-[#A94F1D]">*</span>
                    </label>
                    <input
                      id="id_nombre_socio"
                      name="nombre_socio"
                      type="text"
                      autoComplete="name"
                      required
                      value={nombreSocio}
                      onChange={(e) => setNombreSocio(e.target.value)}
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[#1D3532]/25 bg-[#FFFDF8] text-[#20282E]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="id_email_socio"
                        className="block text-sm font-bold text-[#20282E] mb-1.5"
                      >
                        Correo electrónico <span className="text-[#A94F1D]">*</span>
                      </label>
                      <input
                        id="id_email_socio"
                        name="email_socio"
                        type="email"
                        autoComplete="email"
                        required
                        value={emailSocio}
                        onChange={(e) => setEmailSocio(e.target.value)}
                        className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[#1D3532]/25 bg-[#FFFDF8] text-[#20282E]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="id_telefono_socio"
                        className="block text-sm font-bold text-[#20282E] mb-1.5"
                      >
                        Teléfono de contacto (opcional)
                      </label>
                      <input
                        id="id_telefono_socio"
                        name="telefono_socio"
                        type="tel"
                        autoComplete="tel"
                        value={telefonoSocio}
                        onChange={(e) => setTelefonoSocio(e.target.value)}
                        className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[#1D3532]/25 bg-[#FFFDF8] text-[#20282E]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="id_tipo_solicitud"
                      className="block text-sm font-bold text-[#20282E] mb-1.5"
                    >
                      Tipo de solicitud <span className="text-[#A94F1D]">*</span>
                    </label>
                    <select
                      id="id_tipo_solicitud"
                      name="tipo_solicitud"
                      required
                      value={tipoSolicitud}
                      onChange={(e) => setTipoSolicitud(e.target.value)}
                      className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[#1D3532]/25 bg-[#FFFDF8] text-[#20282E]"
                    >
                      <option value="Alta como Persona Asociada (Cuota promocional fundacional 2026: 10 €/año)">
                        Alta como Persona Asociada (Cuota promocional fundacional 2026: 10 €/año)
                      </option>
                    </select>
                  </div>

                  <div className="bg-[#F7F3EB] border border-[#E6E2D8] border-l-4 border-l-[#D96820] rounded-xl p-4 text-sm text-[#20282E] leading-relaxed">
                    <strong>
                      Por favor, no incluyas diagnósticos médicos, informes clínicos ni datos de
                      salud en este formulario.
                    </strong>
                  </div>

                  {/* Casilla de consentimiento obligatoria (desmarcada por defecto) */}
                  <div className="flex items-start gap-3">
                    <input
                      id="id_check_socio"
                      name="acepta_privacidad_socio"
                      type="checkbox"
                      required
                      checked={checkSocio}
                      onChange={(e) => setCheckSocio(e.target.checked)}
                      className="mt-1 w-5 h-5 rounded border-[#E6E2D8] text-[#1D3532] shrink-0"
                    />
                    <label
                      htmlFor="id_check_socio"
                      className="text-sm text-[#20282E] leading-relaxed cursor-pointer"
                    >
                      He leído y acepto la{' '}
                      <a
                        href="/privacidad"
                        onClick={handlePrivacyLink}
                        className="underline font-bold text-[#1D3532]"
                      >
                        Política de Privacidad
                      </a>{' '}
                      y consiento el tratamiento de mis datos para atender mi solicitud.{' '}
                      <span className="text-[#A94F1D] font-bold">*</span>
                    </label>
                  </div>

                  {/* Casilla adicional separada y opcional (nunca premarcada) */}
                  <div className="flex items-start gap-3">
                    <input
                      id="id_comunicaciones_socio"
                      name="comunicaciones_futuras_socio"
                      type="checkbox"
                      checked={checkComunicacionesSocio}
                      onChange={(e) => setCheckComunicacionesSocio(e.target.checked)}
                      className="mt-1 w-5 h-5 rounded border-[#E6E2D8] text-[#1D3532] shrink-0"
                    />
                    <label
                      htmlFor="id_comunicaciones_socio"
                      className="text-sm text-[#20282E] leading-relaxed cursor-pointer"
                    >
                      Deseo recibir comunicaciones informativas sobre futuras actividades y recursos
                      de NutriDiversa.
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto min-h-[48px] px-7 py-3 rounded-xl bg-[#A94F1D] hover:bg-[#1D3532] text-white font-bold text-base transition-colors"
                  >
                    Enviar solicitud de inscripción
                  </button>
                </form>
              )}
            </div>
          )}

          {/* Primera Capa Informativa de Protección de Datos (Visible junto a los formularios) */}
          <div className="bg-white rounded-2xl border border-[#E6E2D8] overflow-hidden shadow-2xs">
            <div className="bg-[#F7F3EB] px-6 py-4 border-b border-[#E6E2D8]">
              <h2 className="font-serif text-lg sm:text-xl font-bold text-[#1D3532]">
                Información Básica sobre Protección de Datos (Art. 13 RGPD)
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm sm:text-base">
                <thead className="sr-only">
                  <tr>
                    <th scope="col">Epígrafe</th>
                    <th scope="col">Información Básica sobre Protección de Datos (Art. 13 RGPD)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E6E2D8]">
                  <tr>
                    <th
                      scope="row"
                      className="py-4 px-6 font-bold text-[#1D3532] bg-[#FFFDF8] w-full sm:w-48 align-top block sm:table-cell"
                    >
                      Responsable
                    </th>
                    <td className="py-4 px-6 text-[#20282E] block sm:table-cell">
                      Asociación de Nutrición en la Discapacidad - NutriDiversa · NIF: G22670707 ·{' '}
                      <a
                        href="mailto:info@nutridiversa.org"
                        className="underline font-bold text-[#1D3532]"
                      >
                        info@nutridiversa.org
                      </a>
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="py-4 px-6 font-bold text-[#1D3532] bg-[#FFFDF8] align-top block sm:table-cell"
                    >
                      Finalidad
                    </th>
                    <td className="py-4 px-6 text-[#20282E] block sm:table-cell">
                      De forma diferenciada según el formulario utilizado: gestionar el aviso de
                      apertura del proyecto piloto en Alicante, atender consultas generales, valorar
                      propuestas de colaboración educativa, tramitar el primer contacto para el alta
                      asociativa y, únicamente si marcas la casilla opcional, remitir comunicaciones
                      periódicas sobre actividades y recursos de NutriDiversa.{' '}
                      <strong>No se recogen ni tratan datos de salud ni de terceras personas.</strong>
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="py-4 px-6 font-bold text-[#1D3532] bg-[#FFFDF8] align-top block sm:table-cell"
                    >
                      Base jurídica
                    </th>
                    <td className="py-4 px-6 text-[#20282E] block sm:table-cell">
                      Consentimiento de la persona interesada (art. 6.1.a RGPD) al marcar la casilla
                      correspondiente (aviso del piloto, consultas, colaboración y comunicaciones
                      periódicas) y, en el caso de solicitud de alta asociativa, aplicación de
                      medidas precontractuales o estatutarias (art. 6.1.b RGPD).
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="py-4 px-6 font-bold text-[#1D3532] bg-[#FFFDF8] align-top block sm:table-cell"
                    >
                      Plazo de conservación
                    </th>
                    <td className="py-4 px-6 text-[#20282E] block sm:table-cell">
                      Mientras se mantenga la relación informativa o asociativa y hasta que
                      solicites la supresión o revoques tu consentimiento, más los plazos legales de
                      prescripción aplicables.
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="py-4 px-6 font-bold text-[#1D3532] bg-[#FFFDF8] align-top block sm:table-cell"
                    >
                      Destinatarios
                    </th>
                    <td className="py-4 px-6 text-[#20282E] block sm:table-cell">
                      Sin cesión a terceros salvo obligación legal; encargados técnicos de
                      alojamiento y correo conforme al art. 28 RGPD.
                    </td>
                  </tr>
                  <tr>
                    <th
                      scope="row"
                      className="py-4 px-6 font-bold text-[#1D3532] bg-[#FFFDF8] align-top block sm:table-cell"
                    >
                      Derechos
                    </th>
                    <td className="py-4 px-6 text-[#20282E] block sm:table-cell">
                      Acceso, rectificación, supresión, oposición, portabilidad, limitación y
                      retirada del consentimiento en{' '}
                      <a
                        href="mailto:info@nutridiversa.org"
                        className="underline font-bold text-[#1D3532]"
                      >
                        info@nutridiversa.org
                      </a>
                      , más reclamación ante la AEPD (
                      <a
                        href="https://www.aepd.es"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-bold text-[#1D3532]"
                      >
                        www.aepd.es
                      </a>
                      ). Puedes consultar la información completa en nuestra{' '}
                      <a
                        href="/privacidad"
                        onClick={handlePrivacyLink}
                        className="underline font-bold text-[#1D3532]"
                      >
                        Política de Privacidad
                      </a>
                      .
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
