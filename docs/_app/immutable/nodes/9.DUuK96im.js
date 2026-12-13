import{F as e,K as t,L as n,N as r,S as i,U as a,V as o,W as s,X as c,at as l,h as u,m as d,ot as f}from"../chunks/DHoFqgLN.js";import"../chunks/DSOcP94Q.js";import{i as p,n as m,t as h}from"../chunks/C_7nGMVz.js";import{t as g}from"../chunks/DuMvpDJF.js";var _=new Set([`$$slots`,`$$events`,`$$legacy`]),v=e(`<pre class="twinkleplop language-sh" data-language="sh"><code><span class="l"><span class="tok identifier">npm</span> <span class="tok identifier">install</span> <span class="tok operator">--</span><span class="tok identifier">save</span> @<span class="tok identifier">nymphjs</span><span class="tok operator">/</span><span class="tok identifier">nymph</span></span></code></pre>`),y=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok comment">// main.ts</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Nymph</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/nymph&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">MySQLDriver</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/driver-mysql&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Todo</span> <span class="tok keyword">as</span> <span class="tok identifier">TodoClass</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;./Todo.js&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">mysqlConfig</span> <span class="tok operator">=</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok property">host</span><span class="tok punctuation">:</span> <span class="tok string">&#39;your_db_host&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok property">database</span><span class="tok punctuation">:</span> <span class="tok string">&#39;your_database&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok property">user</span><span class="tok punctuation">:</span> <span class="tok string">&#39;your_user&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok property">password</span><span class="tok punctuation">:</span> <span class="tok string">&#39;your_password&#39;</span><span class="tok punctuation">,</span></span>
<span class="l"><span class="tok punctuation">&#125;;</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Create a new instance of Nymph.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">nymph</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">Nymph</span><span class="tok punctuation">(&#123;&#125;,</span> <span class="tok keyword">new</span> <span class="tok class_name">MySQLDriver</span><span class="tok punctuation">(</span><span class="tok identifier">mysqlConfig</span><span class="tok punctuation">));</span></span>
<span class="l"><span class="tok comment">// addEntityClass returns the class you should use for this instance of Nymph.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">Todo</span> <span class="tok operator">=</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">addEntityClass</span><span class="tok punctuation">(</span><span class="tok identifier">TodoClass</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// You are set up. Now you can use entity classes like \`Todo\` to store data,</span></span>
<span class="l"><span class="tok comment">// and Nymph&#39;s query methods like \`getEntities\` to retrieve them.</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">async</span> <span class="tok keyword">function</span> <span class="tok function">run</span><span class="tok punctuation">()</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok comment">// Entities are &quot;just&quot; objects. Use them like you normally would.</span></span>
<span class="l">  <span class="tok comment">// Learn more about create entities, check out the user guide:</span></span>
<span class="l">  <span class="tok comment">// https://nymph.io/user-guide/creating-entities/</span></span>
<span class="l">  <span class="tok keyword">const</span> <span class="tok constant">myEntity</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">Todo</span><span class="tok punctuation">();</span></span>
<span class="l">  <span class="tok identifier">myEntity</span><span class="tok punctuation">.</span><span class="tok identifier">text</span> <span class="tok operator">=</span> <span class="tok string">&#39;Get it done!&#39;</span><span class="tok punctuation">;</span></span>
<span class="l">  <span class="tok keyword">await</span> <span class="tok identifier">myEntity</span><span class="tok punctuation">.</span><span class="tok function">$save</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l">  <span class="tok comment">// Select parts of the object graph using NymphQL.</span></span>
<span class="l">  <span class="tok comment">// Learn how to query entities, check out the user guide:</span></span>
<span class="l">  <span class="tok comment">// https://nymph.io/user-guide/entity-querying/</span></span>
<span class="l">  <span class="tok keyword">const</span> <span class="tok constant">otherPendingTodos</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntities</span><span class="tok punctuation">(</span></span>
<span class="l">    <span class="tok punctuation">&#123;</span> <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">Todo</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l">    <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">      <span class="tok string">&#39;!guid&#39;</span><span class="tok punctuation">:</span> <span class="tok identifier">myEntity</span><span class="tok punctuation">.</span><span class="tok identifier">guid</span><span class="tok punctuation">,</span></span>
<span class="l">      <span class="tok property">equal</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span><span class="tok string">&#39;done&#39;</span><span class="tok punctuation">,</span> <span class="tok boolean">false</span><span class="tok punctuation">],</span></span>
<span class="l">    <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l">  <span class="tok comment">// Learn what you can do with entities, check out the user guide:</span></span>
<span class="l">  <span class="tok comment">// https://nymph.io/user-guide/entity-class/</span></span>
<span class="l">  <span class="tok keyword">const</span> <span class="tok constant">total</span> <span class="tok operator">=</span> <span class="tok identifier">otherPendingTodos</span><span class="tok punctuation">.</span><span class="tok identifier">length</span><span class="tok punctuation">;</span></span>
<span class="l">  <span class="tok keyword">const</span> <span class="tok constant">single</span> <span class="tok operator">=</span> <span class="tok identifier">total</span> <span class="tok operator">===</span> <span class="tok number">1</span><span class="tok punctuation">;</span></span>
<span class="l">  <span class="tok identifier">console</span><span class="tok punctuation">.</span><span class="tok function">log</span><span class="tok punctuation">(</span></span>
<span class="l">    <span class="tok template">\`Besides the one I just created, there </span><span class="tok punctuation">$&#123;</span></span>
<span class="l">      <span class="tok identifier">single</span> <span class="tok operator">?</span> <span class="tok string">&#39;is&#39;</span> <span class="tok punctuation">:</span> <span class="tok string">&#39;are&#39;</span></span>
<span class="l">    <span class="tok punctuation">&#125;</span><span class="tok template"> </span><span class="tok punctuation">$&#123;</span><span class="tok identifier">total</span><span class="tok punctuation">&#125;</span><span class="tok template"> pending todo</span><span class="tok punctuation">$&#123;</span><span class="tok identifier">single</span> <span class="tok operator">?</span> <span class="tok string">&#39;&#39;</span> <span class="tok punctuation">:</span> <span class="tok string">&#39;s&#39;</span><span class="tok punctuation">&#125;</span><span class="tok template"> in the database.\`</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">);</span></span>
<span class="l"><span class="tok punctuation">&#125;</span></span></code></pre>`),b=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok comment">// Todo.ts</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Entity</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/nymph&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// This is a very simple implementation without any schema validation. In</span></span>
<span class="l"><span class="tok comment">// production, you would probably use something like Valibot to enforce a</span></span>
<span class="l"><span class="tok comment">// schema.</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Learn more features of the Entity class, check out the user guide:</span></span>
<span class="l"><span class="tok comment">// https://nymph.io/user-guide/defining-entities/</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">export</span> <span class="tok keyword">interface</span> <span class="tok class_name">TodoData</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok property">text</span><span class="tok punctuation">:</span> <span class="tok type">string</span><span class="tok punctuation">;</span></span>
<span class="l">  <span class="tok property">done</span><span class="tok punctuation">:</span> <span class="tok type">boolean</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">export</span> <span class="tok keyword">interface</span> <span class="tok class_name">Todo</span> <span class="tok keyword">extends</span> <span class="tok class_name">TodoData</span> <span class="tok punctuation">&#123;&#125;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">export</span> <span class="tok keyword">class</span> <span class="tok class_name">Todo</span> <span class="tok keyword">extends</span> <span class="tok class_name">Entity</span><span class="tok punctuation">&lt;</span><span class="tok type">TodoData</span><span class="tok punctuation">&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok keyword">static</span> <span class="tok constant">ETYPE</span> <span class="tok operator">=</span> <span class="tok string">&#39;todo&#39;</span><span class="tok punctuation">;</span> <span class="tok comment">// This is used for the table name(s) in the DB.</span></span>
<span class="l">  <span class="tok keyword">static</span> <span class="tok keyword">class</span> <span class="tok operator">=</span> <span class="tok string">&#39;Todo&#39;</span><span class="tok punctuation">;</span> <span class="tok comment">// This is used to map references to their class.</span></span>
<span class="l"></span>
<span class="l">  <span class="tok function">constructor</span><span class="tok punctuation">()</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok keyword">super</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l">    <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">text</span> <span class="tok operator">=</span> <span class="tok string">&#39;&#39;</span><span class="tok punctuation">;</span></span>
<span class="l">    <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">done</span> <span class="tok operator">=</span> <span class="tok boolean">false</span><span class="tok punctuation">;</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok keyword">async</span> <span class="tok function">$getOtherTodos</span><span class="tok punctuation">()</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok comment">// this.$nymph (or this.nymph in a static function) is the instance of Nymph</span></span>
<span class="l">    <span class="tok comment">// this entity was loaded with. Creating transactions will create a new</span></span>
<span class="l">    <span class="tok comment">// instance of Nymph, so it could be a transactional instance.</span></span>
<span class="l">    <span class="tok keyword">const</span> <span class="tok constant">otherTodos</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">$nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntities</span><span class="tok punctuation">(</span></span>
<span class="l">      <span class="tok punctuation">&#123;</span> <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">Todo</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l">      <span class="tok punctuation">&#123;</span></span>
<span class="l">        <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;!&amp;&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">        <span class="tok property">guid</span><span class="tok punctuation">:</span> <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">guid</span><span class="tok punctuation">,</span></span>
<span class="l">      <span class="tok punctuation">&#125;,</span></span>
<span class="l">    <span class="tok punctuation">);</span></span>
<span class="l">    <span class="tok keyword">return</span> <span class="tok identifier">otherTodos</span><span class="tok punctuation">;</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"><span class="tok punctuation">&#125;</span></span></code></pre>`),x=e(`<div align="center"><img src="https://nymph.io/images/logo.png" width="400" height="400" alt="Nymph.js"/></div><!><p>Application Data and Access Framework - https://nymph.io/</p><!><p>Data in Nymph.js applications are stored in objects called <em>entities</em>. Entities can contain any data representable in JSON <em>and</em> other entities. <em>Connecting entities</em> by storing them inside the data of other entities creates the <strong><strong>object graph</strong></strong>. Nymph is the application <strong><strong>layer</strong></strong> that <strong><strong>persists</strong></strong> this object graph to the underlying database.</p><p>Nymph is an <!> data layer. It supports nested, atomic transactions, ensuring database consistency.</p><p><strong><strong>NymphQL</strong></strong> is the query language that Nymph.js applications use to select entities from the object graph. Nearly any application that could use a relational database to store its data could just as easily use an object graph.</p><p>NymphQL features a Full-Text-Search engine, that works consistently across all of its database drivers, with a simple, intuitive syntax.</p><p>Nymph uses the entity–attribute–value model to map the object graph into relational data without requiring strict schemas and can use SQLite3, MySQL, or PostgreSQL as its database backend. Nymph works anywhere Node.js does, from highly-available data center hosted apps to using SQLite in an Electron app.</p><p>Learn more about how to use Nymph, check out the user guide:</p><p>https://nymph.io/user-guide/introduction/</p><!><!><!><p>To use Nymph, you need a database driver. Nymph.js provides a <!>, a <!>, and a <!>. They all provide the exact same functionality (with the exception of alphanumerical sort order, which is dependent on database collation).</p><!><p>Here's an overview:</p><!><!><!><p>See the <!>.</p><!><p>Sometimes database changes can be live migrated. In these cases, running <code>needsMigration()</code> will tell you about them, and the docblock for that method will give you more information. You should always run this method after updating to a new version of Nymph to see what needs to be migrated, if anything.</p><p>If a migration is needed, you should export the DB in the version you were using before, in case anything goes wrong during the migration.</p><p>The next step is to use the <code>liveMigration(migrationType)</code> method with the correct migration type.</p><p>If required (explained in the docblock), you might then need to run a specific import on all of your entities. This is very important, and you might not be able to use new features or upgrade further without performing this step.</p><p>Note that you can always export the DB in the version you were previously using, completely clear the DB (drop all of the tables), then import the DB in the new version.</p><!><p>Copyright 2021-2026 SciActive Inc</p><p>Licensed under the Apache License, Version 2.0 (the &quot;License&quot;);
you may not use this file except in compliance with the License.
You may obtain a copy of the License at</p><p>http://www.apache.org/licenses/LICENSE-2.0</p><p>Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an &quot;AS IS&quot; BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.</p>`,1);function S(e,i){let o=d(i,_);h(e,u(()=>o,{children:(e,i)=>{var o=x(),c=t(s(o));p(c,{level:1,children:(e,t)=>{l();var i=n(`Nymph`);r(e,i)},$$slots:{default:!0}});var u=t(c,2);p(u,{level:2,children:(e,t)=>{l();var i=n(`Object Graph Persistence Layer`);r(e,i)},$$slots:{default:!0}});var d=t(u,2),h=t(a(d));m(h,{href:`https://en.wikipedia.org/wiki/ACID`,children:(e,t)=>{l();var i=n(`ACID compliant`);r(e,i)},$$slots:{default:!0}}),l(),f(d);var _=t(d,6);p(_,{level:2,children:(e,t)=>{l();var i=n(`Installation`);r(e,i)},$$slots:{default:!0}});var S=t(_);g(S,{lang:`sh`,code:`npm install --save @nymphjs/nymph`,children:(e,t)=>{var n=v();r(e,n)},$$slots:{default:!0}});var C=t(S);p(C,{level:2,children:(e,t)=>{l();var i=n(`Drivers`);r(e,i)},$$slots:{default:!0}});var w=t(C),T=t(a(w));m(T,{href:`../driver-mysql/README.md`,children:(e,t)=>{l();var i=n(`MySQL driver`);r(e,i)},$$slots:{default:!0}});var E=t(T,2);m(E,{href:`../driver-postgresql/README.md`,children:(e,t)=>{l();var i=n(`PostgreSQL driver`);r(e,i)},$$slots:{default:!0}});var D=t(E,2);m(D,{href:`../driver-sqlite3/README.md`,children:(e,t)=>{l();var i=n(`SQLite3 driver`);r(e,i)},$$slots:{default:!0}}),l(),f(w);var O=t(w);p(O,{level:2,children:(e,t)=>{l();var i=n(`Usage`);r(e,i)},$$slots:{default:!0}});var k=t(O,2);g(k,{lang:`ts`,meta:`title="main.ts"`,title:`main.ts`,code:`// main.ts
import { Nymph } from '@nymphjs/nymph';
import { MySQLDriver } from '@nymphjs/driver-mysql';
import { Todo as TodoClass } from './Todo.js';

const mysqlConfig = {
  host: 'your_db_host',
  database: 'your_database',
  user: 'your_user',
  password: 'your_password',
};

// Create a new instance of Nymph.
const nymph = new Nymph({}, new MySQLDriver(mysqlConfig));
// addEntityClass returns the class you should use for this instance of Nymph.
const Todo = nymph.addEntityClass(TodoClass);

// You are set up. Now you can use entity classes like \`Todo\` to store data,
// and Nymph's query methods like \`getEntities\` to retrieve them.

async function run() {
  // Entities are "just" objects. Use them like you normally would.
  // Learn more about create entities, check out the user guide:
  // https://nymph.io/user-guide/creating-entities/
  const myEntity = new Todo();
  myEntity.text = 'Get it done!';
  await myEntity.$save();

  // Select parts of the object graph using NymphQL.
  // Learn how to query entities, check out the user guide:
  // https://nymph.io/user-guide/entity-querying/
  const otherPendingTodos = await nymph.getEntities(
    { class: Todo },
    {
      type: '&',
      '!guid': myEntity.guid,
      equal: ['done', false],
    },
  );

  // Learn what you can do with entities, check out the user guide:
  // https://nymph.io/user-guide/entity-class/
  const total = otherPendingTodos.length;
  const single = total === 1;
  console.log(
    \`Besides the one I just created, there \${
      single ? 'is' : 'are'
    } \${total} pending todo\${single ? '' : 's'} in the database.\`,
  );
}`,children:(e,t)=>{var n=y();r(e,n)},$$slots:{default:!0}});var A=t(k);g(A,{lang:`ts`,meta:`title="Todo.ts"`,title:`Todo.ts`,code:`// Todo.ts
import { Entity } from '@nymphjs/nymph';

// This is a very simple implementation without any schema validation. In
// production, you would probably use something like Valibot to enforce a
// schema.

// Learn more features of the Entity class, check out the user guide:
// https://nymph.io/user-guide/defining-entities/

export interface TodoData {
  text: string;
  done: boolean;
}

export interface Todo extends TodoData {}

export class Todo extends Entity<TodoData> {
  static ETYPE = 'todo'; // This is used for the table name(s) in the DB.
  static class = 'Todo'; // This is used to map references to their class.

  constructor() {
    super();

    this.text = '';
    this.done = false;
  }

  async $getOtherTodos() {
    // this.$nymph (or this.nymph in a static function) is the instance of Nymph
    // this entity was loaded with. Creating transactions will create a new
    // instance of Nymph, so it could be a transactional instance.
    const otherTodos = await this.$nymph.getEntities(
      { class: Todo },
      {
        type: '!&',
        guid: this.guid,
      },
    );
    return otherTodos;
  }
}`,children:(e,t)=>{var n=b();r(e,n)},$$slots:{default:!0}});var j=t(A);p(j,{level:2,children:(e,t)=>{l();var i=n(`Options`);r(e,i)},$$slots:{default:!0}});var M=t(j),N=t(a(M));m(N,{href:`src/conf/index.ts`,children:(e,t)=>{l();var i=n(`config declaration file`);r(e,i)},$$slots:{default:!0}}),l(),f(M);var P=t(M);p(P,{level:1,children:(e,t)=>{l();var i=n(`Live Migrations`);r(e,i)},$$slots:{default:!0}});var F=t(P,6);p(F,{level:1,children:(e,t)=>{l();var i=n(`License`);r(e,i)},$$slots:{default:!0}}),l(4),r(e,o)},$$slots:{default:!0}}))}var C=e(`<section><!></section>`);function w(e){var t=C();i(`1p50s03`,e=>{c(()=>{o.title=`Nymph - Packages - Nymph.js`})}),S(a(t),{}),f(t),r(e,t)}export{w as component};