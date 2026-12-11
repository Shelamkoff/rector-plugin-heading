import type {} from './locale/keys.js'
/**
 * Create the immutable Heading v2 definition with model-first level controls.
 * @param {{injectStyles?: boolean, css?: string}} [config]
 * @returns {import('../../plugin-kit/types.js').BlockPluginDefinition<{text:string,level:2|3|4|5|6}>}
 */
export function createHeadingPlugin(config?: {
    injectStyles?: boolean;
    css?: string;
}): import("@shelamkoff/rector-model/plugin-kit/types.js").BlockPluginDefinition<{
    text: string;
    level: 2 | 3 | 4 | 5 | 6;
}>;
