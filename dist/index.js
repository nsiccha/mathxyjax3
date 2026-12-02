globalThis;import{__toDynamicImportESM as e}from"./chunk-DfAF0w94.js";const t={"xmldom-sre":await import(`./lib-CBtriEt5.js`).then(e(1)),"wicked-good-xpath":await import(`./wgxpath.install-node-Csk64Aj9.js`).then(e(1)),commander:{},fs:{}},n=e=>t[e];globalThis.MathJax_require=n;const r={"mathjax/es5/adaptors/liteDOM.js":()=>import(`./liteDOM-Cp0aN3bP.js`),"xyjax/build/xypic.js":()=>import(`./xypic-DrMJn58R.js`)},i=e=>r[e]();globalThis.MathJax={loader:{source:{},require:i,load:[`adaptors/liteDOM`,`[custom]/xypic`],paths:{mathjax:`mathjax/es5`,custom:`xyjax/build`}},tex:{packages:{"[+]":[`xypic`]}},svg:{fontCache:`none`},startup:{typeset:!1}},await import(`./tex-svg-full-BI3fonbT.js`),await globalThis.MathJax.startup?.promise;function a(e={}){let t=globalThis.MathJax.startup.document,n=new t.inputJax[0].constructor({packages:[...t.inputJax[0].options.packages],...e.tex}),r=new t.outputJax.constructor({fontCache:`none`,...e.svg}),i=new t.constructor(``,t.adaptor,{InputJax:n,OutputJax:r});return(e=``,t={})=>{let n=i.convert(e,{display:!0,...t});return{html:i.adaptor.outerHTML(n),css:i.adaptor.textContent(r.styleSheet(i))}}}const o=a();function s(e=``,t={}){let{html:n,css:r}=o(e,t),i=`mjx-${Math.random().toString(16).substring(8)}`;return`
    <span id="${i}">
      <style>
      #${i}{
        display:contents;
        mjx-assistive-mml {
          user-select: text !important;
          clip: auto !important;
          color: rgba(0,0,0,0);
        }
        ${r}
      }
      </style>
      ${n}
    </span>
  `}export{a as createTex2Svg,s as tex2svgHtml};
//# sourceMappingURL=index.js.map