/** @type {import("stylelint").Config} */

const config = {
  extends: [
    'stylelint-config-standard',
    '@dreamsicle.io/stylelint-config-tailwindcss',
  ],
  ignoreFiles: [
    '**/node_modules/**',
    '**/.next/**',
    '**/out/**',
    '**/build/**',
    '**/coverage/**',
  ],
};

export default config;
