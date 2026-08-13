import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const checks = [];

function commandExists(command) {
  try {
    if (process.platform === "win32") {
      execFileSync("where.exe", [command], {
        stdio: "ignore",
        windowsHide: true,
      });

      return true;
    }

    execFileSync("which", [command], {
      stdio: "ignore",
    });

    return true;
  } catch {
    return false;
  }
}

function run(command, args = [], options = {}) {
  try {
    const executable =
      process.platform === "win32" && command === "pnpm" ? "pnpm.cmd" : command;

    const result = execFileSync(executable, args, {
      cwd: options.cwd ?? ROOT,
      encoding: "utf8",
      stdio: options.silent ? "pipe" : "inherit",
      windowsHide: true,
      shell: false,
    });

    return typeof result === "string" ? result.trim() : "";
  } catch {
    return null;
  }
}

function addCheck(name, status, detail = "") {
  checks.push({
    name,
    status,
    detail,
  });
}

function checkCommand(name, command, args = []) {
  if (!commandExists(command)) {
    addCheck(name, false, `${command} no está instalado o no está en PATH.`);
    return;
  }

  const version = run(command, args, {
    silent: true,
  });

  addCheck(name, true, version || "Disponible");
}

function checkFile(name, relativePath) {
  const filePath = join(ROOT, relativePath);
  const exists = existsSync(filePath);

  addCheck(name, exists, exists ? relativePath : `Falta ${relativePath}`);
}

function checkDockerContainer() {
  const status = run(
    "docker",
    ["inspect", "--format", "{{.State.Status}}", "norte-postgres-dev"],
    {
      silent: true,
    },
  );

  if (!status) {
    addCheck(
      "PostgreSQL container",
      false,
      "norte-postgres-dev no existe o no está disponible.",
    );

    return;
  }

  addCheck("PostgreSQL container", status === "running", status);
}

function checkPostgresHealth() {
  const health = run(
    "docker",
    ["inspect", "--format", "{{.State.Health.Status}}", "norte-postgres-dev"],
    {
      silent: true,
    },
  );

  addCheck(
    "PostgreSQL health",
    health === "healthy",
    health || "Healthcheck no disponible.",
  );
}

function checkPostgresPort() {
  const port = run("docker", ["port", "norte-postgres-dev", "5432/tcp"], {
    silent: true,
  });

  const validPort =
    typeof port === "string" &&
    (port.includes("0.0.0.0:5434") || port.includes("[::]:5434"));

  addCheck(
    "PostgreSQL port",
    validPort,
    validPort ? "localhost:5434" : port || "No disponible.",
  );
}

function checkDjango() {
  const managePath = join(ROOT, "apps/api/manage.py");

  if (!existsSync(managePath)) {
    addCheck("Django check", false, "apps/api/manage.py no existe.");

    return;
  }

  const result = run(
    "uv",
    ["--directory", "apps/api", "run", "python", "manage.py", "check"],
    {
      silent: true,
    },
  );

  addCheck(
    "Django check",
    result?.includes("no issues") ?? false,
    result || "Django check falló.",
  );
}

function checkMigrations() {
  const result = run(
    "uv",
    ["--directory", "apps/api", "run", "python", "manage.py", "showmigrations"],
    {
      silent: true,
    },
  );

  if (!result) {
    addCheck(
      "Django migrations",
      false,
      "No fue posible consultar las migraciones.",
    );

    return;
  }

  const migrationLines = result
    .split(/\r?\n/)
    .filter((line) => /^\s*\[.\]/.test(line));

  const pending = migrationLines.filter((line) => line.includes("[ ]"));

  addCheck(
    "Django migrations",
    pending.length === 0,
    pending.length === 0
      ? "Todas las migraciones están aplicadas."
      : `${pending.length} migración(es) pendiente(s).`,
  );
}

console.log("");
console.log("==========================================");
console.log("           NORTE — Doctor");
console.log("==========================================");

console.log("");
console.log("Herramientas");
console.log("------------------------------------------");

checkCommand("Node.js", "node", ["--version"]);

checkCommand("pnpm", "pnpm", ["--version"]);

checkCommand("Python", "python", ["--version"]);

checkCommand("uv", "uv", ["--version"]);

checkCommand("Docker", "docker", ["--version"]);

checkCommand("Docker Compose", "docker", ["compose", "version"]);

console.log("");
console.log("Archivos principales");
console.log("------------------------------------------");

checkFile("package.json", "package.json");

checkFile("pnpm-workspace", "pnpm-workspace.yaml");

checkFile("Turbo", "turbo.json");

checkFile("Web package", "apps/web/package.json");

checkFile("API pyproject", "apps/api/pyproject.toml");

checkFile("API manage.py", "apps/api/manage.py");

checkFile("Docker Compose", "infra/docker/development/compose.yml");

checkFile("Biome", "biome.json");

checkFile("ESLint", "eslint.config.mjs");

checkFile("Pre-commit", ".husky/pre-commit");

checkFile("CI workflow", ".github/workflows/ci.yml");

console.log("");
console.log("Variables de entorno");
console.log("------------------------------------------");

checkFile("API .env", "apps/api/.env");

checkFile("Docker development .env", "infra/docker/development/.env");

console.log("");
console.log("Dependencias");
console.log("------------------------------------------");

const nodeModulesExists = existsSync(join(ROOT, "node_modules"));

addCheck(
  "Node modules",
  nodeModulesExists,
  nodeModulesExists ? "Instaladas" : "Ejecuta pnpm install",
);

const virtualEnvExists = existsSync(join(ROOT, "apps/api/.venv"));

addCheck(
  "API virtual environment",
  virtualEnvExists,
  virtualEnvExists ? "Disponible" : "Ejecuta uv sync",
);

console.log("");
console.log("Docker / PostgreSQL");
console.log("------------------------------------------");

checkDockerContainer();
checkPostgresHealth();
checkPostgresPort();

console.log("");
console.log("Django / PostgreSQL");
console.log("------------------------------------------");

checkDjango();
checkMigrations();

console.log("");
console.log("Resultado");
console.log("------------------------------------------");

const failures = checks.filter((check) => !check.status);

for (const check of checks) {
  const icon = check.status ? "✓" : "✗";

  console.log(
    `${icon} ${check.name}${check.detail ? ` — ${check.detail}` : ""}`,
  );
}

console.log("");

if (failures.length === 0) {
  console.log("==========================================");
  console.log("       ✓ NORTE está listo para trabajar");
  console.log("==========================================");
  console.log("");

  process.exit(0);
}

console.log("==========================================");
console.log(`       ✗ ${failures.length} problema(s)`);
console.log("==========================================");
console.log("");

process.exit(1);
