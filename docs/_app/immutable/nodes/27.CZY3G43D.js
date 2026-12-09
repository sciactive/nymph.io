import{F as e,K as t,L as n,N as r,S as i,U as a,V as o,W as s,X as c,Z as l,at as u,g as d,h as f,m as p,n as m,nt as h,ot as g,tt as _,y as v}from"../chunks/DHoFqgLN.js";import"../chunks/DSOcP94Q.js";import{i as y,n as b,t as x}from"../chunks/C_7nGMVz.js";import{t as S}from"../chunks/DuMvpDJF.js";var C=new Set([`$$slots`,`$$events`,`$$legacy`]),w=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">let</span> <span class="tok identifier">smiths</span><span class="tok punctuation">:</span> <span class="tok type">User</span><span class="tok punctuation">[]</span> <span class="tok operator">=</span> <span class="tok punctuation">[];</span></span>
<span class="l"><span class="tok identifier">pubsub</span><span class="tok punctuation">.</span><span class="tok function">subscribeEntities</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">User</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">like</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span><span class="tok string">&#39;name&#39;</span><span class="tok punctuation">,</span> <span class="tok string">&#39;% Smith&#39;</span><span class="tok punctuation">],</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">)(</span></span>
<span class="l">  <span class="tok punctuation">(</span><span class="tok parameter">update</span><span class="tok punctuation">)</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok comment">// This function will be called once initially with an array of</span></span>
<span class="l">    <span class="tok comment">// entities, then again every time there&#39;s a change with an</span></span>
<span class="l">    <span class="tok comment">// update object.</span></span>
<span class="l">    <span class="tok comment">// The updateArray function will add any newly matching entities,</span></span>
<span class="l">    <span class="tok comment">// update any existing entities that have changed, and remove any</span></span>
<span class="l">    <span class="tok comment">// entities that no longer match (including deleted entities).</span></span>
<span class="l">    <span class="tok identifier">pubsub</span><span class="tok punctuation">.</span><span class="tok function">updateArray</span><span class="tok punctuation">(</span><span class="tok identifier">smiths</span><span class="tok punctuation">,</span> <span class="tok identifier">update</span><span class="tok punctuation">);</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">(</span><span class="tok parameter">e</span><span class="tok punctuation">)</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok function">alert</span><span class="tok punctuation">(</span><span class="tok string">&#39;Error: &#39;</span> <span class="tok operator">+</span> <span class="tok identifier">e</span><span class="tok punctuation">.</span><span class="tok identifier">textStatus</span><span class="tok punctuation">);</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">);</span></span></code></pre>`),T=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">let</span> <span class="tok identifier">smiths</span><span class="tok punctuation">:</span> <span class="tok type">User</span><span class="tok punctuation">[]</span> <span class="tok operator">=</span> <span class="tok punctuation">[];</span></span>
<span class="l"><span class="tok identifier">pubsub</span><span class="tok punctuation">.</span><span class="tok function">subscribeEntities</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">User</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">like</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span><span class="tok string">&#39;name&#39;</span><span class="tok punctuation">,</span> <span class="tok string">&#39;% Smith&#39;</span><span class="tok punctuation">],</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">)(</span></span>
<span class="l">  <span class="tok punctuation">(</span><span class="tok parameter">update</span><span class="tok punctuation">)</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok identifier">pubsub</span><span class="tok punctuation">.</span><span class="tok function">updateArray</span><span class="tok punctuation">(</span><span class="tok identifier">smiths</span><span class="tok punctuation">,</span> <span class="tok identifier">update</span><span class="tok punctuation">);</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">(</span><span class="tok parameter">e</span><span class="tok punctuation">)</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok function">alert</span><span class="tok punctuation">(</span><span class="tok string">&#39;Error: &#39;</span> <span class="tok operator">+</span> <span class="tok identifier">e</span><span class="tok punctuation">.</span><span class="tok identifier">textStatus</span><span class="tok punctuation">);</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">(</span><span class="tok parameter">count</span><span class="tok punctuation">)</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok comment">// This function will be called each time the count of</span></span>
<span class="l">    <span class="tok comment">// subscribers to this query changes.</span></span>
<span class="l">    <span class="tok identifier">console</span><span class="tok punctuation">.</span><span class="tok function">log</span><span class="tok punctuation">(</span><span class="tok template">\`There are now </span><span class="tok punctuation">$&#123;</span><span class="tok identifier">count</span><span class="tok punctuation">&#125;</span><span class="tok template"> users watching the Smiths.\`</span><span class="tok punctuation">);</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">);</span></span></code></pre>`),E=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">let</span> <span class="tok identifier">smiths</span><span class="tok punctuation">:</span> <span class="tok type">User</span><span class="tok punctuation">[]</span> <span class="tok operator">=</span> <span class="tok punctuation">[];</span></span>
<span class="l"><span class="tok keyword">let</span> <span class="tok identifier">subscription</span> <span class="tok operator">=</span> <span class="tok identifier">pubsub</span><span class="tok punctuation">.</span><span class="tok function">subscribeEntities</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">User</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">like</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span><span class="tok string">&#39;name&#39;</span><span class="tok punctuation">,</span> <span class="tok string">&#39;% Smith&#39;</span><span class="tok punctuation">],</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">)((</span><span class="tok parameter">update</span><span class="tok punctuation">)</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok identifier">pubsub</span><span class="tok punctuation">.</span><span class="tok function">updateArray</span><span class="tok punctuation">(</span><span class="tok identifier">smiths</span><span class="tok punctuation">,</span> <span class="tok identifier">update</span><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok punctuation">&#125;);</span></span>
<span class="l"></span>
<span class="l"><span class="tok function">onDestroy</span><span class="tok punctuation">(()</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok identifier">subscription</span><span class="tok punctuation">.</span><span class="tok function">unsubscribe</span><span class="tok punctuation">();</span></span>
<span class="l"><span class="tok punctuation">&#125;);</span></span></code></pre>`),D=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">let</span> <span class="tok identifier">subscription</span> <span class="tok operator">=</span> <span class="tok identifier">pubsub</span><span class="tok punctuation">.</span><span class="tok function">subscribeWith</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok identifier">smithEntity</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">()</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok keyword">if</span> <span class="tok punctuation">(</span><span class="tok identifier">smithEntity</span><span class="tok punctuation">.</span><span class="tok identifier">guid</span> <span class="tok operator">==</span> <span class="tok keyword">null</span><span class="tok punctuation">)</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok keyword">if</span> <span class="tok punctuation">(</span><span class="tok function">confirm</span><span class="tok punctuation">(</span><span class="tok string">&#39;Someone deleted Mr. Smith! Do you want to restore him?&#39;</span><span class="tok punctuation">))</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">        <span class="tok identifier">smithEntity</span><span class="tok punctuation">.</span><span class="tok function">$save</span><span class="tok punctuation">();</span></span>
<span class="l">      <span class="tok punctuation">&#125;</span></span>
<span class="l">    <span class="tok punctuation">&#125;</span> <span class="tok keyword">else</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok function">alert</span><span class="tok punctuation">(</span><span class="tok string">&quot;Mr. Smith&#39;s entity has changed!&quot;</span><span class="tok punctuation">);</span></span>
<span class="l">    <span class="tok punctuation">&#125;</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">(</span><span class="tok parameter">e</span><span class="tok punctuation">)</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok function">alert</span><span class="tok punctuation">(</span><span class="tok string">&#39;Error: &#39;</span> <span class="tok operator">+</span> <span class="tok identifier">e</span><span class="tok punctuation">.</span><span class="tok identifier">textStatus</span><span class="tok punctuation">);</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">(</span><span class="tok parameter">count</span><span class="tok punctuation">)</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok identifier">console</span><span class="tok punctuation">.</span><span class="tok function">log</span><span class="tok punctuation">(</span><span class="tok template">\`There are now </span><span class="tok punctuation">$&#123;</span><span class="tok identifier">count</span><span class="tok punctuation">&#125;</span><span class="tok template"> users watching Mr. Smith.\`</span><span class="tok punctuation">);</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok function">onDestroy</span><span class="tok punctuation">(()</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok identifier">subscription</span><span class="tok punctuation">.</span><span class="tok function">unsubscribe</span><span class="tok punctuation">();</span></span>
<span class="l"><span class="tok punctuation">&#125;);</span></span></code></pre>`),O=e(`<!><p>Subscribing to a query lets you receive updates to that query. This is a powerful tool for collaborative apps. It's also just as easy as making a regular entity query.</p><p>Before we get started, you can follow the <!> page to set up a PubSub server.</p><p>You can use the <code>subscribeEntities</code> method on PubSub to subscribe to a query. It will return a function you can call to subscribe to the query. That function accepts a resolve and reject callback, similar to a promise. The resolve function will receive an update, which will at first be an array of entities, then will be an update object with instructions that <code>updateArray</code> uses to update the original array. One thing to note is that this is <strong><strong>not</strong></strong> the same as a promise, because the resolve callback will be called multiple times, and you cannot use it with the <code>await</code> keyword.</p><!><p>You can also receive a count of how many subscribers there are to that query (if the option has been enabled on the server). The count is given to a third callback. It's probably a bad idea to enable this option for most applications, which is why it is disabled by default.</p><!><p>To unsubscribe from the query, use the <code>unsubscribe</code> method on the <code>PubSubSubscription</code> object returned by the function.</p><!><p>You can subscribe to changes to an entity with the <code>subscribeWith</code> method. This method accepts the callbacks directly and returns a <code>PubSubSubscription</code> object.</p><!><p><strong><strong>Warning:</strong></strong> Subscriptions can lead to resource leaks if left open. Take care to unsubscribe to every query you are no longer watching.</p><p><strong><strong>Warning:</strong></strong> The PubSub server is smart about removing entities that no longer match a query, but there are some queries that can have changes in their matching entities without any change to their data (like relative time queries). These queries won't necessarily be updated correctly in due time by the PubSub server.</p>`,1);function k(e,i){let o=p(i,C);x(e,f(()=>o,{children:(e,i)=>{var o=O(),c=s(o);y(c,{level:1,children:(e,t)=>{u();var i=n(`Subscribing to Queries`);r(e,i)},$$slots:{default:!0}});var l=t(c,2),d=t(a(l));b(d,{href:`/packages/pubsub/`,children:(e,t)=>{u();var i=n(`PubSub Server Package`);r(e,i)},$$slots:{default:!0}}),u(),g(l);var f=t(l,2);S(f,{lang:`ts`,code:`let smiths: User[] = [];
pubsub.subscribeEntities(
  {
    class: User,
  },
  {
    type: '&',
    like: ['name', '% Smith'],
  },
)(
  (update) => {
    // This function will be called once initially with an array of
    // entities, then again every time there's a change with an
    // update object.
    // The updateArray function will add any newly matching entities,
    // update any existing entities that have changed, and remove any
    // entities that no longer match (including deleted entities).
    pubsub.updateArray(smiths, update);
  },
  (e) => {
    alert('Error: ' + e.textStatus);
  },
);`,children:(e,t)=>{var n=w();r(e,n)},$$slots:{default:!0}});var p=t(f,2);S(p,{lang:`ts`,code:`let smiths: User[] = [];
pubsub.subscribeEntities(
  {
    class: User,
  },
  {
    type: '&',
    like: ['name', '% Smith'],
  },
)(
  (update) => {
    pubsub.updateArray(smiths, update);
  },
  (e) => {
    alert('Error: ' + e.textStatus);
  },
  (count) => {
    // This function will be called each time the count of
    // subscribers to this query changes.
    console.log(\`There are now \${count} users watching the Smiths.\`);
  },
);`,children:(e,t)=>{var n=T();r(e,n)},$$slots:{default:!0}});var m=t(p,2);S(m,{lang:`ts`,code:`let smiths: User[] = [];
let subscription = pubsub.subscribeEntities(
  {
    class: User,
  },
  {
    type: '&',
    like: ['name', '% Smith'],
  },
)((update) => {
  pubsub.updateArray(smiths, update);
});

onDestroy(() => {
  subscription.unsubscribe();
});`,children:(e,t)=>{var n=E();r(e,n)},$$slots:{default:!0}});var h=t(m,2);S(h,{lang:`ts`,code:`let subscription = pubsub.subscribeWith(
  smithEntity,
  () => {
    if (smithEntity.guid == null) {
      if (confirm('Someone deleted Mr. Smith! Do you want to restore him?')) {
        smithEntity.$save();
      }
    } else {
      alert("Mr. Smith's entity has changed!");
    }
  },
  (e) => {
    alert('Error: ' + e.textStatus);
  },
  (count) => {
    console.log(\`There are now \${count} users watching Mr. Smith.\`);
  },
);

onDestroy(() => {
  subscription.unsubscribe();
});`,children:(e,t)=>{var n=D();r(e,n)},$$slots:{default:!0}}),u(2),r(e,o)},$$slots:{default:!0}}))}var A=e(`<section><!></section> <section class="page-steps"><a class="button" style="margin: .5em;">Previous: Entity Querying</a> <a class="button" style="margin: .5em;">Next: Entity Class</a></section>`,1);function j(e,n){h(n,!1),d();var u=A();i(`jfcefu`,e=>{c(()=>{o.title=`Subscribing to Queries - User Guide - Nymph.js`})});var f=s(u);k(a(f),{}),g(f);var p=t(f,2),y=a(p),b=t(y,2);g(p),l((e,t)=>{v(y,`href`,e),v(b,`href`,t)},[()=>m(`user-guide/entity-querying/`),()=>m(`user-guide/entity-class/`)]),r(e,u),_()}export{j as component};