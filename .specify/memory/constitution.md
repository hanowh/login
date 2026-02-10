<!--
=== Informe de Impacto de Sincronización ===
Cambio de versión: N/A → 1.0.0 (ratificación inicial)
Principios añadidos:
  - I. Idioma Español (NUEVO)
  - II. Claridad Documental (NUEVO)
  - III. Simplicidad (NUEVO)
Secciones añadidas:
  - Restricciones Adicionales
  - Flujo de Trabajo
  - Gobernanza
Secciones eliminadas: ninguna
Plantillas que requieren actualización:
  - .specify/templates/plan-template.md — ✅ sin cambios requeridos
    (la plantilla es genérica; el contenido generado DEBE redactarse
    en español según el Principio I)
  - .specify/templates/spec-template.md — ✅ sin cambios requeridos
    (misma razón)
  - .specify/templates/tasks-template.md — ✅ sin cambios requeridos
    (misma razón)
  - .specify/templates/agent-file-template.md — ✅ sin cambios requeridos
TODOs pendientes: ninguno
===
-->

# Constitución del Proyecto Login

## Principios Fundamentales

### I. Idioma Español (NO NEGOCIABLE)

Toda la documentación generada por el sistema de especificación
DEBE estar redactada en español (castellano). Esto incluye, sin
excepción:

- Especificaciones de funcionalidades (`spec.md`)
- Planes de implementación (`plan.md`)
- Listas de tareas (`tasks.md`)
- Documentos de investigación (`research.md`)
- Modelos de datos (`data-model.md`)
- Contratos de API (`contracts/`)
- Checklists y análisis generados por comandos `/speckit.*`
- Comentarios y descripciones dentro de artefactos generados

**Justificación**: El equipo opera en castellano. Mantener un
idioma uniforme elimina barreras de comprensión y garantiza que
todos los participantes puedan revisar y contribuir sin
traducción intermedia.

### II. Claridad Documental

Todo artefacto generado DEBE ser comprensible sin contexto
adicional externo. Los documentos DEBEN cumplir:

- Usar lenguaje declarativo y directo
- Evitar ambigüedades: cada requisito DEBE ser verificable
- Marcar explícitamente las áreas sin definir con
  `NECESITA CLARIFICACIÓN` en lugar de asumir valores
- Incluir ejemplos concretos cuando la descripción abstracta
  no sea suficiente

**Justificación**: La documentación clara reduce errores de
interpretación y acelera la implementación.

### III. Simplicidad

Cada decisión de diseño DEBE favorecer la solución más sencilla
que satisfaga los requisitos. Reglas concretas:

- No añadir abstracciones hasta que exista una necesidad
  demostrada (principio YAGNI)
- Preferir código explícito sobre patrones indirectos
- Toda complejidad adicional DEBE justificarse por escrito en
  el plan de implementación

**Justificación**: La complejidad innecesaria aumenta el coste
de mantenimiento y la probabilidad de defectos.

## Restricciones Adicionales

- Las plantillas del sistema (`.specify/templates/`) se
  mantienen en inglés como referencia estructural; el contenido
  generado a partir de ellas DEBE estar en español según el
  Principio I.
- Los identificadores de código fuente (nombres de variables,
  funciones, clases) pueden permanecer en inglés siguiendo
  convenciones estándar de la industria.
- Los mensajes de commit en git pueden redactarse en el idioma
  que el equipo prefiera, sin restricción constitucional.

## Flujo de Trabajo

- Antes de generar cualquier artefacto, verificar que el
  resultado cumple el Principio I (idioma español).
- Cada especificación DEBE pasar por el comando
  `/speckit.clarify` antes de considerarse completa.
- Los planes de implementación DEBEN incluir una sección de
  «Verificación Constitucional» que confirme el cumplimiento
  de estos principios.

## Gobernanza

Esta constitución es el documento rector del proyecto. En caso
de conflicto entre esta constitución y cualquier otro artefacto,
prevalece la constitución.

**Procedimiento de enmienda**:

1. Proponer el cambio mediante descripción escrita.
2. Documentar la justificación del cambio.
3. Actualizar la versión según versionado semántico:
   - **MAYOR**: Eliminación o redefinición incompatible de
     principios.
   - **MENOR**: Adición de nuevos principios o expansión
     material de los existentes.
   - **PARCHE**: Correcciones de redacción, erratas o
     refinamientos no semánticos.
4. Actualizar la fecha de última enmienda.
5. Ejecutar la verificación de consistencia contra las
   plantillas dependientes.

**Revisión de cumplimiento**: Cada artefacto generado DEBE ser
verificado contra los principios vigentes antes de considerarse
finalizado.

**Versión**: 1.0.0 | **Ratificado**: 2026-02-10 | **Última enmienda**: 2026-02-10
