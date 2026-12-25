import type { OxfmtConfig } from 'oxfmt';

export interface FormatOptions extends OxfmtConfig {
  aliases?: string[];
  tailwind?: string;
}

export declare const format: (options?: FormatOptions) => OxfmtConfig;

declare const config: OxfmtConfig;

export default config;
