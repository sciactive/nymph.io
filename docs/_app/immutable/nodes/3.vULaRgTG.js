import{F as e,K as t,L as n,N as r,S as i,U as a,V as o,W as s,X as c,at as l,h as u,m as d,ot as f}from"../chunks/DHoFqgLN.js";import"../chunks/DSOcP94Q.js";import{i as p,n as m,t as h}from"../chunks/C_7nGMVz.js";import{t as g}from"../chunks/DuMvpDJF.js";var _=new Set([`$$slots`,`$$events`,`$$legacy`]),v=e(`<pre class="twinkleplop language-sh" data-language="sh"><code><span class="l"><span class="tok identifier">npm</span> <span class="tok identifier">install</span> <span class="tok operator">--</span><span class="tok identifier">save</span> @<span class="tok identifier">nymphjs</span><span class="tok operator">/</span><span class="tok identifier">client</span></span></code></pre>`),y=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Nymph</span><span class="tok punctuation">,</span> <span class="tok identifier">PubSub</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/client&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Todo</span> <span class="tok keyword">as</span> <span class="tok identifier">TodoClass</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;./Todo.js&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">nymphOptions</span> <span class="tok operator">=</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok property">apiUrl</span><span class="tok punctuation">:</span> <span class="tok string">&#39;https://yournymphapiserver/path/to/your/endpoint&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok property">pubsubUrl</span><span class="tok punctuation">:</span> <span class="tok string">&#39;wss://yournymphpubsubserver&#39;</span><span class="tok punctuation">,</span></span>
<span class="l"><span class="tok punctuation">&#125;;</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">nymph</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">Nymph</span><span class="tok punctuation">(</span><span class="tok identifier">nymphOptions</span><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">pubsub</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">PubSub</span><span class="tok punctuation">(</span><span class="tok identifier">nymphOptions</span><span class="tok punctuation">,</span> <span class="tok identifier">nymph</span><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">Todo</span> <span class="tok operator">=</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">addEntityClass</span><span class="tok punctuation">(</span><span class="tok identifier">TodoClass</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Now you can use Nymph and PubSub.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">myTodo</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">Todo</span><span class="tok punctuation">();</span></span>
<span class="l"><span class="tok identifier">myTodo</span><span class="tok punctuation">.</span><span class="tok identifier">name</span> <span class="tok operator">=</span> <span class="tok string">&#39;This is a new todo!&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok identifier">myTodo</span><span class="tok punctuation">.</span><span class="tok identifier">done</span> <span class="tok operator">=</span> <span class="tok boolean">false</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">myTodo</span><span class="tok punctuation">.</span><span class="tok function">$save</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Learn how to query entities, check out the user guide:</span></span>
<span class="l"><span class="tok comment">// https://nymph.io/user-guide/entity-querying/</span></span>
<span class="l"><span class="tok keyword">let</span> <span class="tok identifier">allMyTodos</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntities</span><span class="tok punctuation">(&#123;</span> <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">Todo</span> <span class="tok punctuation">&#125;);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Learn how to subscribe to entities and queries, check out the user guide:</span></span>
<span class="l"><span class="tok comment">// https://nymph.io/user-guide/subscribing-to-queries/</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Here&#39;s some quick examples:</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Subscribing to an entity.</span></span>
<span class="l"><span class="tok keyword">let</span> <span class="tok identifier">subscription</span> <span class="tok operator">=</span> <span class="tok identifier">pubsub</span><span class="tok punctuation">.</span><span class="tok function">subscribeWith</span><span class="tok punctuation">(</span><span class="tok identifier">myTodo</span><span class="tok punctuation">,</span> <span class="tok punctuation">()</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok comment">// When this is called, the entity will already contain new data from the</span></span>
<span class="l">  <span class="tok comment">// publish event. If the entity is deleted, the GUID will be set to null.</span></span>
<span class="l">  <span class="tok keyword">if</span> <span class="tok punctuation">(</span><span class="tok identifier">myTodo</span><span class="tok punctuation">.</span><span class="tok identifier">guid</span> <span class="tok operator">!=</span> <span class="tok keyword">null</span><span class="tok punctuation">)</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok function">alert</span><span class="tok punctuation">(</span><span class="tok string">&#39;Somebody touched my todo!&#39;</span><span class="tok punctuation">);</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span> <span class="tok keyword">else</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok function">alert</span><span class="tok punctuation">(</span><span class="tok string">&#39;Somebody deleted my todo!&#39;</span><span class="tok punctuation">);</span></span>
<span class="l">    <span class="tok identifier">subscription</span><span class="tok punctuation">.</span><span class="tok function">unsubscribe</span><span class="tok punctuation">();</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"><span class="tok punctuation">&#125;);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// ...</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Subscribing to a query.</span></span>
<span class="l"><span class="tok keyword">let</span> <span class="tok identifier">todos</span> <span class="tok operator">=</span> <span class="tok punctuation">[];</span></span>
<span class="l"><span class="tok keyword">let</span> <span class="tok identifier">userCount</span> <span class="tok operator">=</span> <span class="tok number">0</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">let</span> <span class="tok identifier">subscription</span> <span class="tok operator">=</span> <span class="tok identifier">pubsub</span><span class="tok punctuation">.</span><span class="tok function">subscribeEntities</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span> <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">Todo</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok string">&#39;!tag&#39;</span><span class="tok punctuation">:</span> <span class="tok string">&#39;archived&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">)(</span></span>
<span class="l">  <span class="tok punctuation">(</span><span class="tok parameter">update</span><span class="tok punctuation">)</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok comment">// The first time this is called, \`update\` will be an array of Todo</span></span>
<span class="l">    <span class="tok comment">// entities. After that, \`update\` will be a publish event object.</span></span>
<span class="l"></span>
<span class="l">    <span class="tok comment">// This takes an existing array of entities and either updates it to match</span></span>
<span class="l">    <span class="tok comment">// another array, or performs actions from a publish event object to update</span></span>
<span class="l">    <span class="tok comment">// it.</span></span>
<span class="l">    <span class="tok identifier">pubsub</span><span class="tok punctuation">.</span><span class="tok function">updateArray</span><span class="tok punctuation">(</span><span class="tok identifier">todos</span><span class="tok punctuation">,</span> <span class="tok identifier">update</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l">    <span class="tok comment">// \`todos\` is now up to date with the latest publishes from the server.</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">(</span><span class="tok parameter">err</span><span class="tok punctuation">)</span> <span class="tok operator">=&gt;</span> <span class="tok function">alert</span><span class="tok punctuation">(</span><span class="tok identifier">err</span><span class="tok punctuation">),</span></span>
<span class="l">  <span class="tok punctuation">(</span><span class="tok parameter">count</span><span class="tok punctuation">)</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok comment">// If you provide this callback, the server will send updates of how many</span></span>
<span class="l">    <span class="tok comment">// clients are subscribed to this query.</span></span>
<span class="l">    <span class="tok identifier">userCount</span> <span class="tok operator">=</span> <span class="tok identifier">count</span><span class="tok punctuation">;</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// ...</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Remember to clean up your subscriptions when you no longer need them.</span></span>
<span class="l"><span class="tok identifier">subscription</span><span class="tok punctuation">.</span><span class="tok function">unsubscribe</span><span class="tok punctuation">();</span></span></code></pre>`),b=e(`<div align="center"><img src="https://nymph.io/images/logo.png" width="400" height="400" alt="Nymph.js"/></div><!><p>Application Data and Access Framework - https://nymph.io/</p><p>The Nymph.js Client allows you to query and push data to a Nymph API server from the browser or Node.js. You can also subscribe to entities and queries on a Nymph PubSub server and be notified of changes.</p><p>For Tilmeld user authentication, be sure to load the <!> entities as well.</p><!><!><p>This client works in both the browser and Node.js, but requires at least Node.js 22 to be used in Node. You can find ES modules in <code>dist</code>, or TS source in <code>src</code>.</p><!><p>Here's an overview:</p><!><!><p>Copyright 2021-2026 SciActive Inc</p><p>Licensed under the Apache License, Version 2.0 (the &quot;License&quot;);
you may not use this file except in compliance with the License.
You may obtain a copy of the License at</p><p>http://www.apache.org/licenses/LICENSE-2.0</p><p>Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an &quot;AS IS&quot; BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.</p>`,1);function x(e,i){let o=d(i,_);h(e,u(()=>o,{children:(e,i)=>{var o=b(),c=t(s(o));p(c,{level:1,children:(e,t)=>{l();var i=n(`Client`);r(e,i)},$$slots:{default:!0}});var u=t(c,3),d=t(a(u));m(d,{href:`../tilmeld-client/README.md`,children:(e,t)=>{l();var i=n(`Tilmeld Client`);r(e,i)},$$slots:{default:!0}}),l(),f(u);var h=t(u);p(h,{level:2,children:(e,t)=>{l();var i=n(`Installation`);r(e,i)},$$slots:{default:!0}});var _=t(h);g(_,{lang:`sh`,code:`npm install --save @nymphjs/client`,children:(e,t)=>{var n=v();r(e,n)},$$slots:{default:!0}});var x=t(_,2);p(x,{level:2,children:(e,t)=>{l();var i=n(`Usage`);r(e,i)},$$slots:{default:!0}});var S=t(x,2);g(S,{lang:`ts`,code:`import { Nymph, PubSub } from '@nymphjs/client';
import { Todo as TodoClass } from './Todo.js';

const nymphOptions = {
  apiUrl: 'https://yournymphapiserver/path/to/your/endpoint',
  pubsubUrl: 'wss://yournymphpubsubserver',
};
const nymph = new Nymph(nymphOptions);
const pubsub = new PubSub(nymphOptions, nymph);
const Todo = nymph.addEntityClass(TodoClass);

// Now you can use Nymph and PubSub.
const myTodo = new Todo();
myTodo.name = 'This is a new todo!';
myTodo.done = false;
await myTodo.$save();

// Learn how to query entities, check out the user guide:
// https://nymph.io/user-guide/entity-querying/
let allMyTodos = await nymph.getEntities({ class: Todo });

// Learn how to subscribe to entities and queries, check out the user guide:
// https://nymph.io/user-guide/subscribing-to-queries/

// Here's some quick examples:

// Subscribing to an entity.
let subscription = pubsub.subscribeWith(myTodo, () => {
  // When this is called, the entity will already contain new data from the
  // publish event. If the entity is deleted, the GUID will be set to null.
  if (myTodo.guid != null) {
    alert('Somebody touched my todo!');
  } else {
    alert('Somebody deleted my todo!');
    subscription.unsubscribe();
  }
});

// ...

// Subscribing to a query.
let todos = [];
let userCount = 0;
let subscription = pubsub.subscribeEntities(
  { class: Todo },
  {
    type: '&',
    '!tag': 'archived',
  },
)(
  (update) => {
    // The first time this is called, \`update\` will be an array of Todo
    // entities. After that, \`update\` will be a publish event object.

    // This takes an existing array of entities and either updates it to match
    // another array, or performs actions from a publish event object to update
    // it.
    pubsub.updateArray(todos, update);

    // \`todos\` is now up to date with the latest publishes from the server.
  },
  (err) => alert(err),
  (count) => {
    // If you provide this callback, the server will send updates of how many
    // clients are subscribed to this query.
    userCount = count;
  },
);

// ...

// Remember to clean up your subscriptions when you no longer need them.
subscription.unsubscribe();`,children:(e,t)=>{var n=y();r(e,n)},$$slots:{default:!0}});var C=t(S);p(C,{level:1,children:(e,t)=>{l();var i=n(`License`);r(e,i)},$$slots:{default:!0}}),l(4),r(e,o)},$$slots:{default:!0}}))}var S=e(`<section><!></section>`);function C(e){var t=S();i(`17ufcse`,e=>{c(()=>{o.title=`Client - Packages - Nymph.js`})}),x(a(t),{}),f(t),r(e,t)}export{C as component};