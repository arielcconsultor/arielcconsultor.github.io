// Contenido del portafolio. Cada texto va como [español, inglés].

window.PROJECTS = [
  {
    id: "hospitales", cat: "salud", company: "CBI Contratistas Generales",
    type: ["Proyecto Hospitalario", "Healthcare Project"],
    title: ["Construcción y Equipamiento de Cuatro Hospitales de Segundo Nivel", "Construcción y Equipamiento de Cuatro Hospitales de Segundo Nivel"],
    place: ["Monteagudo, Camiri, Tupiza y Villazón · Bolivia", "Monteagudo, Camiri, Tupiza and Villazón · Bolivia"],
    period: ["Abr. 2024 — Oct. 2025", "Apr 2024 — Oct 2025"],
    value: "Bs 445'549 502.43",
    role: ["Especialista BIM", "BIM Specialist"],
    summary: [
      "Coordinación BIM simultánea de cuatro hospitales de unos 10.000 m² cada uno, con más de 100 interferencias resueltas por hospital y el modelo hidrosanitario completo.",
      "Simultaneous BIM coordination of four hospitals of about 10,000 m² each, with more than 100 clashes resolved per hospital and the full plumbing model."
    ],
    areas: [
      ["Modelado BIM", "BIM Modeling"], ["Coordinación Multidisciplinaria", "Multidisciplinary Coordination"],
      ["Gestión de interferencias", "Clash Management"], ["Generación de Documentación", "Documentation Generation"],
      ["Automatización con Dynamo y Revit API", "Automation with Dynamo and Revit API"], ["Gestión de Modelos en CDE", "Model Management in CDE"],
      ["Uso del modelo BIM para ejecución de Obra", "BIM for Construction"], ["Extracción de Cantidades del Modelo BIM", "Quantity Take-off from the BIM Model"]
    ]
  },
  {
    id: "radioterapia", cat: "salud", company: "CBI Contratistas Generales",
    type: ["Proyecto Hospitalario", "Healthcare Project"],
    title: ["Construcción de una Unidad de Radioterapia", "Construcción de una Unidad de Radioterapia"],
    place: ["Chuquisaca · Bolivia", "Chuquisaca · Bolivia"],
    period: ["Nov. 2025 — May. 2026", "Nov 2025 — May 2026"],
    value: "Bs 97'427 086",
    role: ["Especialista BIM", "BIM Specialist"],
    summary: [
      "Modelo BIM LOD 300 multidisciplinario integrado con nube de puntos de las condiciones existentes, coordinado en Revit, Navisworks y Dalux.",
      "Multidisciplinary LOD 300 BIM model integrated with a point cloud of existing conditions, coordinated in Revit, Navisworks and Dalux."
    ],
    areas: [
      ["Modelado de Condiciones Existentes a partir de Nube de Puntos", "Modeling of Existing Conditions from Point Cloud"], ["Modelado BIM", "BIM Modeling"],
      ["Coordinación Multidisciplinaria", "Multidisciplinary Coordination"], ["Gestión de interferencias", "Clash Management"],
      ["Generación de Documentación", "Documentation Generation"], ["Extracción de Cantidades del Modelo BIM", "Quantity Take-off from the BIM Model"],
      ["Automatización con Dynamo y Revit API", "Automation with Dynamo and Revit API"], ["Gestión de Modelos en CDE", "Model Management in CDE"]
    ]
  },
  {
    id: "templo", cat: "otros", company: "CBI Contratistas Generales",
    type: ["Templo · Propuesta Técnica", "Temple · Technical Proposal"],
    title: ["La Paz Bolivia Temple — Propuesta Técnica", "La Paz Bolivia Temple — Technical Proposal"],
    place: ["La Paz · Bolivia", "La Paz · Bolivia"],
    period: ["Ene. 2025 — Feb. 2025", "Jan 2025 — Feb 2025"],
    role: ["Especialista BIM", "BIM Specialist"],
    summary: [
      "Modelo BIM y simulación 4D para una licitación: Revit, MS Project y Synchro Pro por IFC, secuencias de hormigón masivo y encofrados automatizados con Dynamo.",
      "BIM model and 4D simulation for a bid: Revit, MS Project and Synchro Pro through IFC, mass concrete sequences and Dynamo-automated formwork."
    ],
    areas: [
      ["Modelado BIM", "BIM Modeling"], ["Coordinación Multidisciplinaria", "Multidisciplinary Coordination"],
      ["Secuencia Constructiva", "Construction Sequence"], ["Extracción de Cantidades del Modelo BIM", "Quantity Take-off from the BIM Model"],
      ["Automatización con Dynamo y Revit API", "Automation with Dynamo and Revit API"]
    ]
  },
  {
    id: "castelfalfi", cat: "agua", company: "PTAR Ltd",
    type: ["Planta de Tratamiento", "Treatment Plant"],
    title: ["Nuovo Impianto di Depurazione a Servizio del Contesto Urbano di Castelfalfi, Comune di Montaione", "Nuovo Impianto di Depurazione a Servizio del Contesto Urbano di Castelfalfi, Comune di Montaione"],
    place: ["Firenze · Italia", "Florence · Italy"],
    period: ["Jul. 2026 — Ago. 2026", "Jul 2026 — Aug 2026"],
    role: ["Consultor BIM", "BIM Consultant"],
    summary: [
      "Coordinación BIM de las disciplinas civil, mecánica y de proceso; modelos LOD 200 emplazados con nube de puntos y coordinados con el P&ID.",
      "BIM coordination of civil, mechanical and process disciplines; LOD 200 models placed with a point cloud and coordinated with the P&ID."
    ],
    areas: [
      ["Modelado de Condiciones Existentes a partir de Nube de Puntos", "Modeling of Existing Conditions from Point Cloud"], ["Modelado BIM", "BIM Modeling"],
      ["Coordinación Multidisciplinaria", "Multidisciplinary Coordination"], ["Generación de Documentación", "Documentation Generation"],
      ["Coordinación del sistema de Proceso entre Modelo y P&ID", "Process System Coordination between Model and P&ID"]
    ]
  },
  {
    id: "bologna", cat: "agua", company: "PTAR Ltd",
    type: ["Planta de Tratamiento", "Treatment Plant"],
    title: ["Progettazione, Fornitura e Posa in Opera di N.2 Griglie Fini per Sezione IDAR di Bologna", "Progettazione, Fornitura e Posa in Opera di N.2 Griglie Fini per Sezione IDAR di Bologna"],
    place: ["Bolonia · Italia", "Bologna · Italy"],
    period: ["Jul. 2025 — Dic. 2025", "Jul 2025 — Dec 2025"],
    role: ["Consultor BIM", "BIM Consultant"],
    summary: [
      "Modelo ejecutivo para sustituir equipos en una planta existente, reconstruida con planos históricos y nube de puntos, e integrando equipos de proveedores en SolidWorks.",
      "Construction model to replace equipment in an existing plant, rebuilt from historical drawings and a point cloud, integrating supplier equipment from SolidWorks."
    ],
    areas: [
      ["Modelado de Condiciones Existentes a partir de Nube de Puntos", "Modeling of Existing Conditions from Point Cloud"], ["Modelado BIM", "BIM Modeling"],
      ["Generación de Documentación", "Documentation Generation"], ["Análisis de Alternativas", "Design Alternatives"]
    ]
  },
  {
    id: "aruba", cat: "agua", company: "PTAR Ltd",
    type: ["Planta de Tratamiento", "Treatment Plant"],
    title: ["New FOG Treatment Line, Parkietenbos WWTP", "New FOG Treatment Line, Parkietenbos WWTP"],
    place: ["Aruba", "Aruba"],
    period: ["Mar. 2025 — May. 2025", "Mar 2025 — May 2025"],
    role: ["Consultor BIM", "BIM Consultant"],
    summary: [
      "Modelo BIM para la propuesta técnica de una nueva línea de tratamiento, con familias de equipos para validar el espacio y visualizaciones para la presentación.",
      "BIM model for the technical proposal of a new treatment line, with equipment families for spatial validation and visualizations for the presentation."
    ],
    areas: [
      ["Modelado BIM", "BIM Modeling"], ["Coordinación Multidisciplinaria", "Multidisciplinary Coordination"], ["Generación de Documentación", "Documentation Generation"]
    ]
  },
  {
    id: "revamping", cat: "agua", company: "ECOFOR",
    type: ["Planta de Tratamiento", "Treatment Plant"],
    title: ["Progetto Esecutivo – Revamping della Piattaforma di Ricezione e Pretrattamento Rifiuti Liquidi", "Progetto Esecutivo – Revamping della Piattaforma di Ricezione e Pretrattamento Rifiuti Liquidi"],
    place: ["Italia", "Italy"],
    period: ["Dic. 2023 — Mar. 2024", "Dec 2023 — Mar 2024"],
    role: ["Consultor BIM", "BIM Consultant"],
    summary: [
      "Modelo de condiciones existentes —estructuras, tanques, tuberías de proceso y equipos— y evaluación de alternativas de layout junto al cliente.",
      "Existing-conditions model —structures, tanks, process piping and equipment— and evaluation of layout alternatives with the client."
    ],
    areas: [
      ["Modelado de Condiciones Existentes a partir de Nube de Puntos", "Modeling of Existing Conditions from Point Cloud"], ["Modelado BIM", "BIM Modeling"],
      ["Generación de Documentación", "Documentation Generation"], ["Análisis de Alternativas", "Design Alternatives"]
    ]
  },
  {
    id: "puchukollo", cat: "agua", company: "Consorcio Ludwig Pfeiffer – Grupo EMIT",
    type: ["Planta de Tratamiento", "Treatment Plant"],
    title: ["Mejoramiento y Ampliación de la Planta de Tratamiento de Aguas Residuales PTAR Puchukollo", "Mejoramiento y Ampliación de la Planta de Tratamiento de Aguas Residuales PTAR Puchukollo"],
    place: ["El Alto · Bolivia", "El Alto · Bolivia"],
    period: ["Jul. 2022 — Mar. 2024", "Jul 2022 — Mar 2024"],
    value: "Bs 238'290 503.22",
    role: ["Encargado de Oficina Técnica", "Project Engineer"],
    summary: [
      "Planta de 150 hectáreas: BIM en obra para las piscinas biológicas de 8.652 m³, coordinando hasta 20 equipos de maquinaria pesada.",
      "150-hectare plant: BIM on site for the 8,652 m³ biological basins, coordinating up to 20 pieces of heavy equipment."
    ],
    areas: [
      ["Modelado BIM", "BIM Modeling"], ["Coordinación Multidisciplinaria", "Multidisciplinary Coordination"],
      ["Uso del modelo BIM para ejecución de Obra", "BIM for Construction"],
      ["Coordinación del sistema de Proceso entre Modelo y P&ID", "Process System Coordination between Model and P&ID"],
      ["Generación de Documentación", "Documentation Generation"]
    ]
  },
  {
    id: "ayacucho", cat: "educacion", company: "ENMARCO",
    type: ["Infraestructura Educativa", "Educational Infrastructure"],
    title: ["Escuela Superior de Formación Artística Felipe Guamán Poma de Ayala", "Escuela Superior de Formación Artística Felipe Guamán Poma de Ayala"],
    place: ["Ayacucho · Perú", "Ayacucho · Peru"],
    period: ["Dic. 2021 — Feb. 2022", "Dec 2021 — Feb 2022"],
    role: ["Consultor BIM", "BIM Consultant"],
    summary: [
      "Diseño y modelo BIM hidrosanitario de dos sedes según la normativa peruana, con planos y cantidades obtenidos del modelo.",
      "Plumbing design and BIM model for two campuses under Peruvian codes, with drawings and quantities taken from the model."
    ],
    areas: [
      ["Modelado BIM", "BIM Modeling"], ["Generación de Documentación", "Documentation Generation"],
      ["Extracción de Cantidades del Modelo BIM", "Quantity Take-off from the BIM Model"], ["Diseño Hidrosanitario", "Plumbing Design"],
      ["Automatización con Dynamo y Revit API", "Automation with Dynamo and Revit API"]
    ]
  },
  {
    id: "educativa", cat: "educacion", company: "ENMARCO",
    type: ["Infraestructura Educativa", "Educational Infrastructure"],
    title: ["Proyectos de Infraestructura Educativa", "Educational Infrastructure Projects"],
    place: ["Perú", "Peru"],
    period: ["Sep. 2021 — Oct. 2021", "Sep 2021 — Oct 2021"],
    role: ["Consultor BIM", "BIM Consultant"],
    summary: [
      "Revisión BIM en Navisworks de nueve proyectos educativos: detección, reporte y seguimiento de interferencias con los especialistas.",
      "Navisworks BIM review of nine educational projects: clash detection, reporting and follow-up with specialists."
    ],
    areas: [["Coordinación Multidisciplinaria", "Multidisciplinary Coordination"], ["Gestión de interferencias", "Clash Management"]]
  }
];

// Explicación de los scripts, mostrada junto a su imagen (número de página del PDF).
window.SCRIPT_NOTES = {
  21: {
    title: ["Automatización de planos sanitarios", "Sanitary drainage sheet automation"],
    lead: ["Se generaron más de 200 planos de detalle de ramales sanitarios.", "Over 200 detail sheets of sanitary branch lines were generated."],
    steps: [
      ["Vistas de referencia en planta e isométrico que se duplican para cada ramal.", "Reference plan and isometric views are duplicated for each branch line."],
      ["El script agrupa tuberías y accesorios por su parámetro de ramal y arma la lista de ramales.", "The script groups pipes and fittings by their branch parameter and builds the list of branch lines."],
      ["Se crea un bounding box para cada ramal.", "A bounding box is created for each branch line."],
      ["Cada vista duplicada recibe el bounding box de su ramal.", "Each duplicated view gets the bounding box of its branch line."],
      ["Se renombran vistas y planos según la lista de ramales.", "Views and sheets are renamed after the list of branch lines."]
    ]
  },
  32: {
    title: ["Automatización de encofrados", "Formwork automation"],
    lead: ["Encofrado generado para cuantificación por ítems.", "Formwork generated for item-based quantification."],
    steps: [
      ["Se cargan dos familias: encofrado horizontal y vertical.", "Two families are loaded: horizontal and vertical formwork."],
      ["Los elementos a encofrar se unen en un sólido único.", "The elements to be formed are merged into a single solid."],
      ["Se explota el sólido y se quitan las caras que miran hacia arriba.", "The solid is exploded and upward-facing faces are removed."],
      ["Cada cara se descompone en rectángulos horizontales o verticales.", "Each face is broken into horizontal or vertical rectangles."],
      ["Se inserta una familia por rectángulo con sus dimensiones.", "A family instance is placed per rectangle with its dimensions."],
      ["Cada instancia recibe su categoría por proximidad.", "Each instance gets its category by proximity."]
    ]
  },
  43: {
    title: ["Datos de circuitos en el modelo", "Circuit data in the model"],
    lead: ["Datos de circuitos de tableros escritos en conduits y fittings para cómputos.", "Panel circuit data written to conduits and fittings for take-offs."],
    steps: [
      ["Se modelan los circuitos.", "Circuits are modeled."],
      ["Se seleccionan los elementos a partir de los Wires.", "Elements are selected from the model's Wires."],
      ["Se extraen los datos según el sistema lógico de los tableros.", "Data is extracted by the panels' logical system."],
      ["Se pasan a parámetros estandarizados.", "Values are mapped to standardized parameters."],
      ["Las vistas isométricas por circuito se generan como las de ramales sanitarios.", "Isometric views per circuit are generated like the sanitary branch lines."]
    ]
  }
};

window.TOOLS = [
  { img: "p82-1.jpg", title: ["Igualar regiones de corte", "Match crop regions"], desc: ["Iguala las alturas de las vistas de sección en un plano.", "Matches section view heights across a sheet."] },
  { img: "p83-1.jpg", title: ["Exportar tablas a Excel", "Export schedules to Excel"], desc: ["Exporta las tablas elegidas, en el orden deseado, manteniendo el formato.", "Exports the chosen schedules, in the desired order, keeping their formatting."] },
  { img: "p84-1.jpg", title: ["Transferir parámetros", "Transfer parameters"], desc: ["Copia parámetros mapeados de un elemento a otros.", "Copies mapped parameters from one element to others."] },
  { img: "p85-1.jpg", title: ["Parámetros de Rooms a elementos", "Room parameters to elements"], desc: ["Los elementos heredan los parámetros del Room en el que están.", "Elements inherit the parameters of the Room they sit in."] },
  { img: "p86-1.png", wide: true, title: ["Herramientas de modelado MEP", "MEP modeling tools"], desc: ["Alineado, conexiones y desconexiones, y extensiones con quiebres de elementos lineales.", "Alignment, connect and disconnect, and offset extensions of linear elements."] },
  { img: "p87-1.png", wide: true, title: ["Herramientas de topografía", "Topography tools"], desc: ["Excavaciones, toposólidos desde LandXML o CAD, y reparación de toposólidos.", "Excavations, toposolids from LandXML or CAD, and toposolid repair."] }
];

// Modelos 3D. Para añadir uno: copia el .glb a assets/models/ y agrega una línea así:
// { file: "planta.glb", title: ["Planta de tratamiento", "Treatment plant"], desc: ["Texto corto", "Short text"] },
window.MODELS = [
  { file: "modelo-sanitario.glb", orbit: "35deg 50deg 45%", title: ["Modelo Sanitario", "Sanitary Model"], desc: ["Drenaje sanitario, ventilación y aparatos sanitarios.", "Sanitary drainage, venting and plumbing fixtures."], legend: ["sanitario", "ventilacion"] },
  { file: "modelo-estructural-1.glb", orbit: "35deg 55deg 75%", title: ["Modelo Estructural", "Structural Model"], desc: ["Fundaciones, columnas, vigas, losas y escaleras.", "Foundations, columns, beams, slabs and stairs."], legend: ["columna", "viga", "losa", "escalera"] },
  { file: "modelo-estructural-2.glb", orbit: "35deg 55deg 85%", title: ["Modelo Estructural de Hormigón Armado", "Reinforced Concrete Structural Model"], desc: ["Columnas, vigas, losas y muros.", "Columns, beams, slabs and walls."], legend: ["columna", "viga", "losa", "muro"] },
  { file: "instalaciones-sanitarias.glb", orbit: "40deg 65deg 80%", title: ["Instalaciones Sanitarias", "Plumbing Systems"], desc: ["Sanitario, ventilación, pluvial, agua fría y contra incendios.", "Sanitary, venting, storm, cold water and fire protection."], legend: ["sanitario", "ventilacion", "pluvial", "agua_fria", "incendio"] },
  { file: "edificio-filtracion.glb", orbit: "35deg 55deg 110%", title: ["Edificio de Filtración", "Filtration Building"], desc: ["Celdas de filtración y galería central de hormigón.", "Concrete filter cells and central gallery."], legend: ["muro", "losa"] },
  { file: "modelo-hidraulico.glb", orbit: "35deg 55deg 65%", title: ["Modelo Hidráulico", "Water Supply Model"], desc: ["Agua fría y caliente en PPR, con aparatos sanitarios.", "Cold and hot water in PPR, with plumbing fixtures."], legend: ["agua_fria", "agua_caliente"] },
  { file: "desague-sanitario.glb", orbit: "35deg 55deg 80%", title: ["Desagüe Sanitario y Ventilación", "Sanitary Drainage and Venting"], desc: ["Red sanitaria en PVC, ventilación, cámaras de inspección y equipamiento.", "PVC sanitary network, venting, inspection chambers and equipment."], legend: ["sanitario", "ventilacion"] },
  { file: "modelo-electrico.glb", orbit: "35deg 50deg 50%", title: ["Modelo Eléctrico", "Electrical Model"], desc: ["Canalizaciones, iluminación, tomas y puesta a tierra.", "Conduits, lighting, outlets and grounding."], legend: ["canalizacion", "iluminacion", "dispositivos", "tierra"] },
  { file: "pluvial-condensado-1.glb", orbit: "35deg 55deg 80%", title: ["Pluvial y Condensado", "Storm and Condensate Drainage"], desc: ["Bajantes pluviales y desagüe de condensado de climatización.", "Storm downpipes and HVAC condensate drainage."], legend: ["pluvial", "condensado"] },
  { file: "pluvial-condensado-2.glb", orbit: "35deg 55deg 80%", title: ["Pluvial, Condensado y Sanitario", "Storm, Condensate and Sanitary"], desc: ["Red pluvial y de condensado con tramos sanitarios.", "Storm and condensate network with sanitary runs."], legend: ["pluvial", "condensado", "sanitario"] },
  { file: "gases-clinicos.glb", orbit: "35deg 55deg 85%", title: ["Gases Clínicos", "Medical Gases"], desc: ["Oxígeno y vacío médico, con tomas murales y central de cilindros.", "Medical oxygen and vacuum, with wall outlets and cylinder manifold."], legend: ["oxigeno", "vacio"] },
];

window.EXPERIENCE = [
  { company: "CBI Contratistas Generales", role: ["Especialista BIM", "BIM Specialist"], place: ["Bolivia", "Bolivia"], period: ["Abr. 2024 — Actualidad", "Apr 2024 — Present"],
    text: ["Coordinación BIM, integración multidisciplinaria y modelos para hospitales, infraestructura y propuestas técnicas.", "BIM coordination, multidisciplinary integration and models for hospitals, infrastructure and technical proposals."] },
  { company: "PTAR Ltd", role: ["Consultor BIM / Especialista BIM", "BIM Consultant / BIM Specialist"], place: ["Italia / Aruba", "Italy / Aruba"], period: ["Mar. 2025 — Ago. 2026", "Mar 2025 — Aug 2026"],
    text: ["BIM para plantas de tratamiento de aguas residuales, instalaciones industriales y rehabilitación de infraestructura.", "BIM for wastewater treatment plants, industrial facilities and rehabilitation of existing infrastructure."] },
  { company: "ECOFOR", role: ["Consultor BIM", "BIM Consultant"], place: ["Italia", "Italy"], period: ["Dic. 2023 — Mar. 2024", "Dec 2023 — Mar 2024"],
    text: ["Rehabilitación de instalaciones industriales y coordinación de equipos de proceso.", "Rehabilitation of industrial facilities and coordination of process equipment."] },
  { company: "Consorcio Ludwig Pfeiffer – Grupo EMIT", role: ["Encargado de Oficina Técnica", "Project Engineer"], place: ["Bolivia", "Bolivia"], period: ["Jul. 2022 — Mar. 2024", "Jul 2022 — Mar 2024"],
    text: ["Coordinación técnica, implementación BIM y seguimiento de obra en la PTAR Puchukollo.", "Technical coordination, BIM implementation and construction follow-up at the Puchukollo WWTP."] },
  { company: "ENMARCO", role: ["Consultor BIM", "BIM Consultant"], place: ["Perú", "Peru"], period: ["Sep. 2021 — Feb. 2022", "Sep 2021 — Feb 2022"],
    text: ["Modelado hidrosanitario y revisión BIM de infraestructura educativa.", "Plumbing modeling and BIM review of educational infrastructure."] }
];

window.SKILLS = [
  { level: ["Avanzado", "Advanced"], items: ["Revit Estructura|Revit Structure", "Revit Arquitectura|Revit Architecture", "Revit Plumbing", "Navisworks"] },
  { level: ["Intermedio", "Intermediate"], items: ["Revit Mechanical", "Revit Electrical", "Dynamo", "Dalux", "CYPE Arquímedes", "Autodesk Forma", "Synchro Pro", "Civil 3D", "MS Project"] },
  { level: ["Básico", "Basic"], items: ["Autodesk ReCap Pro"] },
  { level: ["Complementarias", "Complementary"], items: ["Enscape", "SolidWorks", "KABAL"] },
  { level: ["Automatización", "Automation"], items: ["Claude Code", "Codex", "Plugins de Revit con IA|AI-built Revit plugins"] }
];
