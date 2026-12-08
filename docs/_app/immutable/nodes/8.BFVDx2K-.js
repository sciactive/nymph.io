import{F as e,K as t,L as n,N as r,S as i,U as a,V as o,W as s,X as c,at as l,h as u,m as d,ot as f}from"../chunks/DHoFqgLN.js";import"../chunks/DSOcP94Q.js";import{i as p,t as m}from"../chunks/C_7nGMVz.js";import{t as h}from"../chunks/DuMvpDJF.js";var g=new Set([`$$slots`,`$$events`,`$$legacy`]),_=e(`<pre class="twinkleplop language-sh" data-language="sh"><code><span class="l"><span class="tok identifier">npm</span> <span class="tok identifier">install</span> <span class="tok operator">--</span><span class="tok identifier">save</span> @<span class="tok identifier">nymphjs</span><span class="tok operator">/</span><span class="tok identifier">guid</span></span></code></pre>`),v=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok identifier">guid</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok identifier">makeTableSuffix</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok identifier">humanSecret</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok identifier">nanoid</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok identifier">customAlphabet</span><span class="tok punctuation">,</span></span>
<span class="l"><span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/guid&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// This generates a GUID. It will be 24 characters long, and the first four</span></span>
<span class="l"><span class="tok comment">// characters will be the same during a whole week. (This helps make DB index</span></span>
<span class="l"><span class="tok comment">// paging more efficient.)</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">myGuid</span> <span class="tok operator">=</span> <span class="tok function">guid</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// This can be used as a table suffix in SQL queries. It will be 20 characters</span></span>
<span class="l"><span class="tok comment">// long and alphanumeric.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">myTableSuffix</span> <span class="tok operator">=</span> <span class="tok function">makeTableSuffix</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// This will be a human readable secret code. It will be 10 characters long and</span></span>
<span class="l"><span class="tok comment">// use the nolookalikesSafe dictionary from nanoid-dictionary.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">mySecretCode</span> <span class="tok operator">=</span> <span class="tok function">humanSecret</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// This is the nanoid library&#39;s main export. It is exported in commonjs format.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">id</span> <span class="tok operator">=</span> <span class="tok function">nanoid</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// This is the nanoid library&#39;s customAlphabet export.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">customId</span> <span class="tok operator">=</span> <span class="tok function">customAlphabet</span><span class="tok punctuation">(</span><span class="tok string">&#39;abc&#39;</span><span class="tok punctuation">,</span> <span class="tok number">20</span><span class="tok punctuation">)();</span></span></code></pre>`),y=e(`<div align="center"><img src="https://nymph.io/images/logo.png" width="400" height="400" alt="Nymph.js"/></div><!><p>Application Data and Access Framework for Node.js and the browser.</p><p>https://nymph.io/</p><p>The GUID and unique code generators are used to generate new GUIDs for Nymph objects and various random unique strings.</p><!><!><!><p>There are a few functions for generating different kinds of strings.</p><!><!><p>Copyright 2021-2026 SciActive Inc</p><p>Licensed under the Apache License, Version 2.0 (the &quot;License&quot;);
you may not use this file except in compliance with the License.
You may obtain a copy of the License at</p><p>http://www.apache.org/licenses/LICENSE-2.0</p><p>Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an &quot;AS IS&quot; BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.</p>`,1);function b(e,i){let a=d(i,g);m(e,u(()=>a,{children:(e,i)=>{var a=y(),o=t(s(a));p(o,{level:1,children:(e,t)=>{l();var i=n(`GUID / Unique Code Generator`);r(e,i)},$$slots:{default:!0}});var c=t(o,4);p(c,{level:2,children:(e,t)=>{l();var i=n(`Installation`);r(e,i)},$$slots:{default:!0}});var u=t(c);h(u,{lang:`sh`,code:`npm install --save @nymphjs/guid`,children:(e,t)=>{var n=_();r(e,n)},$$slots:{default:!0}});var d=t(u);p(d,{level:2,children:(e,t)=>{l();var i=n(`Usage`);r(e,i)},$$slots:{default:!0}});var f=t(d,2);h(f,{lang:`ts`,code:`import {
  guid,
  makeTableSuffix,
  humanSecret,
  nanoid,
  customAlphabet,
} from '@nymphjs/guid';

// This generates a GUID. It will be 24 characters long, and the first four
// characters will be the same during a whole week. (This helps make DB index
// paging more efficient.)
const myGuid = guid();

// This can be used as a table suffix in SQL queries. It will be 20 characters
// long and alphanumeric.
const myTableSuffix = makeTableSuffix();

// This will be a human readable secret code. It will be 10 characters long and
// use the nolookalikesSafe dictionary from nanoid-dictionary.
const mySecretCode = humanSecret();

// This is the nanoid library's main export. It is exported in commonjs format.
const id = nanoid();

// This is the nanoid library's customAlphabet export.
const customId = customAlphabet('abc', 20)();`,children:(e,t)=>{var n=v();r(e,n)},$$slots:{default:!0}});var m=t(f);p(m,{level:1,children:(e,t)=>{l();var i=n(`License`);r(e,i)},$$slots:{default:!0}}),l(4),r(e,a)},$$slots:{default:!0}}))}var x=e(`<section><!></section>`);function S(e){var t=x();i(`66ebb8`,e=>{c(()=>{o.title=`GUID / Unique Code Generator - Packages - Nymph.js`})}),b(a(t),{}),f(t),r(e,t)}export{S as component};