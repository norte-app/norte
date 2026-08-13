export default {
  "apps/web/**/*.{js,jsx,ts,tsx}": [
    "biome check --write --no-errors-on-unmatched --files-ignore-unknown=true",
    "eslint --fix",
  ],
  "apps/web/**/*.{jsx,tsx}": ["prettier --write"],
  "apps/web/**/*.json": [
    "biome check --write --no-errors-on-unmatched --files-ignore-unknown=true",
  ],
  "apps/api/**/*.py": [
    "uv --directory apps/api run ruff check --fix",
    "uv --directory apps/api run ruff format",
  ],
};
