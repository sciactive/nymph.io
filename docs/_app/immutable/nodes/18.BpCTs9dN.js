import{F as e,K as t,L as n,N as r,S as i,U as a,V as o,W as s,X as c,Z as l,at as u,g as d,h as f,m as p,n as m,nt as h,ot as g,tt as _,y as v}from"../chunks/DHoFqgLN.js";import"../chunks/DSOcP94Q.js";import{i as y,t as b}from"../chunks/C_7nGMVz.js";import{t as x}from"../chunks/DuMvpDJF.js";var S=new Set([`$$slots`,`$$events`,`$$legacy`]),C=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok comment">// BlogPost extends the Entity class.</span></span>
<span class="l"><span class="tok keyword">let</span> <span class="tok identifier">blogPost</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">BlogPost</span><span class="tok punctuation">.</span><span class="tok function">factory</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Check that the entity is new.</span></span>
<span class="l"><span class="tok keyword">if</span> <span class="tok punctuation">(</span><span class="tok identifier">someBlogPost</span><span class="tok punctuation">.</span><span class="tok identifier">guid</span> <span class="tok operator">==</span> <span class="tok keyword">null</span><span class="tok punctuation">)</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok function">alert</span><span class="tok punctuation">(</span><span class="tok string">&quot;This blog post hasn&#39;t been saved yet!&quot;</span><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok punctuation">&#125;</span></span></code></pre>`),w=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok identifier">blogPost</span><span class="tok punctuation">.</span><span class="tok function">$addTag</span><span class="tok punctuation">(</span><span class="tok string">&#39;super-post&#39;</span><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">blogPost</span><span class="tok punctuation">.</span><span class="tok function">$save</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">let</span> <span class="tok identifier">superPosts</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntities</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span> <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">BlogPost</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span> <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span> <span class="tok property">tag</span><span class="tok punctuation">:</span> <span class="tok string">&#39;super-post&#39;</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok identifier">blogPost</span><span class="tok punctuation">.</span><span class="tok function">$inArray</span><span class="tok punctuation">(</span><span class="tok identifier">superPosts</span><span class="tok punctuation">);</span> <span class="tok comment">// true</span></span></code></pre>`),T=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">let</span> <span class="tok identifier">entity</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">Entity</span><span class="tok punctuation">.</span><span class="tok function">factory</span><span class="tok punctuation">();</span></span>
<span class="l"><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">foo</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">Entity</span><span class="tok punctuation">.</span><span class="tok function">factory</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l"><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">foo</span><span class="tok punctuation">.</span><span class="tok identifier">bar</span> <span class="tok operator">=</span> <span class="tok string">&#39;It works!&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">foo</span><span class="tok punctuation">.</span><span class="tok function">$save</span><span class="tok punctuation">();</span> <span class="tok comment">// Saving the referenced entity first! :)</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok function">$save</span><span class="tok punctuation">();</span> <span class="tok comment">// now foo has been saved.</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">guid</span> <span class="tok operator">=</span> <span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">guid</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok identifier">entity</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">Entity</span><span class="tok punctuation">.</span><span class="tok function">factory</span><span class="tok punctuation">(</span><span class="tok identifier">guid</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">foo</span><span class="tok punctuation">.</span><span class="tok identifier">guid</span> <span class="tok operator">==</span> <span class="tok keyword">null</span><span class="tok punctuation">;</span> <span class="tok comment">// False</span></span>
<span class="l"><span class="tok identifier">console</span><span class="tok punctuation">.</span><span class="tok function">log</span><span class="tok punctuation">(</span><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">foo</span><span class="tok punctuation">.</span><span class="tok identifier">bar</span><span class="tok punctuation">);</span> <span class="tok comment">// Outputs &#39;It works!&#39;.</span></span></code></pre>`),E=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">let</span> <span class="tok identifier">entity</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">Entity</span><span class="tok punctuation">.</span><span class="tok function">factory</span><span class="tok punctuation">();</span></span>
<span class="l"><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">foo</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">Entity</span><span class="tok punctuation">.</span><span class="tok function">factory</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok function">$save</span><span class="tok punctuation">();</span> <span class="tok comment">// foo hasn&#39;t been saved yet!</span></span>
<span class="l"></span>
<span class="l"><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">foo</span><span class="tok punctuation">.</span><span class="tok identifier">bar</span> <span class="tok operator">=</span> <span class="tok string">&#39;It works!&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">foo</span><span class="tok punctuation">.</span><span class="tok function">$save</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">guid</span> <span class="tok operator">=</span> <span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">guid</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok identifier">entity</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">Entity</span><span class="tok punctuation">.</span><span class="tok function">factory</span><span class="tok punctuation">(</span><span class="tok identifier">guid</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">foo</span><span class="tok punctuation">.</span><span class="tok identifier">guid</span> <span class="tok operator">==</span> <span class="tok keyword">null</span><span class="tok punctuation">;</span> <span class="tok comment">// True</span></span>
<span class="l"><span class="tok identifier">console</span><span class="tok punctuation">.</span><span class="tok function">log</span><span class="tok punctuation">(</span><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">foo</span><span class="tok punctuation">.</span><span class="tok identifier">bar</span><span class="tok punctuation">);</span> <span class="tok comment">// Outputs undefined.</span></span></code></pre>`),D=e(`<!><p>To create or retrieve an entity, you can call the <code>factory</code> async static method of an entity's class and pass in an optional GUID. You can also use the <code>factorySync</code> method if you need to create a new entity synchronously (or you can just use the <code>new</code> keyword to instantiate it normally). To check that an entity hasn't been saved yet, check that the GUID is null (<code>entity.guid == null</code>).</p><!><p>Much like entries in many blogging systems, entities can be organized using tags. The tags provide a fast way to query entities.</p><!><p>Be cautious when saving an entity in another entity's property. If the referenced entity is newly created and does not have a GUID, Nymph might not be able to retrieve it later. Always save the referenced entity first, so any errors can be caught. (If you're in a transaction, this is less of a concern, because you can roll back the transaction, but it's still better to be cautious. Technically, as long as both entities are saved successfully, doing it the wrong way will work, because the referenced entity is given a guaranteed GUID when the parent entity is saved, but also don't rely on that.)</p><!><!><p><strong><strong>Caution:</strong></strong> Since the referenced entity's class name is stored in the reference on the parent entity, if you change the class name in an update, you need to reassign all referenced entities of that class and resave.</p><p>When an entity is loaded, it does not request its referenced entities from Nymph. Instead, it creates instances without data called &quot;sleeping references&quot;. You can use <code>$wake</code> on the entity or <code>$wakeAll</code> on the parent entity to get the entity's data from the DB. The <code>$wakeAll</code> method will awaken all sleeping references in the entity's data. You can call <code>$clearCache</code> in Node.js or <code>$refresh</code> in the client to turn all the entities back into sleeping references.</p>`,1);function O(e,i){let a=p(i,S);b(e,f(()=>a,{children:(e,i)=>{var a=D(),o=s(a);y(o,{level:1,children:(e,t)=>{u();var i=n(`Creating Entities`);r(e,i)},$$slots:{default:!0}});var c=t(o,2);x(c,{lang:`ts`,code:`// BlogPost extends the Entity class.
let blogPost = await BlogPost.factory();

// Check that the entity is new.
if (someBlogPost.guid == null) {
  alert("This blog post hasn't been saved yet!");
}`,children:(e,t)=>{var n=C();r(e,n)},$$slots:{default:!0}});var l=t(c,2);x(l,{lang:`ts`,code:`blogPost.$addTag('super-post');
await blogPost.$save();

let superPosts = await nymph.getEntities(
  { class: BlogPost },
  { type: '&', tag: 'super-post' },
);

blogPost.$inArray(superPosts); // true`,children:(e,t)=>{var n=w();r(e,n)},$$slots:{default:!0}});var d=t(l,2);x(d,{lang:`ts`,meta:`title="Saving a Referenced Entity the **Right** Way"`,title:`Saving a Referenced Entity the **Right** Way`,code:`let entity = await Entity.factory();
entity.foo = await Entity.factory();

entity.foo.bar = 'It works!';
await entity.foo.$save(); // Saving the referenced entity first! :)
await entity.$save(); // now foo has been saved.

const guid = entity.guid;
entity = await Entity.factory(guid);

entity.foo.guid == null; // False
console.log(entity.foo.bar); // Outputs 'It works!'.`,children:(e,t)=>{var n=T();r(e,n)},$$slots:{default:!0}});var f=t(d);x(f,{lang:`ts`,meta:`title="Saving a Referenced Entity the **Wrong** Way"`,title:`Saving a Referenced Entity the **Wrong** Way`,code:`let entity = await Entity.factory();
entity.foo = await Entity.factory();

await entity.$save(); // foo hasn't been saved yet!

entity.foo.bar = 'It works!';
await entity.foo.$save();

const guid = entity.guid;
entity = await Entity.factory(guid);

entity.foo.guid == null; // True
console.log(entity.foo.bar); // Outputs undefined.`,children:(e,t)=>{var n=E();r(e,n)},$$slots:{default:!0}}),u(2),r(e,a)},$$slots:{default:!0}}))}var k=e(`<section><!></section> <section class="page-steps"><a class="button">Previous: Introduction</a> <a class="button">Next: Entity Querying</a></section>`,1);function A(e,n){h(n,!1),d();var u=k();i(`bgoxg5`,e=>{c(()=>{o.title=`Creating Entities - User Guide - Nymph.js`})});var f=s(u);O(a(f),{}),g(f);var p=t(f,2),y=a(p),b=t(y,2);g(p),l((e,t)=>{v(y,`href`,e),v(b,`href`,t)},[()=>m(`user-guide/introduction/`),()=>m(`user-guide/entity-querying/`)]),r(e,u),_()}export{A as component};