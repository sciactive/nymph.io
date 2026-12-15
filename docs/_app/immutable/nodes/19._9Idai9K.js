import{F as e,K as t,L as n,N as r,S as i,U as a,V as o,W as s,X as c,Z as l,at as u,g as d,h as f,m as p,n as m,nt as h,ot as g,tt as _,y as v}from"../chunks/DHoFqgLN.js";import"../chunks/DSOcP94Q.js";import{i as y,t as b}from"../chunks/C_7nGMVz.js";import{t as x}from"../chunks/DuMvpDJF.js";var S=new Set([`$$slots`,`$$events`,`$$legacy`]),C=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok comment">// ...</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">class</span> <span class="tok class_name">MyEntity</span> <span class="tok keyword">extends</span> <span class="tok class_name">Entity</span><span class="tok punctuation">&lt;</span><span class="tok type">MyEntityData</span><span class="tok punctuation">&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok comment">// ...</span></span>
<span class="l"></span>
<span class="l">  <span class="tok comment">// Don&#39;t let the client determine what&#39;s in secret by clever search queries.</span></span>
<span class="l">  <span class="tok keyword">public</span> <span class="tok keyword">static</span> <span class="tok identifier">searchRestrictedData</span> <span class="tok operator">=</span> <span class="tok punctuation">[</span><span class="tok string">&#39;secret&#39;</span><span class="tok punctuation">];</span></span>
<span class="l">  <span class="tok comment">// By default, keep secret private.</span></span>
<span class="l">  <span class="tok keyword">protected</span> <span class="tok identifier">$privateData</span> <span class="tok operator">=</span> <span class="tok punctuation">[</span><span class="tok string">&#39;secret&#39;</span><span class="tok punctuation">];</span></span>
<span class="l">  <span class="tok comment">// By default, let the user modify the name.</span></span>
<span class="l">  <span class="tok keyword">protected</span> <span class="tok identifier">$allowlistData</span> <span class="tok operator">=</span> <span class="tok punctuation">[</span><span class="tok string">&#39;name&#39;</span><span class="tok punctuation">];</span></span>
<span class="l">  <span class="tok comment">// By default, don&#39;t allow the user to set any tags.</span></span>
<span class="l">  <span class="tok keyword">protected</span> <span class="tok identifier">$allowlistTags</span> <span class="tok operator">=</span> <span class="tok punctuation">[];</span></span>
<span class="l">  <span class="tok comment">// By default, don&#39;t allow any methods.</span></span>
<span class="l">  <span class="tok keyword">protected</span> <span class="tok identifier">$clientEnabledMethods</span> <span class="tok operator">=</span> <span class="tok punctuation">[];</span></span>
<span class="l"></span>
<span class="l">  <span class="tok comment">// ...</span></span>
<span class="l"></span>
<span class="l">  <span class="tok keyword">public</span> <span class="tok function">$putData</span><span class="tok punctuation">(</span><span class="tok parameter">data</span><span class="tok punctuation">:</span> <span class="tok type">MyEntityData</span><span class="tok punctuation">,</span> <span class="tok parameter">sdata</span><span class="tok operator">?</span><span class="tok punctuation">:</span> <span class="tok type">SerializedEntityData</span><span class="tok punctuation">)</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok keyword">super</span><span class="tok punctuation">.</span><span class="tok function">$putData</span><span class="tok punctuation">(</span><span class="tok identifier">data</span><span class="tok punctuation">,</span> <span class="tok identifier">sdata</span><span class="tok punctuation">);</span></span>
<span class="l">    <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok function">$updateDataProtection</span><span class="tok punctuation">();</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok comment">/**</span></span>
<span class="l"><span class="tok comment">   * Update the data protection arrays.</span></span>
<span class="l"><span class="tok comment">   */</span></span>
<span class="l">  <span class="tok keyword">public</span> <span class="tok function">$updateDataProtection</span><span class="tok punctuation">()</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok keyword">const</span> <span class="tok constant">tilmeld</span> <span class="tok operator">=</span> <span class="tok function">enforceTilmeld</span><span class="tok punctuation">(</span><span class="tok keyword">this</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l">    <span class="tok comment">// Start off with the defaults. (Ideally these would be defined elsewhere so</span></span>
<span class="l">    <span class="tok comment">// you don&#39;t have to repeat yourself.)</span></span>
<span class="l">    <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">$privateData</span> <span class="tok operator">=</span> <span class="tok punctuation">[</span><span class="tok string">&#39;secret&#39;</span><span class="tok punctuation">];</span></span>
<span class="l">    <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">$allowlistData</span> <span class="tok operator">=</span> <span class="tok punctuation">[</span><span class="tok string">&#39;name&#39;</span><span class="tok punctuation">];</span></span>
<span class="l">    <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">$allowlistTags</span> <span class="tok operator">=</span> <span class="tok punctuation">[];</span></span>
<span class="l">    <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">$clientEnabledMethods</span> <span class="tok operator">=</span> <span class="tok punctuation">[];</span></span>
<span class="l"></span>
<span class="l">    <span class="tok keyword">if</span> <span class="tok punctuation">(</span><span class="tok identifier">tilmeld</span><span class="tok punctuation">.</span><span class="tok function">gatekeeper</span><span class="tok punctuation">(</span><span class="tok string">&#39;givesecrets&#39;</span><span class="tok punctuation">))</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok comment">// Secret givers can see the secret prop.</span></span>
<span class="l">      <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">$privateData</span> <span class="tok operator">=</span> <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">$privateData</span><span class="tok punctuation">.</span><span class="tok function">filter</span><span class="tok punctuation">((</span><span class="tok parameter">prop</span><span class="tok punctuation">)</span> <span class="tok operator">=&gt;</span> <span class="tok identifier">prop</span> <span class="tok operator">!==</span> <span class="tok string">&#39;secret&#39;</span><span class="tok punctuation">);</span></span>
<span class="l">      <span class="tok comment">// And edit it.</span></span>
<span class="l">      <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">$allowlistData</span><span class="tok punctuation">.</span><span class="tok function">push</span><span class="tok punctuation">(</span><span class="tok string">&#39;secret&#39;</span><span class="tok punctuation">);</span></span>
<span class="l">    <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">    <span class="tok keyword">if</span> <span class="tok punctuation">(</span><span class="tok identifier">tilmeld</span><span class="tok punctuation">.</span><span class="tok function">gatekeeper</span><span class="tok punctuation">(</span><span class="tok string">&#39;projectmanager&#39;</span><span class="tok punctuation">))</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok comment">// Project managers can archive the entity.</span></span>
<span class="l">      <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">$allowlistTags</span><span class="tok punctuation">.</span><span class="tok function">push</span><span class="tok punctuation">(</span><span class="tok string">&#39;archive&#39;</span><span class="tok punctuation">);</span></span>
<span class="l">    <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">    <span class="tok keyword">if</span> <span class="tok punctuation">(</span><span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">guid</span> <span class="tok operator">!=</span> <span class="tok keyword">null</span> <span class="tok operator">&amp;&amp;</span> <span class="tok identifier">tilmeld</span><span class="tok punctuation">.</span><span class="tok identifier">currentUser</span><span class="tok operator">?.</span><span class="tok function">$is</span><span class="tok punctuation">(</span><span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">user</span><span class="tok punctuation">))</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok comment">// The owner of the entity can use the $submit method.</span></span>
<span class="l">      <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">$clientEnabledMethods</span><span class="tok punctuation">.</span><span class="tok function">push</span><span class="tok punctuation">(</span><span class="tok string">&#39;$submit&#39;</span><span class="tok punctuation">);</span></span>
<span class="l">    <span class="tok punctuation">&#125;</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok comment">// ...</span></span>
<span class="l"><span class="tok punctuation">&#125;</span></span></code></pre>`),w=e(`<!><p>Nymph provides a robust security model to allow entities to be safely and easily used on the client.</p><p>Entities are accessible by default to the client through both the API server and the PubSub server. You can control this with the following static properties on your entity classes:</p><ul><li><code>clientEnabled</code> - Whether the entity class should be accessible on the frontend through the API and PubSub servers. If this is false, any request from the client that attempts to use the class will fail.</li> <li><code>pubSubEnabled</code> - Whether this entity class should publish changes to PubSub servers. If this is false, but <code>clientEnabled</code> is true, then PubSub subscriptions for this entity class can be requested, but will never be updated.</li></ul><p>Entities that are accessible can then control what properties and methods are accessible to the client in a few different ways with the following properties.</p><!><ul><li><p><code>searchRestrictedData</code> static property</p><p>Properties that will not be searchable from the frontend. If the frontend includes any of these properties in any of their clauses or the sort option, they will be filtered out before the search is executed.</p></li> <li><p><code>$privateData</code> instance property</p><p>Properties that will not be serialized into JSON with <code>toJSON()</code>. This can be considered a denylist, because these properties will not be set with incoming JSON.</p><p>Clients <strong><strong>CAN</strong></strong> still determine what is in these properties, unless they are also listed in <code>searchRestrictedData</code>.</p></li> <li><p><code>$protectedData</code> instance property</p><p>Properties that can only be modified by server side code. They will still be visible on the frontend, unlike <code>$privateData</code>, but any changes to them that come from the frontend will be ignored.</p><p>In addition to what's listed here, all of the access control properties will be included when Tilmeld is being used. These are:</p><ul><li><code>acUser</code></li> <li><code>acGroup</code></li> <li><code>acOther</code></li> <li><code>acRead</code></li> <li><code>acWrite</code></li> <li><code>acFull</code></li> <li><code>user</code></li> <li><code>group</code></li></ul><p>If you need to let the client modify these, you should modify them through client enabled methods instead, for safety.</p></li> <li><p><code>$allowlistData</code> instance property</p><p>If this is defined, then it lists the only properties that will be accepted from the client. Any other properties will be ignored.</p><p>If you use an allowlist, you don't need to use <code>$protectedData</code>, since you can simply leave those entries out of <code>$allowlistData</code>.</p></li></ul><!><ul><li><p><code>$protectedTags</code> instance property</p><p>Tags that can only be added/removed by server side code. They will still be visible on the frontend, but any changes to them that come from the frontend will be ignored.</p></li> <li><p><code>$allowlistTags</code> instance property</p><p>If this is defined, then it lists the only tags that will be accepted from the client. Any other tags will be ignored.</p><p>If you use an allowlist, you don't need to use <code>$protectedTags</code>, since you can simply leave those entries out of <code>$allowlistTags</code>.</p></li></ul><!><ul><li><p><code>clientEnabledStaticMethods</code> static property</p><p>The names of static methods allowed to be called by the frontend with <code>serverCallStatic</code>.</p></li> <li><p><code>$clientEnabledMethods</code> instance property</p><p>The names of methods allowed to be called by the frontend with <code>serverCall</code>.</p></li></ul><!><p>By default, nothing is restricted, protected, or private other than the access control properties, so the client is free to set whatever data it wants. This is not safe, so you should define these properties as needed to be the most restrictive you can.</p><p>One common pattern to conditionally define these properties is to define an <code>$updateDataProtection</code> method that is called directly after data is filled.</p><!>`,1);function T(e,i){let a=p(i,S);b(e,f(()=>a,{children:(e,i)=>{var a=w(),o=s(a);y(o,{level:1,children:(e,t)=>{u();var i=n(`Client-Server Security`);r(e,i)},$$slots:{default:!0}});var c=t(o,5);y(c,{level:3,children:(e,t)=>{u();var i=n(`Data`);r(e,i)},$$slots:{default:!0}});var l=t(c,2);y(l,{level:3,children:(e,t)=>{u();var i=n(`Tags`);r(e,i)},$$slots:{default:!0}});var d=t(l,2);y(d,{level:3,children:(e,t)=>{u();var i=n(`Methods`);r(e,i)},$$slots:{default:!0}});var f=t(d,2);y(f,{level:2,children:(e,t)=>{u();var i=n(`In Practice`);r(e,i)},$$slots:{default:!0}});var p=t(f,3);x(p,{lang:`ts`,code:`// ...

class MyEntity extends Entity<MyEntityData> {
  // ...

  // Don't let the client determine what's in secret by clever search queries.
  public static searchRestrictedData = ['secret'];
  // By default, keep secret private.
  protected $privateData = ['secret'];
  // By default, let the user modify the name.
  protected $allowlistData = ['name'];
  // By default, don't allow the user to set any tags.
  protected $allowlistTags = [];
  // By default, don't allow any methods.
  protected $clientEnabledMethods = [];

  // ...

  public $putData(data: MyEntityData, sdata?: SerializedEntityData) {
    super.$putData(data, sdata);
    this.$updateDataProtection();
  }

  /**
   * Update the data protection arrays.
   */
  public $updateDataProtection() {
    const tilmeld = enforceTilmeld(this);

    // Start off with the defaults. (Ideally these would be defined elsewhere so
    // you don't have to repeat yourself.)
    this.$privateData = ['secret'];
    this.$allowlistData = ['name'];
    this.$allowlistTags = [];
    this.$clientEnabledMethods = [];

    if (tilmeld.gatekeeper('givesecrets')) {
      // Secret givers can see the secret prop.
      this.$privateData = this.$privateData.filter((prop) => prop !== 'secret');
      // And edit it.
      this.$allowlistData.push('secret');
    }

    if (tilmeld.gatekeeper('projectmanager')) {
      // Project managers can archive the entity.
      this.$allowlistTags.push('archive');
    }

    if (this.guid != null && tilmeld.currentUser?.$is(this.user)) {
      // The owner of the entity can use the $submit method.
      this.$clientEnabledMethods.push('$submit');
    }
  }

  // ...
}`,children:(e,t)=>{var n=C();r(e,n)},$$slots:{default:!0}}),r(e,a)},$$slots:{default:!0}}))}var E=e(`<section><!></section> <section class="page-steps"><a class="button" style="margin: .5em;">Previous: Full Text Search</a> <a class="button" style="margin: .5em;">Next: Access Controls</a></section>`,1);function D(e,n){h(n,!1),d();var u=E();i(`1bjofx6`,e=>{c(()=>{o.title=`Client-Server Security - User Guide - Nymph.js`})});var f=s(u);T(a(f),{}),g(f);var p=t(f,2),y=a(p),b=t(y,2);g(p),l((e,t)=>{v(y,`href`,e),v(b,`href`,t)},[()=>m(`user-guide/full-text-search/`),()=>m(`user-guide/access-controls/`)]),r(e,u),_()}export{D as component};