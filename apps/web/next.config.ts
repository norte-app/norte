import os from "node:os";
import type { NextConfig } from "next";

function lanHosts(): string[] {
  return Object.values(os.networkInterfaces())
    .flatMap((adapters) => adapters ?? [])
    .filter((adapter) => adapter.family === "IPv4" && !adapter.internal)
    .map((adapter) => adapter.address);
}

const extraOrigins =
  process.env.ALLOWED_DEV_ORIGINS?.split(",")
    .map((origin) => origin.trim())
    .filter(Boolean) ?? [];

const nextConfig: NextConfig = {
  allowedDevOrigins: [
    "localhost",
    "127.0.0.1",
    "0.0.0.0",
    "*.local",
    ...lanHosts(),
    ...extraOrigins,
  ],
};

export default nextConfig;
