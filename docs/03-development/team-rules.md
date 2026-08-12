# NORTE — Team Rules

## 1. Propósito

Este documento define las reglas generales de trabajo del equipo de desarrollo de NORTE.

Su objetivo es establecer una forma de trabajo consistente para:

- Desarrollo.
- Revisión de código.
- Git.
- Pull Requests.
- Calidad.
- Documentación.
- Responsabilidades.
- Integración del trabajo.
- Protección de los ambientes.

Estas reglas aplican a todos los miembros del equipo que participen directa o indirectamente en el ciclo de desarrollo.

---

# 2. Equipo

El equipo de NORTE está compuesto por los siguientes roles:

```text
NORTE TEAM
│
├── Scrum Master
├── Frontend Developer
├── Backend Developer
├── DevOps
├── QA
├── Data Analyst
└── IT Support
```

Cada rol tiene responsabilidades específicas, pero la calidad del producto es responsabilidad colectiva.

---

# 3. Principio de responsabilidad colectiva

Ningún rol es responsable exclusivamente de la calidad final.

El equipo deberá trabajar bajo el principio:

> Quien desarrolla una funcionalidad es responsable de entregar código funcional, probado, documentado cuando corresponda y listo para revisión.

Esto significa que:

- Frontend debe entregar funcionalidades integradas correctamente con la API.
- Backend debe entregar APIs y reglas de negocio correctamente validadas.
- DevOps debe mantener pipelines e infraestructura reproducibles.
- QA debe validar calidad funcional y técnica desde etapas tempranas.
- Data Analyst debe asegurar la calidad de los datos y apoyar decisiones basadas en información.
- IT Support debe facilitar la operación y resolución de incidencias.
- Scrum Master debe facilitar el proceso y eliminar impedimentos.

---

# 4. Scrum Master

El Scrum Master es responsable de facilitar el proceso de trabajo del equipo.

Responsabilidades:

- Facilitar ceremonias Scrum.
- Ayudar a eliminar impedimentos.
- Facilitar la comunicación.
- Promover mejora continua.
- Ayudar a mantener el backlog organizado junto con las personas responsables del producto.
- Detectar bloqueos.
- Facilitar retrospectivas.
- Promover el cumplimiento de las reglas de trabajo.

El Scrum Master no será considerado el responsable técnico del código.

---

# 5. Frontend Developer

Responsabilidades:

- Desarrollo de la interfaz Next.js.
- Implementación de componentes React.
- Integración con APIs.
- Gestión de estados del frontend.
- Implementación de formularios.
- Manejo de errores de interfaz.
- Accesibilidad.
- Responsive design.
- Tests frontend cuando corresponda.
- Mantenimiento de estándares frontend.

El frontend no deberá implementar reglas críticas de negocio que deban ser garantizadas por el backend.

---

# 6. Backend Developer

Responsabilidades:

- Desarrollo de Django.
- Desarrollo de Django REST Framework.
- Diseño e implementación de APIs.
- Reglas de negocio.
- Persistencia.
- Validaciones.
- Transacciones.
- Integraciones.
- Seguridad backend.
- Tests backend.
- Mantenimiento de estándares backend.

El backend es responsable de garantizar la consistencia de las operaciones críticas.

---

# 7. DevOps

Responsabilidades:

- Monorepo.
- Turborepo.
- pnpm.
- CI/CD.
- Docker.
- Vercel.
- Railway.
- Variables de entorno.
- Secretos.
- Staging.
- Production.
- Observabilidad.
- Backups.
- Deployment.
- Rollback.
- Infraestructura como código cuando corresponda.

DevOps deberá evitar configuraciones manuales que no puedan reproducirse o documentarse.

Los cambios críticos de infraestructura deberán pasar por Pull Request.

---

# 8. QA

Responsabilidades:

- Diseño de estrategia de pruebas.
- Validación funcional.
- Pruebas de integración.
- Pruebas de regresión.
- Validación de criterios de aceptación.
- Reporte de defectos.
- Validación de correcciones.
- Apoyo en automatización de pruebas.
- Validación de flujos críticos.

QA deberá involucrarse antes de que una funcionalidad llegue a producción.

---

# 9. Data Analyst

Responsabilidades:

- Análisis de datos.
- Definición y validación de métricas.
- Apoyo en reportes.
- Identificación de inconsistencias.
- Validación de datos para análisis.
- Apoyo en decisiones basadas en información.
- Definición de requerimientos analíticos.

El Data Analyst no deberá modificar directamente datos productivos sin un procedimiento autorizado.

---

# 10. IT Support

Responsabilidades:

- Atención de incidencias operativas.
- Soporte a usuarios internos.
- Diagnóstico inicial.
- Escalamiento de incidentes.
- Documentación de problemas recurrentes.
- Apoyo en procedimientos operativos.

IT Support no deberá modificar código ni infraestructura de producción directamente salvo que exista un procedimiento explícito y autorizado.

---

# 11. Reglas de Git

El repositorio deberá trabajar con ramas.

Estructura base:

```text
main
develop
feature/*
fix/*
refactor/*
chore/*
docs/*
test/*
ci/*
```

## Regla principal

Está prohibido realizar push directo a:

```text
main
develop
```

Todo cambio deberá pasar por Pull Request.

---

# 12. Protección de ramas

Las ramas `main` y `develop` deberán estar protegidas.

Se recomienda configurar:

- Pull Request obligatorio.
- CI obligatorio.
- Aprobación requerida.
- Resolución de conversaciones.
- Branch actualizada antes del merge cuando sea necesario.
- Prohibición de force push.
- Prohibición de eliminación accidental.
- Restricción de quién puede hacer merge.

---

# 13. Code Review

Todo cambio que llegue a `develop` o `main` deberá pasar por Code Review.

Flujo:

```text
Developer
   ↓
Feature Branch
   ↓
Pull Request
   ↓
CI
   ↓
Code Review
   ↓
Approval
   ↓
Merge
```

---

# 14. Aprobaciones

Para cambios normales:

```text
1 aprobación
```

Para cambios críticos:

```text
2 aprobaciones
```

Se consideran cambios críticos:

- Autenticación.
- Autorización.
- Pagos.
- Inventario.
- Migraciones de base de datos.
- Webhooks.
- Infraestructura.
- CI/CD.
- Seguridad.
- Gestión de secretos.
- Cambios que puedan provocar pérdida de datos.

---

# 15. Regla de autoría

El autor de un Pull Request no deberá aprobar su propio Pull Request.

La aprobación debe provenir de otro miembro autorizado del equipo.

---

# 16. CI obligatorio

Un Pull Request no deberá fusionarse si el pipeline obligatorio está fallando.

Como mínimo, CI deberá validar progresivamente:

```text
Install
   ↓
Lint
   ↓
Type Check
   ↓
Tests
   ↓
Build
```

Los checks exactos podrán evolucionar conforme avance el proyecto.

---

# 17. Pull Requests

Un Pull Request deberá ser:

- Pequeño cuando sea posible.
- Enfocado en un objetivo.
- Fácil de revisar.
- Descrito correctamente.
- Asociado a una tarea o issue.
- Con pruebas cuando corresponda.

Evitar:

```text
PR: "Cambios varios"
```

Preferir:

```text
PR: "Implement checkout order validation"
```

---

# 18. Pull Requests grandes

Si una funcionalidad requiere muchos cambios, deberá dividirse cuando sea técnicamente posible.

Ejemplo:

```text
PR 1 → Modelo de dominio
PR 2 → API
PR 3 → Frontend
PR 4 → Tests
PR 5 → Integración
```

No se deberá dividir artificialmente una funcionalidad cuando hacerlo incremente innecesariamente el riesgo.

---

# 19. Conventional Commits

Los commits deberán seguir Conventional Commits.

Formato:

```text
<type>: <description>
```

Tipos principales:

```text
feat
fix
refactor
test
docs
chore
ci
perf
build
```

Ejemplos:

```text
feat: add product catalog
fix: prevent duplicate payment webhook
refactor: simplify order service
test: add inventory concurrency tests
docs: update architecture documentation
chore: update dependencies
ci: add staging deployment
perf: optimize product query
```

---

# 20. Reglas de commits

Los commits deberán:

- Describir claramente el cambio.
- Ser pequeños cuando sea posible.
- Evitar mezclar funcionalidades no relacionadas.
- Evitar mensajes genéricos.

Evitar:

```text
update
changes
fix
stuff
final
final2
working
```

---

# 21. Reglas de código

Todo código nuevo deberá:

- Ser legible.
- Tener nombres descriptivos.
- Evitar duplicación innecesaria.
- Mantener responsabilidades claras.
- Evitar complejidad innecesaria.
- Seguir las convenciones del proyecto.
- Ser testeable.
- Manejar errores adecuadamente.

No se deberá introducir abstracción sin una necesidad real.

---

# 22. Backend: reglas críticas

Las operaciones críticas deberán ejecutarse en backend.

Especialmente:

- Cálculo definitivo de precios.
- Validación de stock.
- Creación de órdenes.
- Confirmación de pagos.
- Reembolsos.
- Cambios de inventario.
- Autorización administrativa.

El frontend nunca deberá considerarse una barrera de seguridad.

---

# 23. Frontend: reglas críticas

El frontend deberá:

- Validar formularios para mejorar UX.
- Manejar estados de carga.
- Manejar errores.
- Evitar duplicar reglas críticas del backend.
- No confiar en precios o stock recibidos previamente para confirmar operaciones.
- No almacenar secretos.
- No exponer credenciales privadas.

---

# 24. Base de datos

Los cambios de esquema deberán realizarse mediante migraciones versionadas.

Está prohibido modificar manualmente el esquema de producción sin un procedimiento autorizado.

Toda migración deberá evaluarse considerando:

- Compatibilidad.
- Datos existentes.
- Tiempo de ejecución.
- Riesgo.
- Rollback.
- Impacto en producción.

---

# 25. Migraciones peligrosas

Se consideran especialmente sensibles:

- Eliminación de columnas.
- Renombrado de columnas.
- Eliminación de tablas.
- Cambios masivos.
- Cambios de tipos.
- Cambios que bloqueen tablas durante mucho tiempo.

Estos cambios deberán revisarse cuidadosamente antes de producción.

---

# 26. Seguridad

Está prohibido:

- Commitear contraseñas.
- Commitear API keys.
- Commitear tokens.
- Commitear credenciales.
- Compartir secretos por Pull Request.
- Almacenar secretos en el frontend.
- Desactivar controles de seguridad para "hacer funcionar" una funcionalidad.

Los secretos deberán gestionarse mediante mecanismos de configuración/secret management apropiados.

---

# 27. Datos sensibles

Los logs no deberán contener innecesariamente:

- Contraseñas.
- Tokens.
- Datos completos de pago.
- Información sensible de clientes.

Los datos personales deberán tratarse de acuerdo con las políticas de seguridad y privacidad del proyecto.

---

# 28. Monorepo

Todo cambio deberá respetar la arquitectura del monorepo.

Estructura conceptual:

```text
apps/
├── web/
└── api/

packages/
└── ...
```

Los cambios compartidos deberán evaluarse cuidadosamente porque pueden afectar múltiples aplicaciones.

---

# 29. Turborepo

Las tareas del monorepo deberán ejecutarse mediante los scripts definidos por el proyecto.

Ejemplo conceptual:

```text
pnpm lint
pnpm test
pnpm build
```

o mediante Turborepo:

```text
pnpm turbo lint
pnpm turbo test
pnpm turbo build
```

No se deberán ejecutar comandos diferentes a los definidos oficialmente sin documentar el motivo.

---

# 30. Dependencias

Antes de agregar una dependencia nueva, el desarrollador deberá evaluar:

- Necesidad real.
- Mantenimiento.
- Licencia.
- Seguridad.
- Tamaño.
- Compatibilidad.
- Alternativas existentes.
- Impacto en el bundle.
- Impacto en infraestructura.

No se deberán introducir librerías para resolver problemas triviales que el proyecto pueda resolver razonablemente sin ellas.

---

# 31. Cambios de arquitectura

Un cambio que afecte significativamente:

- Arquitectura.
- Infraestructura.
- Base de datos.
- Seguridad.
- Integraciones.
- Patrones de comunicación.

deberá documentarse mediante un ADR cuando corresponda.

---

# 32. CODEOWNERS

El repositorio deberá utilizar:

```text
.github/CODEOWNERS
```

El objetivo será garantizar que determinadas áreas sean revisadas por las personas responsables.

Estructura conceptual:

```text
/apps/web/       @frontend-team
/apps/api/       @backend-team
/docs/           @team
/.github/        @devops-team
/infra/          @devops-team
```

Los identificadores reales de usuarios/equipos de GitHub deberán configurarse cuando el repositorio tenga los equipos definidos.

---

# 33. Responsabilidad por dominio

La revisión deberá considerar el área afectada.

Ejemplo:

```text
apps/web/
    ↓
Frontend

apps/api/
    ↓
Backend

.github/
infra/
Docker
CI/CD
    ↓
DevOps
```

Para cambios que atraviesen múltiples áreas deberán participar los responsables correspondientes.

---

# 34. QA y Definition of Done

Una funcionalidad no se considerará terminada únicamente porque el código compile.

Como mínimo deberá:

```text
Código
  ↓
Review
  ↓
CI
  ↓
Tests
  ↓
QA
  ↓
Staging
  ↓
Aceptación
```

La Definition of Done detallada podrá establecerse en un documento específico.

---

# 35. Staging

`develop` será el branch candidato para staging.

Los cambios integrados en `develop` deberán poder desplegarse en staging mediante el pipeline correspondiente.

Staging deberá utilizar configuración independiente de producción.

Nunca se deberán utilizar accidentalmente:

- Credenciales de producción.
- Bases de datos de producción.
- Secretos de producción.

---

# 36. Production

`main` representa el estado destinado a producción.

Los despliegues a producción deberán:

- Haber pasado CI.
- Haber sido validados en staging cuando corresponda.
- Tener revisión suficiente.
- Contar con rollback conocido para cambios de riesgo alto.

---

# 37. Hotfix

Los problemas críticos de producción podrán utilizar una rama:

```text
hotfix/*
```

Flujo:

```text
main
 ↓
hotfix/*
 ↓
PR
 ↓
CI
 ↓
Review
 ↓
main
 ↓
Production
```

El cambio deberá sincronizarse posteriormente con `develop` para evitar divergencias.

---

# 38. Incidentes

Los incidentes de producción deberán clasificarse según impacto.

Ante un incidente crítico:

```text
Detectar
   ↓
Contener
   ↓
Diagnosticar
   ↓
Mitigar
   ↓
Recuperar
   ↓
Documentar
   ↓
Postmortem
```

No se deberá priorizar encontrar culpables.

El objetivo es restaurar el servicio y evitar recurrencia.

---

# 39. Comunicación

Los cambios relevantes deberán comunicarse por los canales oficiales del equipo.

No se deberá depender exclusivamente de conversaciones privadas para decisiones importantes.

Las decisiones que afecten al proyecto deberán quedar registradas en:

- Issues.
- Pull Requests.
- ADRs.
- Documentación.

---

# 40. Regla de documentación

Si un cambio modifica el comportamiento documentado del sistema, la documentación deberá actualizarse en el mismo Pull Request o en un cambio asociado.

Ejemplo:

```text
Cambio de arquitectura
        ↓
Código
        +
ADR / Documentation
```

La documentación no debe quedar desactualizada deliberadamente.

---

# 41. Reglas para cambios urgentes

Un cambio urgente no elimina automáticamente las reglas de seguridad.

Si una situación requiere una excepción:

- Debe existir una justificación.
- Debe quedar registrada.
- Debe revisarse posteriormente.
- Debe corregirse cualquier deuda introducida.

---

# 42. Principios de trabajo

El equipo seguirá estos principios:

## KISS

Mantener soluciones simples cuando sean suficientes.

## DRY

Evitar duplicación significativa, pero sin crear abstracciones prematuras.

## YAGNI

No implementar funcionalidades que no sean necesarias.

## SOLID

Aplicar principios de diseño cuando aporten mantenibilidad real.

## Security by Design

La seguridad se considera desde el diseño, no únicamente al final.

## Automation First

Todo proceso repetitivo que pueda automatizarse de forma razonable deberá evaluarse para automatización.

---

# 43. Prohibiciones generales

No está permitido:

- Hacer push directo a `main`.
- Hacer push directo a `develop`.
- Fusionar PRs con CI fallando.
- Aprobar el propio PR.
- Commitear secretos.
- Ignorar errores de seguridad.
- Modificar producción manualmente sin autorización.
- Saltarse revisiones para cambios normales.
- Introducir dependencias sin justificación.
- Introducir cambios arquitectónicos sin documentarlos cuando corresponda.

---

# 44. Resumen del flujo estándar

```text
                  Developer
                      │
                      ▼
                feature/*
                      │
                      ▼
                 Implement
                      │
                      ▼
                  Tests
                      │
                      ▼
                Pull Request
                      │
                      ▼
                     CI
                      │
                 ┌────┴────┐
                 │         │
               FAIL       PASS
                 │         │
                 ▼         ▼
               Fix     Code Review
                           │
                           ▼
                       Approval
                           │
                           ▼
                        develop
                           │
                           ▼
                        Staging
                           │
                           ▼
                      Validation
                           │
                           ▼
                         main
                           │
                           ▼
                      Production
```

---

# 45. Regla final

> El objetivo de estas reglas no es agregar burocracia al desarrollo, sino crear un sistema de trabajo que permita a siete personas colaborar sobre el mismo producto sin perder calidad, trazabilidad ni control técnico.

Las reglas deberán revisarse cuando el equipo o el proyecto evolucionen, pero cualquier cambio deberá hacerse explícitamente y quedar documentado.
