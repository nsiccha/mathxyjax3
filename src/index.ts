const modules = {
  'xmldom-sre': await import('@xmldom/xmldom'),
  'wicked-good-xpath': await import('wicked-good-xpath'),
  commander: {},
  fs: {},
} as const;

const require = <Key extends keyof typeof modules>(name: Key) => modules[name];

declare global {
  // MathJax attaches a custom loader that expects a CommonJS-like require.
  var MathJax_require: typeof require;
  var MathJax: any;
}

globalThis.MathJax_require = require;

const lazyModules = {
  'mathjax/es5/adaptors/liteDOM.js': () => import('mathjax/es5/adaptors/liteDOM.js'),
  'xyjax/build/xypic.js': () => import('xyjax/build/xypic.js'),
} as const;

const lazyRequire = (name: keyof typeof lazyModules) => lazyModules[name]();

globalThis.MathJax = {
  loader: {
    source: {},
    require: lazyRequire,
    load: [
      "adaptors/liteDOM",
      "[custom]/xypic"
    ],
    paths: {
      mathjax: "mathjax/es5",
      custom: "xyjax/build",
    },
  },
  tex: {
    packages: { "[+]": [ "xypic"] },
  },
  svg: {
    fontCache: "none",
  },
  startup: {
    typeset: false,
  },
};

await import('mathjax/es5/tex-svg-full.js');
await globalThis.MathJax.startup?.promise;

export interface Tex2SvgHtmlOptions {
  display?: boolean;
  [key: string]: unknown;
}

export interface MathJaxOptions {
  tex?: Record<string, unknown>;
  svg?: Record<string, unknown>;
}

/** An SVG fragment and its stylesheet, kept separate for template consumers. */
export interface SvgResult {
  html: string;
  css: string;
}

/**
 * Create a renderer with its own TeX macros, labels, and SVG output state.
 * Reuse the loaded component constructors so registered extensions, including
 * XyJaX, are available without changing MathJax's shared startup configuration.
 */
export function createTex2Svg(options: MathJaxOptions = {}) {
  const startupDocument = globalThis.MathJax.startup.document;
  const input = new startupDocument.inputJax[0].constructor({
    packages: [...startupDocument.inputJax[0].options.packages],
    ...options.tex,
  });
  const output = new startupDocument.outputJax.constructor({
    fontCache: 'none',
    ...options.svg,
  });
  const document = new startupDocument.constructor('', startupDocument.adaptor, {
    InputJax: input,
    OutputJax: output,
  });
  return (math = '', convertOptions: Tex2SvgHtmlOptions = {}): SvgResult => {
    const node = document.convert(math, { display: true, ...convertOptions });
    return {
      html: document.adaptor.outerHTML(node),
      css: document.adaptor.textContent(output.styleSheet(document)),
    };
  };
}

const defaultRenderer = createTex2Svg();

export function tex2svgHtml(math = '', options: Tex2SvgHtmlOptions = {}) {
  const { html, css } = defaultRenderer(math, options);
  const id = `mjx-${Math.random().toString(16).substring(8)}`;
  return `
    <span id="${id}">
      <style>
      #${id}{
        display:contents;
        mjx-assistive-mml {
          user-select: text !important;
          clip: auto !important;
          color: rgba(0,0,0,0);
        }
        ${css}
      }
      </style>
      ${html}
    </span>
  `;
}
