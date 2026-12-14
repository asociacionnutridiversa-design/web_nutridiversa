import React, { useState } from 'react';
import {
  BookOpen,
  ExternalLink,
  ShieldAlert,
  HelpCircle,
  Clock,
  ArrowRight,
  Info,
  CheckCircle2,
} from 'lucide-react';
import { useAccessibility } from '../../context/AccessibilityContext';
import { LIBRARY_CATEGORIES, LIBRARY_RESOURCES } from '../../data/associationData';

export const GuiasView: React.FC = () => {
  const { navigateTo } = useAccessibility();
  const [selectedCategory, setSelectedCategory] = useState<string>('todas');
  const [showTechnicalRef, setShowTechnicalRef] = useState<boolean>(false);

  // Filtramos la ficha 6 para familias por defecto en vista previa; se activa si el evaluador desea ver la referencia técnica interna
  const visibleResources = LIBRARY_RESOURCES.filter(
    (r) => !r.isInternalTechnicalRef || showTechnicalRef
  );

  const filteredResources =
    selectedCategory === 'todas'
      ? visibleResources
      : visibleResources.filter((r) => r.categoryId === selectedCategory);

  return (
    <div className="w-full h-full flex flex-col justify-between py-5 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-4">
      {/* Cabecera y filtros accesibles por teclado */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 border-b border-[#1D3532]/15 pb-3">
        <div className="space-y-1 max-w-2xl">
          <p className="uppercase tracking-[0.08em] text-xs font-bold text-[#A94F1D]">
            Biblioteca NutriDiversa · Vista Previa
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#1D3532] leading-tight">
            Diez fichas de referencia contrastadas
          </h1>
          <p className="text-xs sm:text-sm text-[#20282E] leading-relaxed">
            Publicaciones oficiales y rigurosas de referencia para familias, personas con discapacidad y profesionales.
          </p>
        </div>

        {/* 6 Categorías exactas navegables por teclado y móvil */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <nav
            aria-label="Filtro de categorías de la Biblioteca"
            className="flex items-center gap-1.5 overflow-x-auto py-1 max-w-full"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory('todas')}
              className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-colors focus:ring-2 focus:ring-[#1D3532] ${
                selectedCategory === 'todas'
                  ? 'bg-[#1D3532] text-white shadow-xs'
                  : 'bg-white border border-[#1D3532]/20 text-[#1D3532] hover:bg-[#EAF5EF]'
              }`}
            >
              Todas ({visibleResources.length})
            </button>
            {LIBRARY_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-colors focus:ring-2 focus:ring-[#1D3532] ${
                  selectedCategory === cat.id
                    ? 'bg-[#1D3532] text-white shadow-xs'
                    : 'bg-white border border-[#1D3532]/20 text-[#1D3532] hover:bg-[#EAF5EF]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setShowTechnicalRef((prev) => !prev)}
            className="text-[11px] font-bold text-[#A94F1D] hover:underline px-2 py-1 rounded bg-[#F7F3EB] border border-[#1D3532]/15 shrink-0 self-end sm:self-auto"
          >
            {showTechnicalRef ? 'Ocultar registro técnico CEADAC' : 'Mostrar referencia técnica interna (CEADAC)'}
          </button>
        </div>
      </div>

      {/* Cuadrícula desplazable con las 10 fichas + tarjeta final */}
      <div className="flex-grow overflow-y-auto pr-1 max-h-[62vh]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredResources.map((res) => (
            <article
              key={res.id}
              className={`bg-white rounded-2xl border p-4 sm:p-5 flex flex-col justify-between space-y-3 shadow-2xs transition-colors hover:border-[#D96820] ${
                res.pendingValidation
                  ? 'border-[#D96820]/50 bg-[#FFFDF9]'
                  : 'border-[#1D3532]/20'
              }`}
            >
              <div className="space-y-2.5">
                {/* Categoría y número de ficha */}
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#A94F1D] truncate">
                    {res.categoryName}
                  </span>
                  <span className="text-[11px] text-[#20282E]/70 shrink-0 font-medium bg-[#F7F3EB] px-2 py-0.5 rounded-md">
                    Ficha {res.id} de 10
                  </span>
                </div>

                {/* Título */}
                <h2 className="text-base sm:text-lg font-bold text-[#1D3532] leading-snug">
                  {res.id}. {res.title}
                </h2>

                {/* Para quién */}
                <p className="text-xs text-[#20282E] leading-relaxed">
                  <strong className="text-[#1D3532]">Para quién —</strong> {res.targetAudience}
                </p>

                {/* Resumen de NutriDiversa (visible antes de los enlaces) */}
                <div className="bg-[#F7F3EB]/70 rounded-xl p-3 border border-[#1D3532]/10 space-y-1">
                  <p className="text-xs font-bold text-[#1D3532]">Resumen de NutriDiversa:</p>
                  <p className="text-xs text-[#20282E] leading-relaxed">{res.summary}</p>
                </div>

                {/* Por dónde empezar */}
                <p className="text-xs text-[#20282E] leading-relaxed">
                  <strong className="text-[#1D3532]">Por dónde empezar —</strong> {res.whereToStart}
                </p>

                {/* Fuente y fecha de revisión */}
                <div className="text-[11px] text-[#20282E]/80 border-t border-[#1D3532]/10 pt-2 space-y-0.5">
                  <p>
                    <strong className="text-[#1D3532]">Fuente:</strong> {res.source}
                  </p>
                  {res.reviewDate && (
                    <p className="text-[10px] text-[#A94F1D] font-bold">
                      Revisión técnica comprobada: {res.reviewDate}
                    </p>
                  )}
                </div>

                {/* Aviso para la persona responsable de la web si está en validación */}
                {res.internalNote && (
                  <div className="bg-[#EAF5EF] border border-[#1D3532]/20 rounded-lg p-2.5 text-[11px] text-[#1D3532] flex items-start gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-[#D96820] shrink-0 mt-0.5" />
                    <div>
                      <strong className="block text-[#A94F1D]">En vista previa:</strong>
                      {res.internalNote}
                    </div>
                  </div>
                )}
              </div>

              {/* Enlaces de consulta a publicaciones originales */}
              <div className="pt-2 border-t border-[#1D3532]/10 space-y-2">
                {res.links.map((link, lIdx) => (
                  <a
                    key={lIdx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-between w-full min-h-[40px] px-3.5 py-2 rounded-xl text-xs font-bold transition-colors ${
                      link.isPrimary
                        ? 'bg-[#1D3532] hover:bg-[#A94F1D] text-white'
                        : 'border border-[#1D3532] bg-white text-[#1D3532] hover:bg-[#F7F3EB]'
                    }`}
                  >
                    <span className="truncate mr-1">{link.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </article>
          ))}

          {/* Tarjeta al final de la Biblioteca (después de la décima ficha) */}
          <article
            aria-labelledby="feedback-card-heading"
            className="bg-[#EAF5EF] rounded-2xl border-2 border-dashed border-[#1D3532]/30 p-5 flex flex-col justify-between space-y-4 shadow-sm"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-6 h-6 text-[#D96820] shrink-0" aria-hidden="true" />
                <h2 id="feedback-card-heading" className="text-lg font-bold text-[#1D3532] leading-snug">
                  ¿Sobre qué te gustaría saber más?
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#20282E] leading-relaxed">
                ¿Hay algún tema de alimentación o nutrición que te gustaría encontrar en la Biblioteca?
                Tus respuestas nos ayudarán a elegir los temas de las próximas fichas.
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigateTo('/participa')}
                className="w-full inline-flex items-center justify-center min-h-[44px] px-4 py-2.5 rounded-xl bg-[#A94F1D] hover:bg-[#1D3532] text-white font-bold text-xs sm:text-sm transition-colors shadow-xs focus:ring-2 focus:ring-[#1D3532]"
              >
                <span>Responder a tres preguntas</span>
                <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>
      </div>

      {/* Barra de pie con aviso de licencia e información */}
      <div className="bg-white rounded-xl border border-[#1D3532]/15 p-3 flex flex-wrap items-center justify-between gap-3 text-xs">
        <p className="text-[#20282E]">
          <strong className="text-[#1D3532]">Aviso de uso y licencias:</strong> Comprueba la licencia
          antes de reutilizar ilustraciones, tablas o fragmentos de los documentos enlazados.
        </p>
        <button
          type="button"
          onClick={() => navigateTo('/contacto')}
          className="font-bold text-[#A94F1D] hover:underline"
        >
          Proponer una ficha o recurso →
        </button>
      </div>
    </div>
  );
};
