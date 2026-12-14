import {
  BoardMember,
  OfficialDocument,
  GuideArticle,
  UpcomingGuide,
  GuideResource,
  Article,
  LibraryCategory,
  LibraryResourceCard,
} from '../types';

export const INSTITUTIONAL_DATA = {
  name: 'Asociación de Nutrición en la Discapacidad (NutriDiversa)',
  shortName: 'NutriDiversa',
  fullBrandTitle: 'NutriDiversa — Asociación de Nutrición en la Discapacidad',
  subtitle: '— Asociación de Nutrición en la Discapacidad —',
  abbreviation: 'NutriDiversa',
  acronym: 'ND',
  nif: 'G22670707',
  motto: 'Alimentación y nutrición accesibles para personas con discapacidad y sus familias',
  secondaryMotto: 'Una alimentación más comprensible y accesible para cada familia',
  nature:
    'Asociación sin ánimo de lucro de ámbito estatal, acogida a la Ley Orgánica 1/2002, de 22 de marzo, reguladora del Derecho de Asociación.',
  year: '22 de noviembre de 2026',
  logoUrl: '/assets/aistudio/logo_horiz_tran_sin_c690c1cd.png',
  squareLogoUrl: '/assets/aistudio/Logotipo_nutridiversa_cuadrado-removebg-preview_123d2a34.png',
  heroDiagramUrl: '/assets/aistudio/image_5dfe48e5.png',
  nationalRegistry: {
    number: '632919',
    section: 'Sección 1',
    group: 'Grupo 1',
    entity: 'Registro Nacional de Asociaciones del Ministerio del Interior',
    activityCode: 'Promoción de la Salud y Nutrición Inclusiva',
    territorialScope: 'Estatal',
    cifCode: 'G22670707',
  },
  headquarters: {
    address: 'Sede en Alicante',
    city: 'Alicante',
    province: 'Alicante',
    country: 'España',
    display: 'Sede en Alicante',
  },
  contact: {
    email: 'info@nutridiversa.org',
    infoEmail: 'info@nutridiversa.org',
    sioEmail: 'info@nutridiversa.org',
    transparenciaEmail: 'info@nutridiversa.org',
    website: 'www.nutridiversa.org',
    websiteUrl: 'https://www.nutridiversa.org',
  },
  mission:
    'Contribuir a mejorar la alimentación, la nutrición y la salud de las personas con discapacidad, las personas autistas, las afectadas por enfermedades raras y las que se encuentran en situación de dependencia, mediante iniciativas basadas en la evidencia científica y orientadas por un enfoque de nutrición inclusiva, teniendo en cuenta también el bienestar de sus familias y personas cuidadoras.',
  vision:
    'Conseguir que la alimentación y la nutrición inclusivas formen parte habitual de la promoción de la salud en el ámbito de la discapacidad, el autismo, las enfermedades raras y las situaciones de dependencia, facilitando el acceso a una alimentación adecuada en condiciones de igualdad y con los apoyos necesarios.',
  natureAndLimits:
    'Proyecto exclusivamente educativo y comunitario en fase de preparación. No ofrece diagnósticos médicos, dietas personalizadas ni tratamientos clínicos.',
  fiscalNote:
    'NutriDiversa es una asociación sin ánimo de lucro de ámbito estatal inscrita en el Registro Nacional de Asociaciones (nº 632919), acogida a la Ley Orgánica 1/2002, de 22 de marzo, reguladora del Derecho de Asociación. Emitimos el correspondiente justificante oficial de las cuotas o aportaciones recibidas.',
  statutes: {
    art5_6:
      'Educación alimentaria accesible e iniciativas comunitarias para personas con discapacidad, autismo, enfermedades raras y situaciones de dependencia.',
    art8:
      'Carácter exclusivamente educativo, informativo y divulgativo. Exclusión expresa de diagnóstico médico, consejo facultativo o tratamiento clínico.',
    art40:
      'Transparencia institucional, gratuidad de los cargos de la Junta Directiva y rendición anual de cuentas ante la Asamblea General.',
    art42:
      'Cumplimiento de los artículos 6, 9 y 13 del RGPD y de la Ley Orgánica 3/2018 (LOPDGDD), aplicando el principio de minimización y no recogida de datos de salud en formularios públicos.',
  },
};

/**
 * Composición Literal de la Junta Directiva (PROHIBIDO ALTERAR)
 */
export const BOARD_MEMBERS: BoardMember[] = [
  {
    id: 'presidencia',
    role: 'Presidenta',
    shortRole: 'Presidencia',
    name: 'Inmaculada Checa Lorente',
    duty: 'Representa a NutriDiversa y preside la Junta Directiva y la Asamblea General.',
    education:
      'Graduada en Nutrición Humana y Dietética y licenciada en Derecho. Máster Universitario en Condicionantes Genéticos, Nutricionales y Ambientales del Crecimiento y Desarrollo (NUTRENVIGEN G+D Factors).',
    bio: 'Desempeña la Presidencia de la Asociación de Nutrición en la Discapacidad (NutriDiversa) de forma gratuita y sin remuneración.',
    easyReadingBio: 'Representa a NutriDiversa y preside la Junta Directiva y la Asamblea General.',
  },
  {
    id: 'secretaria',
    role: 'Secretaria',
    shortRole: 'Secretaría',
    name: 'Silvia Andrea Costa Méndez',
    duty: 'Se ocupa de la documentación de la asociación y prepara las actas, certificaciones y convocatorias.',
    education: 'Técnico Superior en Educación Infantil.',
    bio: 'Desempeña la Secretaría de la Junta Directiva de forma gratuita y sin remuneración.',
    easyReadingBio: 'Se ocupa de la documentación de la asociación y prepara las actas, certificaciones y convocatorias.',
  },
  {
    id: 'tesoreria',
    role: 'Tesorero',
    shortRole: 'Tesorería',
    name: 'César Hernández Moreno',
    duty: 'Prepara el presupuesto y las cuentas de NutriDiversa y supervisa su contabilidad.',
    bio: 'Desempeña la Tesorería de la Junta Directiva de forma gratuita y sin remuneración.',
    easyReadingBio: 'Prepara el presupuesto y las cuentas de NutriDiversa y supervisa su contabilidad.',
  },
  {
    id: 'vocalia-podcast',
    role: 'Vocal y creadora de contenidos divulgativos para el pódcast',
    shortRole: 'Vocalía',
    name: 'Almudena Gómez de Cadiñanos Sastre',
    duty: 'Prepara el pódcast de NutriDiversa, que abordará preguntas cotidianas de las familias sobre alimentación inclusiva.',
    education:
      'Graduada en Nutrición Humana y Dietética. Máster en Nutrición, Medicina y Salud Hormonal en la Mujer.',
    bio: 'Desempeña la Vocalía de la Junta Directiva de forma gratuita y sin remuneración.',
    easyReadingBio: 'Prepara el pódcast de NutriDiversa, que abordará preguntas cotidianas de las familias sobre alimentación inclusiva.',
  },
  {
    id: 'vocalia-redes',
    role: 'Vocal y creadora de contenidos divulgativos para redes sociales',
    shortRole: 'Vocalía',
    name: 'Victoria Muñoz Bañón',
    duty: 'Adapta los contenidos de NutriDiversa a publicaciones claras y accesibles para familias y personas cuidadoras.',
    education:
      'Graduada en Nutrición Humana y Dietética. Máster en Alimentación en la Actividad Física y el Deporte.',
    bio: 'Desempeña la Vocalía de la Junta Directiva de forma gratuita y sin remuneración.',
    easyReadingBio: 'Adapta los contenidos de NutriDiversa a publicaciones claras y accesibles para familias y personas cuidadoras.',
  },
];

/**
 * FRANJA 3: CONFIANZA (DATOS VERIFICADOS BREVES - Sin direcciones particulares)
 */
export const TRUST_BAND_ITEMS = [
  {
    label: 'Naturaleza',
    value: 'Asociación sin ánimo de lucro (Registro Nacional de Asociaciones nº 632919)',
  },
  {
    label: 'Alcance',
    value: 'Ámbito estatal',
  },
  {
    label: 'Ubicación',
    value: 'Sede en Alicante',
  },
  {
    label: 'Enfoque',
    value: 'Información alimentaria accesible y participativa (no asistencial ni clínica)',
  },
];

/**
 * FRANJA 4: QUÉ HACEMOS (#que-hacemos)
 * Redacción transparente en tercera persona / propósito fundacional (entidad de reciente creación)
 */
export const WHAT_WE_DO_LINES = [
  {
    id: 'informacion-accesible',
    title: 'Información accesible',
    description:
      'Se busca adaptar conocimientos sobre alimentación y nutrición a un lenguaje claro, cotidiano y libre de tecnicismos innecesarios.',
  },
  {
    id: 'escucha-participacion',
    title: 'Escucha y participación',
    description:
      'Se parte de las experiencias reales de las personas con discapacidad, sus familias y personas cuidadoras antes de diseñar cualquier recurso.',
  },
  {
    id: 'educacion-alimentaria',
    title: 'Educación alimentaria',
    description:
      'Se proyecta impulsar talleres, guías prácticas y actividades informativas que respeten los distintos perfiles sensoriales, motores o cognitivos.',
  },
  {
    id: 'trabajo-entidades',
    title: 'Trabajo con entidades',
    description:
      'Se promueve la colaboración con asociaciones, centros educativos, universidades y profesionales para sumar conocimiento y llegar a más familias.',
  },
];

/**
 * FRANJA 5: BIBLIOTECA NUTRIDIVERSA (#biblioteca)
 * 6 categorías exactas en el orden obligatorio de la Auditoría portada 22/11/2026
 */
export const LIBRARY_CATEGORIES: LibraryCategory[] = [
  {
    id: 'alimentacion-salud-general',
    anchorId: 'cat-alimentacion-salud-general',
    name: 'Alimentación y salud general',
  },
  {
    id: 'discapacidad-intelectual-desarrollo',
    anchorId: 'cat-discapacidad-intelectual-desarrollo',
    name: 'Discapacidad intelectual y del desarrollo',
  },
  {
    id: 'autismo',
    anchorId: 'cat-autismo',
    name: 'Autismo',
  },
  {
    id: 'discapacidad-fisica-neurologica-deglucion',
    anchorId: 'cat-discapacidad-fisica-neurologica-deglucion',
    name: 'Discapacidad física, neurológica y deglución',
  },
  {
    id: 'discapacidad-sensorial',
    anchorId: 'cat-discapacidad-sensorial',
    name: 'Discapacidad sensorial',
  },
  {
    id: 'enfermedades-raras',
    anchorId: 'cat-enfermedades-raras',
    name: 'Enfermedades raras',
  },
];

/**
 * ÚNICAMENTE las 10 fichas iniciales verificadas de la Biblioteca NutriDiversa (formato y textos oficiales)
 */
export const LIBRARY_RESOURCES: LibraryResourceCard[] = [
  {
    id: 1,
    categoryId: 'alimentacion-salud-general',
    categoryName: 'Alimentación y salud general',
    title: 'Recomendaciones dietéticas saludables y sostenibles',
    targetAudience: 'Población general.',
    summary:
      'Ideas para elegir alimentos y para comprar, cocinar y comer de forma saludable y sostenible. Incluye recomendaciones sobre actividad física.',
    whereToStart: '«Algunas ideas prácticas», página 16.',
    source: 'AESAN, 2022.',
    reviewDate: '22/11/2026',
    links: [
      {
        label: 'Abrir la guía de recomendaciones de la AESAN (PDF)',
        url: 'https://www.aesan.gob.es/AECOSAN/docs/documentos/nutricion/RECOMENDACIONES_DIETETICAS.pdf',
        isPrimary: true,
      },
    ],
    entity: 'AESAN, 2022',
    metadata: 'Fuente: AESAN, 2022 · Revisión: 22/11/2026',
    url: 'https://www.aesan.gob.es/AECOSAN/docs/documentos/nutricion/RECOMENDACIONES_DIETETICAS.pdf',
  },
  {
    id: 2,
    categoryId: 'alimentacion-salud-general',
    categoryName: 'Alimentación y salud general',
    title: 'Recursos de alimentación saludable para las familias',
    targetAudience: 'Familias con niños, niñas y adolescentes.',
    summary:
      'La AESAN reúne folletos, vídeos y otros materiales sobre alimentación y actividad física.',
    whereToStart: 'Busca el material que corresponda a la edad que te interesa.',
    source: 'AESAN. Colección en línea con materiales de distintos años.',
    reviewDate: '22/11/2026',
    links: [
      {
        label: 'Abrir los recursos para familias de la AESAN',
        url: 'https://www.aesan.gob.es/AECOSAN/web/nutricion/seccion/familias.htm',
        isPrimary: true,
      },
    ],
    entity: 'AESAN',
    metadata: 'Fuente: AESAN · Colección en línea · Revisión: 22/11/2026',
    url: 'https://www.aesan.gob.es/AECOSAN/web/nutricion/seccion/familias.htm',
  },
  {
    id: 3,
    categoryId: 'discapacidad-intelectual-desarrollo',
    categoryName: 'Discapacidad intelectual y del desarrollo',
    title: 'Guías de salud y bienestar en lectura fácil',
    targetAudience: 'Personas con discapacidad intelectual y quienes las acompañan.',
    summary: 'Esta colección reúne guías en lectura fácil sobre salud y bienestar.',
    whereToStart: '«Saber más sobre disfagia» explica qué significa tener dificultad para tragar.',
    source: 'Plena inclusión Región de Murcia. Colección en línea.',
    reviewDate: '22/11/2026',
    links: [
      {
        label: 'Abrir las guías en lectura fácil de Plena inclusión Región de Murcia',
        url: 'https://plenainclusionmurcia.org/publicaciones/guias-de-salud-y-bienestar-en-lectura-facil/',
        isPrimary: true,
      },
    ],
    entity: 'Plena inclusión Región de Murcia',
    metadata: 'Fuente: Plena inclusión Región de Murcia · Colección en línea · Revisión: 22/11/2026',
    url: 'https://plenainclusionmurcia.org/publicaciones/guias-de-salud-y-bienestar-en-lectura-facil/',
  },
  {
    id: 4,
    categoryId: 'autismo',
    categoryName: 'Autismo',
    title: 'Mitos sobre alimentación y autismo',
    targetAudience: 'Personas autistas y familias.',
    summary:
      'El artículo revisa afirmaciones frecuentes en internet sobre dietas, suplementos y autismo. También explica por qué las preferencias y las dificultades al comer varían de una persona a otra.',
    whereToStart: 'Lee el apartado «Mitos sobre alimentación y autismo».',
    source: 'Arancha Arroyo Chaves, Confederación Autismo España, 2023.',
    reviewDate: '22/11/2026',
    links: [
      {
        label: 'Leer «Mitos sobre alimentación y autismo»',
        url: 'https://autismo.org.es/actualidad/noticias/mitos-alimentacion-autismo/',
        isPrimary: true,
      },
    ],
    entity: 'Arancha Arroyo Chaves, Confederación Autismo España, 2023',
    metadata: 'Fuente: Arancha Arroyo Chaves, Confederación Autismo España, 2023 · Revisión: 22/11/2026',
    url: 'https://autismo.org.es/actualidad/noticias/mitos-alimentacion-autismo/',
  },
  {
    id: 5,
    categoryId: 'autismo',
    categoryName: 'Autismo',
    title: 'El cuidado de mi salud',
    targetAudience:
      'La guía completa se dirige a personas autistas mayores y a quienes las acompañan. La adaptación en lectura fácil se dirige a personas autistas, sus familias y profesionales.',
    summary:
      'La guía trata hábitos cotidianos como la alimentación, la actividad física y la higiene.',
    whereToStart:
      'Alimentación, desde la página 6 en la versión en lectura fácil y desde la página 56 en la guía completa.',
    source:
      'Guía completa: Ruth Vidriales Fernández, Marta Plaza Sanz, Cristina Gutiérrez Ruiz y Cristina Hernández Layna. Confederación Autismo España, segunda edición, 2019. Adaptación: Paloma Contreras, Guillermo Benito Ruiz y M.ª Luisa Pinos López. Real Patronato sobre Discapacidad, 2024.',
    reviewDate: '22/11/2026',
    links: [
      {
        label: 'Abrir «El cuidado de mi salud» en lectura fácil (PDF)',
        url: 'https://centroautismo.es/wp-content/uploads/2024/05/LF_ElCuidadoDeMiSalud_CentroAutismo.pdf',
        isPrimary: true,
      },
      {
        label: 'Abrir la guía completa «El cuidado de mi salud» (PDF)',
        url: 'https://autismo.org.es/wp-content/uploads/2022/05/guia_el_cuidado_de_mi_salud_a5_web.pdf',
        isPrimary: false,
      },
    ],
    entity: 'Confederación Autismo España / Real Patronato sobre Discapacidad',
    metadata: 'Guía original 2019 · Adaptación 2024 · Revisión: 22/11/2026',
    url: 'https://centroautismo.es/wp-content/uploads/2024/05/LF_ElCuidadoDeMiSalud_CentroAutismo.pdf',
  },
  {
    id: 6,
    categoryId: 'discapacidad-fisica-neurologica-deglucion',
    categoryName: 'Discapacidad física, neurológica y deglución',
    title: 'Guía de nutrición de personas con disfagia',
    targetAudience: 'Personas con daño cerebral adquirido y quienes las acompañan.',
    summary: 'La guía explica qué es la disfagia y aborda los cuidados durante las comidas.',
    whereToStart: 'La ficha de la entidad editora contiene el resumen y el acceso a la guía completa.',
    source: 'CEADAC–Imserso, 2017.',
    reviewDate: '22/11/2026',
    pendingValidation: true,
    isInternalTechnicalRef: true, // Retirada del listado general para familias; se conserva como referencia técnica interna
    internalNote:
      'Referencia técnica interna para validación de NutriDiversa. Retirada de la vista pública para familias por contener pautas clínicas sobre texturas y líquidos que requieren clasificación IDDSI y valoración previa de la deglución.',
    links: [
      {
        label: 'Ficha bibliográfica del CEADAC para el registro interno',
        url: 'https://ceadac.imserso.es/web/ceadac/informacion-documentacion/base-datos-ceadac/informacion-de-la-publicacion/-/asset_publisher/i2QqNX6zWINA/content/gu%C3%ADa-de-nutrici%C3%B3n-de-personas-con-disfagia-2017/20123',
        isPrimary: true,
      },
      {
        label: 'PDF de la guía del CEADAC para el registro interno',
        url: 'https://ceadac.imserso.es',
        isPrimary: false,
      },
      {
        label: 'Referencia profesional sobre líquidos espesados y valoración de la deglución',
        url: 'https://iddsi.org/framework-es/',
        isPrimary: false,
      },
    ],
    clinicalNotice:
      'Referencia técnica reservada para validación interna. Pautas clínicas sujetas a valoración individualizada.',
    entity: 'CEADAC–Imserso, 2017',
    metadata: 'Registro técnico interno · CEADAC–Imserso, 2017 · Pendiente de validación',
    url: 'https://ceadac.imserso.es',
  },
  {
    id: 7,
    categoryId: 'discapacidad-fisica-neurologica-deglucion',
    categoryName: 'Discapacidad física, neurológica y deglución',
    title: 'Comer es más que alimentarse',
    targetAudience: 'Personas con parálisis cerebral y sus familias.',
    summary:
      'La guía aborda la alimentación en casa y fuera de casa e incorpora la experiencia de personas con parálisis cerebral.',
    whereToStart: 'Se puede abrir directamente la adaptación en lectura fácil.',
    source: 'Confederación ASPACE. Guía original de 2020, versión en lectura fácil de 2023.',
    reviewDate: '22/11/2026',
    links: [
      {
        label: 'Abrir «Comer es más que alimentarse» (PDF en lectura fácil)',
        url: 'https://aspace.org/publicaciones/comer-es-mas-que-alimentarse',
        isPrimary: true,
      },
      {
        label: 'Consultar la guía técnica de la Federación ASPACE Castellano Leonesa (2018)',
        url: 'https://www.saludcastillayleon.es/profesionales/en/coordinacion-sociosanitaria/noticias-12de21/federacion-aspace-castellano-leonesa-publicado-guia-correct',
        isPrimary: false,
      },
    ],
    entity: 'Confederación ASPACE',
    metadata: 'Guía original 2020 · Versión en lectura fácil 2023 · Revisión: 22/11/2026',
    url: 'https://aspace.org/publicaciones/comer-es-mas-que-alimentarse',
  },
  {
    id: 8,
    categoryId: 'discapacidad-sensorial',
    categoryName: 'Discapacidad sensorial',
    title: 'Discapacidad visual, hábitos alimentarios y estado nutricional',
    targetAudience:
      'Personas interesadas en la accesibilidad de la información alimentaria, entidades y profesionales.',
    summary:
      'El informe estudia barreras que encuentran las personas con discapacidad visual y propone mejorar el acceso a la información nutricional de los alimentos.',
    whereToStart: 'Lee el resumen al principio del PDF.',
    source:
      'Comité Científico de la AESAN. Informe aprobado en 2021 y publicado en la revista del Comité en 2022.',
    reviewDate: '22/11/2026',
    links: [
      {
        label: 'Abrir el informe oficial de la AESAN (PDF)',
        url: 'https://www.aesan.gob.es/AECOSAN/docs/documentos/seguridad_alimentaria/evaluacion_riesgos/informes_comite/DISCAPACIDAD_VISUAL.pdf',
        isPrimary: true,
      },
    ],
    entity: 'Comité Científico de la AESAN',
    metadata: 'Aprobado 2021 · Publicado 2022 · Revisión: 22/11/2026',
    url: 'https://www.aesan.gob.es/AECOSAN/docs/documentos/seguridad_alimentaria/evaluacion_riesgos/informes_comite/DISCAPACIDAD_VISUAL.pdf',
  },
  {
    id: 9,
    categoryId: 'enfermedades-raras',
    categoryName: 'Enfermedades raras',
    title: 'Buscador de enfermedades raras de Orphanet',
    targetAudience: 'Personas con enfermedades raras, familias y profesionales.',
    summary: 'Orphanet permite buscar una enfermedad por su nombre y consultar la información disponible.',
    whereToStart: 'Escribe en el buscador el nombre de la enfermedad que quieres consultar.',
    source: 'Orphanet. Base de datos en línea.',
    reviewDate: '22/11/2026',
    links: [
      {
        label: 'Buscar una enfermedad rara en Orphanet',
        url: 'https://www.orpha.net/es/disease/list',
        isPrimary: true,
      },
    ],
    entity: 'Orphanet (Consorcio Europeo de Enfermedades Raras)',
    metadata: 'Base de datos en línea · Revisión: 22/11/2026',
    url: 'https://www.orpha.net/es/disease/list',
  },
  {
    id: 10,
    categoryId: 'enfermedades-raras',
    categoryName: 'Enfermedades raras',
    title: 'Enfermedades raras en la escuela',
    targetAudience: 'Familias y equipos educativos.',
    summary:
      'La guía facilita recursos a la comunidad educativa para apoyar la participación escolar del alumnado con enfermedades raras.',
    whereToStart:
      'Abre la guía de apoyo escolar. Para ampliar la información sobre inclusión educativa, consulta «Educar en red».',
    source: 'CREER–Imserso, 2020. Guía complementaria «Educar en red», CREER y FEDER, 2023.',
    reviewDate: '22/11/2026',
    links: [
      {
        label: 'Abrir «Enfermedades raras en la escuela» (PDF)',
        url: 'https://creenfermedadesraras.imserso.es/documents/20123/758170/enfermedadesrarasescuelacreer.pdf/e1d964d3-b23f-14f3-8afe-e120511ef7c4?t=1651603567047',
        isPrimary: true,
      },
      {
        label: 'Consultar «Educar en red» (CREER y FEDER)',
        url: 'https://enfermedades-raras.org/actualidad/noticias/educar-en-red-una-guia-para-la-inclusion-educativa-del-alumnado-con-enfermedades-raras',
        isPrimary: false,
      },
    ],
    entity: 'CREER–Imserso / FEDER',
    metadata: 'CREER–Imserso, 2020 · «Educar en red», 2023 · Revisión: 22/11/2026',
    url: 'https://creenfermedadesraras.imserso.es/documents/20123/758170/enfermedadesrarasescuelacreer.pdf/e1d964d3-b23f-14f3-8afe-e120511ef7c4?t=1651603567047',
  },
];

export const NATIONAL_ACTION_SCOPES = [
  {
    id: 'discapacidad-intelectual-desarrollo',
    title: 'Discapacidad intelectual y del desarrollo',
    description:
      'Adaptación de guías nutricionales, apoyos cotidianos y entornos de comida para fomentar la autonomía y la comprensión.',
  },
  {
    id: 'tea',
    title: 'Autismo',
    description:
      'Orientación ante la selectividad alimentaria, el procesamiento sensorial, los malestares digestivos frecuentes y la estructuración de rutinas predecibles en la mesa.',
  },
  {
    id: 'discapacidad-fisica-neurologica-sensorial',
    title: 'Discapacidad física, neurológica, sensorial y deglución',
    description:
      'Información accesible sobre consistencias seguras, barreras sensoriales y adaptación del entorno alimentario.',
  },
  {
    id: 'enfermedades-raras-familias',
    title: 'Enfermedades raras, dependencia y apoyo a familias',
    description:
      'Traducción de la evidencia científica a materiales comprensibles y prácticos para las personas, sus familias y quienes las acompañan.',
  },
];

/**
 * FRANJA 6: 4 pasos del primer proyecto piloto
 */
export const PILOT_STEPS_HOME = [
  {
    number: 1,
    title: 'Escuchar',
    description:
      'Recoger experiencias, dificultades alimentarias y nutricionales, malestares digestivos frecuentes y prioridades de madres, padres, tutores y personas cuidadoras.',
  },
  {
    number: 2,
    title: 'Preparar',
    description:
      'Elaborar materiales informativos claros, prácticos y accesibles a partir de las necesidades reales identificadas junto a las familias.',
  },
  {
    number: 3,
    title: 'Compartir',
    description:
      'Realizar una primera actividad de educación alimentaria en grupo orientada a las familias participantes.',
  },
  {
    number: 4,
    title: 'Mejorar',
    description:
      'Evaluar la utilidad, comprensión y accesibilidad de los recursos para seguir adaptándolos.',
  },
];

export const PUBLISHED_GUIDES: GuideArticle[] = [
  {
    id: 'selectividad-alimentaria-cuando-pedir-valoracion',
    title: 'Qué es la selectividad alimentaria y cuándo pedir valoración profesional',
    slug: 'selectividad-alimentaria-cuando-pedir-valoracion',
    category: 'Alimentación Inclusiva',
    date: 'Noviembre de 2026',
    readTime: '5 min de lectura',
    author: 'Asociación NutriDiversa',
    excerpt:
      'Diferencia entre preferencia selectiva, hiperreactividad sensorial y señales de alerta médica o nutricional que requieren valoración sanitaria.',
    simpleSummary:
      'Muchas personas con discapacidad o autismo aceptan pocos alimentos distintos por cómo sienten las texturas o los olores. En esta guía explicamos qué podemos observar con calma en casa y cuándo acudir al médico o nutricionista clínico.',
    sections: [
      {
        heading: '1. ¿Qué entendemos por selectividad alimentaria?',
        paragraphs: [
          'En muchas etapas del desarrollo es habitual mostrar cautela ante alimentos nuevos. Sin embargo, en personas con discapacidad o en el espectro autista, la selectividad alimentaria puede ser más intensa y persistente, y suele relacionarse con el procesamiento sensorial, la necesidad de rutinas predecibles o dificultades motoras orales.',
          'Una preferencia selectiva moderada permite mantener alimentos de los principales grupos nutricionales, mientras que una restricción acusada limita de forma severa el repertorio aceptado según textura, temperatura, color o presentación.',
        ],
      },
      {
        heading: '2. Factores cotidianos que conviene distinguir',
        paragraphs: [
          'Antes de intervenir en la mesa, ayuda observar si el rechazo se relaciona con hipersensibilidad táctil u olfativa, cansancio acumulado, cambios imprevistos en el entorno o molestias físicas al masticar o tragar.',
          'Comprender que el rechazo a un alimento suele responder a malestar sensorial o incertidumbre —y no a una conducta voluntaria de desafío— contribuye a rebajar la tensión familiar.',
        ],
      },
      {
        heading: '3. Señales de alerta: ¿cuándo pedir valoración profesional?',
        paragraphs: [
          'La información alimentaria nunca sustituye la consulta clínica. Conviene solicitar valoración en pediatría, medicina de familia, gastroenterología o nutrición clínica colegiada ante cualquiera de estas señales:',
          '• Pérdida de peso, estancamiento ponderal o fatiga inusual. • Exclusión completa de grupos enteros de alimentos durante periodos prolongados. • Tos frecuente, atragantamientos, arcadas intensas o dolor al tragar. • Estreñimiento severo, diarrea persistente, dolor abdominal recurrente o vómitos.',
        ],
      },
    ],
    sources: [
      'Guías de práctica clínica del Sistema Nacional de Salud sobre alimentación y neurodesarrollo.',
      'Revisiones científicas sobre procesamiento sensorial y selectividad alimentaria.',
    ],
    limitsNote:
      'Recurso divulgativo elaborado por la Asociación NutriDiversa (Noviembre 2026). Tiene carácter exclusivamente educativo e informativo y no sustituye la consulta médica ni el tratamiento nutricional.',
  },
  {
    id: 'texturas-olores-presentacion-alimentos',
    title: 'Texturas, olores y presentación de los alimentos',
    slug: 'texturas-olores-presentacion-alimentos',
    category: 'Entorno y Sentidos',
    date: 'Noviembre de 2026',
    readTime: '4 min de lectura',
    author: 'Asociación NutriDiversa',
    excerpt:
      'Cómo influye el procesamiento sensorial en la mesa y qué ajustes cotidianos ayudan a reducir la sobrecarga sensorial durante las comidas.',
    simpleSummary:
      'Comer utiliza todos los sentidos a la vez: la vista, el olfato, el tacto en la boca y el oído. Aquí compartimos ideas prácticas para que el comedor de casa sea un lugar más tranquilo y predecible.',
    sections: [
      {
        heading: '1. Comer es una experiencia multisensorial',
        paragraphs: [
          'Antes de probar un alimento, la persona recibe estímulos visuales (colores, brillo, mezcla de ingredientes) y olfativos (vapores de cocción, olores del comedor). Al comer intervienen además el tacto intraoral, la temperatura, la consistencia y el sonido al masticar.',
          'Cuando existe hiperreactividad sensorial, detalles cotidianos como la presencia de grumos, la mezcla de salsas o los olores intensos pueden percibirse como desagradables o abrumadores.',
        ],
      },
      {
        heading: '2. Ajustes sencillos en el entorno y en el plato',
        paragraphs: [
          '• Cuidar el ambiente del comedor: ventilar antes de comer para atenuar olores fuertes, reducir ruidos de fondo y mantener una iluminación agradable.',
          '• Presentación clara y predecible: a muchas personas les aporta seguridad ver los alimentos separados en el plato, sin mezclar texturas líquidas y sólidas de forma imprevista.',
        ],
      },
      {
        heading: '3. Partir de las texturas bien toleradas',
        paragraphs: [
          'Conocer si la persona acepta mejor texturas crujientes y secas o texturas suaves y homogéneas permite proponer pequeños acercamientos progresivos sin forzar situaciones de angustia.',
        ],
      },
    ],
    sources: [
      'Literatura científica sobre integración sensorial y alimentación cotidiana.',
      'Manuales de buenas prácticas en accesibilidad cognitiva y apoyo familiar.',
    ],
    limitsNote:
      'Recurso divulgativo elaborado por la Asociación NutriDiversa (Noviembre 2026). Tiene carácter exclusivamente educativo e informativo y no sustituye la consulta médica.',
  },
  {
    id: 'como-observar-comida-sin-convertirla-en-prueba',
    title: 'Cómo observar una comida sin convertirla en una prueba',
    slug: 'como-observar-comida-sin-convertirla-en-prueba',
    category: 'Bienestar Familiar',
    date: 'Noviembre de 2026',
    readTime: '4 min de lectura',
    author: 'Asociación NutriDiversa',
    excerpt:
      'Pautas prácticas para acompañar las comidas en casa reduciendo la presión, anticipando rutinas y observando con serenidad qué facilita la calma.',
    simpleSummary:
      'Cuando comer cuesta, toda la familia puede sentir mucha tensión. En esta guía compartimos ideas para que la hora de la comida no se viva como un examen y sea un momento más tranquilo.',
    sections: [
      {
        heading: '1. Aliviar la sensación de examen en la mesa',
        paragraphs: [
          'La preocupación constante por si un familiar come suficiente puede convertir cada comida en una situación de evaluación continua. Cuando la persona percibe esa vigilancia o insistencia en cada bocado, es frecuente que aumente su bloqueo o rechazo.',
          'Priorizar un ambiente sereno y predecible ayuda a que el comedor recupere su función de espacio cotidiano de convivencia.',
        ],
      },
      {
        heading: '2. Anticipación y tiempos razonables',
        paragraphs: [
          '• Avisar con antelación antes de sentarse a la mesa y explicar de forma sencilla qué comida habrá ese día reduce la incertidumbre.',
          '• Acordar duraciones razonables para la comida evita prolongar innecesariamente la permanencia en la mesa cuando ya ha aparecido cansancio.',
        ],
      },
      {
        heading: '3. Registrar observaciones fuera del momento de la comida',
        paragraphs: [
          'Anotar en otro momento del día qué alimentos resultan más cómodos, qué horarios funcionan mejor y qué apoyos facilitan la tranquilidad permite compartir información muy valiosa sin añadir presión durante la comida.',
        ],
      },
    ],
    sources: [
      'Guías de promoción del bienestar familiar y apoyo a personas cuidadoras.',
      'Evidencia sobre entornos alimentarios responsivos y libres de presión.',
    ],
    limitsNote:
      'Recurso divulgativo elaborado por la Asociación NutriDiversa (Noviembre 2026). Tiene carácter exclusivamente educativo e informativo y no sustituye la consulta médica.',
  },
  {
    id: 'diferencia-educacion-alimentaria-y-tratamiento-nutricional',
    title: 'Diferencia entre información alimentaria y tratamiento nutricional',
    slug: 'diferencia-educacion-alimentaria-y-tratamiento-nutricional',
    category: 'Transparencia y Rigor',
    date: 'Noviembre de 2026',
    readTime: '4 min de lectura',
    author: 'Asociación NutriDiversa',
    excerpt:
      'Explicación clara sobre el papel informativo y divulgativo de una asociación como NutriDiversa frente al diagnóstico médico y el tratamiento nutricional clínico.',
    simpleSummary:
      'Se explica con claridad cuál es el propósito de NutriDiversa (información accesible, talleres y guías informativas) y qué corresponde siempre a los profesionales sanitarios (diagnósticos, tratamientos y dietas clínicas personalizadas).',
    sections: [
      {
        heading: '1. ¿Qué aporta la información alimentaria accesible?',
        paragraphs: [
          'La información alimentaria accesible acerca conocimientos comprensibles, herramientas de observación cotidiana, actividades participativas y apoyos visuales para que las personas con discapacidad y sus familias dispongan de recursos útiles en su día a día.',
          'En NutriDiversa se parte de las necesidades reales de las familias para traducir la evidencia científica a un lenguaje claro y promover la colaboración con entidades sociales y educativas.',
        ],
      },
      {
        heading: '2. ¿Qué comprende el tratamiento nutricional clínico?',
        paragraphs: [
          'El tratamiento nutricional clínico incluye la valoración diagnóstica individual, el estudio antropométrico y analítico, la prescripción de pautas dietéticas terapéuticas personalizadas, la indicación de suplementos y la rehabilitación de trastornos de la deglución.',
          'Estas actuaciones corresponden exclusivamente a profesionales sanitarios titulados y colegiados en el ámbito asistencial.',
        ],
      },
      {
        heading: '3. Información clara para proteger a las familias',
        paragraphs: [
          'Distinguir ambos planos garantiza la seguridad de las personas y evita confusiones. NutriDiversa no realiza diagnósticos ni tratamientos clínicos y recomienda acudir siempre a los servicios sanitarios ante cualquier duda de salud.',
        ],
      },
    ],
    sources: [
      'Normativa española de ordenación de las profesiones sanitarias y promoción de la salud.',
      'Estatutos Oficiales y Dossier Institucional de la Asociación NutriDiversa (RNA 632919).',
    ],
    limitsNote:
      'Recurso divulgativo elaborado por la Asociación NutriDiversa (Noviembre 2026). Tiene carácter exclusivamente educativo e informativo y no sustituye la consulta médica.',
  },
];

export const UPCOMING_GUIDES: UpcomingGuide[] = [
  {
    id: 'cambios-pequenos-progresivos-rutinas',
    title: 'Cómo preparar cambios pequeños y progresivos en las rutinas alimentarias.',
    statusTag: 'En preparación',
    description:
      'Recurso práctico en elaboración a partir de las prioridades que se recojan junto a las familias participantes en el proyecto piloto de Alicante.',
  },
  {
    id: 'senales-digestivas-frecuentes-consultar',
    title: 'Señales digestivas frecuentes que conviene consultar con profesionales sanitarios.',
    statusTag: 'En preparación',
    description:
      'Ficha orientativa para ayudar a las familias a identificar molestias digestivas habituales y preparar la consulta con pediatría o digestivo.',
  },
  {
    id: 'adaptar-comunicacion-apoyos-visuales',
    title: 'Cómo adaptar la comunicación durante las comidas mediante apoyos visuales sencillos.',
    statusTag: 'En preparación',
    description:
      'Guía de uso de tableros de elección y expresión ("Me gusta", "No me gusta", "Necesito ayuda", "Necesito una pausa") revisada con familias.',
  },
  {
    id: 'guia-asociaciones-organizar-taller',
    title: 'Guía práctica para asociaciones que quieran organizar un taller de alimentación accesible.',
    statusTag: 'En preparación',
    description:
      'Lista de comprobación de accesibilidad espacial, sensorial y comunicativa para entidades del tercer sector y centros educativos.',
  },
];

export const OFFICIAL_DOCUMENTS: OfficialDocument[] = [
  {
    id: 'doc-estatutos-oficiales',
    title: 'Estatutos Oficiales de la Asociación NutriDiversa',
    version: 'Versión vigente inscrita · Noviembre 2026',
    date: 'Noviembre de 2026',
    pages: 'Texto estatutario íntegro',
    fileName: 'Estatutos-Oficiales-NutriDiversa-RNA632919.pdf',
    downloadUrl: '/transparencia#estatutos-resumen',
    summary:
      'Texto íntegro de los Estatutos vigentes inscritos en el Registro Nacional de Asociaciones (Grupo 1, Sección 1, Número Nacional 632919), acogidos a la Ley Orgánica 1/2002.',
    simpleSummary:
      'Las normas oficiales de funcionamiento de NutriDiversa inscritas en el Registro Nacional de Asociaciones.',
  },
  {
    id: 'doc-resolucion-inscripcion',
    title: 'Resolución de Inscripción en el Registro Nacional de Asociaciones',
    version: 'Copia informativa RGPD · Noviembre 2026',
    date: 'Noviembre de 2026',
    pages: 'Resolución registral (RNA 632919)',
    fileName: 'Resolucion-Inscripcion-RNA632919-NutriDiversa.pdf',
    downloadUrl: '/transparencia#resolucion-resumen',
    summary:
      'Copia informativa de la resolución administrativa de inscripción en el Registro Nacional de Asociaciones del Ministerio del Interior (Grupo 1, Sección 1, Número Nacional 632919) con datos personales sensibles disociados conforme al RGPD.',
    simpleSummary:
      'Resolución administrativa de inscripción de NutriDiversa en el Registro Nacional de Asociaciones con el número 632919.',
  },
  {
    id: 'doc-dossier-institucional-v1',
    title: 'Dossier Institucional NutriDiversa (Versión 1.0 - Noviembre 2026)',
    version: 'Versión 1.0 · Noviembre 2026',
    date: 'Noviembre de 2026',
    pages: '16 páginas',
    fileName: 'Dossier-Institucional-NutriDiversa-2026-v1.pdf',
    downloadUrl: '/documentos/Dossier-Institucional-NutriDiversa-2026-v1.pdf',
    summary:
      'Presentación general de la entidad, misión, visión, valores, líneas estratégicas y primer proyecto piloto de alimentación y autismo en la provincia de Alicante (16 páginas).',
    simpleSummary:
      'Documento de 16 páginas con la presentación general de NutriDiversa, nuestra misión y el primer proyecto piloto.',
  },
];

export const GUIDES: GuideResource[] = [];
export const ARTICLES: Article[] = [];
