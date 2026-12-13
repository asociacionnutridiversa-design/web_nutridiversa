import React, { useState } from 'react';
import { Settings, X, CheckCircle2 } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import { BOARD_MEMBERS } from '../data/associationData';

export const Footer: React.FC = () => {
  const { activeRoute, navigateTo, announce } = useAccessibility();
  const [cookieModalOpen, setCookieModalOpen] = useState(false);
  const [showDetailedConfig, setShowDetailedConfig] = useState(false);
  const [analyticsConsent, setAnalyticsConsent] = useState(false); // SIEMPRE DESMARCADA POR DEFECTO
  const [cookieStatusMsg, setCookieStatusMsg] = useState<string | null>(null);

  const footerLinks: { label: string; href: string }[] = [
    { label: 'Biblioteca', href: '/biblioteca' },
    { label: 'Contacto', href: '/contacto' },
    { label: 'Transparencia', href: '/transparencia' },
    { label: 'Privacidad', href: '/privacidad' },
    { label: 'Accesibilidad', href: '/accesibilidad' },
    { label: 'Cookies', href: '/cookies' },
    { label: 'Aviso legal', href: '/aviso-legal' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    if (activeRoute === '/' && href.startsWith('/#')) {
      const targetId = href.slice(2);
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        try {
          window.history.pushState({}, '', href);
        } catch {}
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    navigateTo(href);
  };

  const handleAcceptCookies = () => {
    setAnalyticsConsent(true);
    setCookieStatusMsg(
      'Preferencias guardadas: has aceptado las cookies opcionales. Actualmente NutriDiversa solo emplea almacenamiento técnico local.'
    );
    announce('Preferencias de cookies guardadas.');
  };

  const handleRejectCookies = () => {
    setAnalyticsConsent(false);
    setCookieStatusMsg(
      'Preferencias guardadas: se han rechazado todas las cookies no necesarias. Solo se mantienen las preferencias técnicas esenciales.'
    );
    announce('Se han rechazado las cookies no necesarias.');
  };

  const handleSaveCustomConfig = () => {
    setCookieStatusMsg(
      analyticsConsent
        ? 'Configuración personalizada guardada con cookies analíticas activadas.'
        : 'Configuración personalizada guardada: solo almacenamiento técnico esencial activo.'
    );
    announce('Configuración personalizada de cookies guardada.');
  };

  return (
    <footer
      role="contentinfo"
      className="bg-[#1D3532] text-white border-t border-[#1D3532] mt-auto py-2.5 px-4 sm:px-6 lg:px-8 text-xs shrink-0"
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-white/90">
          <span className="font-bold text-white">NutriDiversa</span>
          <span>RNA nº 632919 · NIF G22670707</span>
          <span className="hidden md:inline">Sede: Alicante</span>
          <a href="mailto:info@nutridiversa.org" className="underline font-bold text-white hover:text-[#EAF5EF]">
            info@nutridiversa.org
          </a>
        </div>

        <nav aria-label="Enlaces legales y pie de página" className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {footerLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="text-white/80 hover:text-white underline hover:no-underline px-1 py-0.5"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={() => {
              setCookieModalOpen(true);
              setCookieStatusMsg(null);
            }}
            className="text-white/80 hover:text-white inline-flex items-center gap-1 px-1 py-0.5 ml-1"
          >
            <Settings className="w-3 h-3" />
            <span>Cookies</span>
          </button>
        </nav>
      </div>

      {/* Modal de Configuración de Cookies conforme a la Guía de la AEPD */}
      {cookieModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-config-title"
        >
          <div className="bg-white text-[#20282E] rounded-2xl border border-[#1D3532]/20 max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex items-start justify-between gap-4 border-b border-[#1D3532]/15 pb-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#A94F1D]">
                  CUMPLIMIENTO GUÍA AEPD · ART. 22.2 LSSI-CE
                </p>
                <h2
                  id="cookie-config-title"
                  className="text-xl sm:text-2xl font-bold text-[#1D3532]"
                >
                  Configuración de Cookies y Almacenamiento Local
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCookieModalOpen(false)}
                className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-lg text-[#20282E] hover:bg-[#F7F3EB]"
                aria-label="Cerrar panel de configuración de cookies"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-3 text-sm sm:text-base text-[#20282E] leading-relaxed">
              <p>
                Actualmente, <strong>www.nutridiversa.org</strong> utiliza únicamente almacenamiento
                local técnico estrictamente necesario para guardar tus preferencias de accesibilidad
                (tamaño de texto, modo de contraste y resumen sencillo) cuando las activas en{' '}
                <em>«Opciones de lectura»</em>.
              </p>
              <p>
                Conforme a la Guía de la Agencia Española de Protección de Datos (AEPD), dispones de
                los botones <strong>Aceptar</strong>, <strong>Rechazar</strong> y{' '}
                <strong>Configurar</strong> exactamente al mismo nivel visual y tamaño, sin casillas
                premarcadas:
              </p>
            </div>

            {showDetailedConfig && (
              <div className="bg-[#F7F3EB] rounded-xl border border-[#1D3532]/20 p-4 space-y-4">
                <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#1D3532]/15">
                  <div>
                    <p className="font-bold text-sm text-[#1D3532]">
                      1. Almacenamiento técnico de accesibilidad (Estrictamente necesario)
                    </p>
                    <p className="text-xs text-[#20282E]">
                      Guarda el tamaño de letra (<code>nutridiversa_font_size</code>), contraste (
                      <code>nutridiversa_contrast</code>) y resumen sencillo (
                      <code>nutridiversa_simple_summary</code>).
                    </p>
                  </div>
                  <span className="text-xs font-bold px-2.5 py-1 rounded bg-[#EAF5EF] text-[#1D3532] shrink-0">
                    Siempre activo
                  </span>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <label
                      htmlFor="cookie_analytics_toggle"
                      className="font-bold text-sm text-[#1D3532] block cursor-pointer"
                    >
                      2. Cookies analíticas o estadísticas opcionales (Actualmente no instaladas)
                    </label>
                    <p className="text-xs text-[#20282E]">
                      Desmarcadas por defecto. Si en el futuro se habilitan estadísticas agregadas,
                      solo se activarán con tu consentimiento explícito.
                    </p>
                  </div>
                  <input
                    id="cookie_analytics_toggle"
                    name="cookie_analytics_toggle"
                    type="checkbox"
                    checked={analyticsConsent}
                    onChange={(e) => setAnalyticsConsent(e.target.checked)}
                    className="mt-1 w-5 h-5 rounded border-[#1D3532]/30 text-[#1D3532] shrink-0"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={handleSaveCustomConfig}
                    className="min-h-[44px] px-4 py-2 rounded-lg bg-[#1D3532] text-white text-sm font-bold hover:bg-[#A94F1D]"
                  >
                    Guardar mi selección personalizada
                  </button>
                </div>
              </div>
            )}

            {cookieStatusMsg && (
              <div
                role="status"
                aria-live="polite"
                className="bg-[#EAF5EF] border border-[#1D3532]/30 rounded-xl p-4 text-sm font-bold text-[#1D3532] flex items-center gap-2.5"
              >
                <CheckCircle2 className="w-5 h-5 text-[#1D3532] shrink-0" aria-hidden="true" />
                <span>{cookieStatusMsg}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <button
                type="button"
                onClick={handleAcceptCookies}
                className="w-full min-h-[48px] px-4 py-3 rounded-xl border-2 border-[#1D3532] bg-[#1D3532] text-white font-bold text-base hover:bg-[#A94F1D] transition-colors"
              >
                Aceptar
              </button>

              <button
                type="button"
                onClick={handleRejectCookies}
                className="w-full min-h-[48px] px-4 py-3 rounded-xl border-2 border-[#1D3532] bg-[#1D3532] text-white font-bold text-base hover:bg-[#A94F1D] transition-colors"
              >
                Rechazar
              </button>

              <button
                type="button"
                onClick={() => setShowDetailedConfig((prev) => !prev)}
                aria-expanded={showDetailedConfig}
                className="w-full min-h-[48px] px-4 py-3 rounded-xl border-2 border-[#1D3532] bg-[#1D3532] text-white font-bold text-base hover:bg-[#A94F1D] transition-colors"
              >
                Configurar
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
