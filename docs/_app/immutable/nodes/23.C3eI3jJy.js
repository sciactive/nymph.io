import{B as e,E as t,G as n,J as r,K as i,L as a,T as o,U as s,_ as c,at as l,l as u,m as d,nt as f,ot as p,tt as m,w as h,x as g}from"../chunks/H09IMVH7.js";import{o as _}from"../chunks/8y-qEzhb.js";import"../chunks/xihTtKlq.js";import"../chunks/D8EN8fFf.js";import{t as v}from"../chunks/D_gJAAal.js";import{t as y}from"../chunks/BF3MJUBc.js";import{t as b}from"../chunks/Ciszbs-_.js";var x=t(`<section><header class="major"><h1 style="font-size: 3em;">Full Text Search</h1></header> <p>Nymph provides a case insensitive full text search engine based on the <a href="https://forge.sciactive.com/sciactive/tokenizer" target="_blank">SciActive Tokenizer</a>. It has the ability to search for sequential tokens, exact tokens, "or"
    searches, and negation of tokens.</p> <p>The following example queries show how to use the available features.</p> <ul><li><code>light</code> - matches "light", "lights", "lighting", "lighted"</li> <li><code>light mode</code> - matches "light mode", "The disctinct mode ... bright
      lighting around..."</li> <li><code>'light mode'</code> - matches "light mode", "lighting mode", "lighting
      the mode", "lighted and moded"</li> <li><code>"light mode"</code> - matches "light mode", "light and mode", "light a
      mode"</li> <li><code>light or dark</code> - matches "this is light", "dark is here"</li> <li><code>"light mode" or "dark mode"</code> - matches "light mode on", "dark and
      mode"</li> <li><code>-light</code> - matches anything without "light", "lights", "lighting",
      "lighted", and other unstemmed forms</li> <li><code>-'light mode'</code> - matches anything without "light mode", "lighting
      mode", "lighting the mode", "lighted and moded", etc.</li> <li><code>-"light mode"</code> - matches anything without "light mode", "light and
      mode", "light a mode"</li> <li><code>"light mode" or -"grayscale"</code> - matches "light mode", "light and
      mode", "light a mode", or anything without "grayscale"</li></ul> <p>You can use the search feature with the <code>search</code> clause in a Nymph
    query:</p> <!> <p>One thing to note is that this is <strong>not</strong> a substring search, so
    a search for "light" will not match the words "slight", "blight", or "delighted".</p> <p>When an entity is saved into the database, it has a chance (through the <code>getFTSText</code> static method) to alter text from its properties before FTS indexing (removing
    HTML tags, extracting text from Base64, etc). Once the text is finalized, it's
    converted to lower case, broken apart into words, stop words are removed, each
    word is stemmed (running -&gt; run, etc), and the stem and the original are turned
    into 32-bit tokens. The tokens, along with their position and whether they're
    a stem, are stored in the database.</p> <p>The default <code>getFTSText</code> static method will return the value of
    the property if it is a string, or null if it is not a string. You can
    reimplement this method. To cause Nymph to index a value, return a string
    from this method. To cause Nymph to ignore it, making it not searchable with <code>search</code> clauses, return null.</p> <p>If you have an entity that stores a value as a string that isn't meant to be
    full text indexed, you should implement this method and return null for that
    property, otherwise you will waste disk space indexing it.</p></section> <section class="page-steps"><a class="button" style="margin: .5em;">Previous: Transactions</a> <a class="button" style="margin: .5em;">Next: Export and Import</a></section>`,1);function S(t,S){f(S,!1),u();var C=x();c(`16lxu2m`,e=>{var t=o(),n=i(t);g(n,()=>b),a(()=>{s.title=`Full Text Search - User Guide - Nymph.js`}),h(e,t)});var w=i(C),T=r(n(w),10);v(T,{get language(){return y},code:`nymph.getEntities(
  { class: SomeEntity },
  { type: '&', search: ['prop', 'light mode'] },
);`}),l(8),p(w);var E=r(w,2),D=n(E),O=r(D,2);p(E),e((e,t)=>{d(D,`href`,e),d(O,`href`,t)},[()=>_(`/user-guide/transactions`),()=>_(`/user-guide/export-and-import`)]),h(t,C),m()}export{S as component};