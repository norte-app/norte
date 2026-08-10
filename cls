 .gitignore                               |    6 [32m+[m
 apps/api/.env.example                    |   17 [32m+[m
 apps/api/.python-version                 |    1 [32m+[m
 apps/api/README.md                       |    0
 apps/api/config/__init__.py              |    0
 apps/api/config/asgi.py                  |   16 [32m+[m
 apps/api/config/settings/__init__.py     |    0
 apps/api/config/settings/base.py         |  116 [32m+[m
 apps/api/config/settings/development.py  |    9 [32m+[m
 apps/api/config/settings/production.py   |    3 [32m+[m
 apps/api/config/settings/staging.py      |    3 [32m+[m
 apps/api/config/urls.py                  |   22 [32m+[m
 apps/api/config/wsgi.py                  |   16 [32m+[m
 apps/api/manage.py                       |   25 [32m+[m
 apps/api/pyproject.toml                  |   18 [32m+[m
 apps/api/uv.lock                         |  241 [32m++[m
 apps/web/.gitignore                      |   41 [32m+[m
 apps/web/AGENTS.md                       |    9 [32m+[m
 apps/web/CLAUDE.md                       |    1 [32m+[m
 apps/web/README.md                       |   36 [32m+[m
 apps/web/app/favicon.ico                 |  Bin [31m0[m -> [32m25931[m bytes
 apps/web/app/globals.css                 |   26 [32m+[m
 apps/web/app/layout.tsx                  |   29 [32m+[m
 apps/web/app/page.tsx                    |   69 [32m+[m
 apps/web/eslint.config.mjs               |   18 [32m+[m
 apps/web/next.config.ts                  |    7 [32m+[m
 apps/web/package.json                    |   28 [32m+[m
 apps/web/pnpm-lock.yaml                  | 4183 [32m+++++++++++++++++++++++++++++[m
 apps/web/pnpm-workspace.yaml             |    3 [32m+[m
 apps/web/postcss.config.mjs              |    7 [32m+[m
 apps/web/public/file.svg                 |    1 [32m+[m
 apps/web/public/globe.svg                |    1 [32m+[m
 apps/web/public/next.svg                 |    1 [32m+[m
 apps/web/public/vercel.svg               |    1 [32m+[m
 apps/web/public/window.svg               |    1 [32m+[m
 apps/web/tsconfig.json                   |   34 [32m+[m
 docs/03-development/local-development.md | 1208 [32m++[m[31m-------[m
 infra/docker/development/.env.example    |    4 [32m+[m
 infra/docker/development/compose.yml     |   26 [32m+[m
 package.json                             |   10 [32m+[m[31m-[m
 pnpm-lock.yaml                           | 4218 [32m+++++++++++++++++++++++++++++[m[31m-[m
 scripts/doctor.mjs                       |  300 [32m+++[m
 scripts/setup.mjs                        |  249 [32m++[m
 43 files changed, 10006 insertions(+), 998 deletions(-)
