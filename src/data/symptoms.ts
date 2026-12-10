import type { Symptom } from "@/types/schema";

export const symptoms: Symptom[] = [
  {
    id: "sy-incremento-cantidad-menstrual",
    slug: "incremento-cantidad-menstrual",
    name: "Incremento en la Cantidad Menstrual",
    colloquialNames: ["sangrado abundante", "hipermenorrea", "regla muy abundante"],
    description:
      "Es el aumento notable en la cantidad o duración del sangrado menstrual respecto al patrón habitual de cada mujer, al punto de requerir cambio frecuente de protección o interferir con las actividades diarias. Puede ser un signo de miomas, pólipos o un trastorno hormonal de base.",
    causes: ["Miomatosis uterina", "Pólipos endometriales", "Trastornos hormonales del ciclo", "Alteraciones de la coagulación"],
    alarmSigns: ["Necesidad de cambiar protección cada hora", "Mareo o fatiga intensa asociada (posible anemia)", "Sangrado que dura más de 7 días de forma sostenida"],
    whyConsult:
      "Un sangrado menstrual persistentemente abundante puede causar anemia y suele tener una causa identificable y tratable, por lo que conviene valorarlo en consulta en vez de normalizarlo.",
    faqs: [
      { question: "¿Cuánto sangrado se considera excesivo?", answer: "Como referencia práctica, si necesitas cambiar tu protección cada hora durante varias horas seguidas, o el sangrado dura más de 7 días, se considera abundante y amerita valoración." },
      { question: "¿Siempre se debe a un mioma?", answer: "No. También puede deberse a pólipos, alteraciones hormonales o, con menor frecuencia, trastornos de la coagulación; el ultrasonido ayuda a identificar la causa." },
    ],
    relatedConditions: ["d-miomatosis-uterina", "d-trastorno-menstrual"],
    image: "/images/symptoms/incremento-cantidad-menstrual.jpeg",
    seo: { title: "Incremento en la Cantidad Menstrual", description: "Evaluación de sangrado menstrual abundante con la Dra. Thamara García en Tampico.", keywords: ["sangrado abundante", "hipermenorrea", "ginecóloga Tampico"] },
  },
  {
    id: "sy-disminucion-cantidad-menstrual",
    slug: "disminucion-cantidad-menstrual",
    name: "Disminución en la Cantidad Menstrual",
    colloquialNames: ["regla escasa", "hipomenorrea"],
    description:
      "Es la reducción notable en la cantidad o duración del sangrado menstrual respecto al patrón habitual. Puede presentarse en la transición al climaterio, por uso de métodos hormonales, o como parte de un trastorno menstrual de otro origen.",
    causes: ["Climaterio (perimenopausia)", "Uso de anticonceptivos hormonales", "Trastornos hormonales del ciclo", "Estrés físico o emocional sostenido"],
    alarmSigns: ["Ausencia total de menstruación por más de 3 meses sin explicación", "Disminución acompañada de dolor pélvico nuevo"],
    whyConsult:
      "Un cambio sostenido en la cantidad habitual de tu menstruación merece valoración para identificar si corresponde a una transición normal (como el climaterio) o a otra causa que requiera manejo.",
    faqs: [
      { question: "¿Es normal que la regla disminuya con la edad?", answer: "Sí, es frecuente durante la perimenopausia, pero conviene confirmarlo en consulta para descartar otras causas hormonales." },
      { question: "¿Los anticonceptivos hormonales pueden disminuir el sangrado?", answer: "Sí, varios métodos hormonales reducen de forma intencional la cantidad de sangrado menstrual como parte de su efecto esperado." },
    ],
    relatedConditions: ["d-trastorno-menstrual", "d-climaterio"],
    image: "/images/symptoms/disminucion-cantidad-menstrual.jpeg",
    seo: { title: "Disminución en la Cantidad Menstrual", description: "Evaluación de sangrado menstrual escaso con la Dra. Thamara García en Tampico.", keywords: ["hipomenorrea", "regla escasa", "ginecóloga Tampico"] },
  },
  {
    id: "sy-secrecion-vaginal-anormal",
    slug: "secrecion-vaginal-anormal",
    name: "Secreción Vaginal Anormal",
    colloquialNames: ["flujo anormal", "mal olor vaginal"],
    description:
      "Cambio en el color, olor, cantidad o consistencia del flujo vaginal habitual, frecuentemente asociado a una infección vaginal o cervical (cervicovaginitis) que requiere identificar el agente causal para un tratamiento dirigido.",
    causes: ["Infección bacteriana, por hongos o parasitaria (cervicovaginitis)", "Alteración del pH vaginal"],
    alarmSigns: ["Secreción con mal olor intenso acompañada de fiebre", "Dolor pélvico asociado", "Sangrado fuera del periodo menstrual junto con la secreción"],
    whyConsult:
      "Identificar el tipo exacto de infección permite un tratamiento dirigido y evita que la secreción se vuelva recurrente o se complique.",
    faqs: [
      { question: "¿Todo flujo vaginal es anormal?", answer: "No, existe flujo fisiológico normal. Se considera anormal cuando cambia de color, olor o se acompaña de ardor, comezón o dolor." },
      { question: "¿Puedo tratarlo sin consultar?", answer: "No se recomienda, ya que el tratamiento correcto depende de identificar si el origen es bacteriano, por hongos o parasitario." },
    ],
    relatedConditions: ["d-cervicovaginitis"],
    image: "/images/symptoms/secrecion-vaginal-anormal.jpeg",
    seo: { title: "Secreción Vaginal Anormal", description: "Evaluación de flujo vaginal anormal con la Dra. Thamara García en Tampico.", keywords: ["flujo vaginal", "secreción anormal", "ginecóloga Tampico"] },
  },
  {
    id: "sy-dolor-abdomen-inferior",
    slug: "dolor-abdomen-inferior",
    name: "Dolor en Abdomen Inferior",
    colloquialNames: ["dolor pélvico", "dolor bajo vientre"],
    description:
      "Molestia o dolor localizado en la parte baja del abdomen, debajo del ombligo. En ginecología puede originarse en el útero, los ovarios o las trompas, y su patrón (constante, cíclico o súbito) orienta el diagnóstico.",
    causes: ["Quiste de ovario", "Endometriosis", "Infección pélvica", "Ovulación (dolor intermedio del ciclo)"],
    alarmSigns: ["Dolor súbito e intenso de inicio brusco", "Dolor acompañado de fiebre", "Dolor con sangrado abundante o mareo"],
    whyConsult:
      "El dolor en abdomen inferior puede tener causas muy distintas en severidad, desde un dolor ovulatorio benigno hasta una urgencia como la torsión ovárica, por lo que su patrón y duración deben valorarse en consulta.",
    faqs: [
      { question: "¿Todo dolor pélvico es grave?", answer: "No, muchas causas son benignas y transitorias, pero un dolor súbito e intenso de un solo lado requiere valoración urgente para descartar torsión o ruptura de un quiste." },
      { question: "¿El dolor de ovulación es normal?", answer: "Sí, algunas mujeres sienten un dolor leve a mitad del ciclo (dolor ovulatorio) que suele ser autolimitado." },
    ],
    relatedConditions: ["d-quiste-ovario", "d-endometriosis"],
    image: "/images/symptoms/dolor-abdomen-inferior.jpeg",
    seo: { title: "Dolor en Abdomen Inferior", description: "Evaluación de dolor pélvico con la Dra. Thamara García en Tampico.", keywords: ["dolor pélvico", "dolor abdomen inferior", "ginecóloga Tampico"] },
  },
  {
    id: "sy-verrugas-vulvares",
    slug: "verrugas-vulvares",
    name: "Verrugas Vulvares",
    colloquialNames: ["verrugas genitales"],
    description:
      "Lesiones cutáneas pequeñas, de superficie irregular, que aparecen en la vulva y se asocian con mayor frecuencia a infección por el Virus del Papiloma Humano (VPH) de tipos de bajo riesgo.",
    causes: ["Infección por Virus del Papiloma Humano (VPH)"],
    alarmSigns: ["Crecimiento rápido o sangrado de la lesión", "Dolor intenso asociado", "Lesiones que no responden al tratamiento inicial"],
    whyConsult:
      "La valoración permite confirmar el diagnóstico, descartar otras lesiones y ofrecer el tratamiento dirigido más adecuado, además de orientar sobre el seguimiento cervical necesario.",
    faqs: [
      { question: "¿Las verrugas vulvares son contagiosas?", answer: "Sí, se transmiten principalmente por contacto sexual, por lo que también se recomienda valoración de la pareja." },
      { question: "¿Desaparecen solas?", answer: "Algunas pueden resolverse espontáneamente, pero lo recomendable es la valoración médica para definir el tratamiento más adecuado según el caso." },
    ],
    relatedConditions: ["d-vph-verrugas"],
    image: "/images/symptoms/verrugas-vulvares.jpeg",
    seo: { title: "Verrugas Vulvares", description: "Evaluación y tratamiento de verrugas vulvares con la Dra. Thamara García en Tampico.", keywords: ["verrugas vulvares", "VPH", "ginecóloga Tampico"] },
  },
  {
    id: "sy-ulceras-vulvares",
    slug: "ulceras-vulvares",
    name: "Úlceras Vulvares",
    description:
      "Lesiones abiertas o erosionadas en la piel o mucosa de la vulva, que pueden acompañarse de dolor, ardor o molestia al contacto, y requieren valoración para identificar su origen (infeccioso, inflamatorio u otro).",
    causes: ["Procesos infecciosos vulvovaginales", "Irritación o dermatitis de contacto", "Otras causas dermatológicas locales"],
    alarmSigns: ["Úlcera que no cicatriza en 2 semanas", "Fiebre asociada", "Dolor intenso que impide la actividad habitual"],
    whyConsult:
      "Una úlcera vulvar debe valorarse para identificar su causa específica y descartar procesos que requieran tratamiento dirigido.",
    faqs: [
      { question: "¿Toda úlcera vulvar es de origen infeccioso?", answer: "No necesariamente; también puede deberse a irritación local o dermatitis, pero siempre conviene descartar una causa infecciosa en consulta." },
      { question: "¿Debo evitar las relaciones sexuales si tengo una úlcera?", answer: "Sí, se recomienda evitarlas hasta tener un diagnóstico y, si aplica, completar el tratamiento indicado." },
    ],
    relatedConditions: ["d-cervicovaginitis"],
    image: "/images/symptoms/ulceras-vulvares.jpeg",
    seo: { title: "Úlceras Vulvares", description: "Evaluación de úlceras vulvares con la Dra. Thamara García en Tampico.", keywords: ["úlceras vulvares", "lesiones vulvares", "ginecóloga Tampico"] },
  },
  {
    id: "sy-nodulacion-dolorosa-vaginal",
    slug: "nodulacion-dolorosa-vaginal",
    name: "Nodulación Dolorosa Vaginal",
    colloquialNames: ["bulto vaginal doloroso"],
    description:
      "Presencia de un bulto o abultamiento palpable en la zona vaginal o vulvar que resulta doloroso al tacto o al sentarse, frecuentemente relacionado con la inflamación de una glándula de la zona.",
    causes: ["Inflamación o absceso de una glándula vulvovaginal", "Proceso infeccioso localizado"],
    alarmSigns: ["Crecimiento rápido del bulto", "Fiebre asociada", "Dolor que impide sentarse o caminar con normalidad"],
    whyConsult:
      "Un bulto doloroso en la zona vaginal debe valorarse pronto, ya que algunos casos requieren manejo específico para resolver tanto el dolor como la causa de fondo.",
    faqs: [
      { question: "¿Es urgente si aparece de un día para otro?", answer: "Si crece rápido, duele intensamente o se acompaña de fiebre, conviene valorarlo pronto en lugar de esperar a que mejore solo." },
      { question: "¿Puede resolverse sin tratamiento?", answer: "Algunos casos leves mejoran con medidas locales, pero la valoración médica permite confirmar que no se requiere un manejo adicional." },
    ],
    relatedConditions: [],
    image: "/images/symptoms/nodulacion-dolorosa-vaginal.jpeg",
    seo: { title: "Nodulación Dolorosa Vaginal", description: "Evaluación de bultos dolorosos vaginales con la Dra. Thamara García en Tampico.", keywords: ["bulto vaginal", "nodulación vaginal", "ginecóloga Tampico"] },
  },
  {
    id: "sy-galactorrea",
    slug: "salida-de-liquido-por-las-mamas",
    name: "Salida de Líquido por las Mamas",
    colloquialNames: ["galactorrea", "secreción del pezón"],
    description:
      "Salida de líquido por el pezón fuera del periodo de lactancia. Puede estar relacionada con cambios hormonales (como el exceso de prolactina), el uso de ciertos medicamentos, o ser un hallazgo benigno que requiere estudio para descartar causas que ameriten tratamiento.",
    causes: ["Elevación de prolactina", "Estimulación mecánica repetida de la mama", "Causas hormonales diversas"],
    alarmSigns: ["Secreción con sangre", "Secreción que sale de un solo conducto de forma espontánea y persistente", "Bulto mamario asociado"],
    whyConsult:
      "La salida de líquido por las mamas fuera de la lactancia debe valorarse para identificar su causa hormonal o descartar otros hallazgos que requieran estudio adicional.",
    faqs: [
      { question: "¿La galactorrea siempre indica un problema grave?", answer: "No siempre; muchas causas son hormonales y manejables, pero toda secreción persistente debe valorarse." },
      { question: "¿Qué estudios se piden habitualmente?", answer: "Suele solicitarse una valoración hormonal (como prolactina) y, según el caso, estudios de imagen de la mama." },
    ],
    relatedConditions: [],
    image: "/images/symptoms/salida-de-liquido-por-las-mamas.jpeg",
    seo: { title: "Salida de Líquido por las Mamas", description: "Evaluación de galactorrea con la Dra. Thamara García en Tampico.", keywords: ["galactorrea", "secreción del pezón", "ginecóloga Tampico"] },
  },
  {
    id: "sy-nodulacion-mama",
    slug: "nodulacion-de-mama",
    name: "Nodulación de Mama",
    colloquialNames: ["bulto en el seno", "bolita en la mama"],
    description:
      "Presencia de un bulto o zona de engrosamiento palpable en la mama. La mayoría de los hallazgos en mujeres jóvenes son benignos (como quistes o fibroadenomas), pero todo bulto nuevo debe valorarse con exploración clínica y, con frecuencia, estudio de imagen.",
    causes: ["Quiste mamario", "Fibroadenoma", "Cambios fibroquísticos relacionados con el ciclo hormonal"],
    alarmSigns: ["Bulto duro, de bordes irregulares y fijo a planos profundos", "Cambios en la piel de la mama o el pezón", "Secreción sanguinolenta asociada"],
    whyConsult:
      "Todo bulto mamario nuevo debe valorarse con exploración y, de ser necesario, estudio de imagen dirigido, para determinar su naturaleza con certeza.",
    faqs: [
      { question: "¿Un bulto en la mama siempre es cáncer?", answer: "No, la gran mayoría de los bultos mamarios en mujeres jóvenes son benignos, pero la valoración médica es la única forma de confirmarlo con certeza." },
      { question: "¿Qué estudio se solicita primero?", answer: "Depende de la edad y las características del bulto; puede iniciarse con ultrasonido mamario y, según el hallazgo, estudios adicionales." },
    ],
    relatedConditions: [],
    image: "/images/symptoms/nodulacion-de-mama.jpeg",
    seo: { title: "Nodulación de Mama", description: "Evaluación de bultos mamarios con la Dra. Thamara García en Tampico.", keywords: ["bulto en el seno", "nodulación mamaria", "ginecóloga Tampico"] },
  },
  {
    id: "sy-dolor-menstrual-intenso",
    slug: "dolor-menstrual-intenso",
    name: "Dolor Menstrual Intenso",
    colloquialNames: ["cólicos menstruales fuertes", "dismenorrea"],
    description:
      "Dolor pélvico tipo cólico, de intensidad notable, que ocurre durante la menstruación y que puede limitar las actividades cotidianas. Cuando es muy intenso o no responde a analgésicos habituales, puede ser signo de endometriosis o miomatosis uterina.",
    causes: ["Contracciones uterinas exageradas durante la menstruación", "Endometriosis", "Miomatosis uterina"],
    alarmSigns: ["Dolor que no cede con analgésicos habituales", "Dolor que empeora progresivamente ciclo tras ciclo", "Dolor pélvico presente también fuera de la menstruación"],
    whyConsult:
      "Un dolor menstrual que interfiere con tus actividades diarias o que no mejora con analgésicos comunes no debe normalizarse — puede tener una causa identificable y tratable.",
    faqs: [
      { question: "¿Es normal tener dolor cada vez que menstrúo?", answer: "Un dolor leve a moderado es frecuente, pero un dolor intenso que limita tus actividades no es algo que deba simplemente tolerarse — amerita valoración." },
      { question: "¿El dolor menstrual intenso siempre es endometriosis?", answer: "No siempre, pero es una de las causas más importantes a descartar cuando el dolor es intenso y progresivo." },
    ],
    relatedConditions: ["d-endometriosis", "d-miomatosis-uterina"],
    image: "/images/symptoms/dolor-menstrual-intenso.jpeg",
    seo: { title: "Dolor Menstrual Intenso", description: "Evaluación de dismenorrea con la Dra. Thamara García en Tampico.", keywords: ["dismenorrea", "dolor menstrual", "ginecóloga Tampico"] },
  },
];
