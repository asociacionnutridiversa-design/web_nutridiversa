import React, { useState, useRef } from 'react';
import { useAccessibility } from '../../context/AccessibilityContext';

interface QueHacemosCard {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const QueHacemosView: React.FC = () => {
  const { navigateTo } = useAccessibility();
  const [selectedTab, setSelectedTab] = useState<'lineas' | 'temas'>('lineas');

  const tab1Ref = useRef<HTMLButtonElement>(null);
  const tab2Ref = useRef<HTMLButtonElement>(null);

  // Textos exactos e imágenes aprobadas para la pestaña «4 líneas de actuación»
  const lineasCards: QueHacemosCard[] = [
    {
      id: 'informacion-accesible',
      title: 'Información accesible',
      description:
        'Explicamos temas de alimentación y nutrición con un lenguaje claro y sencillo. Cuando necesitamos usar un término técnico, explicamos qué significa.',
      image: '/images/que-hacemos/informacion-accesible.jpeg',
      imageAlt: 'Guía ilustrada abierta sobre una mesa junto a una manzana roja y un vaso de agua',
    },
    {
      id: 'escucha-participacion',
      title: 'Escucha y participación',
      description:
        'Queremos escuchar a las personas con discapacidad o con necesidades de apoyo, a sus familias y a quienes las acompañan. Sus experiencias nos ayudarán a decidir qué temas abordar.',
      image: '/images/que-hacemos/escucha-participacion.jpeg',
      imageAlt: 'Cuaderno abierto en primer plano con personas conversando de espaldas al fondo',
    },
    {
      id: 'nutricion-inclusiva',
      title: 'Nutrición inclusiva',
      description:
        'Preparamos actividades para compartir información sobre alimentación y nutrición, teniendo en cuenta las distintas capacidades y necesidades de quienes participan.',
      image: '/images/que-hacemos/nutricion-inclusiva.jpeg',
      imageAlt: 'Tabla de cocina verde con verduras cortadas, pelador de agarre ancho y receta visual',
    },
    {
      id: 'colaboracion-entidades',
      title: 'Colaboración con entidades',
      description:
        'Queremos colaborar con otras asociaciones, centros educativos y profesionales para llegar a más familias que necesiten estos recursos.',
      image: '/images/que-hacemos/colaboracion-entidades.jpeg',
      imageAlt:
        'Ilustración esquemática en red con un plato y cubiertos conectados a asociaciones, centros educativos y profesionales',
    },
  ];

  // Textos exactos e imágenes aprobadas para la pestaña «Temas y colectivos»
  const temasCards: QueHacemosCard[] = [
    {
      id: 'discapacidad-intelectual-desarrollo',
      title: 'Discapacidad intelectual y del desarrollo',
      description:
        'Información y ejemplos prácticos para elegir qué comer, hacer la compra y preparar comidas sencillas, con los apoyos que cada persona necesite.',
      image: '/images/que-hacemos/discapacidad-intelectual.jpeg',
      imageAlt: 'Lista visual de la compra en soporte de mesa junto a una cesta con frutas y verduras',
    },
    {
      id: 'autismo',
      title: 'Autismo',
      description:
        'Información específica sobre la variedad de alimentos, las preferencias sensoriales y las rutinas en las comidas.',
      image: '/images/que-hacemos/autismo.jpeg',
      imageAlt:
        'Alimentos separados en cuencos individuales junto a una hoja titulada Rutina de la comida con pictogramas',
    },
    {
      id: 'discapacidad-fisica-neurologica-sensorial',
      title: 'Discapacidad física, neurológica y sensorial',
      description:
        'Información sobre las diferentes texturas y consistencias de los alimentos. Recursos sobre apoyos que pueden facilitar las comidas, como utensilios adaptados o ayudas visuales.',
      image: '/images/que-hacemos/discapacidad-fisica.jpeg',
      imageAlt:
        'Plato con reborde adaptado, alimentos blandos, cubiertos de mango grueso y vaso con doble asa sobre mantel verde',
    },
    {
      id: 'enfermedades-raras-dependencia',
      title: 'Enfermedades raras y situaciones de dependencia',
      description:
        'Fuentes fiables para consultar información sobre alimentación según la enfermedad. Recursos para organizar las comidas en casa y tener en cuenta los gustos y el apetito de la persona.',
      image: '/images/que-hacemos/enfermedades-raras.jpeg',
      imageAlt: 'Bandeja con comidas presentadas junto a tarjetas visuales de menú sobre la mesa',
    },
  ];

  // Manejador de teclado para navegación accesible con flechas izquierda / derecha
  const handleKeyDown = (e: React.KeyboardEvent, currentTab: 'lineas' | 'temas') => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      if (currentTab === 'lineas') {
        setSelectedTab('temas');
        tab2Ref.current?.focus();
      } else {
        setSelectedTab('lineas');
        tab1Ref.current?.focus();
      }
    }
  };

  return (
    <div className="w-full flex flex-col justify-between pt-6 lg:pt-10 pb-6 sm:pb-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-6">
      {/* 1. Encabezado e introducción: un solo encabezado */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#1D3532]/15 pb-5">
        <div className="space-y-2 max-w-2xl text-left">
          <h1 className="text-[clamp(1.65rem,4vw,2.5rem)] font-bold text-[#1D3532] leading-tight">
            Qué hacemos
          </h1>
          <p className="text-base text-[#20282E] leading-relaxed max-w-[65ch]">
            Nuestro objetivo es que la información y los recursos sobre alimentación y nutrición sean
            fáciles de entender y útiles en tu día a día.
          </p>
        </div>

        {/* Selector de pestañas internas con navegación por teclado accesible (full width en móvil) */}
        <div
          className="flex items-center gap-2 bg-[#EAF5EF] p-1.5 rounded-xl border border-[#1D3532]/15 w-full sm:w-auto shrink-0"
          role="tablist"
          aria-label="Pestañas de Qué hacemos"
        >
          <button
            ref={tab1Ref}
            id="tab-lineas"
            type="button"
            role="tab"
            aria-selected={selectedTab === 'lineas'}
            aria-controls="panel-lineas"
            tabIndex={selectedTab === 'lineas' ? 0 : -1}
            onClick={() => setSelectedTab('lineas')}
            onKeyDown={(e) => handleKeyDown(e, 'lineas')}
            className={`flex-1 sm:flex-initial min-h-[44px] px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all focus:outline-none focus:ring-2 focus:ring-[#1D3532] text-center ${
              selectedTab === 'lineas'
                ? 'bg-[#1D3532] text-white shadow-xs'
                : 'text-[#1D3532] hover:bg-white/60'
            }`}
          >
            4 líneas de actuación
          </button>
          <button
            ref={tab2Ref}
            id="tab-temas"
            type="button"
            role="tab"
            aria-selected={selectedTab === 'temas'}
            aria-controls="panel-temas"
            tabIndex={selectedTab === 'temas' ? 0 : -1}
            onClick={() => setSelectedTab('temas')}
            onKeyDown={(e) => handleKeyDown(e, 'temas')}
            className={`flex-1 sm:flex-initial min-h-[44px] px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-all focus:outline-none focus:ring-2 focus:ring-[#1D3532] text-center ${
              selectedTab === 'temas'
                ? 'bg-[#1D3532] text-white shadow-xs'
                : 'text-[#1D3532] hover:bg-white/60'
            }`}
          >
            Temas y colectivos
          </button>
        </div>
      </div>

      {/* Contenido en cuadrícula de 4 tarjetas: 4 en escritorio, 2 en tablet, 1 en móvil */}
      <div className="flex-grow flex items-stretch">
        {selectedTab === 'lineas' ? (
          <div
            id="panel-lineas"
            role="tabpanel"
            aria-labelledby="tab-lineas"
            className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {lineasCards.map((line) => (
              <article
                key={line.id}
                className="bg-[#FFFFFF] rounded-[12px] border border-[#E2E5DF] overflow-hidden flex flex-col shadow-2xs hover:border-[#D96820] transition-colors"
              >
                <div className="w-full aspect-[4/3] overflow-hidden bg-[#F7F3EB] border-b border-[#E2E5DF] shrink-0">
                  <img
                    src={line.image}
                    alt={line.imageAlt}
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 sm:p-6 space-y-2.5 flex-grow flex flex-col">
                  <h2 className="text-base sm:text-lg font-bold text-[#1D3532] leading-snug">
                    {line.title}
                  </h2>
                  <p className="text-sm text-[#20282E] leading-relaxed">
                    {line.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div
            id="panel-temas"
            role="tabpanel"
            aria-labelledby="tab-temas"
            className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
          >
            {temasCards.map((tema) => (
              <article
                key={tema.id}
                className="bg-[#FFFFFF] rounded-[12px] border border-[#E2E5DF] overflow-hidden flex flex-col shadow-2xs hover:border-[#1D3532] transition-colors"
              >
                <div className="w-full aspect-[4/3] overflow-hidden bg-[#F7F3EB] border-b border-[#E2E5DF] shrink-0">
                  <img
                    src={tema.image}
                    alt={tema.imageAlt}
                    className="w-full h-full object-cover object-center"
                    loading="lazy"
                  />
                </div>
                <div className="p-5 sm:p-6 space-y-2.5 flex-grow flex flex-col">
                  <h2 className="text-base sm:text-lg font-bold text-[#1D3532] leading-snug">
                    {tema.title}
                  </h2>
                  <p className="text-sm text-[#20282E] leading-relaxed">
                    {tema.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* 4. Enlaces y pie rápido */}
      <div className="pt-3 border-t border-[#1D3532]/15 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
        <p className="text-[#20282E]">
          Asociación sin ánimo de lucro inscrita en el Registro Nacional de Asociaciones (RNA nº 632919).
        </p>
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => navigateTo('/proyecto')}
            className="min-h-[44px] inline-flex items-center font-bold text-[#A94F1D] hover:underline focus:outline-none focus:ring-2 focus:ring-[#A94F1D] rounded px-1"
          >
            Ver proyecto piloto →
          </button>
          <button
            type="button"
            onClick={() => navigateTo('/nutridiversa-te-escucha')}
            className="min-h-[44px] inline-flex items-center font-bold text-[#1D3532] hover:underline focus:outline-none focus:ring-2 focus:ring-[#1D3532] rounded px-1"
          >
            NutriDiversa te escucha →
          </button>
        </div>
      </div>
    </div>
  );
};
