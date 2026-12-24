import { defineConfig } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';
import * as mdx from 'eslint-plugin-mdx';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    ...mdx.flat,
    rules: {
      ...mdx.flat.rules,
      // TypeScript doesn't check MDX files, so catch undefined names here.
      'no-undef': 'error',
    },
  },
]);
