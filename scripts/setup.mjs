import { execFileSync } from "node:child_process";
import { copyFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();

const colors = {
  reset: "\x1b[0m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  red: "\x1b[31m",
  cyan: "\x1b[36m",
};

function log(message) {
  console.log(message);
}

function success(message) {
  console.log(`${colors.green}✓${colors.reset} ${message}`);
}

function warning(message) {
  console.log(`${colors.yellow}⚠${colors.reset} ${message}`);
}

function fail(message) {
  console.error(`${colors.red}✗${colors.reset} ${message}`);
}

function run(command, args = [], options = {}) {
  try {
    const result = execFileSync(command, args, {
      cwd: options.cwd ?? ROOT,
      encoding: "utf8",
      stdio: options.silent ? "pipe" : "inherit",
      windowsHide: true,
      shell: process.platform === "win32",
    });

    return typeof result === "string" ? result.trim() : "";
  } catch (error) {
    if (!options.allowFailure) {
      throw error;
    }

    return null;
  }
}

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

function requireCommand(command, label) {
  if (!commandExists(command)) {
    throw new Error(`${label} no está instalado o no está disponible en PATH.`);
  }

  success(`${label} disponible`);
}

function ensureEnvFile(examplePath, envPath) {
  const example = join(ROOT, examplePath);
  const env = join(ROOT, envPath);

  if (existsSync(env)) {
    success(`${envPath} ya existe`);
    return;
  }

  if (!existsSync(example)) {
    throw new Error(`No existe la plantilla ${examplePath}`);
  }

  copyFileSync(example, env);

  success(`${envPath} creado desde ${examplePath}`);
}

function sleep(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function waitForPostgres(maxAttempts = 30) {
  log("");
  log("Esperando PostgreSQL...");

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const result = run(
      "docker",
      ["inspect", "--format", "{{.State.Health.Status}}", "norte-postgres-dev"],
      {
        silent: true,
        allowFailure: true,
      },
    );

    if (result === "healthy") {
      success("PostgreSQL está healthy");
      return;
    }

    if (attempt === maxAttempts) {
      throw new Error("PostgreSQL no alcanzó el estado healthy.");
    }

    process.stdout.write(`  intento ${attempt}/${maxAttempts}\r`);

    await sleep(2000);
  }
}

async function main() {
  console.clear();

  log("");
  log("==========================================");
  log("           NORTE — Setup");
  log("==========================================");
  log("");

  log("1. Verificando herramientas");
  log("------------------------------------------");

  requireCommand("node", "Node.js");
  requireCommand("pnpm", "pnpm");
  requireCommand("python", "Python");
  requireCommand("uv", "uv");
  requireCommand("docker", "Docker");

  log("");
  log("2. Configurando variables de entorno");
  log("------------------------------------------");

  ensureEnvFile("apps/api/.env.example", "apps/api/.env");

  ensureEnvFile(
    "infra/docker/development/.env.example",
    "infra/docker/development/.env",
  );

  log("");
  log("3. Instalando dependencias JavaScript");
  log("------------------------------------------");

  run("pnpm", ["install"]);

  success("Dependencias JavaScript instaladas");

  log("");
  log("4. Instalando dependencias Python");
  log("------------------------------------------");

  run("uv", ["sync"], {
    cwd: join(ROOT, "apps/api"),
  });

  success("Dependencias Python sincronizadas");

  log("");
  log("5. Levantando infraestructura");
  log("------------------------------------------");

  run("docker", [
    "compose",
    "-f",
    "infra/docker/development/compose.yml",
    "up",
    "-d",
  ]);

  success("Infraestructura iniciada");

  await waitForPostgres();

  log("");
  log("6. Ejecutando migraciones Django");
  log("------------------------------------------");

  run("uv", [
    "--directory",
    "apps/api",
    "run",
    "python",
    "manage.py",
    "migrate",
  ]);

  success("Migraciones aplicadas");

  log("");
  log("7. Verificando Django");
  log("------------------------------------------");

  run("uv", ["--directory", "apps/api", "run", "python", "manage.py", "check"]);

  success("Django check correcto");

  log("");
  log("8. Ejecutando diagnóstico final");
  log("------------------------------------------");

  run("node", ["scripts/doctor.mjs"]);

  log("");
  log("==========================================");
  log("       ✓ NORTE está listo 🚀");
  log("==========================================");
  log("");

  log("Frontend : http://localhost:3000");
  log("Backend  : http://localhost:8000");
  log("Database : localhost:5434");

  log("");
  log("Para iniciar el entorno:");
  log("");
  log("    pnpm dev");
  log("");
}

main().catch((error) => {
  log("");
  fail("El setup no pudo completarse.");
  log("");
  fail(error.message);
  log("");
  process.exit(1);
});
