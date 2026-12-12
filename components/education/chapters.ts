export const chapters = {
  beginner: {
    question: '¿Qué le da valor al dinero?',
    outcome:
      'Del trueque a tu primera billetera. Aprende a reconocer riesgos y a verificar una transacción.',
    modules: [
      'Explica por qué usamos dinero y cómo cambia su poder de compra.',
      'Compara una red distribuida con un registro central.',
      'Protege tus claves y comprueba tus movimientos.',
    ],
  },
  intermediate: {
    question: '¿Cómo comprobarías lo que promete un proyecto?',
    outcome: 'Contrasta la propuesta con datos y explica qué riesgo estás dispuesto a asumir.',
    modules: [
      'Contrasta los incentivos del proyecto con la actividad de la red.',
      'Define tus límites y reconoce el papel de las emociones.',
      'Interpreta velas, tendencias y cambios de estructura.',
      'Examina cómo cambia el interés entre sectores.',
    ],
  },
  advanced: {
    question: '¿Quién verifica lo que ocurre en una red?',
    outcome:
      'Explora cómo se coordinan los participantes de una red y evalúa los riesgos de usar DeFi.',
    modules: [
      'Evalúa permisos y riesgos antes de interactuar con un protocolo.',
      'Relaciona validación, infraestructura y gobernanza en Solana.',
      'Compara intercambios, liquidez y préstamos.',
    ],
  },
};

export function mainRouteDescription(
  title: string,
  { done, total }: { done: number | null; total: number },
  certificateAvailable: boolean
) {
  const lessons = total === 1 ? 'esta lección' : `estas ${total} lecciones`;
  if (done === null)
    return total === 1
      ? `Esta lección forma la ruta principal de ${title}.`
      : `Estas ${total} lecciones forman la ruta principal de ${title}.`;
  if (done === 0) return `Completa ${lessons} para obtener tu certificado de ${title}.`;
  const remaining = total - done;
  if (remaining === 0)
    return (
      `Has completado la ruta principal de ${title}.` +
      (certificateAvailable ? ' Tu certificado está disponible.' : '')
    );
  return remaining === 1
    ? 'Te falta 1 lección para completar la ruta principal.'
    : `Te faltan ${remaining} lecciones para completar la ruta principal.`;
}
