import * as _xmldom_xmldom0 from "@xmldom/xmldom";

//#region src/index.d.ts
declare const modules: {
  readonly 'xmldom-sre': {
    default: typeof _xmldom_xmldom0;
    DOMParser: _xmldom_xmldom0.DOMParserStatic;
    XMLSerializer: _xmldom_xmldom0.XMLSerializerStatic;
    DOMImplementation: _xmldom_xmldom0.DOMImplementationStatic;
  };
  readonly 'wicked-good-xpath': any;
  readonly commander: {};
  readonly fs: {};
};
declare const require: <Key extends keyof typeof modules>(name: Key) => {
  readonly 'xmldom-sre': {
    default: typeof _xmldom_xmldom0;
    DOMParser: _xmldom_xmldom0.DOMParserStatic;
    XMLSerializer: _xmldom_xmldom0.XMLSerializerStatic;
    DOMImplementation: _xmldom_xmldom0.DOMImplementationStatic;
  };
  readonly 'wicked-good-xpath': any;
  readonly commander: {};
  readonly fs: {};
}[Key];
declare global {
  var MathJax_require: typeof require;
  var MathJax: any;
}
interface Tex2SvgHtmlOptions {
  display?: boolean;
  [key: string]: unknown;
}
interface MathJaxOptions {
  tex?: Record<string, unknown>;
  svg?: Record<string, unknown>;
}
/** An SVG fragment and its stylesheet, kept separate for template consumers. */
interface SvgResult {
  html: string;
  css: string;
}
/**
 * Create a renderer with its own TeX macros, labels, and SVG output state.
 * Reuse the loaded component constructors so registered extensions, including
 * XyJaX, are available without changing MathJax's shared startup configuration.
 */
declare function createTex2Svg(options?: MathJaxOptions): (math?: string, convertOptions?: Tex2SvgHtmlOptions) => SvgResult;
declare function tex2svgHtml(math?: string, options?: Tex2SvgHtmlOptions): string;
//#endregion
export { MathJaxOptions, SvgResult, Tex2SvgHtmlOptions, createTex2Svg, tex2svgHtml };
//# sourceMappingURL=index.d.ts.map