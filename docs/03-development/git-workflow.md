# NORTE — Git Workflow

## 1. Propósito

Este documento define el flujo operativo de Git utilizado por el equipo de NORTE.

Complementa las reglas generales establecidas en:

```text
docs/03-development/team-rules.md
```

Su objetivo es establecer un proceso uniforme para:

- Crear ramas.
- Desarrollar funcionalidades.
- Crear commits.
- Abrir Pull Requests.
- Revisar cambios.
- Integrar cambios en `develop`.
- Promover cambios a `main`.
- Gestionar hotfixes.
- Resolver conflictos.
- Mantener el repositorio limpio.

---

# 2. Estrategia de ramas

NORTE utilizará una estrategia basada en:

```text
main
develop
feature/*
fix/*
refactor/*
test/*
docs/*
chore/*
ci/*
hotfix/*
```

Las ramas principales tienen responsabilidades diferentes.

---

# 3. `main`

`main` representa el estado destinado a producción.

Reglas:

- Está protegida.
- No admite push directo.
- Todo cambio llega mediante Pull Request.
- Requiere CI exitoso.
- Requiere revisión.
- Los cambios deben haber sido validados previamente cuando corresponda.

Conceptualmente:

```text
main
  │
  └── Production
```

---

# 4. `develop`

`develop` representa el estado candidato para staging.

Reglas:

- Está protegida.
- No admite push directo.
- Recibe Pull Requests desde ramas de trabajo.
- Cada integración debe pasar CI.
- Se despliega en staging.

Conceptualmente:

```text
develop
   │
   └── Staging
```

---

# 5. Ramas de trabajo

Las ramas de trabajo se crean a partir de `develop`.

```text
develop
   │
   ├── feature/*
   ├── fix/*
   ├── refactor/*
   ├── test/*
   ├── docs/*
   ├── chore/*
   └── ci/*
```

---

# 6. Naming de branches

Los nombres deberán ser:

- Cortos.
- Descriptivos.
- En inglés.
- En minúsculas.
- Separados por guiones.

## Feature

```text
feature/product-catalog
feature/guest-checkout
feature/admin-orders
```

## Fix

```text
fix/cart-price-validation
fix/order-status
fix/payment-webhook
```

## Refactor

```text
refactor/order-service
refactor/catalog-module
```

## Test

```text
test/inventory-concurrency
test/payment-webhook
```

## Documentation

```text
docs/update-architecture
docs/add-api-guide
```

## Chore

```text
chore/update-dependencies
chore/configure-eslint
```

## CI

```text
ci/add-staging-deployment
ci/improve-turbo-cache
```

## Hotfix

```text
hotfix/payment-confirmation
hotfix/production-login
```

---

# 7. Crear una rama

Antes de crear una rama, el desarrollador debe actualizar `develop`.

```bash
git switch develop
git pull origin develop
```

Después:

```bash
git switch -c feature/product-catalog
```

La rama queda basada en el estado más reciente de `develop`.

---

# 8. Trabajo diario

Durante el desarrollo:

```text
Feature Branch
      │
      ├── Code
      ├── Tests
      └── Commits
```

El desarrollador puede realizar múltiples commits mientras trabaja.

No es necesario crear un commit por cada pequeña modificación.

---

# 9. Commits

Los commits deben seguir Conventional Commits.

Ejemplos:

```bash
git commit -m "feat: add product catalog"
git commit -m "fix: validate product stock"
git commit -m "test: add order service tests"
git commit -m "docs: update git workflow"
```

Los commits deberán representar cambios lógicos.

---

# 10. Mantener la rama actualizada

Si `develop` avanza mientras se trabaja:

```text
develop
   │
   ├── Commit A
   ├── Commit B
   │
   └── Feature Branch
```

La rama de trabajo deberá actualizarse antes del Pull Request final.

Se recomienda:

```bash
git fetch origin
git rebase origin/develop
```

Esto mantiene un historial lineal en la rama de trabajo.

---

# 11. Rebase

El rebase se utilizará principalmente en ramas privadas de trabajo.

Ejemplo:

```bash
git fetch origin
git rebase origin/develop
```

Después de un rebase que reescriba commits ya publicados:

```bash
git push --force-with-lease
```

Nunca utilizar:

```bash
git push --force
```

sobre ramas compartidas.

---

# 12. Cuándo NO usar rebase

No se deberá hacer rebase sobre:

```text
main
develop
```

Tampoco se deberá reescribir el historial de ramas compartidas por otros desarrolladores.

---

# 13. Push de una rama

La primera publicación:

```bash
git push -u origin feature/product-catalog
```

Posteriormente:

```bash
git push
```

---

# 14. Pull Request

Cuando la funcionalidad esté lista:

```text
feature/*
   ↓
Push
   ↓
Pull Request
   ↓
develop
```

El Pull Request deberá incluir:

- Título descriptivo.
- Descripción.
- Issue relacionada.
- Cambios principales.
- Tests realizados.
- Consideraciones especiales.
- Screenshots cuando corresponda.
- Migraciones cuando corresponda.
- Impacto en infraestructura cuando corresponda.

---

# 15. Convención de título del Pull Request

Se recomienda mantener el formato:

```text
feat: implement guest checkout
fix: prevent duplicate payment processing
refactor: simplify inventory service
docs: update architecture documentation
```

El título deberá describir el propósito del Pull Request.

---

# 16. Tamaño de Pull Request

Se recomienda mantener Pull Requests pequeños y enfocados.

Preferible:

```text
PR #1 → Catalog API
PR #2 → Product UI
PR #3 → Inventory validation
```

en lugar de:

```text
PR #1 → Entire e-commerce system
```

Un PR grande puede ser necesario para ciertos cambios, pero deberá justificarse.

---

# 17. CI del Pull Request

Todo Pull Request deberá pasar las validaciones automáticas.

Conceptualmente:

```text
Pull Request
     ↓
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

Si una validación falla:

```text
CI Failed
   ↓
Developer fixes
   ↓
Push
   ↓
CI again
```

No se deberá fusionar un PR con checks obligatorios fallando.

---

# 18. Code Review

El reviewer deberá revisar:

### Funcionalidad

- ¿Cumple el requisito?
- ¿Maneja errores?
- ¿Contempla casos límite?

### Código

- ¿Es legible?
- ¿Tiene responsabilidades claras?
- ¿Evita duplicación?
- ¿Evita complejidad innecesaria?

### Seguridad

- ¿Hay exposición de secretos?
- ¿Hay validaciones insuficientes?
- ¿Se protege correctamente el endpoint?
- ¿Se confía incorrectamente en el frontend?

### Datos

- ¿La migración es segura?
- ¿Hay problemas de consistencia?
- ¿Hay impacto en datos existentes?

### Rendimiento

- ¿Hay consultas innecesarias?
- ¿Hay operaciones costosas?
- ¿Se introducen problemas evidentes de rendimiento?

---

# 19. Aprobaciones

Cambios normales:

```text
1 Approval
```

Cambios críticos:

```text
2 Approvals
```

Cambios críticos incluyen:

- Auth.
- Payments.
- Inventory.
- Database migrations.
- Webhooks.
- Infrastructure.
- CI/CD.
- Security.
- Secrets.
- Data deletion.

---

# 20. Merge a develop

Cuando:

```text
CI ✓
Review ✓
Approvals ✓
Conversations resolved ✓
```

el PR podrá fusionarse en `develop`.

Flujo:

```text
feature/*
    ↓
Pull Request
    ↓
Review
    ↓
CI
    ↓
Merge
    ↓
develop
```

---

# 21. Estrategia de merge

Para ramas de trabajo se recomienda utilizar:

```text
Squash and Merge
```

Esto permite mantener `develop` limpio y agrupar el trabajo de una funcionalidad en un único commit lógico.

Ejemplo:

Antes:

```text
feature/product
├── fix typo
├── update component
├── fix test
├── final fix
└── adjust API
```

Después:

```text
develop
└── feat: implement product catalog
```

---

# 22. Después del merge

Después de fusionar un PR:

```bash
git switch develop
git pull origin develop
```

La rama local de trabajo puede eliminarse:

```bash
git branch -d feature/product-catalog
```

Y la rama remota deberá eliminarse mediante el mecanismo configurado en GitHub o:

```bash
git push origin --delete feature/product-catalog
```

---

# 23. Staging

Cada cambio integrado en `develop` deberá ser candidato a staging.

Flujo:

```text
develop
   ↓
CI
   ↓
Deploy
   ↓
Staging
   ↓
QA
```

Staging debe representar una versión integrada del sistema.

---

# 24. QA en staging

QA deberá validar:

- Criterios de aceptación.
- Flujos funcionales.
- Regresión.
- Casos límite.
- Integraciones.
- Comportamiento esperado.

Si se encuentra un defecto:

```text
Staging
   ↓
Bug
   ↓
fix/*
   ↓
PR
   ↓
develop
   ↓
Staging
```

---

# 25. Promoción a main

Cuando la versión de `develop` haya sido validada:

```text
develop
   ↓
Staging
   ↓
QA / Validation
   ↓
Pull Request
   ↓
main
```

La promoción deberá utilizar Pull Request.

No se deberá copiar manualmente código de `develop` a `main`.

---

# 26. Production

`main` representa la versión de producción.

Después del merge:

```text
main
   ↓
CI
   ↓
Production Deployment
```

El pipeline de producción deberá utilizar la configuración de production.

---

# 27. Hotfix

Cuando exista un problema crítico en producción:

```text
main
   ↓
hotfix/payment-webhook
```

El hotfix deberá:

1. Partir de `main`.
2. Corregir el problema.
3. Añadir pruebas cuando sea posible.
4. Abrir Pull Request.
5. Pasar CI.
6. Obtener aprobación.
7. Fusionarse en `main`.
8. Desplegarse.
9. Sincronizarse con `develop`.

---

# 28. Sincronización del hotfix

Después de aplicar el hotfix:

```text
main
   │
   └── hotfix
          │
          └── merge → main
                         │
                         ▼
                      Production
```

El mismo cambio deberá llegar a `develop`.

```text
main
   ↓
hotfix
   ↓
develop
```

Esto evita que el bug vuelva a aparecer en la siguiente versión.

---

# 29. Conflictos

Si existen conflictos:

```text
PR
 ↓
Conflict
 ↓
Developer
 ↓
Update Branch
 ↓
Resolve
 ↓
Tests
 ↓
Push
 ↓
CI
```

El desarrollador que creó el PR es responsable de resolver los conflictos de su rama, solicitando ayuda al owner correspondiente cuando sea necesario.

---

# 30. Resolver conflictos con develop

Procedimiento recomendado:

```bash
git fetch origin
git rebase origin/develop
```

Resolver conflictos.

Después:

```bash
git add .
git rebase --continue
```

Cuando termine:

```bash
git push --force-with-lease
```

Nunca utilizar `--force` indiscriminadamente.

---

# 31. Cambios dependientes

Si una funcionalidad depende de otra rama:

```text
feature/base
     ↓
feature/dependent
```

Debe documentarse claramente en el Pull Request.

Cuando sea posible, se recomienda integrar primero la funcionalidad base.

---

# 32. Commits de merge

No se deberán crear commits de merge manuales para resolver problemas de sincronización si el flujo del equipo utiliza rebase en ramas privadas.

La historia principal deberá mantenerse lo más limpia posible.

---

# 33. Releases

Las releases podrán identificarse mediante tags.

Ejemplo:

```text
v1.0.0
v1.1.0
v1.1.1
```

La estrategia exacta de versionado podrá utilizar Semantic Versioning.

---

# 34. Semantic Versioning

Cuando se utilice versionado de releases:

```text
MAJOR.MINOR.PATCH
```

Ejemplo:

```text
1.4.2
```

Donde:

- MAJOR → cambios incompatibles.
- MINOR → nuevas funcionalidades compatibles.
- PATCH → correcciones compatibles.

---

# 35. Reglas de seguridad Git

Nunca subir:

```text
.env
.env.local
.env.production
credentials
private keys
API keys
tokens
passwords
```

El repositorio deberá disponer de `.gitignore` adecuado.

Los secretos deberán gestionarse mediante el mecanismo correspondiente al ambiente.

---

# 36. Revisión antes de push

Antes de abrir un Pull Request, el desarrollador deberá ejecutar localmente las validaciones relevantes.

Ejemplo:

```bash
pnpm lint
pnpm test
pnpm build
```

Para backend:

```bash
python manage.py check
python manage.py test
```

Los comandos definitivos serán establecidos en la documentación de desarrollo.

---

# 37. Regla de responsabilidad

El autor del PR es responsable de:

- Código.
- Tests.
- Descripción.
- Migraciones.
- Documentación asociada.
- Responder comentarios.
- Resolver conflictos.
- Asegurar que el PR esté listo para merge.

El reviewer es responsable de revisar, no de convertirse en coautor involuntario de la funcionalidad.

---

# 38. Excepciones

Si una situación requiere saltarse temporalmente una regla:

- Debe existir una razón técnica u operativa.
- Debe quedar registrada.
- Debe ser aprobada por la persona responsable.
- Debe corregirse la deuda generada posteriormente.

Las excepciones no deberán convertirse en el flujo habitual.

---

# 39. Flujo completo

```text
                    ISSUE / TASK
                         │
                         ▼
                     develop
                         │
                         ▼
                  Create Branch
                         │
                         ▼
                    Development
                         │
                         ▼
                      Tests
                         │
                         ▼
                       Push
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
                  Fix      Code Review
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
                              QA
                              │
                              ▼
                       Production PR
                              │
                              ▼
                            main
                              │
                              ▼
                         Production
```

---

# 40. Regla final

> El flujo de Git debe hacer que el camino hacia producción sea predecible, auditable y reversible.

El objetivo no es tener muchos pasos, sino garantizar que cada cambio pueda responder claramente:

```text
¿Quién lo hizo?
¿Qué cambió?
¿Por qué cambió?
¿Quién lo revisó?
¿Pasó las pruebas?
¿Dónde fue validado?
¿Cuándo llegó a producción?
¿Cómo se revierte?
```
