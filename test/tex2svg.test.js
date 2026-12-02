import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { createTex2Svg, tex2svgHtml } from '../dist/index.js';

describe('createTex2Svg', () => {
  test('keeps configuration and TeX definitions local to a renderer', () => {
    const first = createTex2Svg({ tex: { macros: { RR: '\\mathbb{R}' } } });
    const second = createTex2Svg({ tex: { macros: { RR: '\\mathbb{C}' } } });
    assert.match(first('\\RR').html, /<mi[^>]*>R<\/mi>/);
    assert.match(second('\\RR').html, /<mi[^>]*>C<\/mi>/);
    first('\\def\\privateMacro{Q}');
    assert.match(first('\\privateMacro').html, /<mi[^>]*>Q<\/mi>/);
    assert.match(second('\\privateMacro').html, /mathcolor="red"/);
    assert.match(first('\\RR').html, /<mi[^>]*>R<\/mi>/);
  });

  test('accepts frozen configuration and honors SVG options', () => {
    const options = Object.freeze({
      tex: Object.freeze({ macros: Object.freeze({ RR: '\\mathbb{R}' }) }),
      svg: Object.freeze({ scale: 1.5 }),
    });
    const render = createTex2Svg(options);
    assert.match(render('\\RR').html, /font-size: 150%/);
    assert.doesNotMatch(render('\\RR').html, /mathcolor="red"/);
  });

  test('separates stylesheet from embeddable markup and retains accessibility', () => {
    const { html, css } = createTex2Svg()('x', { display: false });
    assert.doesNotMatch(html, /<mjx-container[^>]*display="block"/);
    assert.match(html, /<mjx-assistive-mml[^>]*display="inline"/);
    assert.match(html, /viewBox=/);
    assert.match(html, /<mjx-assistive-mml/);
    assert.doesNotMatch(html, /<style\b/);
    assert.match(css, /mjx-assistive-mml/);
  });

  test('inherits the page color for diagram glyphs and arrows', () => {
    const { html } = createTex2Svg()('\\xymatrix{ A \\ar[r]^f & B }');
    assert.match(html, /data-mml-node="xypic"/);
    assert.doesNotMatch(html, /mathcolor="red"|data-mjx-error|<merror/);
    assert.doesNotMatch(html, /(?:fill|stroke)="black"/);
    assert((html.match(/fill="currentColor"/g) || []).length >= 3);
    assert((html.match(/stroke="currentColor"/g) || []).length >= 4);
  });

  test('preserves explicit diagram colors including black', () => {
    const { html } = createTex2Svg()('\\xymatrix{ *[red]{A} \\ar@[blue][r]^f & *[black]{B} }');
    assert.doesNotMatch(html, /data-mjx-error|<merror/);
    assert.match(html, /fill="red"/);
    assert.match(html, /stroke="blue"/);
    assert.match(html, /fill="black"/);
    assert.match(html, /fill="currentColor"/);
  });

  test('inherits an enclosing TeX color in diagrams', () => {
    const { html } = createTex2Svg()('\\color{green}{\\xymatrix{ A \\ar[r]^f & B }}');
    assert.doesNotMatch(html, /data-mjx-error|<merror|(?:fill|stroke)="black"/);
    assert((html.match(/fill="green"/g) || []).length >= 3);
    assert((html.match(/stroke="green"/g) || []).length >= 4);
  });

  test('retains the registered XyJaX extension', () => {
    const { html, css } = createTex2Svg()('\\xymatrix{ A \\ar[r] & B }');
    assert.doesNotMatch(html, /mathcolor="red"|data-mjx-error|<merror/);
    assert.match(html, /data-mml-node="xypic"/);
    assert.match(css, /xypic/);
  });
});

describe('tex2svgHtml', () => {
  test('renders simple math expression', () => {
    const result = tex2svgHtml('x^2 + y^2 = z^2');
    assert(result.includes('<svg'), 'Result should contain SVG tag');
    assert(result.includes('</svg>'), 'Result should close SVG tag');
    assert(result.includes('mjx-container'), 'Result should contain mjx-container');
  });

  test('renders fractions correctly', () => {
    const result = tex2svgHtml('\\frac{1}{2}');
    assert(result.includes('<svg'), 'Result should contain SVG tag');
    assert(result.includes('</svg>'), 'Result should close SVG tag');
  });

  test('renders Greek letters', () => {
    const result = tex2svgHtml('\\alpha + \\beta = \\gamma');
    assert(result.includes('<svg'), 'Result should contain SVG tag');
    assert(result.includes('</svg>'), 'Result should close SVG tag');
  });

  test('renders matrices', () => {
    const result = tex2svgHtml('\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}');
    assert(result.includes('<svg'), 'Result should contain SVG tag');
    assert(result.includes('</svg>'), 'Result should close SVG tag');
  });

  test('renders integrals', () => {
    const result = tex2svgHtml('\\int_0^1 x^2 dx');
    assert(result.includes('<svg'), 'Result should contain SVG tag');
    assert(result.includes('</svg>'), 'Result should close SVG tag');
  });

  test('includes style element', () => {
    const result = tex2svgHtml('a + b');
    assert(result.includes('<style'), 'Result should contain style tag');
    assert(result.includes('</style>'), 'Result should close style tag');
  });

  test('handles display mode (default true)', () => {
    const result = tex2svgHtml('x = y');
    assert(result.includes('display="block"'), 'Default display mode should be block');
  });

  test('handles inline mode when display is false', () => {
    const result = tex2svgHtml('x = y', { display: false });
    assert(result.includes('display="inline"'), 'Should have display="inline" in inline mode');
  });

  test('handles empty input', () => {
    const result = tex2svgHtml('');
    assert(result.includes('<svg'), 'Empty input should still produce SVG');
    assert(result.includes('</svg>'), 'Empty input should have closing SVG tag');
  });

  test('handles undefined input with default empty string', () => {
    const result = tex2svgHtml();
    assert(result.includes('<svg'), 'Undefined input should produce SVG');
    assert(result.includes('</svg>'), 'Undefined input should have closing SVG tag');
  });

  test('handles complex equation', () => {
    const result = tex2svgHtml('E = mc^2 + \\sum_{i=1}^{n} \\frac{\\partial f}{\\partial x_i}');
    assert(result.includes('<svg'), 'Complex equation should produce SVG');
    assert(result.includes('</svg>'), 'Complex equation should have closing SVG tag');
  });

  test('handles XyJax commands', () => {
    const result = tex2svgHtml('\\xymatrix{ A \\ar[r] & B }');
    assert(result.includes('<svg'), 'XyJax command should produce SVG');
    assert(result.includes('</svg>'), 'XyJax command should have closing SVG tag');
  });

  test('preserves display option when explicitly set to true', () => {
    const result = tex2svgHtml('x^2', { display: true });
    assert(result.includes('display="block"'), 'Should preserve display mode when set to true');
  });

  test('handles LaTeX environments', () => {
    const result = tex2svgHtml('\\begin{align} x &= 1 \\\\ y &= 2 \\end{align}');
    assert(result.includes('<svg'), 'LaTeX environment should produce SVG');
    assert(result.includes('</svg>'), 'LaTeX environment should have closing SVG tag');
  });

  test('handles special characters', () => {
    const result = tex2svgHtml('\\sqrt{2} \\approx 1.414');
    assert(result.includes('<svg'), 'Special characters should produce SVG');
    assert(result.includes('</svg>'), 'Special characters should have closing SVG tag');
  });
});
