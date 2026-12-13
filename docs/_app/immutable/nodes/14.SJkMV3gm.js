import{F as e,K as t,L as n,N as r,S as i,U as a,V as o,W as s,X as c,at as l,h as u,m as d,ot as f}from"../chunks/DHoFqgLN.js";import"../chunks/DSOcP94Q.js";import{i as p,n as m,t as h}from"../chunks/C_7nGMVz.js";import{t as g}from"../chunks/DuMvpDJF.js";var _=new Set([`$$slots`,`$$events`,`$$legacy`]),v=e(`<pre class="twinkleplop language-sh" data-language="sh"><code><span class="l"><span class="tok identifier">npm</span> <span class="tok identifier">install</span> <span class="tok operator">--</span><span class="tok identifier">save</span> @<span class="tok identifier">nymphjs</span><span class="tok operator">/</span><span class="tok identifier">tilmeld</span></span></code></pre>`),y=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">SQLite3Driver</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/driver-sqlite3&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Tilmeld</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/tilmeld&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Nymph</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/nymph&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">tilmeld</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">Tilmeld</span><span class="tok punctuation">(&#123;</span></span>
<span class="l">  <span class="tok property">appName</span><span class="tok punctuation">:</span> <span class="tok string">&#39;My App&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok property">appUrl</span><span class="tok punctuation">:</span> <span class="tok string">&#39;http://localhost&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok property">cookieDomain</span><span class="tok punctuation">:</span> <span class="tok string">&#39;localhost&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok property">cookiePath</span><span class="tok punctuation">:</span> <span class="tok string">&#39;/&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok property">setupPath</span><span class="tok punctuation">:</span> <span class="tok string">&#39;/user&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok property">verifyRedirect</span><span class="tok punctuation">:</span> <span class="tok string">&#39;http://localhost&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok property">verifyChangeRedirect</span><span class="tok punctuation">:</span> <span class="tok string">&#39;http://localhost&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok property">cancelChangeRedirect</span><span class="tok punctuation">:</span> <span class="tok string">&#39;http://localhost&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok property">jwtSecret</span><span class="tok punctuation">:</span> <span class="tok string">&#39;shhhhh&#39;</span><span class="tok punctuation">,</span></span>
<span class="l"><span class="tok punctuation">&#125;);</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">nymph</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">Nymph</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;&#125;,</span></span>
<span class="l">  <span class="tok keyword">new</span> <span class="tok class_name">SQLite3Driver</span><span class="tok punctuation">(&#123;</span></span>
<span class="l">    <span class="tok property">filename</span><span class="tok punctuation">:</span> <span class="tok string">&#39;:memory:&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">&#125;),</span></span>
<span class="l">  <span class="tok identifier">tilmeld</span><span class="tok punctuation">,</span></span>
<span class="l"><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// These are the classes specific to this instance of Tilmeld.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok punctuation">&#123;</span> <span class="tok constant">User</span><span class="tok punctuation">,</span> <span class="tok constant">Group</span> <span class="tok punctuation">&#125;</span> <span class="tok operator">=</span> <span class="tok identifier">tilmeld</span><span class="tok punctuation">;</span></span></code></pre>`),b=e(`<div align="center"><img src="https://nymph.io/images/logo.png" width="400" height="400" alt="Nymph.js"/></div><!><p>Application Data and Access Framework - https://nymph.io/</p><p>Tilmeld (the d is silent) is an identity management, access control, and authentication system for Nymph. It allows creation and management of users and groups, including the ability to manage multiple domains. It provides strict access controls to protect entities from unauthorized access/modification. It allows for granting and revoking ad hoc abilities to users and groups, then checking for those abilities. It provides authentication services, with support for two factor auth and LDAP, and features protection against XSRF attacks.</p><!><!><!><p>When you initialize Nymph, provide it with an instance of the Tilmeld class from this package. You now have access to the User and Group classes that are specific to that instance of Nymph/Tilmeld.</p><p>Here's an overview.</p><!><p>Learn how to protect entities with access controls, check out the user guide:</p><p>https://nymph.io/user-guide/access-controls/</p><!><p>See the <!>.</p><!><p>There are a few abilities that Tilmeld uses internally:</p><ul><li><code>system/admin</code> - A user with this ability has <strong><strong>all</strong></strong> abilities.</li> <li><code>tilmeld/admin</code> - Allow the user to manage and edit other user's account and group information and grant/revoke abilities.</li> <li><code>tilmeld/switch</code> - Allow the user to switch to other users (log in as them without their password).</li> <li><code>tilmeld/domain/[domain]/admin</code> - Allow a user to create and edit users in a domain.</li> <li><code>uid/get/[name]</code> - Allow the user to read the named UID.</li> <li><code>uid/new/[name]</code> - Allow the user to read, create, and increment the named UID.</li> <li><code>uid/set/[name]</code> - Allow the user to read, create, increment, set, and delete the named UID.</li></ul><p>The admin and switch abilities cannot be inherited from groups.</p><!><p>Copyright 2021-2026 SciActive Inc</p><p>Licensed under the Apache License, Version 2.0 (the &quot;License&quot;);
you may not use this file except in compliance with the License.
You may obtain a copy of the License at</p><p>http://www.apache.org/licenses/LICENSE-2.0</p><p>Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an &quot;AS IS&quot; BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.</p>`,1);function x(e,i){let o=d(i,_);h(e,u(()=>o,{children:(e,i)=>{var o=b(),c=t(s(o));p(c,{level:1,children:(e,t)=>{l();var i=n(`Tilmeld Identity Management System`);r(e,i)},$$slots:{default:!0}});var u=t(c,3);p(u,{level:2,children:(e,t)=>{l();var i=n(`Installation`);r(e,i)},$$slots:{default:!0}});var d=t(u);g(d,{lang:`sh`,code:`npm install --save @nymphjs/tilmeld`,children:(e,t)=>{var n=v();r(e,n)},$$slots:{default:!0}});var h=t(d);p(h,{level:2,children:(e,t)=>{l();var i=n(`Usage`);r(e,i)},$$slots:{default:!0}});var _=t(h,3);g(_,{lang:`ts`,code:`import { SQLite3Driver } from '@nymphjs/driver-sqlite3';
import { Tilmeld } from '@nymphjs/tilmeld';
import { Nymph } from '@nymphjs/nymph';

const tilmeld = new Tilmeld({
  appName: 'My App',
  appUrl: 'http://localhost',
  cookieDomain: 'localhost',
  cookiePath: '/',
  setupPath: '/user',
  verifyRedirect: 'http://localhost',
  verifyChangeRedirect: 'http://localhost',
  cancelChangeRedirect: 'http://localhost',
  jwtSecret: 'shhhhh',
});

const nymph = new Nymph(
  {},
  new SQLite3Driver({
    filename: ':memory:',
  }),
  tilmeld,
);

// These are the classes specific to this instance of Tilmeld.
const { User, Group } = tilmeld;`,children:(e,t)=>{var n=y();r(e,n)},$$slots:{default:!0}});var x=t(_,3);p(x,{level:2,children:(e,t)=>{l();var i=n(`Options`);r(e,i)},$$slots:{default:!0}});var S=t(x),C=t(a(S));m(C,{href:`src/conf/index.ts`,children:(e,t)=>{l();var i=n(`config declaration file`);r(e,i)},$$slots:{default:!0}}),l(),f(S);var w=t(S);p(w,{level:2,children:(e,t)=>{l();var i=n(`Abilities`);r(e,i)},$$slots:{default:!0}});var T=t(w,4);p(T,{level:1,children:(e,t)=>{l();var i=n(`License`);r(e,i)},$$slots:{default:!0}}),l(4),r(e,o)},$$slots:{default:!0}}))}var S=e(`<section><!></section>`);function C(e){var t=S();i(`1ivawsu`,e=>{c(()=>{o.title=`Tilmeld - Packages - Nymph.js`})}),x(a(t),{}),f(t),r(e,t)}export{C as component};