/// <reference path="../.astro/types.d.ts" />

interface ImportMetaEnv {
  readonly PUBLIC_APPLICATION_FORM_URL?: string;
  readonly PUBLIC_APPLICATION_FORM_MODEL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
