/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ODA_API_BASE?: string;
  readonly VITE_ODA_APP?: string;
  readonly VITE_ODA_TOKEN?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
