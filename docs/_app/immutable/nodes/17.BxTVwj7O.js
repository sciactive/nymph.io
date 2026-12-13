import{F as e,K as t,L as n,N as r,S as i,U as a,V as o,W as s,X as c,at as l,h as u,m as d,ot as f}from"../chunks/DHoFqgLN.js";import"../chunks/DSOcP94Q.js";import{i as p,t as m}from"../chunks/C_7nGMVz.js";import{t as h}from"../chunks/DuMvpDJF.js";var g=new Set([`$$slots`,`$$events`,`$$legacy`]),_=e(`<pre class="twinkleplop language-sh" data-language="sh"><code><span class="l"><span class="tok identifier">npm</span> <span class="tok identifier">install</span> <span class="tok operator">--</span><span class="tok identifier">save</span> @<span class="tok identifier">nymphjs</span><span class="tok operator">/</span><span class="tok identifier">tilmeld</span><span class="tok operator">-</span><span class="tok identifier">setup</span></span></code></pre>`),v=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">import</span> <span class="tok identifier">express</span> <span class="tok keyword">from</span> <span class="tok string">&#39;express&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">SQLite3Driver</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/driver-sqlite3&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Nymph</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/nymph&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Tilmeld</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/tilmeld&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok identifier">createServer</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/server&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok identifier">setup</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/tilmeld-setup&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Import all the entities you will be using on the server.</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok string">&#39;./entities/MyEntity&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Configure Nymph.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">nymph</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">Nymph</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;&#125;,</span></span>
<span class="l">  <span class="tok keyword">new</span> <span class="tok class_name">SQLite3Driver</span><span class="tok punctuation">(&#123;</span></span>
<span class="l">    <span class="tok property">filename</span><span class="tok punctuation">:</span> <span class="tok string">&#39;:memory:&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">&#125;),</span></span>
<span class="l">  <span class="tok keyword">new</span> <span class="tok class_name">Tilmeld</span><span class="tok punctuation">(&#123;</span></span>
<span class="l">    <span class="tok property">appName</span><span class="tok punctuation">:</span> <span class="tok string">&#39;My App&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">appUrl</span><span class="tok punctuation">:</span> <span class="tok string">&#39;http://localhost&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">cookieDomain</span><span class="tok punctuation">:</span> <span class="tok string">&#39;localhost&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">cookiePath</span><span class="tok punctuation">:</span> <span class="tok string">&#39;/&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">setupPath</span><span class="tok punctuation">:</span> <span class="tok string">&#39;/user&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">verifyRedirect</span><span class="tok punctuation">:</span> <span class="tok string">&#39;http://localhost&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">verifyChangeRedirect</span><span class="tok punctuation">:</span> <span class="tok string">&#39;http://localhost&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">cancelChangeRedirect</span><span class="tok punctuation">:</span> <span class="tok string">&#39;http://localhost&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">jwtSecret</span><span class="tok punctuation">:</span> <span class="tok string">&#39;shhhhh&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">&#125;),</span></span>
<span class="l"><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Create your Express app.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">app</span> <span class="tok operator">=</span> <span class="tok function">express</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Use the API server.</span></span>
<span class="l"><span class="tok identifier">app</span><span class="tok punctuation">.</span><span class="tok function">use</span><span class="tok punctuation">(</span><span class="tok string">&#39;/nymph&#39;</span><span class="tok punctuation">,</span> <span class="tok function">createServer</span><span class="tok punctuation">(</span><span class="tok identifier">nymph</span><span class="tok punctuation">));</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Create Tilmeld setup app.</span></span>
<span class="l"><span class="tok identifier">app</span><span class="tok punctuation">.</span><span class="tok function">use</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok string">&#39;/user&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok function">setup</span><span class="tok punctuation">(</span></span>
<span class="l">    <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok property">apiUrl</span><span class="tok punctuation">:</span> <span class="tok string">&#39;http://localhost/nymph&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok punctuation">&#125;,</span></span>
<span class="l">    <span class="tok identifier">nymph</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">),</span></span>
<span class="l"><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Do anything else you need to do...</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Start your server.</span></span>
<span class="l"><span class="tok identifier">app</span><span class="tok punctuation">.</span><span class="tok function">listen</span><span class="tok punctuation">(</span><span class="tok number">80</span><span class="tok punctuation">);</span></span></code></pre>`),y=e(`<div align="center"><img src="https://nymph.io/images/logo.png" width="400" height="400" alt="Nymph.js"/></div><!><p>Application Data and Access Framework - https://nymph.io/</p><p>The Tilmeld Setup App allows administrators to create, modify, and delete users and groups and configure how Tilmeld works. It also acts as the endpoint for email address verification.</p><!><!><!><p>You need to setup a Nymph API endpoint, then you can use the Tilmeld Setup App as another endpoint in your Express server.</p><p>IMPORTANT: Within the setup app, Tilmeld <strong><strong>does not</strong></strong> check for XSRF tokens, so <strong><strong>do not</strong></strong> put your API endpoint under the setup app's path, or you will be vulnerable to XSRF attacks!</p><p>For this example, I'll use the SQLite3 driver with an in-memory database.</p><!><!><p>Copyright 2021-2026 SciActive Inc</p><p>Licensed under the Apache License, Version 2.0 (the &quot;License&quot;);
you may not use this file except in compliance with the License.
You may obtain a copy of the License at</p><p>http://www.apache.org/licenses/LICENSE-2.0</p><p>Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an &quot;AS IS&quot; BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.</p>`,1);function b(e,i){let a=d(i,g);m(e,u(()=>a,{children:(e,i)=>{var a=y(),o=t(s(a));p(o,{level:1,children:(e,t)=>{l();var i=n(`Tilmeld Setup App`);r(e,i)},$$slots:{default:!0}});var c=t(o,3);p(c,{level:2,children:(e,t)=>{l();var i=n(`Installation`);r(e,i)},$$slots:{default:!0}});var u=t(c);h(u,{lang:`sh`,code:`npm install --save @nymphjs/tilmeld-setup`,children:(e,t)=>{var n=_();r(e,n)},$$slots:{default:!0}});var d=t(u);p(d,{level:2,children:(e,t)=>{l();var i=n(`Usage`);r(e,i)},$$slots:{default:!0}});var f=t(d,4);h(f,{lang:`ts`,code:`import express from 'express';
import { SQLite3Driver } from '@nymphjs/driver-sqlite3';
import { Nymph } from '@nymphjs/nymph';
import { Tilmeld } from '@nymphjs/tilmeld';
import createServer from '@nymphjs/server';
import setup from '@nymphjs/tilmeld-setup';

// Import all the entities you will be using on the server.
import './entities/MyEntity';

// Configure Nymph.
const nymph = new Nymph(
  {},
  new SQLite3Driver({
    filename: ':memory:',
  }),
  new Tilmeld({
    appName: 'My App',
    appUrl: 'http://localhost',
    cookieDomain: 'localhost',
    cookiePath: '/',
    setupPath: '/user',
    verifyRedirect: 'http://localhost',
    verifyChangeRedirect: 'http://localhost',
    cancelChangeRedirect: 'http://localhost',
    jwtSecret: 'shhhhh',
  }),
);

// Create your Express app.
const app = express();

// Use the API server.
app.use('/nymph', createServer(nymph));

// Create Tilmeld setup app.
app.use(
  '/user',
  setup(
    {
      apiUrl: 'http://localhost/nymph',
    },
    nymph,
  ),
);

// Do anything else you need to do...

// Start your server.
app.listen(80);`,children:(e,t)=>{var n=v();r(e,n)},$$slots:{default:!0}});var m=t(f);p(m,{level:1,children:(e,t)=>{l();var i=n(`License`);r(e,i)},$$slots:{default:!0}}),l(4),r(e,a)},$$slots:{default:!0}}))}var x=e(`<section><!></section>`);function S(e){var t=x();i(`1ciceoa`,e=>{c(()=>{o.title=`Tilmeld Setup App - Packages - Nymph.js`})}),b(a(t),{}),f(t),r(e,t)}export{S as component};