import{F as e,K as t,L as n,N as r,S as i,U as a,V as o,W as s,X as c,at as l,h as u,m as d,ot as f}from"../chunks/DHoFqgLN.js";import"../chunks/DSOcP94Q.js";import{i as p,n as m,t as h}from"../chunks/C_7nGMVz.js";import{t as g}from"../chunks/DuMvpDJF.js";var _=new Set([`$$slots`,`$$events`,`$$legacy`]),v=e(`<pre class="twinkleplop language-sh" data-language="sh"><code><span class="l"><span class="tok identifier">npm</span> <span class="tok identifier">install</span> <span class="tok operator">--</span><span class="tok identifier">save</span> @<span class="tok identifier">nymphjs</span><span class="tok operator">/</span><span class="tok identifier">driver</span><span class="tok operator">-</span><span class="tok identifier">postgresql</span></span></code></pre>`),y=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Nymph</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/nymph&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">PostgreSQLDriver</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/driver-postgresql&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">postgresqlConfig</span> <span class="tok operator">=</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok property">host</span><span class="tok punctuation">:</span> <span class="tok string">&#39;your_db_host&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok property">database</span><span class="tok punctuation">:</span> <span class="tok string">&#39;your_database&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok property">user</span><span class="tok punctuation">:</span> <span class="tok string">&#39;your_user&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok property">password</span><span class="tok punctuation">:</span> <span class="tok string">&#39;your_password&#39;</span><span class="tok punctuation">,</span></span>
<span class="l"><span class="tok punctuation">&#125;;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">nymph</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">Nymph</span><span class="tok punctuation">(&#123;&#125;,</span> <span class="tok keyword">new</span> <span class="tok class_name">PostgreSQLDriver</span><span class="tok punctuation">(</span><span class="tok identifier">postgresqlConfig</span><span class="tok punctuation">));</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// All done. Nymph is ready to use.</span></span></code></pre>`),b=e(`<div align="center"><img src="https://nymph.io/images/logo.png" width="400" height="400" alt="Nymph.js"/></div><!><p>Application Data and Access Framework - https://nymph.io/</p><p>The PostgreSQL driver lets you configure Nymph to use a Postgres database.</p><!><!><!><p>Supply an instance of this driver with its configuration to Nymph's constructor.</p><!><!><p>See the <!>.</p><!><p>Copyright 2021-2026 SciActive Inc</p><p>Licensed under the Apache License, Version 2.0 (the &quot;License&quot;);
you may not use this file except in compliance with the License.
You may obtain a copy of the License at</p><p>http://www.apache.org/licenses/LICENSE-2.0</p><p>Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an &quot;AS IS&quot; BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.</p>`,1);function x(e,i){let o=d(i,_);h(e,u(()=>o,{children:(e,i)=>{var o=b(),c=t(s(o));p(c,{level:1,children:(e,t)=>{l();var i=n(`PostgreSQL Driver`);r(e,i)},$$slots:{default:!0}});var u=t(c,3);p(u,{level:2,children:(e,t)=>{l();var i=n(`Installation`);r(e,i)},$$slots:{default:!0}});var d=t(u);g(d,{lang:`sh`,code:`npm install --save @nymphjs/driver-postgresql`,children:(e,t)=>{var n=v();r(e,n)},$$slots:{default:!0}});var h=t(d);p(h,{level:2,children:(e,t)=>{l();var i=n(`Usage`);r(e,i)},$$slots:{default:!0}});var _=t(h,2);g(_,{lang:`ts`,code:`import { Nymph } from '@nymphjs/nymph';
import { PostgreSQLDriver } from '@nymphjs/driver-postgresql';

const postgresqlConfig = {
  host: 'your_db_host',
  database: 'your_database',
  user: 'your_user',
  password: 'your_password',
};

const nymph = new Nymph({}, new PostgreSQLDriver(postgresqlConfig));

// All done. Nymph is ready to use.`,children:(e,t)=>{var n=y();r(e,n)},$$slots:{default:!0}});var x=t(_);p(x,{level:2,children:(e,t)=>{l();var i=n(`Options`);r(e,i)},$$slots:{default:!0}});var S=t(x),C=t(a(S));m(C,{href:`src/conf/index.ts`,children:(e,t)=>{l();var i=n(`config declaration file`);r(e,i)},$$slots:{default:!0}}),l(),f(S);var w=t(S);p(w,{level:1,children:(e,t)=>{l();var i=n(`License`);r(e,i)},$$slots:{default:!0}}),l(4),r(e,o)},$$slots:{default:!0}}))}var S=e(`<section><!></section>`);function C(e){var t=S();i(`1tld84i`,e=>{c(()=>{o.title=`PostgreSQL Driver - Packages - Nymph.js`})}),x(a(t),{}),f(t),r(e,t)}export{C as component};