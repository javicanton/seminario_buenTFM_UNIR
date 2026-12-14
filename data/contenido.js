/* Textos del taller, reescritos para el estudiante a partir de contenido_taller.md. */
window.CONTENIDO = {
  meta: {
    antetitulo: "M.U. en Intervención Social Familiar Sistémica",
    titulo: "¿Intervenir o investigar?",
    subtitulo: "Claves prácticas para delimitar el problema, formular objetivos y hacer un buen TFM",
    fecha: "Martes, 15 de diciembre de 2026 · 18:00 a 20:00 h · Zoom",
    imparte: "Imparte: Javier Cantón",
    web: "https://javiercanton.com",
    webTexto: "javiercanton.com",
    bienvenida: [
      "Hola. Este recorrido es para hacer a tu ritmo la pregunta que aparece en algún momento del máster: ¿tu TFM es una investigación o un proyecto de intervención? Lo importante no es solo elegir, sino que esa elección se sostenga de principio a fin.",
      "Un TFM no consiste en rellenar una plantilla. Consiste en tomar decisiones que puedas justificar. Esa idea va a volver en cada parada.",
      "Estar al principio es lo habitual en este momento del máster. Da igual si ya tienes tema, si la idea es todavía vaga o si no sabes por dónde empezar."
    ],
    notaRecorrido: "En la sesión, el contenido ocupa unos 90 minutos en ocho paradas, y después hay 30 minutos para preguntas. Aquí puedes ir a tu aire: las preguntas están reunidas en su propia página. Apunta las tuyas según te vayan surgiendo.",
    notaNucleo: "Los bloques de objetivos y de metodología son el núcleo, porque es ahí donde más trabajos pierden coherencia."
  },
  paradas: [
    {
      id: 1,
      numero: "01",
      titulo: "Qué es un buen TFM",
      gancho: "Spoiler: no es rellenar apartados",
      minutos: 10,
      nucleo: false,
      intro: [
        "Un buen TFM no es rellenar apartados. A veces se piensa en la autonomía, la extensión o el rigor. La clave es la coherencia: las piezas tienen que contar la misma historia.",
        "Lo que se espera de ti: plantear un problema, justificarlo, tomar decisiones fundamentadas y desarrollar un trabajo coherente."
      ],
      tresPuntos: [
        { titulo: "Decides qué quieres", texto: "Conocer una realidad o transformarla. Es la primera decisión y condiciona todas las demás." },
        { titulo: "Cada apartado cumple una función", texto: "Y conecta con el siguiente. La justificación explica por qué importa el problema, los objetivos dicen qué buscas, la metodología cómo lo vas a conseguir y las conclusiones qué has aprendido." },
        { titulo: "Puedes explicar cada decisión", texto: "Si no sabes por qué has elegido una técnica, una muestra o un enfoque, se nota." }
      ],
      eslabones: [
        { id: "problema", titulo: "Problema", texto: "Decides qué quieres (conocer una realidad o transformarla) y justificas por qué importa. Esta primera decisión condiciona todas las demás." },
        { id: "objetivos", titulo: "Objetivos", texto: "Dicen qué buscas. Tienen que salir del problema y orientar lo que harás después." },
        { id: "metodologia", titulo: "Metodología", texto: "Dice cómo lo vas a conseguir: con qué técnica, con qué personas y con qué procedimiento." },
        { id: "resultados", titulo: "Resultados o evaluación", texto: "Cierran la cadena: qué has hecho y qué has aprendido. Si no puedes defender una técnica, una muestra o un enfoque, este eslabón no sostiene el trabajo." }
      ],
      eslabonRoto: "Unos objetivos que hablan de «comprender experiencias» y una metodología basada en un cuestionario cerrado. Las dos partes pueden estar bien escritas, pero no encajan. Si un eslabón falla, se resiente todo el trabajo. Un collage, en cambio, son piezas sueltas que pueden estar bien por separado y aun así no contar una historia.",
      caminos: {
        notaTfe: "En la guía del máster el trabajo aparece como TFE (Trabajo Fin de Estudios): es lo mismo que el TFM del que hablamos aquí.",
        columnas: [
          {
            id: "investigacion",
            via: "inv",
            nombre: "Investigación Social",
            filas: [
              ["Para qué", "Generar conocimiento: explicar, comprender o analizar una realidad social o familiar."],
              ["Partes de", "Una pregunta de investigación que nace de un hueco en la literatura, algo que no se sabe (o no se sabe bien) en un contexto o una población."],
              ["Entregas", "Un informe con resultados empíricos, discusión y conclusiones."]
            ]
          },
          {
            id: "intervencion",
            via: "int",
            nombre: "Proyecto de Intervención Social",
            filas: [
              ["Para qué", "Transformar una realidad: diseñar una respuesta viable a un problema concreto."],
              ["Partes de", "Una necesidad social detectada en un contexto, una institución o un colectivo."],
              ["Entregas", "Un programa completo listo para ejecutarse (no hace falta aplicarlo)."]
            ]
          }
        ],
        matices: [
          "En el proyecto de intervención no hace falta ponerlo en marcha, pero tiene que estar diseñado de forma que alguien pudiera aplicarlo mañana: objetivos, actividades, tiempos, recursos y evaluación.",
          "Ninguna modalidad es más fácil ni puntúa más. Se elige según lo que quieres conseguir y tus posibilidades reales: acceso a la población, tiempo disponible y contexto profesional o de prácticas."
        ],
        ojo: "El tema puede ser el mismo (por ejemplo, la sobrecarga de las personas cuidadoras). Lo que cambia es lo que quieres conseguir, y con ello los objetivos, el método y lo que entregas."
      },
      test: {
        intro: "Piensa en tu idea de TFM y responde. El resultado es una pista, no una sentencia: si dudas o te salen las dos cosas, lo normal es que el tema todavía sea amplio.",
        preguntas: [
          {
            id: "intencion",
            texto: "¿Qué quieres con tu TFM?",
            opciones: [
              { id: "saber", via: "investigacion", etiqueta: "Saber algo sobre un problema: por qué ocurre, cómo lo viven las personas o qué factores se relacionan.", porque: "Querer saber es la puerta de la Investigación Social." },
              { id: "cambiar", via: "intervencion", etiqueta: "Cambiar algo en unas personas o en un contexto: reducir, prevenir, fortalecer o capacitar.", porque: "Querer cambiar es la puerta del Proyecto de Intervención." },
              { id: "ambas", via: "amplio", etiqueta: "Las dos cosas, o todavía no lo sé.", porque: "Querer las dos cosas, o no tenerlo claro, suele indicar que el tema todavía es amplio." }
            ]
          },
          {
            id: "verbo",
            texto: "Si miras el verbo de tu objetivo, ¿a cuál se parece más?",
            opciones: [
              { id: "saber", via: "investigacion", etiqueta: "Analizar, describir, comparar, comprender, identificar o explorar.", porque: "Esos verbos dicen que quieres saber." },
              { id: "cambiar", via: "intervencion", etiqueta: "Prevenir, reducir, fortalecer, capacitar, mejorar o promover.", porque: "Esos verbos dicen que quieres un cambio en las personas." },
              { id: "vacio", via: "amplio", etiqueta: "Conocer, abordar o trabajar.", porque: "Esos verbos no dicen qué resultado esperas. Con ellos el camino no se ve. Si tu objetivo es «abordar la violencia filio-parental», ¿cómo sabrás que lo has conseguido?" },
              { id: "sin", via: "amplio", etiqueta: "Aún no tengo un verbo.", porque: "Sin un verbo todavía no se distingue si quieres saber o cambiar." }
            ]
          },
          {
            id: "origen",
            texto: "¿De dónde parte tu idea?",
            opciones: [
              { id: "hueco", via: "investigacion", etiqueta: "De una pregunta que nace de un hueco en la literatura.", porque: "Partir de un hueco en lo que ya se sabe encaja con investigar." },
              { id: "necesidad", via: "intervencion", etiqueta: "De una necesidad social detectada en un contexto, una institución o un colectivo.", porque: "Partir de una necesidad concreta encaja con intervenir." },
              { id: "tema", via: "amplio", etiqueta: "Todavía es un tema amplio, sin contexto ni población.", porque: "Si sigue siendo un tema, falta delimitar el problema." }
            ]
          },
          {
            id: "entrega",
            texto: "¿Qué te imaginas entregando?",
            opciones: [
              { id: "informe", via: "investigacion", etiqueta: "Un informe con resultados empíricos, discusión y conclusiones.", porque: "Esa es la entrega de una investigación." },
              { id: "programa", via: "intervencion", etiqueta: "Un programa completo, listo para ejecutarse.", porque: "Esa es la entrega de un proyecto de intervención. No hace falta aplicarlo." },
              { id: "nose", via: "amplio", etiqueta: "No lo tengo claro.", porque: "Si no ves la entrega, la intención todavía está abierta." }
            ]
          },
          {
            id: "mismo",
            texto: "La sobrecarga de las personas cuidadoras puede ser tu tema. ¿Qué quieres hacer con ella?",
            opciones: [
              { id: "comprender", via: "investigacion", etiqueta: "Comprender cómo la viven.", porque: "El tema puede ser el mismo. Comprender cómo se vive es investigar." },
              { id: "reducir", via: "intervencion", etiqueta: "Diseñar una respuesta para reducirla.", porque: "El tema puede ser el mismo. Diseñar una respuesta para cambiarla es intervenir." },
              { id: "ambas", via: "amplio", etiqueta: "Las dos cosas.", porque: "Si te salen las dos intenciones, el tema sigue abierto. Lo que cambia es lo que quieres conseguir." }
            ]
          }
        ],
        resultados: {
          investigacion: "La pista es Investigación Social: generar conocimiento (explicar, comprender o analizar). La entrega sería un informe con resultados empíricos, discusión y conclusiones.",
          intervencion: "La pista es un Proyecto de Intervención Social: transformar una realidad con una respuesta viable. No hace falta que lo ejecutes, pero tiene que quedar diseñado para que alguien pudiera aplicarlo mañana: objetivos, actividades, tiempos, recursos y evaluación.",
          amplio: "Tu tema todavía es amplio. Es normal. Pasa a la parada 2 y responde dónde, quiénes, qué exactamente y hasta dónde. Cuando eso esté concreto, el verbo del objetivo te dirá el camino."
        },
        cierre: "Ningún camino es más fácil ni puntúa más. Se elige según lo que quieres conseguir y tus posibilidades reales."
      },
      aliadosIntro: "Muchas dudas sobre el TFM ya tienen respuesta en los documentos oficiales del máster. Conviene tenerlos a mano desde el primer día, no descubrirlos al final.",
      aliados: [
        { id: "guia", titulo: "La guía", frente: "Qué se espera de tu TFM y de cada modalidad.", reverso: "Es la referencia para saber qué apartados lleva tu trabajo." },
        { id: "plantilla", titulo: "La plantilla", frente: "El formato y la estructura que tienes que seguir.", reverso: "Escribe directamente sobre ella desde el principio: ahorra mucho tiempo de maquetación al final." },
        { id: "instrucciones", titulo: "Las instrucciones", frente: "Plazos, entregas y requisitos de presentación.", reverso: "Apunta las fechas clave en el calendario. Ahí están los plazos, las entregas parciales y los requisitos de presentación." },
        { id: "rubrica", titulo: "La rúbrica", frente: "Cómo te van a evaluar. Úsala para autoevaluarte.", reverso: "Léela antes de empezar a escribir, no al final. Úsala en cada entrega: te dice exactamente en qué se fija la comisión." }
      ]
    },
    {
      id: 2,
      numero: "02",
      titulo: "De la idea al problema",
      gancho: "Tu tema todavía no es un problema (y no pasa nada)",
      minutos: 10,
      nucleo: false,
      intro: [
        "Es muy normal que ahora tengas un tema, un interés general, y todavía no un problema. No pasa nada: es justo el punto de partida.",
        "Tema, problema y pregunta no son lo mismo. Son tres niveles de concreción. Un TFM no se puede hacer sobre un tema: necesita un problema concreto y una pregunta o un propósito."
      ],
      embudo: {
        tema: { etiqueta: "Tema", texto: "Familias y salud mental", nota: "El área que te interesa. Sirve para empezar, pero todavía es demasiado amplio." },
        problema: { etiqueta: "Problema", texto: "La sobrecarga de las madres cuidadoras de familiares con trastorno mental grave atendidos en un servicio de salud mental comunitaria.", nota: "Una situación concreta, en un contexto y con una población." },
        pregunta: { etiqueta: "Pregunta de investigación", texto: "¿Cómo afrontan esa sobrecarga?", nota: "Lo que quieres saber si investigas." },
        proposito: { etiqueta: "Propósito de intervención", texto: "Reducir esa sobrecarga mediante un programa psicoeducativo.", nota: "Lo que quieres cambiar si intervienes." },
        justificacion: "Todo problema hay que justificarlo: por qué importa académicamente (qué aporta a lo que ya se sabe) y socialmente (a quién afecta y con qué consecuencias). Responde al «por qué esto y por qué ahora»."
      },
      acotarIntro: "Delimitar es responder a cuatro preguntas. Si alguna queda en el aire, el problema sigue siendo demasiado amplio. Mejor un TFM pequeño y bien hecho que uno enorme que no puedes abarcar en los plazos del máster.",
      acotarCampos: [
        { id: "contexto", etiqueta: "Contexto", pregunta: "¿Dónde?", ayuda: "Un municipio, un servicio, un centro educativo, una asociación.", placeholder: "Un servicio de salud mental comunitaria" },
        { id: "poblacion", etiqueta: "Población", pregunta: "¿Quiénes?", ayuda: "No «las familias», sino, por ejemplo, familias con hijos adolescentes atendidas en un servicio de orientación familiar.", placeholder: "Madres cuidadoras de familiares con trastorno mental grave" },
        { id: "fenomeno", etiqueta: "Fenómeno", pregunta: "¿Qué exactamente?", ayuda: "No «la comunicación», sino la comunicación en situaciones de conflicto entre progenitores e hijos.", placeholder: "La sobrecarga ligada al cuidado" },
        { id: "alcance", etiqueta: "Alcance", pregunta: "¿Hasta dónde llegas?", ayuda: "Qué vas a hacer y, también, qué dejas fuera de forma consciente.", placeholder: "Describir cómo la afrontan, sin evaluar un programa" }
      ],
      herramientasIntro: "No hace falta usarlas todas. Elige las que te den una base sólida para tu problema y que puedas aplicar de verdad.",
      filtros: [
        {
          id: "investigas",
          etiqueta: "Si investigas",
          via: "inv",
          resumen: "La base es la literatura. Una revisión sistemática o un estado de la cuestión te muestra qué se sabe y dónde está el hueco que justifica tu pregunta. El análisis de antecedentes empíricos te ayuda a ver qué diseños e instrumentos se han usado antes.",
          terminos: ["revision-sistematica", "estado-cuestion", "analisis-antecedentes"]
        },
        {
          id: "con-diagnostico",
          etiqueta: "Si intervienes con diagnóstico propio",
          via: "int",
          resumen: "Si tienes acceso a un contexto real (prácticas, tu trabajo), el árbol de problemas te ayuda a separar causas, problema central y efectos, y la matriz DAFO a identificar debilidades, amenazas, fortalezas y oportunidades de ese contexto.",
          terminos: ["arbol-problemas", "dafo"]
        },
        {
          id: "sin-diagnostico",
          etiqueta: "Si intervienes sin diagnóstico propio",
          via: "int",
          resumen: "Es muy habitual. Apóyate en datos secundarios (INE, observatorios, memorias de servicios), en el benchmarking de buenas prácticas y en un mapa de actores. Para priorizar y analizar causas, la matriz de Hanlon y el diagrama de Ishikawa. Unas pocas entrevistas a informantes clave pueden enriquecer mucho el diagnóstico.",
          terminos: ["datos-estadisticos", "benchmarking", "mapa-actores", "hanlon", "ishikawa", "informantes-clave"]
        }
      ],
      ejercicio: {
        intro: "Partimos de un tema amplio: familias y salud mental. Elige una problemática específica, concreta el contexto y la población, y formula una pregunta de investigación o un propósito de intervención. Mientras escribes, ten presentes las cuatro preguntas: dónde, quiénes, qué exactamente y hasta dónde.",
        ejemploTitulo: "El mismo tema, dos salidas",
        ejemplo: [
          "Pregunta de investigación: ¿cómo viven la sobrecarga las madres cuidadoras de familiares con trastorno mental grave?",
          "Propósito de intervención: reducir esa sobrecarga con un programa psicoeducativo."
        ],
        comparacion: "Compara lo tuyo con el ejemplo. Si no puedes decir dónde, quiénes, qué exactamente y hasta dónde, todavía puedes concretar más."
      }
    },
    {
      id: 3,
      numero: "03",
      titulo: "Cómo formular objetivos",
      gancho: "El bloque estrella de hoy",
      minutos: 15,
      nucleo: true,
      intro: [
        "Si hay una parte del TFM en la que merece la pena invertir tiempo, es esta. Los objetivos guían todo lo demás y son lo primero que mira el tribunal.",
        "Dicen qué quieres conseguir y orientan las decisiones posteriores: qué técnicas usas, con quién, qué resultados presentas y qué concluyes."
      ],
      general: "Solo uno. Responde directamente al problema planteado y expresa la meta global del trabajo.",
      especificos: "Unos pocos, normalmente entre tres y cinco. Concretan el general en pasos, y cada uno tiene que poder alcanzarse con tu diseño. Si sumas los específicos, deberías llegar al general.",
      cualidades: [
        { id: "claros", titulo: "Claros", texto: "Se entienden a la primera." },
        { id: "precisos", titulo: "Precisos", texto: "Dicen exactamente qué." },
        { id: "coherentes", titulo: "Coherentes", texto: "Con el problema y entre sí." },
        { id: "viables", titulo: "Viables", texto: "Se pueden alcanzar con tus recursos y tu tiempo." }
      ],
      truco: "Lee tus objetivos en voz alta justo después del planteamiento del problema. Si suenan a otro trabajo, hay que ajustarlos.",
      verbosIntro: "El verbo indica qué tipo de trabajo estás haciendo. Es lo primero que mira el tribunal. Cada verbo de saber implica un nivel distinto: describir no es lo mismo que comparar o explicar. Un verbo de intervención en una investigación (o al revés) indica que el planteamiento todavía no está claro.",
      verbosAyuda: "Elige un verbo y colócalo en Saber, Cambiar o Verbo vacío. Puedes arrastrarlo, pulsar el verbo y después la columna, o, con el verbo enfocado, pulsar 1 (Saber), 2 (Cambiar), 3 (Verbo vacío) o 0 (devolverlo al montón).",
      verbos: [
        { id: "analizar", texto: "analizar", grupo: "saber", porque: "«Analizar» es de saber: observas y explicas. No pide cambiar la realidad." },
        { id: "describir", texto: "describir", grupo: "saber", porque: "«Describir» es de saber, y no es lo mismo que comparar o explicar: se queda en cómo es algo." },
        { id: "comparar", texto: "comparar", grupo: "saber", porque: "«Comparar» es de saber: pones fenómenos o grupos en relación." },
        { id: "comprender", texto: "comprender", grupo: "saber", porque: "«Comprender» es de saber: buscas significados y experiencias." },
        { id: "identificar", texto: "identificar", grupo: "saber", porque: "«Identificar» es de saber: localizas factores, patrones o elementos." },
        { id: "explorar", texto: "explorar", grupo: "saber", porque: "«Explorar» es de saber: te acercas a algo que todavía no está bien descrito." },
        { id: "prevenir", texto: "prevenir", grupo: "cambiar", porque: "«Prevenir» es de cambiar: actúas antes de que el problema aparezca o crezca." },
        { id: "reducir", texto: "reducir", grupo: "cambiar", porque: "«Reducir» es de cambiar: buscas que algo disminuya en las personas o en el contexto." },
        { id: "fortalecer", texto: "fortalecer", grupo: "cambiar", porque: "«Fortalecer» es de cambiar: refuerzas una capacidad o un recurso." },
        { id: "capacitar", texto: "capacitar", grupo: "cambiar", porque: "«Capacitar» es de cambiar: las personas aprenden a hacer algo que antes no hacían igual." },
        { id: "mejorar", texto: "mejorar", grupo: "cambiar", porque: "«Mejorar» es de cambiar: esperas un cambio a mejor en una situación concreta." },
        { id: "promover", texto: "promover", grupo: "cambiar", porque: "«Promover» es de cambiar: impulsas una práctica, una competencia o un recurso." },
        { id: "conocer", texto: "conocer", grupo: "vacio", porque: "«Conocer» no dice qué resultado esperas. ¿Quieres describir, analizar, comprender?" },
        { id: "abordar", texto: "abordar", grupo: "vacio", porque: "«Abordar» no dice qué resultado esperas. Si tu objetivo es «abordar la violencia filio-parental», ¿cómo sabrás que lo has conseguido?" },
        { id: "trabajar", texto: "trabajar", grupo: "vacio", porque: "«Trabajar» no dice qué resultado esperas. Cámbialo por un verbo de saber o de cambiar." }
      ],
      dosObjetivos: {
        tema: "Violencia filio-parental",
        nota: "Mismo punto de partida y dos trabajos distintos. Los dos dicen con quién y en qué contexto, o mediante qué. Esa concreción es la que los hace trabajables.",
        investigacion: { verbo: "Analizar", resto: "la relación entre la comunicación familiar disfuncional y las conductas de violencia filio-parental en adolescentes de centros educativos secundarios.", nota: "Observas y explicas una relación entre dos fenómenos. El producto es conocimiento sobre esa relación." },
        intervencion: { verbo: "Reducir", resto: "la frecuencia e intensidad de los episodios de violencia filio-parental mediante un programa psicoeducativo de reestructuración de límites familiares.", nota: "Diseñas un programa para cambiar una situación. El producto es un programa psicoeducativo con sus actividades y su evaluación." }
      },
      erroresIntro: "Estos errores aparecen mucho. Si reconoces alguno, se arregla.",
      errores: [
        { titulo: "Objetivos vagos o demasiado amplios", texto: "«Conocer la situación de las familias». No se sabe qué, de quién ni dónde." },
        { titulo: "Disfrazar actividades o tareas de objetivos", texto: "«Realizar un taller», «hacer entrevistas». Eso es lo que haces, no lo que quieres conseguir." },
        { titulo: "Meter dos metas distintas en un mismo objetivo", texto: "«Analizar… y reducir…». Si un objetivo une dos verbos con una «y», probablemente son dos objetivos (o incluso dos modalidades mezcladas)." },
        { titulo: "Prometer lo que tu diseño no puede dar", texto: "«Demostrar la eficacia del programa» en un proyecto que no se va a ejecutar, o «explicar las causas» con cinco entrevistas." },
        { titulo: "Verbos que no expresan el resultado que buscas", texto: "Volvemos a «abordar», «trabajar», «tratar». No dicen qué resultado esperas." }
      ],
      errorBonus: "También pasa usar verbos de intervención en una investigación, o al revés. Es señal de que el planteamiento todavía no está claro.",
      piezasIntro: "La confusión más frecuente es mezclar objetivo, actividad e indicador. Cada uno responde a una pregunta distinta.",
      piezas: [
        { id: "obj", frase: "Fortalecer la comunicación asertiva en familias con adolescentes en situación de riesgo psicosocial", correcta: "objetivo", porque: "Es un objetivo: dice lo que quieres conseguir. No dice lo que vas a hacer ni cómo lo medirás." },
        { id: "act", frase: "Taller de seis sesiones sobre comunicación familiar", correcta: "actividad", porque: "Es una actividad: el medio, lo que haces para conseguir el objetivo. Hacer el taller no es el objetivo." },
        { id: "ind", frase: "El 70 % de las familias aplican técnicas de escucha activa al terminar el taller", correcta: "indicador", porque: "Es un indicador: cómo sabrás si lo has conseguido (un porcentaje, unas familias, un cambio observable y un momento)." }
      ],
      conclusiones: "¿Y las conclusiones? Son lo que aprendes al final, a partir de tus resultados (o, en intervención, de tu diseño). No se escriben antes. Es habitual ver conclusiones que repiten los objetivos: eso no es concluir.",
      laboratorioIntro: "Cuatro objetivos mal formulados. En cada uno: ¿qué falla? ¿Cómo lo arreglarías? Cuando reescribas, míralo con cuatro criterios: verbo, alcance, viabilidad y relación con el problema.",
      laboratorio: [
        {
          id: "1",
          texto: "Conocer la violencia filio-parental.",
          falla: "Es vago, el verbo no expresa un resultado y no hay población ni contexto.",
          propuesta: "Analizar los factores familiares asociados a la violencia filio-parental en adolescentes atendidos en un servicio de atención a familias de [municipio]."
        },
        {
          id: "2",
          texto: "Realizar entrevistas a familias con hijos e hijas con TDAH.",
          falla: "Es una actividad (una técnica), no un objetivo.",
          propuesta: "Comprender cómo organizan sus rutinas familiares los padres y madres de menores con TDAH. La entrevista será la técnica para conseguirlo."
        },
        {
          id: "3",
          texto: "Analizar el consumo de sustancias en adolescentes y reducirlo mediante talleres.",
          falla: "Mezcla dos metas y dos modalidades (analizar es investigar; reducir es intervenir).",
          propuesta: "Separa y elige camino. O investigas («Analizar los patrones de consumo de sustancias en adolescentes de [contexto]») o intervienes («Prevenir el consumo temprano de sustancias mediante talleres comunitarios de parentalidad positiva»)."
        },
        {
          id: "4",
          texto: "Erradicar la violencia intrafamiliar en España.",
          falla: "Es inviable para un TFM: ni la población ni el resultado son alcanzables.",
          propuesta: "Acota población, contexto y alcance: «Reducir los episodios de conflicto en familias participantes en un programa municipal de [contexto] mediante…»."
        }
      ]
    },
    {
      id: 4,
      numero: "04",
      titulo: "Metodología y evaluación",
      gancho: "La metodología no se elige: se deduce de tus objetivos",
      minutos: 15,
      nucleo: true,
      intro: [
        "La metodología no se elige porque te guste una técnica: se deduce de los objetivos. Si los objetivos están bien formulados, media metodología está ya decidida.",
        "Está al servicio de los objetivos. Para cada objetivo específico, pregúntate: con esta técnica y con estas personas, ¿puedo alcanzar este objetivo?"
      ],
      cadena: [
        { titulo: "Problema", texto: "De qué situación partes." },
        { titulo: "Objetivos", texto: "Qué quiero conseguir." },
        { titulo: "Preguntas", texto: "Qué necesito saber o lograr para cada objetivo." },
        { titulo: "Técnicas", texto: "Con qué instrumentos o actividades." },
        { titulo: "Procedimiento", texto: "Cómo, con quién y cuándo." }
      ],
      preguntaControl: "Con esta técnica y con estas personas, ¿puedo alcanzar este objetivo?",
      coherencia: "Si un objetivo no tiene una técnica o actividad que lo trabaje, o una técnica no responde a ningún objetivo, algo falla en el diseño. Una tabla de doble entrada objetivos-técnicas es una forma sencilla de comprobarlo.",
      dosLogicas: [
        { via: "inv", titulo: "Investigar", texto: "Estudiar una problemática para comprenderla o explicarla." },
        { via: "int", titulo: "Intervenir", texto: "Diseñar una respuesta organizada ante esa problemática." }
      ],
      investigar: [
        { titulo: "Enfoque", resumen: "Cuantitativo, cualitativo o mixto.", texto: "Cuantitativo (medir, relacionar, generalizar), cualitativo (comprender significados y experiencias) o mixto. El tipo de objetivo condiciona el enfoque: comprender experiencias pide algo cualitativo; medir relaciones, algo cuantitativo." },
        { titulo: "Diseño", resumen: "Exploratorio, descriptivo, correlacional, explicativo, estudio de caso o fenomenológico.", texto: "Exploratorio, descriptivo, correlacional o explicativo en lo cuantitativo; estudio de caso o fenomenológico, entre otros, en lo cualitativo. Tiene que corresponderse con el verbo del objetivo." },
        { titulo: "Población y muestra", resumen: "Muestreo probabilístico o intencional.", texto: "Muestreo probabilístico si quieres generalizar; intencional si buscas casos ricos en información. Justifica los criterios de inclusión y exclusión y cómo vas a acceder a las personas.", terminos: ["muestreo-probabilistico", "muestreo-intencional"] },
        { titulo: "Técnicas", resumen: "Cuestionarios, entrevistas, grupos focales u observación.", texto: "Cuestionarios y escalas validadas, entrevistas en profundidad, grupos focales u observación sistemática. Elige la que te permite alcanzar cada objetivo, no la que te resulta más cómoda." },
        { titulo: "Análisis", resumen: "Estadístico (SPSS, R) o de contenido y discurso (Atlas.ti, NVivo).", texto: "Estadístico (SPSS, R) o de contenido y discurso (Atlas.ti, NVivo). Anticipa en el diseño cómo vas a analizar los datos." }
      ],
      plusCalidad: "Un plus de calidad: usar instrumentos validados, triangular datos y cuidar la ética (consentimiento informado, confidencialidad y, si procede, autorización del comité de ética).",
      intervenirIntro: "En un proyecto de intervención, la metodología es el diseño del programa. Explica por qué eliges el enfoque. El sistémico encaja especialmente bien con este máster.",
      intervenir: [
        { titulo: "Enfoque", resumen: "Sistémico, comunitario, de promoción, preventivo, psicoeducativo o participativo.", texto: "Explica por qué lo eliges. El sistémico encaja especialmente bien con este máster.", terminos: ["enfoque-sistemico", "enfoque-comunitario", "enfoque-promocion", "enfoque-preventivo", "enfoque-psicoeducativo", "enfoque-participativo"] },
        { titulo: "Método", resumen: "Ciclo del proyecto y Enfoque del Marco Lógico: del árbol de problemas al árbol de objetivos.", texto: "Del árbol de problemas pasas al árbol de objetivos (las causas se convierten en objetivos específicos) y de ahí a la planificación.", terminos: ["ciclo-proyecto", "marco-logico", "arbol-objetivos"] },
        { titulo: "Destinatarios", resumen: "A quién va dirigido y quién se beneficia.", texto: "A quién va dirigido directamente y quién se beneficia de forma indirecta. Incluye criterios de acceso y cómo vas a captar a los participantes.", terminos: ["captacion"] },
        { titulo: "Actividades", resumen: "Talleres, orientación o mediación, genogramas y ecomapas.", texto: "Talleres y dinámicas grupales, orientación o mediación familiar, genogramas y ecomapas (muy coherentes con el enfoque sistémico). Incluye las guías de sesiones y los materiales, mejor en anexos.", terminos: ["orientacion", "mediacion", "genograma", "ecomapa"] },
        { titulo: "Planificación", resumen: "Gantt, recursos, captación y viabilidad.", texto: "Cronograma (diagrama de Gantt), recursos humanos, materiales y económicos (un presupuesto realista), estrategia de captación y análisis de viabilidad.", terminos: ["gantt", "captacion", "viabilidad"] }
      ],
      evaluarIntro: "Aunque el proyecto no se ejecute, la evaluación tiene que estar diseñada. Es uno de los apartados que más se olvida o se resuelve con una frase. Los tres instrumentos tienen que estar en los anexos, listos para usarse: con sus ítems, sus escalas de respuesta y el momento en que se aplican.",
      evaluar: [
        { titulo: "Proceso", pregunta: "¿Se hizo lo previsto?", resumen: "Asistencia, participación y cumplimiento de las sesiones.", termino: "eval-proceso" },
        { titulo: "Resultado", pregunta: "¿Funcionó el programa?", resumen: "Aprendizaje y aplicación en la vida cotidiana.", termino: "eval-resultado" },
        { titulo: "Satisfacción", pregunta: "¿Les resultó útil?", resumen: "Valoración de contenidos y dinámicas.", termino: "eval-satisfaccion" }
      ],
      instrumentos: ["hoja-asistencia", "pretest", "encuesta-satisfaccion"],
      indicadorIntro: "La fórmula es: % o número, más destinatarios, más cambio observable, más plazo. Cada objetivo específico necesita al menos un indicador, y cada indicador necesita un instrumento que lo mida.",
      indicadorEjemplo: {
        frase: "El 75 % de las familias aplican técnicas de escucha activa al finalizar el taller",
        piezas: [
          ["75 %", "cuánto"],
          ["las familias", "quiénes"],
          ["aplican técnicas de escucha activa", "qué cambia"],
          ["al finalizar el taller", "cuándo"]
        ]
      },
      indicadorMal: "«Las familias mejoran su comunicación» no dice cuántas, cuánto ni cuándo. Si falta una pieza, el indicador no se puede medir.",
      indicadorMini: "Para el objetivo «Fortalecer la comunicación asertiva…», un indicador posible es: «El 60 % de las familias participantes aumentan su puntuación en la escala de comunicación asertiva entre el pre-test y el post-test, al terminar la sexta sesión».",
      diseno: {
        intro: "Lee el objetivo general y la metodología propuesta. Marca qué piezas no encajan.",
        objetivo: "Comprender las experiencias subjetivas y las estrategias de afrontamiento de las madres cuidadoras de familiares con trastorno mental grave.",
        metodologia: "Cuestionario cerrado a 300 personas de la población general y un taller psicoeducativo de seis sesiones para reducir el estrés.",
        piezas: [
          { id: "objetivo", texto: "El objetivo general (comprender experiencias subjetivas y estrategias de afrontamiento).", encaja: true, nota: "El objetivo, por sí solo, puede sostener una investigación cualitativa. Lo que no encaja es cómo se propone hacerlo." },
          { id: "cuestionario", texto: "Cuestionario cerrado.", encaja: false, nota: "«Comprender experiencias subjetivas y estrategias de afrontamiento» pide un enfoque cualitativo (entrevistas en profundidad, grupos focales), no un cuestionario cerrado." },
          { id: "poblacion", texto: "300 personas de la población general.", encaja: false, nota: "La población no es la del objetivo. Deberían ser madres cuidadoras de familiares con trastorno mental grave, no la población general. Para un enfoque cualitativo bastaría una muestra intencional pequeña." },
          { id: "taller", texto: "Un taller psicoeducativo de seis sesiones para reducir el estrés.", encaja: false, nota: "El taller psicoeducativo es una actividad de intervención: en una investigación sobra." }
        ],
        alternativa: "Si lo que se quiere es reducir el estrés, el TFM debería ser un Proyecto de Intervención, con objetivos de intervención (por ejemplo, capacitar a las familiares en manejo del estrés y prevención de la sobrecarga) y su evaluación.",
        cierre: "Cada pieza por separado es razonable. El problema es que no encajan. Eso es exactamente lo que mira un tribunal."
      }
    },
    {
      id: 5,
      numero: "05",
      titulo: "Cómo estructurar el trabajo",
      gancho: "Cada apartado tiene un trabajo que hacer",
      minutos: 10,
      nucleo: false,
      intro: [
        "Cada apartado tiene un trabajo que hacer dentro del argumento global. No es un índice que rellenar: es el orden en el que cuentas tu historia."
      ],
      apartados: [
        { titulo: "Introducción y justificación", funcion: "Por qué importa", texto: "Presenta el problema, su relevancia académica y social, y adelanta qué vas a hacer." },
        { titulo: "Marco teórico", funcion: "En qué te apoyas", texto: "Conceptos, teorías y evidencias que sostienen tu planteamiento." },
        { titulo: "Objetivos y metodología", funcion: "Qué buscas y cómo", texto: "Es el corazón del diseño: qué quieres conseguir y cómo lo vas a conseguir." },
        { titulo: "Resultados o propuesta de intervención", funcion: "Qué has hecho", texto: "Los hallazgos de tu investigación o el programa completo que has diseñado." },
        { titulo: "Conclusiones", funcion: "Qué aporta tu trabajo", texto: "Responden a los objetivos, reconocen limitaciones y proponen líneas futuras." }
      ],
      regla: "Si un apartado no ayuda a responder a tu problema ni a desarrollar tus objetivos, sobra. Evita apartados que acumulan información sin contribuir al hilo.",
      caminos: {
        ojo: "El marco teórico no es un diccionario de definiciones. Úsalo para argumentar. Si una definición no se usa después, probablemente sobra.",
        filas: [
          {
            titulo: "Marco teórico",
            investigacion: "Fundamenta tus variables o categorías y te deja contrastar teorías con tus hallazgos. Lo que expones aquí tiene que reaparecer al interpretar los resultados.",
            intervencion: "Justifica la gravedad del problema (datos, prevalencia, consecuencias) y respalda tu modelo de intervención, por ejemplo el enfoque sistémico. Explica por qué ese modelo es adecuado para estas personas."
          },
          {
            titulo: "Producto final",
            investigacion: "Informe con resultados empíricos, discusión teórica y conclusiones.",
            intervencion: "Programa completo (objetivos, actividades, tiempos, recursos y evaluación) listo para ejecutarse."
          }
        ]
      }
    },
    {
      id: 6,
      numero: "06",
      titulo: "Fuentes y redacción académica",
      gancho: "Citar bien también es pensar bien",
      minutos: 10,
      nucleo: false,
      intro: [
        "Citar bien también es pensar bien: cómo eliges y usas tus fuentes dice mucho de la calidad de tu razonamiento."
      ],
      pasos: [
        { titulo: "Busca", resumen: "Bases de datos académicas, repositorios, informes de organismos oficiales y observatorios.", texto: "Busca en bases de datos académicas, repositorios institucionales e informes de organismos oficiales y observatorios. Google Académico sirve para empezar, pero no debería ser la única vía." },
        { titulo: "Filtra", resumen: "Quédate con fuentes fiables, actuales y que de verdad tratan tu problema.", texto: "Quédate con fuentes fiables (revisadas por pares u oficiales), actuales y que de verdad tratan tu problema. Más fuentes no es mejor; mejores fuentes, sí." },
        { titulo: "Usa", resumen: "Para construir tu marco y justificar decisiones. No para acumular citas.", texto: "Las fuentes sirven para construir tu marco y justificar tus decisiones, no para acumular citas. Cada cita debería estar ahí por una razón." }
      ],
      apa: [
        "Cita en el texto y referencia completa al final, siempre las dos.",
        "Parafrasea con tus palabras y cita la fuente.",
        "La cita literal, entre comillas y con página.",
        "Plagio: ni por despiste. Copiar sin citar, aunque sea un párrafo, es plagio."
      ],
      gestor: "Usa un gestor de referencias (Zotero o Mendeley) desde el principio: genera las referencias en APA y evita errores de última hora. APA 7.ª edición es la norma que piden las indicaciones del máster.",
      escribirIntro: "Un TFM puede tener muy buen diseño y perder fuerza por cómo está escrito. Escribir bien es hacer fácil la lectura al tribunal.",
      cualidades: [
        { titulo: "Claridad", texto: "Frases que se entienden a la primera. Si una frase necesita releerse, divídela." },
        { titulo: "Precisión", texto: "Cada término dice exactamente lo que quieres decir. Evita los términos vagos o intercambiables." },
        { titulo: "Cohesión", texto: "Párrafos conectados con buenas transiciones, de forma que quien lee siempre sepa por qué viene lo que viene." },
        { titulo: "Tono académico", texto: "Riguroso, pero sin enrevesar. Académico no significa complicado." }
      ],
      revisionTexto: ["Estructura de párrafos", "Transiciones", "Repeticiones", "Que llames a las cosas siempre igual (consistencia terminológica)"],
      consistencia: "Si hablas de «personas cuidadoras», no alternes con «familiares» o «cuidadores informales» sin explicarlo.",
      enVozAlta: "Lee tu texto en voz alta. Donde te trabas, quien lee también se va a trabar.",
      iaIntro: "La IA puede ser un buen apoyo, pero el TFM es tuyo: tienes que entender, verificar y poder defender todo lo que entregas. En la defensa se nota quién ha hecho su trabajo: si no puedes explicar un párrafo, no debería estar en tu TFM.",
      iaAyuda: ["Buscar y explorar un tema", "Organizar ideas", "Revisar tu texto (claridad, errores)", "Generar ideas de partida cuando estás bloqueado"],
      iaOjo: [
        "Verifica todo, también las referencias: a veces se las inventa, y una referencia inexistente en un TFM es un problema serio.",
        "Sé transparente sobre cómo la has usado, según lo que indiquen las normas del máster.",
        "El contenido final es responsabilidad tuya."
      ],
      iaItems: [
        { id: "buscar", texto: "Usarla para buscar y explorar un tema.", correcta: "razonable", porque: "Buscar y explorar es un uso de apoyo. Luego verificas lo que te llevas." },
        { id: "organizar", texto: "Pedirle que organice ideas que ya tienes.", correcta: "razonable", porque: "Organizar ideas es un uso de apoyo: el contenido sigue siendo tuyo." },
        { id: "revisar", texto: "Pedirle que revise la claridad y los errores de un texto tuyo.", correcta: "razonable", porque: "Revisar claridad y errores es un uso de apoyo, sobre un texto que has escrito tú." },
        { id: "ideas", texto: "Pedir ideas de partida cuando estás bloqueado.", correcta: "razonable", porque: "Generar ideas de partida, cuando estás bloqueado, es un uso de apoyo. Después las conviertes en decisiones tuyas." },
        { id: "referencias", texto: "Dejar en el TFM una referencia que no has comprobado.", correcta: "arriesgado", porque: "A veces se inventa las referencias. Una referencia inexistente es un problema serio: verifica todo." },
        { id: "opaco", texto: "No indicar cómo la has usado.", correcta: "arriesgado", porque: "Conviene ser transparente sobre cómo la has usado, según lo que indiquen las normas del máster." },
        { id: "autor", texto: "Entregar párrafos que no sabrías explicar.", correcta: "arriesgado", porque: "El contenido final es responsabilidad tuya. Si no puedes explicar un párrafo, no debería estar en tu TFM." }
      ]
    },
    {
      id: 7,
      numero: "07",
      titulo: "Revisión y evaluación",
      gancho: "No dejes la revisión para el final",
      minutos: 10,
      nucleo: false,
      intro: [
        "No dejes la revisión para el final. Reserva tiempo en el calendario solo para revisar (contenido, coherencia global y formato) y usa la guía, la plantilla y la rúbrica como autoevaluación antes de cada entrega."
      ],
      roles: [
        { titulo: "Tu director o directora", texto: "Orienta, hace seguimiento, revisa tus entregas y autoriza el depósito. No es coautor ni coautora, y no te pone la nota. Que autorice el depósito no garantiza una nota concreta." },
        { titulo: "La comisión evaluadora", texto: "Es quien califica." }
      ],
      grupos: [
        {
          id: "formal",
          titulo: "Revisión formal",
          items: [
            { id: "citas", texto: "Las citas del texto y las referencias finales coinciden una a una." },
            { id: "tablas", texto: "Tablas, figuras y anexos están revisados." },
            { id: "plantilla", texto: "Cumples los requisitos de presentación de la plantilla." }
          ]
        },
        {
          id: "fondo",
          titulo: "Revisión de fondo",
          items: [
            { id: "historia", texto: "Problema, justificación, objetivos, metodología, desarrollo y conclusiones cuentan la misma historia." },
            { id: "lee-objetivos", texto: "Has leído seguidos los objetivos y las conclusiones, y se responden." }
          ]
        },
        {
          id: "intervencion",
          titulo: "Si intervienes",
          nota: "Estas comprobaciones suman cuando tu camino es un proyecto de intervención.",
          items: [
            { id: "actividades", texto: "Cada objetivo específico tiene actividades e indicadores." },
            { id: "anexos", texto: "Los instrumentos de evaluación están diseñados en los anexos." }
          ]
        }
      ]
    },
    {
      id: 8,
      numero: "08",
      titulo: "De la entrega a la defensa",
      gancho: "Tu momento de explicar lo que has hecho",
      minutos: 10,
      nucleo: false,
      intro: [
        "Es tu momento de explicar lo que has hecho y por qué. Si el trabajo es coherente, la defensa es mucho más fácil, porque cuentas las decisiones que ya tomaste.",
        "La defensa consiste en explicar y justificar el trabajo, no en resumirlo entero. Es la misma cadena del TFM, contada en voz alta."
      ],
      pasos: [
        { titulo: "Problema y justificación", texto: "Por qué importa." },
        { titulo: "Objetivos", texto: "Qué buscabas." },
        { titulo: "Metodología", texto: "Cómo lo hiciste y por qué así." },
        { titulo: "Resultados o propuesta de intervención", texto: "Qué has obtenido o diseñado." },
        { titulo: "Conclusiones y aportaciones", texto: "Qué aporta tu trabajo y qué limitaciones tiene." }
      ],
      tips: [
        "Selecciona solo lo esencial. No cabe todo, y no hace falta. Prioriza lo que muestra la coherencia de tus decisiones.",
        "Diapositivas claras y legibles, sin sobrecargar: pocas palabras, letra grande, y tablas o esquemas en lugar de párrafos.",
        "Ensaya con cronómetro, ajustándote al tiempo que marquen las instrucciones de tu convocatoria. Ensayar en voz alta y cronometrado es lo que más diferencia marca."
      ],
      tribunalIntro: "Las preguntas del tribunal no son un ataque: son la oportunidad de demostrar que dominas tu trabajo y que es tuyo.",
      tribunal: [
        { titulo: "Escucha", frente: "La pregunta entera antes de responder.", reverso: "Puedes tomar nota y pedir que te la repitan si no la has entendido." },
        { titulo: "Responde", frente: "De forma directa, sin rodeos.", reverso: "Si la pregunta es concreta, la respuesta también." },
        { titulo: "Justifica", frente: "Tus decisiones con argumentos.", reverso: "Por qué ese enfoque, esa muestra, esa técnica o esas actividades. Aquí se nota la coherencia del trabajo." },
        { titulo: "Reconoce", frente: "Las limitaciones de tu trabajo.", reverso: "Reconocerlas no resta, suma: demuestra criterio. Mejor «es una limitación; en un trabajo futuro lo abordaría así» que defender lo indefendible." }
      ],
      cronoAyuda: "Introduce el tiempo que marquen las instrucciones de tu convocatoria. Aquí no hay una duración oficial."
    }
  ],
  idea: {
    frase: "Un buen TFM no es rellenar apartados: es un proceso coherente.",
    nota: "Si cada paso se apoya en el anterior, el trabajo se sostiene solo. Es la misma cadena: decidir, delimitar, formular, elegir el método, comunicar y defender.",
    pasos: [
      { n: "1", titulo: "Decide si quieres conocer o transformar", texto: "Investigación o intervención. El tema puede ser el mismo: cambia lo que quieres conseguir.", href: "#/parada/1" },
      { n: "2", titulo: "Delimita bien el problema", texto: "Contexto, población, fenómeno y alcance. Si alguna respuesta es «en general» o «todos», todavía no está delimitado.", href: "#/parada/2" },
      { n: "3", titulo: "Formula objetivos claros", texto: "Un general, pocos específicos, verbos que expresan resultados.", href: "#/parada/3" },
      { n: "4", titulo: "Elige una metodología adecuada", texto: "Que se deduzca de los objetivos. Con esta técnica y con estas personas, ¿puedes alcanzar este objetivo?", href: "#/parada/4" },
      { n: "5", titulo: "Comunica con rigor", texto: "Fuentes, APA y redacción clara. La estructura (parada 5) es el orden en el que cuentas ese argumento.", href: "#/parada/6", extra: "#/parada/5" },
      { n: "6", titulo: "Defiende tus decisiones", texto: "Explica y justifica, y reconoce limitaciones. Antes, revisa (parada 7).", href: "#/parada/8", extra: "#/parada/7" }
    ]
  },
  preguntas: [
    {
      id: "idea-camino",
      pregunta: "¿Mi idea encaja mejor en investigación o en intervención?",
      respuesta: [
        "Vuelve al test de la parada 1: ¿quieres saber o cambiar? Formula tu objetivo general con un verbo. El verbo suele dar la respuesta.",
        "Si quieres saber por qué ocurre algo, cómo lo viven las personas o qué factores se relacionan, vas hacia la Investigación Social. Si quieres reducir, prevenir, fortalecer o capacitar, vas hacia el Proyecto de Intervención. Si te salen las dos cosas, el tema todavía es amplio: delimítalo en la parada 2."
      ]
    },
    {
      id: "problema-delimitado",
      pregunta: "¿Cómo sé si mi problema está bien delimitado?",
      respuesta: [
        "Si puedes responder dónde, quiénes, qué exactamente y hasta dónde, está delimitado. Si alguna respuesta es «en general» o «todos», todavía no."
      ]
    },
    {
      id: "objetivos-metodologia",
      pregunta: "¿Mis objetivos se pueden alcanzar con mi metodología?",
      respuesta: [
        "Haz la tabla objetivo-técnica de la parada 4: cada objetivo con su técnica o actividad, y ninguna técnica huérfana.",
        "Pregúntate, para cada objetivo específico: con esta técnica y con estas personas, ¿puedo alcanzar este objetivo?"
      ]
    },
    {
      id: "evaluar-sin-ejecutar",
      pregunta: "¿Cómo evalúo un proyecto que no voy a ejecutar?",
      respuesta: [
        "Aunque no lo ejecutes, la evaluación tiene que estar diseñada: proceso (¿se hizo lo previsto?), resultado (¿funcionó el programa?) y satisfacción (¿les resultó útil?).",
        "Hacen falta indicadores y los instrumentos en los anexos: hoja de asistencia u observación, cuestionario pre-test/post-test y encuesta anónima de satisfacción."
      ]
    },
    {
      id: "ia-razonable",
      pregunta: "¿Qué uso de la IA es razonable?",
      respuesta: [
        "Como apoyo para buscar, organizar, revisar y generar ideas de partida. Verifica todo, también las referencias (a veces se las inventa), sé transparente según las normas del máster y no delegues la autoría.",
        "Si no puedes explicar un párrafo, no debería estar en tu TFM."
      ]
    },
    {
      id: "marco-teorico",
      pregunta: "¿Qué se espera del marco teórico?",
      otras: true,
      respuesta: [
        "No es un diccionario de definiciones. Úsalo para argumentar.",
        "En investigación fundamenta tus variables o categorías y te deja, en la discusión, contrastar las teorías con tus hallazgos. Lo que expones ahí tiene que reaparecer al interpretar los resultados.",
        "En intervención justifica la gravedad del problema (datos, prevalencia, consecuencias) y respalda tu modelo, por ejemplo el enfoque sistémico. Explica por qué ese modelo es adecuado para estas personas.",
        "Si una definición no se usa después, probablemente sobra."
      ]
    },
    {
      id: "escritura-revision",
      pregunta: "¿Cómo organizo la escritura y la revisión?",
      otras: true,
      respuesta: [
        "Escribe para que te entiendan: claridad, precisión, cohesión y tono académico sin enrevesar. Al revisar, fíjate en la estructura de los párrafos, las transiciones, las repeticiones y en llamar a las cosas siempre igual.",
        "Lee el texto en voz alta. Donde te trabas, quien lee también se traba.",
        "No dejes la revisión para el final. Reserva tiempo solo para revisar (contenido, coherencia global y formato) y usa la guía, la plantilla y la rúbrica como autoevaluación antes de cada entrega."
      ]
    },
    {
      id: "preparar-defensa",
      pregunta: "¿Cómo preparo la defensa?",
      otras: true,
      respuesta: [
        "La defensa consiste en explicar y justificar el trabajo, no en resumirlo entero. Orden: problema y justificación, objetivos, metodología, resultados o propuesta, conclusiones y aportaciones.",
        "Selecciona lo esencial, cuida que las diapositivas sean claras y ensaya en voz alta con cronómetro, ajustándote al tiempo de tu convocatoria.",
        "Cuando pregunte el tribunal: escucha la pregunta entera, responde sin rodeos, justifica tus decisiones y reconoce las limitaciones."
      ]
    }
  ],
  glosario: [
    { id: "analisis-antecedentes", termino: "Análisis de antecedentes empíricos", alias: "antecedentes empíricos", parada: 2, definicion: "Revisión de estudios previos que han investigado algo parecido, fijándote en cómo lo hicieron: diseño, muestra, instrumentos y resultados. Te ayuda a elegir y justificar tu metodología. Ejemplo: comprobar qué escalas se han usado para medir la comunicación familiar en adolescentes." },
    { id: "apa", termino: "APA 7.ª edición", alias: "apa citas referencias", parada: 6, definicion: "Norma que piden las indicaciones del máster. Siempre van las dos piezas: la cita en el texto y la referencia completa al final. Se parafrasea con tus palabras citando la fuente. La cita literal va entre comillas y con página." },
    { id: "arbol-objetivos", termino: "Árbol de objetivos", alias: "arbol de objetivos", parada: 4, definicion: "Lo que obtienes al pasar el árbol de problemas a positivo: el problema central se convierte en el objetivo general y las causas en objetivos específicos. Ejemplo: la causa «escasas habilidades de comunicación» pasa a ser «fortalecer las habilidades de comunicación familiar»." },
    { id: "arbol-problemas", termino: "Árbol de problemas", alias: "arbol de problemas", parada: 2, definicion: "Esquema que sitúa el problema central en el tronco, sus causas en las raíces y sus efectos en las ramas. Sirve para entender el problema y, después, se convierte en árbol de objetivos. Ejemplo: problema central «conflictos frecuentes entre progenitores e hijos adolescentes»; causas, «estilos educativos inconsistentes» o «falta de habilidades de comunicación»." },
    { id: "benchmarking", termino: "Benchmarking de buenas prácticas", alias: "buenas prácticas", parada: 2, definicion: "Analizar programas que ya funcionan en otros lugares para aprender de ellos: qué hacen, con quién, cómo los evalúan y qué resultados obtienen. Permite fundamentar tu propuesta en experiencias contrastadas. Ejemplo: revisar programas de educación parental evaluados en otras comunidades autónomas antes de diseñar el tuyo." },
    { id: "captacion", termino: "Captación", alias: "captacion participantes", parada: 4, definicion: "Explica cómo llegarán las personas participantes: derivación desde servicios sociales, centros educativos, carteles o redes. Ejemplo: acuerdo con el servicio municipal de familia para derivar casos y ceder una sala." },
    { id: "ciclo-proyecto", termino: "Ciclo del proyecto", alias: "diagnóstico diseño ejecución evaluación", parada: 4, definicion: "Fases por las que pasa todo proyecto: diagnóstico, diseño o planificación, ejecución y evaluación. Un TFM de intervención cubre el diagnóstico y el diseño, y deja preparadas la ejecución y la evaluación. Sirve para ordenar los apartados y explicar en qué punto del ciclo se queda el trabajo." },
    { id: "cita-literal", termino: "Cita literal", alias: "cita textual", parada: 6, definicion: "Reproducción de las palabras de una fuente. En APA va entre comillas y con la página. Junto a ella, la referencia completa al final." },
    { id: "comision", termino: "Comisión evaluadora", alias: "tribunal califica", parada: 7, definicion: "Quien califica el TFM. Tu director o directora orienta, hace seguimiento, revisa las entregas y autoriza el depósito, pero no es coautor ni coautora y no pone la nota. Que autorice el depósito no garantiza una nota concreta." },
    { id: "perla", termino: "Criterios PERLA", alias: "pertinencia economía recursos legalidad aceptabilidad factibilidad", parada: 2, definicion: "En la matriz de Hanlon, la factibilidad se valora con cinco criterios: pertinencia, economía, recursos, legalidad y aceptabilidad." },
    { id: "gantt", termino: "Cronograma (diagrama de Gantt)", alias: "gantt cronograma", parada: 4, definicion: "Tabla con las actividades en filas y el tiempo (semanas o meses) en columnas. Unas barras indican cuándo empieza y termina cada una. En el TFM muestra que el programa es realista: incluye la captación, las sesiones, la evaluación y el cierre. Ejemplo: captación en septiembre, pre-test en octubre, seis sesiones de octubre a noviembre y post-test en diciembre." },
    { id: "pretest", termino: "Cuestionario pre-test / post-test", alias: "pretest postest pre test post test", parada: 4, definicion: "El mismo instrumento aplicado antes de empezar y al terminar el programa, para comparar las puntuaciones y ver si ha habido cambio. Lo ideal es usar escalas validadas (por ejemplo, de comunicación familiar o de sobrecarga del cuidador) o, si se crea uno propio, que sus ítems se correspondan con los indicadores. Una mejora entre pre y post apunta a que el programa funciona, aunque sin grupo de control no prueba por sí sola que el cambio se deba al programa." },
    { id: "datos-estadisticos", termino: "Datos estadísticos (INE, observatorios)", alias: "ine observatorios memorias fuentes secundarias", parada: 2, definicion: "Fuentes secundarias oficiales que muestran la magnitud y la evolución del problema. Sirven para justificar la necesidad cuando no puedes recoger datos propios. Ejemplo: datos del INE sobre hogares monoparentales, o memorias de la Fiscalía y de observatorios sobre violencia filio-parental." },
    { id: "ishikawa", termino: "Diagrama de Ishikawa", alias: "espina de pescado", parada: 2, definicion: "También llamado espina de pescado: el problema se sitúa en la cabeza y las causas se agrupan por categorías en las espinas (por ejemplo, factores personales, familiares, sociales e institucionales). Ayuda a no quedarse en una sola causa. Ejemplo: causas de la sobrecarga de las cuidadoras: falta de apoyo familiar, escasez de recursos de respiro, desconocimiento del trastorno." },
    { id: "ecomapa", termino: "Ecomapa", alias: "eco mapa", parada: 4, definicion: "Representa a la familia en el centro y sus relaciones con el entorno: escuela, trabajo, servicios sociales, salud, amistades. Las líneas indican si cada relación es fuerte, débil o conflictiva y hacia dónde fluyen los apoyos. Sirve para detectar redes de apoyo y aislamiento. Funciona muy bien junto al genograma." },
    { id: "encuesta-satisfaccion", termino: "Encuesta anónima de satisfacción", alias: "satisfacción likert", parada: 4, definicion: "Combina ítems tipo Likert (por ejemplo, de 1 «nada de acuerdo» a 5 «totalmente de acuerdo») con preguntas abiertas como «¿qué cambiarías?» o «¿qué te ha resultado más útil?». El anonimato reduce el sesgo de deseabilidad social: las personas responden con más sinceridad si no se las puede identificar." },
    { id: "enfoque-comunitario", termino: "Enfoque comunitario", alias: "comunitario", parada: 4, definicion: "Sitúa la intervención en el barrio o municipio y moviliza sus recursos: asociaciones, servicios, escuelas y redes vecinales. En el TFM aparece en la coordinación con otros agentes y en actividades abiertas a la comunidad. Ejemplo: una red de apoyo entre familias cuidadoras con el centro de salud y una asociación local." },
    { id: "enfoque-promocion", termino: "Enfoque de promoción", alias: "promoción", parada: 4, definicion: "Busca reforzar capacidades y recursos positivos (bienestar, competencias, autonomía) más que corregir un déficit. Encaja con objetivos con verbos como fortalecer o promover. Ejemplo: un programa de parentalidad positiva para familias sin un problema declarado." },
    { id: "marco-logico", termino: "Enfoque del Marco Lógico", alias: "marco lógico matriz", parada: 4, definicion: "Herramienta de planificación que ordena el proyecto en una matriz: objetivos (general, específicos, resultados y actividades), indicadores, fuentes de verificación (de dónde sale el dato) y supuestos (condiciones externas que tienen que cumplirse). En el TFM obliga a que cada objetivo tenga su indicador y su forma de comprobarlo. Ejemplo: indicador «70 % de familias aplican escucha activa», fuente «cuestionario post-test», supuesto «las familias asisten al menos a 4 sesiones»." },
    { id: "enfoque-participativo", termino: "Enfoque participativo", alias: "participativo", parada: 4, definicion: "Las personas destinatarias intervienen en el diagnóstico, el diseño o la evaluación del programa, no solo lo reciben. En el TFM se ve en grupos de consulta, comisiones mixtas o evaluaciones compartidas. Ejemplo: diseñar con un grupo de madres cuidadoras los horarios y temas de las sesiones." },
    { id: "enfoque-preventivo", termino: "Enfoque preventivo", alias: "preventivo universal selectivo indicado", parada: 4, definicion: "Actúa antes de que aparezca el problema o en sus primeras señales. Puede ser universal (toda una población), selectivo (grupos de riesgo) o indicado (primeros síntomas). Conviene decir en el TFM cuál de los tres usas. Ejemplo: talleres de prevención del consumo temprano para familias con hijos de 10 a 12 años." },
    { id: "enfoque-psicoeducativo", termino: "Enfoque psicoeducativo", alias: "psicoeducativo", parada: 4, definicion: "Combina información y entrenamiento práctico para que las personas comprendan una situación y aprendan a manejarla. En el TFM se traduce en sesiones estructuradas con contenidos, dinámicas y tareas para casa. Ejemplo: sesiones para familiares de personas con trastorno mental grave sobre la enfermedad y el manejo del estrés." },
    { id: "enfoque-sistemico", termino: "Enfoque sistémico", alias: "sistémico familia sistema", parada: 4, definicion: "Entiende a la familia como un sistema en el que cada miembro influye en los demás: el problema no está en una persona, sino en las relaciones y patrones de interacción. En el TFM se nota en que el programa trabaja con la familia en su conjunto y con su entorno. Encaja especialmente bien con este máster. Ejemplo: en violencia filio-parental, trabajar los límites y la comunicación de todo el sistema familiar, no solo la conducta del adolescente." },
    { id: "informantes-clave", termino: "Entrevistas a informantes clave", alias: "informantes", parada: 2, definicion: "Conversaciones breves con personas que conocen bien el problema o el contexto (profesionales, responsables de entidades, familias). Aportan información cualitativa que los datos secundarios no recogen. Ejemplo: entrevistar a la trabajadora social y a la psicóloga de un servicio de orientación familiar sobre las demandas más frecuentes." },
    { id: "estado-cuestion", termino: "Estado de la cuestión", alias: "estado del arte", parada: 2, definicion: "Panorama ordenado de lo que se ha investigado sobre el tema: autores, enfoques, resultados principales y vacíos. Es menos formal que una revisión sistemática y sirve para localizar el hueco que justifica tu pregunta. Ejemplo: qué se sabe sobre la sobrecarga de las personas cuidadoras y qué falta por estudiar en el contexto español." },
    { id: "eval-proceso", termino: "Evaluación de proceso", alias: "proceso", parada: 4, definicion: "Comprueba si el programa se desarrolla como estaba previsto: si se hacen las sesiones planificadas, con la participación esperada y en los tiempos marcados. Se realiza durante la ejecución, sesión a sesión, y la registra el equipo profesional. Sirve para detectar a tiempo desajustes (abandonos, sesiones que no funcionan) y corregirlos. Instrumento: hoja de asistencia u observación. Pregunta: ¿se hizo lo previsto?" },
    { id: "eval-resultado", termino: "Evaluación de resultado", alias: "resultado", parada: 4, definicion: "Mide si se ha conseguido el cambio que buscaban los objetivos específicos. Compara la situación de los participantes antes y después del programa usando los indicadores. Si el indicador decía «el 75 % de las familias aplican técnicas de escucha activa», comprueba si se ha llegado a ese 75 %. Instrumento: cuestionario pre-test/post-test. Pregunta: ¿funcionó el programa?" },
    { id: "eval-satisfaccion", termino: "Evaluación de satisfacción", alias: "satisfacción", parada: 4, definicion: "Recoge cómo han vivido el programa las personas participantes: utilidad percibida, contenidos, dinámicas, horarios y profesionales. Se aplica al final (y, si se quiere, a mitad del programa). No mide el cambio, pero ayuda a mejorar el diseño y a entender por qué algo ha funcionado o no. Instrumento: encuesta anónima de satisfacción. Pregunta: ¿les resultó útil?" },
    { id: "fuentes-verificacion", termino: "Fuentes de verificación", alias: "verificación", parada: 4, definicion: "En el Marco Lógico, de dónde sale el dato del indicador. Ejemplo: «cuestionario post-test»." },
    { id: "genograma", termino: "Genograma", alias: "genograma familiar", parada: 4, definicion: "Representación gráfica de la familia en al menos tres generaciones, con sus miembros, vínculos y acontecimientos relevantes (separaciones, enfermedades, conflictos). Se usa para evaluar y para que la familia vea sus propios patrones. En el TFM puede ser actividad de una sesión e instrumento de diagnóstico." },
    { id: "gestor-referencias", termino: "Gestor de referencias", alias: "zotero mendeley", parada: 6, definicion: "Programa que conviene usar desde el principio (Zotero o Mendeley): genera las referencias en APA y evita errores de última hora." },
    { id: "hoja-asistencia", termino: "Hoja de asistencia u observación", alias: "asistencia observación", parada: 4, definicion: "Registra quién asiste a cada sesión y cómo participa. Puede ser una tabla sencilla: filas con las personas o familias, columnas con las sesiones, y casillas para asistencia y nivel de participación (por ejemplo, de 1 a 3), más un espacio para observaciones cualitativas. Es la base de la evaluación de proceso." },
    { id: "indicador", termino: "Indicador", alias: "indicadores", parada: 4, definicion: "Cómo sabrás si has conseguido un objetivo. Fórmula: % o número, destinatarios, cambio observable y plazo. Cada objetivo específico necesita al menos uno, y cada indicador necesita un instrumento que lo mida. Ejemplo: «El 75 % de las familias aplican técnicas de escucha activa al finalizar el taller»." },
    { id: "investigacion-social", termino: "Investigación Social", alias: "investigar", parada: 1, definicion: "Modalidad cuyo fin es generar conocimiento: explicar, comprender o analizar una realidad social o familiar. Parte de una pregunta de investigación que nace de un hueco en la literatura. Entregas un informe con resultados empíricos, discusión y conclusiones." },
    { id: "likert", termino: "Ítem tipo Likert", alias: "likert escala", parada: 4, definicion: "Forma de preguntar en la encuesta de satisfacción, por ejemplo de 1 «nada de acuerdo» a 5 «totalmente de acuerdo», a menudo junto a preguntas abiertas." },
    { id: "mapa-actores", termino: "Mapa de actores", alias: "actores", parada: 2, definicion: "Representación de las personas, entidades e instituciones relacionadas con el problema, con su papel, su interés y su influencia. Ayuda a ver con quién coordinarse y de quién depende la viabilidad. Ejemplo: servicios sociales, centros educativos, salud mental, asociaciones de familias y juzgados de menores." },
    { id: "dafo", termino: "Matriz DAFO / DOFA", alias: "dafo dofa debilidades amenazas fortalezas oportunidades", parada: 2, definicion: "Cuadro de cuatro casillas: Debilidades y Fortalezas (internas al contexto o la entidad) y Amenazas y Oportunidades (externas). Ayuda a valorar desde dónde se puede intervenir y con qué recursos. Ejemplo: en un servicio municipal de familia, fortaleza: equipo con formación sistémica; amenaza: recortes presupuestarios." },
    { id: "hanlon", termino: "Matriz de priorización (Hanlon)", alias: "hanlon magnitud severidad", parada: 2, definicion: "Método para decidir qué problema abordar primero, puntuando cada uno según su magnitud (a cuántas personas afecta), su severidad (gravedad de sus consecuencias) y la eficacia de la solución disponible, y multiplicando por la factibilidad (criterios PERLA). Útil cuando el diagnóstico detecta varias necesidades. Ejemplo: elegir entre absentismo escolar, conflictos familiares o aislamiento de las personas cuidadoras." },
    { id: "mediacion", termino: "Mediación familiar", alias: "mediación", parada: 4, definicion: "Procedimiento voluntario en el que una persona mediadora imparcial ayuda a los miembros de la familia a comunicarse y a llegar a acuerdos en un conflicto. En el TFM puede ser una actividad o un recurso del programa, con su número de sesiones y sus requisitos. Ejemplo: mediación entre progenitores e hijo adolescente para pactar normas de convivencia." },
    { id: "muestreo-intencional", termino: "Muestreo intencional", alias: "intencional", parada: 4, definicion: "Forma de elegir a las personas cuando buscas casos ricos en información, no cuando quieres generalizar. Justifica los criterios de inclusión y exclusión y cómo vas a acceder a ellas." },
    { id: "muestreo-probabilistico", termino: "Muestreo probabilístico", alias: "probabilístico aleatorio", parada: 4, definicion: "Forma de elegir a las personas cuando quieres generalizar. Justifica los criterios de inclusión y exclusión y cómo vas a acceder a ellas." },
    { id: "objetivo-general", termino: "Objetivo general", alias: "objetivo", parada: 3, definicion: "Solo uno. Responde directamente al problema planteado y expresa la meta global del trabajo. Los específicos, sumados, deberían llegar hasta él." },
    { id: "objetivos-especificos", termino: "Objetivos específicos", alias: "específicos", parada: 3, definicion: "Unos pocos, normalmente entre tres y cinco. Concretan el general en pasos, y cada uno tiene que poder alcanzarse con tu diseño. Cada uno necesita al menos un indicador." },
    { id: "orientacion", termino: "Orientación familiar", alias: "orientación", parada: 4, definicion: "Proceso de asesoramiento a la familia para que afronte una situación o una etapa (crianza, adolescencia, cuidado de un familiar) con sus propios recursos. En el programa aparece como sesiones individuales o grupales con un profesional. Ejemplo: sesiones de orientación a padres y madres sobre normas y límites en la adolescencia." },
    { id: "parafrasis", termino: "Paráfrasis", alias: "parafrasear", parada: 6, definicion: "Decir con tus palabras lo que aporta una fuente, citándola. En APA va junto a la referencia completa al final. La cita literal, en cambio, reproduce las palabras entre comillas y con página." },
    { id: "plagio", termino: "Plagio", alias: "copiar sin citar", parada: 6, definicion: "Copiar sin citar, aunque sea un párrafo y aunque sea por despiste." },
    { id: "intervencion-social", termino: "Proyecto de Intervención Social", alias: "intervenir intervención", parada: 1, definicion: "Modalidad cuyo fin es transformar una realidad: diseñar una respuesta viable a un problema concreto. Parte de una necesidad social detectada en un contexto, una institución o un colectivo. Entregas un programa completo listo para ejecutarse. No hace falta ponerlo en marcha, pero tiene que estar diseñado para que alguien pudiera aplicarlo mañana: objetivos, actividades, tiempos, recursos y evaluación." },
    { id: "revision-sistematica", termino: "Revisión sistemática de la literatura", alias: "revisión sistemática", parada: 2, definicion: "Búsqueda planificada y reproducible de estudios en bases de datos, con criterios de inclusión y exclusión definidos de antemano, para sintetizar qué se sabe sobre una pregunta concreta. En un TFM puede ser el propio diseño del trabajo o la base del marco teórico. Ejemplo: revisar los estudios de 2015 a 2025 sobre programas de parentalidad positiva con familias en riesgo psicosocial." },
    { id: "rubrica", termino: "Rúbrica", alias: "evaluación criterios", parada: 1, definicion: "Documento que dice cómo te van a evaluar. Léela antes de empezar a escribir, no al final, y úsala para autoevaluarte en cada entrega: te dice exactamente en qué se fija la comisión." },
    { id: "deseabilidad", termino: "Sesgo de deseabilidad social", alias: "deseabilidad", parada: 4, definicion: "Tendencia a responder lo que parece más aceptable. En la encuesta de satisfacción, el anonimato lo reduce: las personas responden con más sinceridad si no se las puede identificar." },
    { id: "supuestos", termino: "Supuestos", alias: "marco lógico supuestos", parada: 4, definicion: "En el Marco Lógico, condiciones externas que tienen que cumplirse para que el proyecto siga adelante. Ejemplo: «las familias asisten al menos a 4 sesiones»." },
    { id: "tfe", termino: "TFE", alias: "trabajo fin de estudios", parada: 1, definicion: "Trabajo Fin de Estudios. En la guía del máster el TFM aparece con este nombre: es lo mismo." },
    { id: "viabilidad", termino: "Viabilidad", alias: "análisis de viabilidad", parada: 4, definicion: "Comprueba que el programa se puede llevar a cabo con los recursos, el tiempo, el presupuesto y los apoyos institucionales disponibles, y suele incluir riesgos y cómo afrontarlos. Ejemplo: acuerdo con el servicio municipal de familia para derivar casos y ceder una sala." }
  ],
  cierre: {
    gracias: "Gracias por vuestra atención",
    animo: "Mucho ánimo con tu TFM",
    nombre: "Javier Cantón",
    mapa: "Te llevas un mapa completo: elegir camino, delimitar el problema, formular objetivos, deducir la metodología, estructurar, escribir con rigor, revisar y defender.",
    recordatorio: "Ten a mano la guía, la plantilla, las instrucciones y la rúbrica, y apóyate en tu director o directora durante todo el proceso."
  }
};
