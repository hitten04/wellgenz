import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    "out/**",
    "next-env.d.ts",
    "public/**/*.min.js",
    "public/three.min.js",
    "**/*.min.js",
    // Third-party chat widget, kept byte-for-byte as the vendor ships it
    "public/vendor/**",
  ]),
]);
