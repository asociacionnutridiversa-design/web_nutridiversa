import React, { useState } from 'react';
import { Mail, MapPin, Users, Building2, UserPlus, CheckCircle2 } from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { ContactProfileTab } from '../../types';

export const ContactoView: React.FC = () => {
  const { navigateTo } = useAccessibility();
  const [profile, setProfile] = useState<ContactProfileTab>('familia');

  // Estados de formularios
  const [email, setEmail] = useState('');
  const [nombre, setNombre] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!privacyAccepted) return;
    setSubmitted(true);
  };

  return (
    <div className="w-full h-full flex flex-col justify-between py-6 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-4">
      {/* Cabecera */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1D3532]/15 pb-4">
        <div className="space-y-1.5 max-w-3xl">
          <p className="uppercase tracking-[0.08em] text-xs font-bold text-[#A94F1D]">
            Contacto institucional y participación
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1D3532] leading-tight">
            Canales de comunicación directa
          </h1>
          <p className="text-xs sm:text-sm text-[#20282E] leading-relaxed">
            Selecciona tu perfil para remitirnos tu consulta o propuesta colaborativa.
          </p>
        </div>

        {/* Pestañas de perfiles */}
        <div className="flex items-center gap-1.5 bg-[#EAF5EF] p-1.5 rounded-xl border border-[#1D3532]/15 shrink-0" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={profile === 'familia'}
            onClick={() => { setProfile('familia'); setSubmitted(false); }}
            className={`px-3 py-2 rounded-lg text-xs font-bold transition-all ${
              profile === 'familia' ? 'bg-[#1D3532] text-white shadow-xs' : 'text-[#1D3532] hover:bg-white/60'
            }`}
          >
            Familias
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={profile === 'entidad'}
            onClick={() => { setProfile('entidad'); setSubmitted(false); }}
            className={`px-3 py-2 rounded-lg text-xs font-bold transition-all ${
              profile === 'entidad' ? 'bg-[#1D3532] text-white shadow-xs' : 'text-[#1D3532] hover:bg-white/60'
            }`}
          >
            Entidades / Profesionales
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={profile === 'socio'}
            onClick={() => { setProfile('socio'); setSubmitted(false); }}
            className={`px-3 py-2 rounded-lg text-xs font-bold transition-all ${
              profile === 'socio' ? 'bg-[#1D3532] text-white shadow-xs' : 'text-[#1D3532] hover:bg-white/60'
            }`}
          >
            Asociarse
          </button>
        </div>
      </div>

      {/* Formulario y Datos de contacto */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch flex-grow">
        {/* Columna Izquierda: Datos institucionales */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#1D3532]/20 p-5 flex flex-col justify-between shadow-2xs">
          <div className="space-y-4">
            <h2 className="text-base sm:text-lg font-bold text-[#1D3532]">
              Datos de contacto oficial
            </h2>

            <div className="space-y-3 text-xs sm:text-sm text-[#20282E]">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#D96820] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#1D3532]">Correo electrónico general</p>
                  <a href="mailto:info@nutridiversa.org" className="text-[#A94F1D] underline font-semibold">
                    info@nutridiversa.org
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#D96820] shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-[#1D3532]">Sede social</p>
                  <p>Alicante (España) · Registro Nacional de Asociaciones nº 632919</p>
                </div>
              </div>
            </div>

            <div className="bg-[#F7F3EB] p-3 rounded-xl border border-[#1D3532]/15 text-xs text-[#20282E] space-y-1">
              <p className="font-bold text-[#1D3532]">Aviso de confidencialidad:</p>
              <p>
                No envíes datos médicos, informes clínicos ni información de terceras personas sin su consentimiento.
              </p>
            </div>
          </div>

          <div className="pt-3 border-t border-[#1D3532]/10 text-[11px] text-[#20282E]/80">
            NIF G22670707 · Entidad estatal sin ánimo de lucro
          </div>
        </div>

        {/* Columna Derecha: Formulario dinámico por perfil */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#1D3532]/20 border-t-4 border-t-[#D96820] p-5 flex flex-col justify-between shadow-2xs">
          {submitted ? (
            <div className="my-auto bg-[#EAF5EF] p-5 rounded-xl border border-[#1D3532]/20 text-[#1D3532] space-y-2 text-sm text-center">
              <CheckCircle2 className="w-8 h-8 text-[#1D3532] mx-auto" />
              <p className="font-bold text-base">Mensaje registrado en modo vista previa</p>
              <p className="text-xs text-[#20282E]">
                En un entorno de producción, este formulario enviaría la notificación a info@nutridiversa.org.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-3 px-4 py-2 bg-[#1D3532] text-white text-xs font-bold rounded-lg"
              >
                Enviar otro mensaje
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <h2 className="text-base font-bold text-[#1D3532]">
                {profile === 'familia' && 'Consulta o aviso de participación para familias'}
                {profile === 'entidad' && 'Propuesta de colaboración institucional o educativa'}
                {profile === 'socio' && 'Solicitud de alta como persona asociada'}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold text-[#1D3532] mb-1">
                    Nombre o entidad *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Tu nombre o entidad"
                    className="w-full px-3 py-1.5 rounded-xl border border-[#1D3532]/30 text-xs focus:ring-2 focus:ring-[#1D3532]"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-bold text-[#1D3532] mb-1">
                    Correo electrónico *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ejemplo@correo.es"
                    className="w-full px-3 py-1.5 rounded-xl border border-[#1D3532]/30 text-xs focus:ring-2 focus:ring-[#1D3532]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-msg" className="block text-xs font-bold text-[#1D3532] mb-1">
                  Mensaje o propuesta *
                </label>
                <textarea
                  id="contact-msg"
                  required
                  rows={3}
                  value={mensaje}
                  onChange={(e) => setMensaje(e.target.value)}
                  placeholder="Escribe aquí tu consulta o propuesta (sin datos clínicos o de salud)"
                  className="w-full px-3 py-1.5 rounded-xl border border-[#1D3532]/30 text-xs focus:ring-2 focus:ring-[#1D3532]"
                />
              </div>

              <div className="flex items-start gap-2 pt-1">
                <input
                  id="contact-privacy"
                  type="checkbox"
                  required
                  checked={privacyAccepted}
                  onChange={(e) => setPrivacyAccepted(e.target.checked)}
                  className="w-4 h-4 mt-0.5 rounded border-[#1D3532]/30 text-[#1D3532] focus:ring-[#1D3532]"
                />
                <label htmlFor="contact-privacy" className="text-[11px] text-[#20282E] leading-tight">
                  Acepto la{' '}
                  <button
                    type="button"
                    onClick={() => navigateTo('/privacidad')}
                    className="underline font-bold text-[#1D3532]"
                  >
                    política de privacidad
                  </button>
                  . Los datos se emplean únicamente para atender la solicitud.
                </label>
              </div>

              <button
                type="submit"
                disabled={!privacyAccepted || !email || !nombre}
                className="w-full min-h-[42px] py-2 px-4 rounded-xl bg-[#A94F1D] hover:bg-[#1D3532] text-white font-bold text-xs sm:text-sm transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Enviar mensaje
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
