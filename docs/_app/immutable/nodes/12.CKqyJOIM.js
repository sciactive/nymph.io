import{F as e,K as t,L as n,N as r,S as i,U as a,V as o,W as s,X as c,at as l,h as u,m as d,ot as f}from"../chunks/DHoFqgLN.js";import"../chunks/DSOcP94Q.js";import{i as p,t as m}from"../chunks/C_7nGMVz.js";import{t as h}from"../chunks/DuMvpDJF.js";var g=new Set([`$$slots`,`$$events`,`$$legacy`]),_=e(`<pre class="twinkleplop language-sh" data-language="sh"><code><span class="l"><span class="tok identifier">npm</span> <span class="tok identifier">install</span> <span class="tok operator">--</span><span class="tok identifier">save</span> @<span class="tok identifier">nymphjs</span><span class="tok operator">/</span><span class="tok identifier">server</span></span></code></pre>`),v=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">import</span> <span class="tok identifier">express</span> <span class="tok keyword">from</span> <span class="tok string">&#39;express&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Nymph</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/nymph&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">SQLite3Driver</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/driver-sqlite3&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok identifier">createServer</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/server&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Import all the entities you will be using on the server.</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">MyEntity</span> <span class="tok keyword">as</span> <span class="tok identifier">MyEntityClass</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;./entities/MyEntity.js&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Configure Nymph.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">nymph</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">Nymph</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;&#125;,</span></span>
<span class="l">  <span class="tok keyword">new</span> <span class="tok class_name">SQLite3Driver</span><span class="tok punctuation">(&#123;</span></span>
<span class="l">    <span class="tok property">filename</span><span class="tok punctuation">:</span> <span class="tok string">&#39;:memory:&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">&#125;),</span></span>
<span class="l"><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">MyEntity</span> <span class="tok operator">=</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">addEntityClass</span><span class="tok punctuation">(</span><span class="tok identifier">MyEntityClass</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Create your Express app.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">app</span> <span class="tok operator">=</span> <span class="tok function">express</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Create and use the API server (with an optional path).</span></span>
<span class="l"><span class="tok identifier">app</span><span class="tok punctuation">.</span><span class="tok function">use</span><span class="tok punctuation">(</span><span class="tok string">&#39;/nymph&#39;</span><span class="tok punctuation">,</span> <span class="tok function">createServer</span><span class="tok punctuation">(</span><span class="tok identifier">nymph</span><span class="tok punctuation">));</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Do anything else you need to do...</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Start your server.</span></span>
<span class="l"><span class="tok identifier">app</span><span class="tok punctuation">.</span><span class="tok function">listen</span><span class="tok punctuation">(</span><span class="tok number">80</span><span class="tok punctuation">);</span></span></code></pre>`),y=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Nymph</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/client&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">MyEntity</span> <span class="tok keyword">as</span> <span class="tok identifier">MyEntityClass</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;./entities/MyEntityClient.js&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">nymph</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">Nymph</span><span class="tok punctuation">(&#123;</span></span>
<span class="l">  <span class="tok comment">// You should configure your Express server to</span></span>
<span class="l">  <span class="tok comment">// use HTTPS, but you don&#39;t have to.</span></span>
<span class="l">  <span class="tok property">apiUrl</span><span class="tok punctuation">:</span> <span class="tok string">&#39;https://mydomain.tld/nymph&#39;</span><span class="tok punctuation">,</span></span>
<span class="l"><span class="tok punctuation">&#125;);</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">MyEntity</span> <span class="tok operator">=</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">addEntityClass</span><span class="tok punctuation">(</span><span class="tok identifier">MyEntityClass</span><span class="tok punctuation">);</span></span></code></pre>`),b=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">import</span> <span class="tok identifier">express</span> <span class="tok keyword">from</span> <span class="tok string">&#39;express&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Nymph</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/nymph&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">SQLite3Driver</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/driver-sqlite3&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Tilmeld</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/tilmeld&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok identifier">createServer</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/server&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok identifier">setup</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/tilmeld-setup&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Import all the entities you will be using on the server.</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">MyEntity</span> <span class="tok keyword">as</span> <span class="tok identifier">MyEntityClass</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;./entities/MyEntity.js&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Consfigure Tilmeld.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">tilmeld</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">Tilmeld</span><span class="tok punctuation">(&#123;</span></span>
<span class="l">  <span class="tok property">appName</span><span class="tok punctuation">:</span> <span class="tok string">&#39;My Awesome App&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok property">appUrl</span><span class="tok punctuation">:</span> <span class="tok string">&#39;https://mydomain.tld&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok property">setupPath</span><span class="tok punctuation">:</span> <span class="tok string">&#39;/user&#39;</span><span class="tok punctuation">,</span></span>
<span class="l"><span class="tok punctuation">&#125;);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Configure Nymph.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">nymph</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">Nymph</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;&#125;,</span></span>
<span class="l">  <span class="tok keyword">new</span> <span class="tok class_name">SQLite3Driver</span><span class="tok punctuation">(&#123;</span></span>
<span class="l">    <span class="tok property">filename</span><span class="tok punctuation">:</span> <span class="tok string">&#39;:memory:&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">&#125;),</span></span>
<span class="l">  <span class="tok identifier">tilmeld</span><span class="tok punctuation">,</span></span>
<span class="l"><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">MyEntity</span> <span class="tok operator">=</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">addEntityClass</span><span class="tok punctuation">(</span><span class="tok identifier">MyEntityClass</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Create your Express app.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">app</span> <span class="tok operator">=</span> <span class="tok function">express</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Authenticate the user manually.</span></span>
<span class="l"><span class="tok identifier">app</span><span class="tok punctuation">.</span><span class="tok function">use</span><span class="tok punctuation">(</span><span class="tok string">&#39;/nymph&#39;</span><span class="tok punctuation">,</span> <span class="tok keyword">async</span> <span class="tok punctuation">(</span><span class="tok parameter">request</span><span class="tok punctuation">,</span> <span class="tok parameter">response</span><span class="tok punctuation">,</span> <span class="tok parameter">next</span><span class="tok punctuation">)</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok keyword">const</span> <span class="tok punctuation">&#123;</span> <span class="tok constant">User</span> <span class="tok punctuation">&#125;</span> <span class="tok operator">=</span> <span class="tok identifier">tilmeld</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok keyword">try</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok comment">// Somehow authenticate the user...</span></span>
<span class="l">    <span class="tok keyword">const</span> <span class="tok constant">user</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">User</span><span class="tok punctuation">.</span><span class="tok function">factoryUsername</span><span class="tok punctuation">(</span><span class="tok identifier">username</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l">    <span class="tok keyword">if</span> <span class="tok punctuation">(</span><span class="tok identifier">user</span><span class="tok punctuation">.</span><span class="tok identifier">guid</span> <span class="tok operator">!=</span> <span class="tok keyword">null</span> <span class="tok operator">&amp;&amp;</span> <span class="tok identifier">user</span><span class="tok punctuation">.</span><span class="tok identifier">enabled</span><span class="tok punctuation">)</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok identifier">response</span><span class="tok punctuation">.</span><span class="tok identifier">locals</span><span class="tok punctuation">.</span><span class="tok identifier">user</span> <span class="tok operator">=</span> <span class="tok identifier">user</span><span class="tok punctuation">;</span></span>
<span class="l">    <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">    <span class="tok function">next</span><span class="tok punctuation">();</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span> <span class="tok keyword">catch</span> <span class="tok punctuation">(</span><span class="tok identifier">e</span><span class="tok punctuation">:</span> <span class="tok type">any</span><span class="tok punctuation">)</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok identifier">response</span><span class="tok punctuation">.</span><span class="tok function">status</span><span class="tok punctuation">(</span><span class="tok number">500</span><span class="tok punctuation">);</span></span>
<span class="l">    <span class="tok identifier">response</span><span class="tok punctuation">.</span><span class="tok function">send</span><span class="tok punctuation">(</span><span class="tok string">&#39;Internal server error.&#39;</span><span class="tok punctuation">);</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"><span class="tok punctuation">&#125;);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Create and use the API server (with an optional path).</span></span>
<span class="l"><span class="tok identifier">app</span><span class="tok punctuation">.</span><span class="tok function">use</span><span class="tok punctuation">(</span><span class="tok string">&#39;/nymph&#39;</span><span class="tok punctuation">,</span> <span class="tok function">createServer</span><span class="tok punctuation">(</span><span class="tok identifier">nymph</span><span class="tok punctuation">));</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Create Tilmeld setup app.</span></span>
<span class="l"><span class="tok identifier">app</span><span class="tok punctuation">.</span><span class="tok function">user</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok string">&#39;/user&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok function">setup</span><span class="tok punctuation">(</span></span>
<span class="l">    <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok property">apiUrl</span><span class="tok punctuation">:</span> <span class="tok string">&#39;https://mydomain.tld/nymph&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok punctuation">&#125;,</span></span>
<span class="l">    <span class="tok identifier">nymph</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">),</span></span>
<span class="l"><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Do anything else you need to do...</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Start your server.</span></span>
<span class="l"><span class="tok identifier">app</span><span class="tok punctuation">.</span><span class="tok function">listen</span><span class="tok punctuation">(</span><span class="tok number">80</span><span class="tok punctuation">);</span></span></code></pre>`),x=e(`<div align="center"><img src="https://nymph.io/images/logo.png" width="400" height="400" alt="Nymph.js"/></div><!><p>Application Data and Access Framework - https://nymph.io/</p><p>The API server lets you configure an endpoint for the Nymph.js Client to query and push data to. The server provides this endpoint as an Express middleware, which can be used in a new or existing Express (or compatible) server.</p><!><!><!><p>You need to install Express, Nymph, and a Nymph driver, then you can use the API server with an optional path. For this example, I'll use the SQLite3 driver with an in-memory database.</p><!><p>You will need to import any entities you use on the server, so they are available to Nymph.</p><p>Now you can configure your <strong><strong>client</strong></strong>, using your server's address (and the optional path, if set).</p><!><p>Learn how to protect your server, check out the user guide:</p><p>https://nymph.io/user-guide/client-server-security/</p><p>The API server will authenticate for you using the Tilmeld auth cookie and XSRF token, but if you need to, you can authenticate in some other way (like OAuth2), and place the user in <code>response.locals.user</code>.</p><!><!><p>Copyright 2021-2026 SciActive Inc</p><p>Licensed under the Apache License, Version 2.0 (the &quot;License&quot;);
you may not use this file except in compliance with the License.
You may obtain a copy of the License at</p><p>http://www.apache.org/licenses/LICENSE-2.0</p><p>Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an &quot;AS IS&quot; BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.</p>`,1);function S(e,i){let a=d(i,g);m(e,u(()=>a,{children:(e,i)=>{var a=x(),o=t(s(a));p(o,{level:1,children:(e,t)=>{l();var i=n(`HTTP API Server`);r(e,i)},$$slots:{default:!0}});var c=t(o,3);p(c,{level:2,children:(e,t)=>{l();var i=n(`Installation`);r(e,i)},$$slots:{default:!0}});var u=t(c);h(u,{lang:`sh`,code:`npm install --save @nymphjs/server`,children:(e,t)=>{var n=_();r(e,n)},$$slots:{default:!0}});var d=t(u);p(d,{level:2,children:(e,t)=>{l();var i=n(`Usage`);r(e,i)},$$slots:{default:!0}});var f=t(d,2);h(f,{lang:`ts`,code:`import express from 'express';
import { Nymph } from '@nymphjs/nymph';
import { SQLite3Driver } from '@nymphjs/driver-sqlite3';
import createServer from '@nymphjs/server';

// Import all the entities you will be using on the server.
import { MyEntity as MyEntityClass } from './entities/MyEntity.js';

// Configure Nymph.
const nymph = new Nymph(
  {},
  new SQLite3Driver({
    filename: ':memory:',
  }),
);
const MyEntity = nymph.addEntityClass(MyEntityClass);

// Create your Express app.
const app = express();

// Create and use the API server (with an optional path).
app.use('/nymph', createServer(nymph));

// Do anything else you need to do...

// Start your server.
app.listen(80);`,children:(e,t)=>{var n=v();r(e,n)},$$slots:{default:!0}});var m=t(f,3);h(m,{lang:`ts`,code:`import { Nymph } from '@nymphjs/client';

import { MyEntity as MyEntityClass } from './entities/MyEntityClient.js';

const nymph = new Nymph({
  // You should configure your Express server to
  // use HTTPS, but you don't have to.
  apiUrl: 'https://mydomain.tld/nymph',
});
const MyEntity = nymph.addEntityClass(MyEntityClass);`,children:(e,t)=>{var n=y();r(e,n)},$$slots:{default:!0}});var g=t(m,4);h(g,{lang:`ts`,code:`import express from 'express';
import { Nymph } from '@nymphjs/nymph';
import { SQLite3Driver } from '@nymphjs/driver-sqlite3';
import { Tilmeld } from '@nymphjs/tilmeld';
import createServer from '@nymphjs/server';
import setup from '@nymphjs/tilmeld-setup';

// Import all the entities you will be using on the server.
import { MyEntity as MyEntityClass } from './entities/MyEntity.js';

// Consfigure Tilmeld.
const tilmeld = new Tilmeld({
  appName: 'My Awesome App',
  appUrl: 'https://mydomain.tld',
  setupPath: '/user',
});

// Configure Nymph.
const nymph = new Nymph(
  {},
  new SQLite3Driver({
    filename: ':memory:',
  }),
  tilmeld,
);
const MyEntity = nymph.addEntityClass(MyEntityClass);

// Create your Express app.
const app = express();

// Authenticate the user manually.
app.use('/nymph', async (request, response, next) => {
  const { User } = tilmeld;

  try {
    // Somehow authenticate the user...
    const user = await User.factoryUsername(username);

    if (user.guid != null && user.enabled) {
      response.locals.user = user;
    }

    next();
  } catch (e: any) {
    response.status(500);
    response.send('Internal server error.');
  }
});

// Create and use the API server (with an optional path).
app.use('/nymph', createServer(nymph));

// Create Tilmeld setup app.
app.user(
  '/user',
  setup(
    {
      apiUrl: 'https://mydomain.tld/nymph',
    },
    nymph,
  ),
);

// Do anything else you need to do...

// Start your server.
app.listen(80);`,children:(e,t)=>{var n=b();r(e,n)},$$slots:{default:!0}});var S=t(g);p(S,{level:1,children:(e,t)=>{l();var i=n(`License`);r(e,i)},$$slots:{default:!0}}),l(4),r(e,a)},$$slots:{default:!0}}))}var C=e(`<section><!></section>`);function w(e){var t=C();i(`cg2dh6`,e=>{c(()=>{o.title=`API Server - Packages - Nymph.js`})}),S(a(t),{}),f(t),r(e,t)}export{w as component};