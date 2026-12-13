import type {} from './locale/keys.js'
/**
 * Create the immutable Heading v2 definition with model-first level controls.
 * @param {{injectStyles?: boolean, css?: string}} [config]
 * @returns {import('@shelamkoff/rector-model/plugin-kit/types').BlockPluginDefinition<{text:string,level:2|3|4|5|6}>}
 */
export function createHeadingPlugin(config?: {
    injectStyles?: boolean;
    css?: string;
}): import("@shelamkoff/rector-model/plugin-kit/types.js").BlockPluginDefinition<{
    text: string;
    level: 2 | 3 | 4 | 5 | 6;
}>;

/** Heading metadata for application controls that offer levels H2–H6. */
export const HEADING_LEVELS: readonly Readonly<{
    level: 2 | 3 | 4 | 5 | 6;
    key: string;
    fallback: string;
    icon: string;
}>[];
