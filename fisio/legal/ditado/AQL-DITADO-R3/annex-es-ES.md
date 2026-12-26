# Dictado Clínico – Anexo de Tratamiento de Datos

AQL Engineering, Lda. · AQL-DITADO-R3 · 26 de diciembre de 2026

## 1. Partes y finalidad

La clínica es la responsable del tratamiento. AQL Engineering, Lda. (NIPC portugués 518518094) es la encargada del tratamiento. Este anexo complementa el contrato de AQL Fisio y el acuerdo de tratamiento de datos vigente entre las partes.

El Dictado Clínico ayuda al profesional a redactar la nota: transcribe un audio breve dictado por él, organiza el texto en un borrador SOAP y sugiere referencias anatómicas y ejercicios mencionados. No está destinado a grabar sesiones completas, diagnosticar ni prescribir. Nada se incorpora al historial clínico sin la revisión y confirmación del profesional. La documentación manual sigue disponible.

## 2. Datos tratados

Datos del profesional y del paciente: voz del profesional, transcripción, texto clínico (incluidos datos de salud), nota confirmada y registros mínimos de uso, sin contenido dictado. AQL no vende los datos ni los utiliza para entrenar IA.

## 3. Responsabilidades de la clínica

- Definir y documentar la base jurídica, informar a los pacientes y evaluar la necesidad de una evaluación de impacto (EIPD).
- Obtener el consentimiento específico, explícito e informado del paciente para el uso de IA, que puede retirarse en cualquier momento. La negativa no afecta a la asistencia prestada.
- Garantizar que el profesional no dicta nombres, contactos ni otros datos innecesarios, ni graba la voz del paciente o de terceros.

## 4. Proveedores y localización

| Proveedor | Función | Localización |
| --- | --- | --- |
| Microsoft Ireland Operations Limited (Azure Speech) | Transcripción de voz | Suecia |
| Microsoft Ireland Operations Limited (Azure OpenAI) | Organización del texto | Zona de datos de la UE |
| Supabase Pte. Ltd. (Singapur) | Alojamiento y ejecución de la aplicación | Datos primarios en Estocolmo; ejecución del Dictado limitada a la región de Fráncfort |

Pueden existir accesos puntuales desde fuera de la UE, por ejemplo, para soporte y seguridad, protegidos mediante cláusulas contractuales tipo u otro mecanismo previsto en el RGPD. Microsoft puede conservar y revisar excepcionalmente contenido marcado por sus sistemas de prevención de abusos. Los datos no se utilizan para entrenar los modelos utilizados en esta funcionalidad.

La lista de subencargados de Supabase está en [https://supabase.com/legal/customer-resources/subprocessor-list](https://supabase.com/legal/customer-resources/subprocessor-list). AQL avisará a la clínica antes de cambiar de proveedor, y la clínica podrá oponerse.

## 5. Seguridad

Transmisión cifrada, accesos limitados por perfil, separación de datos de cada clínica y registros técnicos de uso sin contenido dictado. AQL garantiza la confidencialidad de quienes acceden a los datos e impone a sus subencargados obligaciones de protección equivalentes.

## 6. Conservación

- Audio: tratamiento temporal, sin archivar la grabación. Transcripción y borrador no confirmado: se mantienen temporalmente para revisión; no se incorporan al historial clínico hasta su confirmación. El profesional puede cancelar o abandonar el borrador. Se mantiene la excepción de supervisión de abuso del proveedor indicada anteriormente.
- Nota confirmada: se conserva en el historial clínico, según la ley y las instrucciones de la clínica.
- Copias de seguridad y registros técnicos Supabase Pro: retención estándar de 7 días, sin perjuicio de configuraciones adicionales y obligaciones legales.

## 7. Derechos, incidentes y fin del servicio

AQL trata los datos únicamente según las instrucciones de la clínica, salvo obligación legal. Ayuda a la clínica en las solicitudes de los interesados, evaluaciones de impacto y auditorías. Comunica las violaciones de datos sin dilación indebida y en un máximo de 48 horas desde que tiene conocimiento de ellas. Al finalizar el servicio, devuelve o suprime los datos, según la elección de la clínica, salvo obligación legal de conservación.

## 8. Activación y desactivación

Un administrador autorizado acepta expresamente la versión vigente de este anexo al contratar el producto con Dictado Clínico o, para clínicas existentes, en la primera activación en Planes y consumos > Dictado Clínico. La aceptación queda registrada por clínica, administrador, versión y fecha. En esa misma sección puede desactivar la funcionalidad o plantear objeciones. La desactivación impide nuevos tratamientos de IA. Los cambios relevantes requieren una nueva aceptación. La aceptación de la clínica no sustituye el consentimiento del paciente.

Contacto de protección de datos: geral@aqlfisio.com
