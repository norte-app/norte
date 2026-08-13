# Documentación NORTE

## Fuente de verdad

| Tema | Documento |
| --- | --- |
| Ramas y promoción | `03-development/git-workflow.md` |
| Pull Requests | `03-development/pull-requests.md` |
| CI/CD | `08-devops/ci-cd.md` |
| Desarrollo local | `03-development/local-development.md` |
| Estándares de código | `03-development/coding-standards.md` |

## Flujo oficial

```text
feature/* | fix/*
        ↓
   PR → staging
        ↓
     CI passed
        ↓
      merged
        ↓
    PR → main
        ↓
     CI passed
        ↓
      merged
        ↓
       prod
```

No hay rama `develop`. `staging` integra. `main` es producción.
