import type { DoctorProfile } from "@/types/schema";

export const doctor: DoctorProfile = {
  name: "Thamara García Arce",
  title: "Dra.",
  specialty: "Ginecología y Obstetricia",
  specialistTitle: "Ginecóloga y Obstetra",
  cedula: "1812019",
  cedulaInstitucion: "UAT",
  cedulaEspecialidad: "AE05968",
  cedulaEspecialidadInstitucion: "UNAM",
  // Sin folio COFEPRIS confirmado todavía — formatCredentials() muestra
  // "cofepris:En trámite" en vez de omitirlo (AGENTS.md, regla absoluta).
  cofepris: undefined,
  phone: "+528332816306",
  whatsapp: "+528335352150",
  // Segundo número real de WhatsApp (+528332816306, el mismo que llamadas) —
  // el schema solo tiene un campo whatsapp; el segundo número real se
  // muestra explícitamente en Contacto/Footer en vez de descartarlo.
  // Correo: vacío en el intake real, nunca fabricado (campo opcional en el schema).
  address:
    "Hospital San Juan Pablo II, Calle F #904, Consultorio 11, Col. Enrique Cárdenas, entre Calle Cero y Calle Uno",
  city: "Tampico",
  state: "Tamaulipas",
  country: "México",
  googleMapsUrl:
    "https://www.google.com/maps?q=" +
    encodeURIComponent("Hospital San Juan Pablo II, Calle F 904, Col. Enrique Cárdenas, Tampico, Tamaulipas"),
  consultationPrice: 1000,
  paymentMethods: ["Efectivo", "Transferencia"],
  schedule: "Lunes, miércoles y viernes de 9:00 a 14:00 hrs. Martes y jueves de 9:00 a 12:00 hrs.",
  openingHours: ["Mo,We,Fr 09:00-14:00", "Tu,Th 09:00-12:00"],
  acceptingNewPatients: true,
  photo: "/images/hero.jpg",
  bio:
    "La Dra. Thamara García Arce es Ginecóloga y Obstetra con más de 30 años de experiencia clínica, con consulta en el Hospital San Juan Pablo II de Tampico, Tamaulipas. Atiende el control integral de la salud de la mujer en todas las etapas: desde la adolescencia y la anticoncepción, el embarazo y el control prenatal, hasta el climaterio y la menopausia. Su práctica combina la ginecología general (diagnóstico y tratamiento de miomatosis uterina, quistes de ovario, trastornos menstruales y cervicovaginitis) con la atención obstétrica completa, incluyendo embarazos de alto riesgo. Cuenta con actualización en Infectología por el Instituto Nacional de Perinatología (INPer) y formación certificada en Ultrasonido Ginecológico, herramienta que integra de forma rutinaria en el seguimiento de sus pacientes.",
  philosophy:
    "Cada etapa de la vida de una mujer tiene necesidades ginecológicas distintas; mi labor es acompañarla con cercanía y explicarle con claridad cada hallazgo y cada decisión, para que nunca enfrente un diagnóstico o un embarazo con más dudas que certezas.",
  experience: [
    {
      year: "+30 años",
      title: "Trayectoria clínica en Ginecología y Obstetricia",
      description:
        "Más de tres décadas de práctica continua en Tampico, Tamaulipas, atendiendo control prenatal, partos, cirugía ginecológica y salud de la mujer en todas sus etapas.",
    },
  ],
  stats: [
    { label: "Años de experiencia", value: "+30" },
    { label: "Especialidad", value: "Ginecología y Obstetricia" },
    { label: "Certificada en", value: "US Ginecológico" },
  ],
  certifications: [
    {
      name: "Actualización en Infectología",
      institution: "Instituto Nacional de Perinatología (INPer)",
    },
    {
      name: "Certificación en Ultrasonido Ginecológico",
      institution: "Ultrasonido Ginecológico",
    },
  ],
  education: [
    { degree: "Médico Cirujano", institution: "Universidad Autónoma de Tamaulipas (UAT)" },
    { degree: "Especialidad en Ginecología y Obstetricia", institution: "Universidad Nacional Autónoma de México (UNAM)" },
  ],
  sameAs: ["https://www.facebook.com/GINECOLOGA.THAMARA.TAMPICO/"],
  ga4Id: undefined,
};
