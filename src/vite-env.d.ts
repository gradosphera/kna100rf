/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_IDEAS_EMBED_URL?: string;
  readonly VITE_IDEAS_DIRECT_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
