import React, { useState } from 'react';
import { ExternalLink, ShieldAlert, CheckCircle2, BookOpen, HelpCircle, ArrowRight } from 'lucide-react';
import { useAccessibility } from '../context/AccessibilityContext';
import { LIBRARY_CATEGORIES, LIBRARY_RESOURCES } from '../data/associationData';

export const BibliotecaSection: React.FC = () => {
  const { navigateTo } = useAccessibility();
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);

  const handleCategoryClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    categoryId: string,
    anchorId: string
  ) => {
    e.preventDefault();
    setActiveCategoryId((prev) => (prev === categoryId ? null : categoryId));
    const targetEl = document.getElementById(anchorId);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="biblioteca"
      aria-labelledby="biblioteca-heading"
      className="bg-[#EAF5EF] border-b border-[#D5E0DA] py-14 sm:py-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Cabecera de Biblioteca NutriDiversa */}
        <div className="max-w-4xl space-y-4">
          <p className="uppercase tracking-[0.08em] text-xs sm:text-sm font-bold text-[#A94F1D]">
            Biblioteca NutriDiversa
          </p>

          <h2
            id="biblioteca-heading"
            className="text-2xl sm:text-3xl lg:text-[2.35rem] font-bold text-[#1D3532] leading-[1.2]"
          >
            Recursos fiables para familias, personas con discapacidad y profesionales
          </h2>

          <p className="text-base sm:text-[1.1rem] text-[#20282E] leading-[1.6] max-w-[70ch]">
            Selección inicial de guías, informes y portales elaborados por organismos públicos o
            entidades estatales especializadas. Cada ficha identifica quién publica el recurso,
            para quién está dirigida y por dónde empezar a leer.
          </p>

          {/* Aviso de uso obligatorio */}
          <div className="bg-white rounded-2xl border border-[#1D3532]/25 border-l-4 border-l-[#D96820] p-5 flex items-start gap-3.5 shadow-2xs">
            <ShieldAlert className="w-6 h-6 text-[#D96820] shrink-0 mt-0.5" aria-hidden="true" />
            <p className="text-base text-[#20282E] leading-relaxed">
              Estos materiales ofrecen información general. No sustituyen una valoración sanitaria,
              nutricional o terapéutica individual. Comprueba la licencia antes de reutilizar
              ilustraciones, tablas o fragmentos del documento.
            </p>
          </div>
        </div>

        {/* Índice de botones de categoría */}
        <nav
          aria-label="Índice de categorías de la Biblioteca NutriDiversa"
          className="space-y-3"
        >
          <p className="text-sm font-bold text-[#1D3532]">
            Explorar por ámbito específico (6 categorías):
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            {LIBRARY_CATEGORIES.map((cat, index) => {
              const isSelected = activeCategoryId === cat.id;
              return (
                <a
                  key={cat.id}
                  href={`#${cat.anchorId}`}
                  onClick={(e) => handleCategoryClick(e, cat.id, cat.anchorId)}
                  aria-current={isSelected ? 'true' : undefined}
                  className={`inline-flex items-center gap-2 min-h-[44px] px-4 py-2.5 rounded-xl border text-sm sm:text-base font-bold transition-colors ${
                    isSelected
                      ? 'bg-[#1D3532] text-white border-[#1D3532] shadow-xs'
                      : 'bg-white text-[#1D3532] border-[#1D3532]/30 hover:bg-[#F7F3EB] hover:border-[#1D3532]'
                  }`}
                >
                  <span className="text-xs px-2 py-0.5 rounded-md bg-[#EAF5EF] text-[#1D3532] font-bold">
                    {index + 1}
                  </span>
                  <span>{cat.name}</span>
                </a>
              );
            })}
          </div>
        </nav>

        {/* Cuadrícula de las 10 fichas iniciales */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {LIBRARY_RESOURCES.map((item, idx) => {
            const isFirstOfCategory =
              LIBRARY_RESOURCES.findIndex((r) => r.categoryId === item.categoryId) === idx;
            const categoryObj = LIBRARY_CATEGORIES.find((c) => c.id === item.categoryId);
            const anchorId = isFirstOfCategory && categoryObj ? categoryObj.anchorId : undefined;
            const isHighlighted = activeCategoryId === item.categoryId;

            return (
              <article
                key={item.id}
                id={anchorId}
                className={`bg-white rounded-2xl border p-6 sm:p-7 shadow-sm flex flex-col justify-between space-y-5 scroll-mt-24 transition-colors ${
                  isHighlighted
                    ? 'border-2 border-[#A94F1D] ring-2 ring-[#A94F1D]/15'
                    : 'border-[#1D3532]/20'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-[#F7F3EB] text-[#1D3532] border border-[#1D3532]/15">
                      <BookOpen className="w-3.5 h-3.5 text-[#D96820]" aria-hidden="true" />
                      <span>{item.categoryName}</span>
                    </span>
                    <span className="text-xs font-bold text-[#1D3532]/70">
                      Ficha {item.id} de 10
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#1D3532] leading-snug">
                    {item.id}. {item.title}
                  </h3>

                  <p className="text-sm text-[#20282E] leading-relaxed">
                    <strong className="text-[#1D3532]">Para quién —</strong> {item.targetAudience}
                  </p>

                  {/* Resumen de NutriDiversa (visible antes de los enlaces) */}
                  <div className="bg-[#F7F3EB]/70 rounded-xl p-3.5 border border-[#1D3532]/10 space-y-1">
                    <p className="text-xs font-bold text-[#1D3532]">Resumen de NutriDiversa:</p>
                    <p className="text-sm text-[#20282E] leading-relaxed">{item.summary}</p>
                  </div>

                  <p className="text-sm text-[#20282E] leading-relaxed">
                    <strong className="text-[#1D3532]">Por dónde empezar —</strong> {item.whereToStart}
                  </p>

                  <div className="text-xs text-[#20282E]/80 border-t border-[#1D3532]/10 pt-2 space-y-0.5">
                    <p>
                      <strong className="text-[#1D3532]">Fuente:</strong> {item.source}
                    </p>
                    {item.reviewDate && (
                      <p className="text-[#A94F1D] font-bold">
                        Revisión técnica comprobada: {item.reviewDate}
                      </p>
                    )}
                  </div>

                  {item.internalNote && (
                    <div className="bg-[#EAF5EF] border border-[#1D3532]/20 rounded-xl p-3 text-xs text-[#1D3532] flex items-start gap-2">
                      <ShieldAlert className="w-4 h-4 text-[#D96820] shrink-0 mt-0.5" />
                      <div>
                        <strong className="block text-[#A94F1D]">En vista previa:</strong>
                        {item.internalNote}
                      </div>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-[#EAF5EF] space-y-3">
                  {item.links.map((link, lIdx) => (
                    <a
                      key={lIdx}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center justify-between w-full min-h-[44px] px-4 py-2.5 rounded-xl text-sm font-bold transition-colors ${
                        link.isPrimary
                          ? 'bg-[#1D3532] hover:bg-[#A94F1D] text-white'
                          : 'border border-[#1D3532] bg-white text-[#1D3532] hover:bg-[#F7F3EB]'
                      }`}
                    >
                      <span className="truncate mr-2">{link.label}</span>
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </article>
            );
          })}

          {/* Tarjeta al final de la Biblioteca */}
          <article
            aria-labelledby="feedback-card-heading-section"
            className="bg-white rounded-2xl border-2 border-dashed border-[#1D3532]/30 p-6 sm:p-7 shadow-sm flex flex-col justify-between space-y-5"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-6 h-6 text-[#D96820] shrink-0" aria-hidden="true" />
                <h3 id="feedback-card-heading-section" className="text-xl font-bold text-[#1D3532] leading-snug">
                  ¿Sobre qué te gustaría saber más?
                </h3>
              </div>
              <p className="text-base text-[#20282E] leading-relaxed">
                ¿Hay algún tema de alimentación o nutrición que te gustaría encontrar en la Biblioteca?
                Tus respuestas nos ayudarán a elegir los temas de las próximas fichas.
              </p>
            </div>

            <div className="pt-4 border-t border-[#EAF5EF]">
              <button
                type="button"
                onClick={() => navigateTo('/nutridiversa-te-escucha')}
                className="w-full inline-flex items-center justify-center min-h-[48px] px-6 py-3 rounded-xl bg-[#A94F1D] hover:bg-[#1D3532] text-white font-bold text-base transition-colors shadow-xs"
              >
                <span>Responder a tres preguntas sobre alimentación</span>
                <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
              </button>
            </div>
          </article>
        </div>

        {/* Cierre de la sección */}
        <div className="bg-white rounded-2xl border border-[#1D3532]/20 p-6 flex items-start gap-3.5 shadow-2xs">
          <CheckCircle2 className="w-6 h-6 text-[#1D3532] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-sm sm:text-base text-[#20282E] leading-relaxed">
            <strong className="font-bold text-[#1D3532]">
              Compromiso de actualización y calidad documental:{' '}
            </strong>
            NutriDiversa mantiene un compromiso de revisión periódica de todos los recursos
            enlazados en esta Biblioteca. Si detectas algún enlace inactivo o deseas proponer un material,
            puedes escribirnos a{' '}
            <a
              href="mailto:info@nutridiversa.org"
              className="underline font-bold text-[#1D3532]"
            >
              info@nutridiversa.org
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
};
