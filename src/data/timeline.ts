import type { Education, TimelineEntry, TransferableSkill } from '../types/timeline';

export const timeline: TimelineEntry[] = [
  { organization: 'ALTEN', role: 'Backend Developer · Prácticas', start: 'Septiembre 2026', end: 'Diciembre 2026', description: 'API REST con Java y Spring Boot, arquitectura hexagonal y enfoque API-first con OpenAPI. Pruebas con JUnit, Mockito y MockMvc, integración con frontend y Docker. Trabajo con issues y merge requests en GitLab.' },
  { organization: 'SERCON Asesores', role: 'Técnica Contable-Fiscal · Gestión fiscal', start: 'Abril 2019', end: 'Septiembre 2026', description: 'Gestión contable y fiscal de una cartera de aproximadamente 80 clientes, entre sociedades y autónomos. Coordinación de unas seis personas durante la campaña de renta para tramitar unas 2.000 declaraciones en tres meses. Atención y asesoramiento a clientes, respuesta a requerimientos de Hacienda y formación de compañeros y alumnado en prácticas. Automatización de tareas con Excel.' },
  { organization: 'EUROGAN', role: 'Auxiliar Administrativa Contable', start: 'Agosto 2017', end: 'Febrero 2019', description: 'Experiencia en el área administrativa y contable.' },
  { organization: 'Aerly Bird Trans Global · Irlanda', role: 'Auxiliar de logística · Prácticas', start: 'Julio 2017', end: 'Agosto 2017', description: 'Gestión y seguimiento de pedidos y envíos, control de stock e inventarios, recepción de mercancía y preparación de documentación logística. Una experiencia de trabajo y aprendizaje en el extranjero.' },
  { organization: 'Valdacar Motors', role: 'Auxiliar contable', start: 'Junio 2016', end: 'Agosto 2016', description: 'Trabajo como auxiliar contable durante la sustitución de vacaciones de verano.' },
  { organization: 'Autosalduva · Zaragoza', role: 'Recepcionista · Prácticas', start: 'Mayo 2016', end: 'Junio 2016', description: 'Prácticas como recepcionista en el área de Mazda de Autosalduva, en Zaragoza.' },
  { organization: 'MT Servicios Educativos', role: 'Monitora infantil', start: 'Diciembre 2015', end: 'Mayo 2016', description: 'Experiencia como monitora infantil mientras cursaba Gestión Administrativa.' },
];

export const transferableSkills: TransferableSkill[] = [
  { title: 'Calma bajo presión y prioridades', description: 'Gestionaba una cartera de unos 80 clientes junto con la campaña de renta. Tras su cierre en junio, afrontaba en julio el IVA, los impuestos trimestrales, el Impuesto sobre Sociedades y las cuentas anuales. Esa concentración de trabajo me enseñó a mantener la calma, priorizar y coordinar tareas sin perder la atención al detalle.' },
  { title: 'Comunicación y escucha', description: 'La atención directa a clientes me acostumbró a entender necesidades, explicar cuestiones complejas con claridad y acompañar la resolución de problemas.' },
  { title: 'Trabajo en equipo y formación', description: 'He coordinado equipos y formado a compañeros y alumnado en prácticas. Comparto lo que aprendo y valoro el conocimiento de quienes trabajan conmigo.' },
  { title: 'Constancia y aprendizaje', description: 'He compaginado trabajo y estudios durante mi trayectoria. Esa constancia me ha permitido seguir formándome y dar el paso al desarrollo de software.' },
];

export const education: Education[] = [
  { title: 'Grado Superior en Desarrollo de Aplicaciones Multiplataforma', school: 'SEAS · Centro San Valero, Zaragoza', dates: '2024–2026' },
  { title: 'Grado Superior en Gestión de Ventas y Espacios Comerciales', school: 'CPIFP Los Enlaces', dates: '2022–2023' },
  { title: 'Grado Superior en Administración y Finanzas', school: 'CPIFP Corona de Aragón', dates: '2018–2019' },
  { title: 'Grado Superior en Asistencia a la Dirección', school: 'CPIFP Corona de Aragón', dates: '2016–2019' },
  { title: 'Grado Medio en Gestión Administrativa', school: 'IES Pablo Serrano', dates: '2014–2016' },
];
