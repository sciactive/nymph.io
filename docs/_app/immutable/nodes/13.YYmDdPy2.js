import{F as e,K as t,L as n,N as r,S as i,U as a,V as o,W as s,X as c,at as l,h as u,m as d,ot as f}from"../chunks/DHoFqgLN.js";import"../chunks/DSOcP94Q.js";import{i as p,t as m}from"../chunks/C_7nGMVz.js";import{t as h}from"../chunks/DuMvpDJF.js";var g=new Set([`$$slots`,`$$events`,`$$legacy`]),_=e(`<pre class="twinkleplop language-sh" data-language="sh"><code><span class="l"><span class="tok identifier">npm</span> <span class="tok identifier">install</span> <span class="tok operator">--</span><span class="tok identifier">save</span> @<span class="tok identifier">nymphjs</span><span class="tok operator">/</span><span class="tok identifier">sorter</span></span></code></pre>`),v=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Nymph</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/nymph&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok comment">// or</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Nymph</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/client&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok identifier">PageClass</span> <span class="tok keyword">from</span> <span class="tok string">&#39;./Page.js&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Sorter</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/sorter&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">nymphOptions</span> <span class="tok operator">=</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok comment">// the options for your Nymph instance.</span></span>
<span class="l"><span class="tok punctuation">&#125;;</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">nymph</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">Nymph</span><span class="tok punctuation">(</span><span class="tok identifier">nymphOptions</span><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">Page</span> <span class="tok operator">=</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">addEntityClass</span><span class="tok punctuation">(</span><span class="tok identifier">PageClass</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">let</span> <span class="tok identifier">pages</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntities</span><span class="tok punctuation">(&#123;</span> <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">Page</span> <span class="tok punctuation">&#125;);</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">sorter</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">Sorter</span><span class="tok punctuation">(</span><span class="tok identifier">pages</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">//</span></span>
<span class="l"><span class="tok comment">// ## Simple sort by some property.</span></span>
<span class="l"><span class="tok comment">//</span></span>
<span class="l"></span>
<span class="l"><span class="tok identifier">sorter</span><span class="tok punctuation">.</span><span class="tok function">sort</span><span class="tok punctuation">(</span><span class="tok string">&#39;name&#39;</span><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok comment">// Pages are now sorted by name, with locale aware sorting.</span></span>
<span class="l"><span class="tok identifier">console</span><span class="tok punctuation">.</span><span class="tok function">log</span><span class="tok punctuation">(</span><span class="tok identifier">pages</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok identifier">sorter</span><span class="tok punctuation">.</span><span class="tok function">sort</span><span class="tok punctuation">(</span><span class="tok string">&#39;cdate&#39;</span><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok comment">// Pages are now sorted by creation date.</span></span>
<span class="l"><span class="tok identifier">console</span><span class="tok punctuation">.</span><span class="tok function">log</span><span class="tok punctuation">(</span><span class="tok identifier">pages</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok identifier">sorter</span><span class="tok punctuation">.</span><span class="tok function">sort</span><span class="tok punctuation">(</span><span class="tok string">&#39;cdate&#39;</span><span class="tok punctuation">,</span> <span class="tok punctuation">&#123;</span> <span class="tok property">reverse</span><span class="tok punctuation">:</span> <span class="tok boolean">true</span> <span class="tok punctuation">&#125;);</span></span>
<span class="l"><span class="tok comment">// Pages are now sorted by creation date, newest first.</span></span>
<span class="l"><span class="tok identifier">console</span><span class="tok punctuation">.</span><span class="tok function">log</span><span class="tok punctuation">(</span><span class="tok identifier">pages</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Specifying your own comparator.</span></span>
<span class="l"><span class="tok identifier">sorter</span><span class="tok punctuation">.</span><span class="tok function">sort</span><span class="tok punctuation">(</span><span class="tok string">&#39;name&#39;</span><span class="tok punctuation">,</span> <span class="tok punctuation">&#123;</span> <span class="tok function">comparator</span><span class="tok punctuation">:</span> <span class="tok punctuation">(</span><span class="tok parameter">a</span><span class="tok punctuation">,</span> <span class="tok parameter">b</span><span class="tok punctuation">)</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">(</span><span class="tok identifier">a</span> <span class="tok operator">&lt;</span> <span class="tok identifier">b</span> <span class="tok operator">?</span> <span class="tok operator">-</span><span class="tok number">1</span> <span class="tok punctuation">:</span> <span class="tok identifier">a</span> <span class="tok operator">&gt;</span> <span class="tok identifier">b</span> <span class="tok operator">?</span> <span class="tok number">1</span> <span class="tok punctuation">:</span> <span class="tok number">0</span><span class="tok punctuation">)</span> <span class="tok punctuation">&#125;);</span></span>
<span class="l"><span class="tok comment">// Pages are now sorted by name, based on UTF-16 code points.</span></span>
<span class="l"><span class="tok identifier">console</span><span class="tok punctuation">.</span><span class="tok function">log</span><span class="tok punctuation">(</span><span class="tok identifier">pages</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Specifying options to the collator.</span></span>
<span class="l"><span class="tok identifier">sorter</span><span class="tok punctuation">.</span><span class="tok function">sort</span><span class="tok punctuation">(</span><span class="tok string">&#39;name&#39;</span><span class="tok punctuation">,</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok property">collatorOptions</span><span class="tok punctuation">:</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">sensitivity</span><span class="tok punctuation">:</span> <span class="tok string">&#39;case&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">caseFirst</span><span class="tok punctuation">:</span> <span class="tok string">&#39;upper&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">numeric</span><span class="tok punctuation">:</span> <span class="tok boolean">true</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">&#125;);</span></span>
<span class="l"><span class="tok comment">// Pages are now sorted by name, with uppercase coming first in case of</span></span>
<span class="l"><span class="tok comment">// otherwise identical entries, and numbers being sorted logically (2 &lt; 10).</span></span>
<span class="l"><span class="tok identifier">console</span><span class="tok punctuation">.</span><span class="tok function">log</span><span class="tok punctuation">(</span><span class="tok identifier">pages</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">//</span></span>
<span class="l"><span class="tok comment">// ## Hierarchical sorting.</span></span>
<span class="l"><span class="tok comment">//</span></span>
<span class="l"></span>
<span class="l"><span class="tok identifier">sorter</span><span class="tok punctuation">.</span><span class="tok function">hsort</span><span class="tok punctuation">(</span><span class="tok string">&#39;name&#39;</span><span class="tok punctuation">,</span> <span class="tok string">&#39;parent&#39;</span><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok comment">// Pages are now sorted by name, hierarchically. (All child pages come</span></span>
<span class="l"><span class="tok comment">// immediately after their parent.)</span></span>
<span class="l"><span class="tok identifier">console</span><span class="tok punctuation">.</span><span class="tok function">log</span><span class="tok punctuation">(</span><span class="tok identifier">pages</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// You can specify the same options as before.</span></span>
<span class="l"><span class="tok identifier">sorter</span><span class="tok punctuation">.</span><span class="tok function">hsort</span><span class="tok punctuation">(</span><span class="tok string">&#39;name&#39;</span><span class="tok punctuation">,</span> <span class="tok string">&#39;parent&#39;</span><span class="tok punctuation">,</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok property">collatorOptions</span><span class="tok punctuation">:</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">sensitivity</span><span class="tok punctuation">:</span> <span class="tok string">&#39;case&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">caseFirst</span><span class="tok punctuation">:</span> <span class="tok string">&#39;upper&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">numeric</span><span class="tok punctuation">:</span> <span class="tok boolean">true</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">&#125;);</span></span>
<span class="l"><span class="tok comment">// Pages are now sorted by name, hierarchically, with uppercase coming first</span></span>
<span class="l"><span class="tok comment">// in case of otherwise identical entries, and numbers being sorted</span></span>
<span class="l"><span class="tok comment">// logically (2 &lt; 10).</span></span>
<span class="l"><span class="tok identifier">console</span><span class="tok punctuation">.</span><span class="tok function">log</span><span class="tok punctuation">(</span><span class="tok identifier">pages</span><span class="tok punctuation">);</span></span></code></pre>`),y=e(`<div align="center"><img src="https://nymph.io/images/logo.png" width="400" height="400" alt="Nymph.js"/></div><!><p>Application Data and Access Framework for Node.js and the browser.</p><p>https://nymph.io/</p><p>The Nymph Entity Sorter lets you sort entities by their properties, including hierarchically.</p><!><!><!><p>Here's an overview:</p><!><!><p>Copyright 2021-2026 SciActive Inc</p><p>Licensed under the Apache License, Version 2.0 (the &quot;License&quot;);
you may not use this file except in compliance with the License.
You may obtain a copy of the License at</p><p>http://www.apache.org/licenses/LICENSE-2.0</p><p>Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an &quot;AS IS&quot; BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.</p>`,1);function b(e,i){let a=d(i,g);m(e,u(()=>a,{children:(e,i)=>{var a=y(),o=t(s(a));p(o,{level:1,children:(e,t)=>{l();var i=n(`Entity Sorter`);r(e,i)},$$slots:{default:!0}});var c=t(o,4);p(c,{level:2,children:(e,t)=>{l();var i=n(`Installation`);r(e,i)},$$slots:{default:!0}});var u=t(c);h(u,{lang:`sh`,code:`npm install --save @nymphjs/sorter`,children:(e,t)=>{var n=_();r(e,n)},$$slots:{default:!0}});var d=t(u);p(d,{level:2,children:(e,t)=>{l();var i=n(`Usage`);r(e,i)},$$slots:{default:!0}});var f=t(d,2);h(f,{lang:`ts`,code:`import { Nymph } from '@nymphjs/nymph';
// or
import { Nymph } from '@nymphjs/client';
import PageClass from './Page.js';

import { Sorter } from '@nymphjs/sorter';

const nymphOptions = {
  // the options for your Nymph instance.
};
const nymph = new Nymph(nymphOptions);
const Page = nymph.addEntityClass(PageClass);

let pages = await nymph.getEntities({ class: Page });

const sorter = new Sorter(pages);

//
// ## Simple sort by some property.
//

sorter.sort('name');
// Pages are now sorted by name, with locale aware sorting.
console.log(pages);

sorter.sort('cdate');
// Pages are now sorted by creation date.
console.log(pages);

sorter.sort('cdate', { reverse: true });
// Pages are now sorted by creation date, newest first.
console.log(pages);

// Specifying your own comparator.
sorter.sort('name', { comparator: (a, b) => (a < b ? -1 : a > b ? 1 : 0) });
// Pages are now sorted by name, based on UTF-16 code points.
console.log(pages);

// Specifying options to the collator.
sorter.sort('name', {
  collatorOptions: {
    sensitivity: 'case',
    caseFirst: 'upper',
    numeric: true,
  },
});
// Pages are now sorted by name, with uppercase coming first in case of
// otherwise identical entries, and numbers being sorted logically (2 < 10).
console.log(pages);

//
// ## Hierarchical sorting.
//

sorter.hsort('name', 'parent');
// Pages are now sorted by name, hierarchically. (All child pages come
// immediately after their parent.)
console.log(pages);

// You can specify the same options as before.
sorter.hsort('name', 'parent', {
  collatorOptions: {
    sensitivity: 'case',
    caseFirst: 'upper',
    numeric: true,
  },
});
// Pages are now sorted by name, hierarchically, with uppercase coming first
// in case of otherwise identical entries, and numbers being sorted
// logically (2 < 10).
console.log(pages);`,children:(e,t)=>{var n=v();r(e,n)},$$slots:{default:!0}});var m=t(f);p(m,{level:1,children:(e,t)=>{l();var i=n(`License`);r(e,i)},$$slots:{default:!0}}),l(4),r(e,a)},$$slots:{default:!0}}))}var x=e(`<section><!></section>`);function S(e){var t=x();i(`1tywuuy`,e=>{c(()=>{o.title=`Entity Sorter - Packages - Nymph.js`})}),b(a(t),{}),f(t),r(e,t)}export{S as component};