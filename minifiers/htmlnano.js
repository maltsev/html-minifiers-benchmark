import { minify, presets } from 'htmlnano';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);

export default function (html, documentUrl) {
    return minify(html, { preset: presets.max, minifyUrls: documentUrl || false, skipConfigLoading: true });
}

export const { version } = require('../node_modules/htmlnano/package.json');
