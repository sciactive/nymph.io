import{F as e,K as t,L as n,N as r,S as i,U as a,V as o,W as s,X as c,Z as l,at as u,g as d,h as f,m as p,n as m,nt as h,ot as g,tt as _,y as v}from"../chunks/DHoFqgLN.js";import"../chunks/DSOcP94Q.js";import{i as y,n as b,t as x}from"../chunks/C_7nGMVz.js";import{t as S}from"../chunks/DuMvpDJF.js";var C=new Set([`$$slots`,`$$events`,`$$legacy`]),w=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok identifier">Entity</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok identifier">EntityUniqueConstraintError</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok identifier">HttpError</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok identifier">nymphValibotProps</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok identifier">sendStateToClient</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok keyword">type</span> <span class="tok identifier">EntityConstructor</span><span class="tok punctuation">,</span></span>
<span class="l"><span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/nymph&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">enforceTilmeld</span><span class="tok punctuation">,</span> <span class="tok identifier">tilmeldValibotProps</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/tilmeld&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok constant">*</span> <span class="tok keyword">as</span> <span class="tok namespace">v</span> <span class="tok keyword">from</span> <span class="tok string">&#39;valibot&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Let&#39;s define a schema for our entity data.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">TodoSchema</span> <span class="tok operator">=</span> <span class="tok identifier">v</span><span class="tok punctuation">.</span><span class="tok function">strictObject</span><span class="tok punctuation">(&#123;</span></span>
<span class="l">  <span class="tok comment">// This adds the guid, dates, and tags.</span></span>
<span class="l">  <span class="tok operator">...</span><span class="tok identifier">nymphValibotProps</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok comment">// This adds the user, group, access levels, and access control lists.</span></span>
<span class="l">  <span class="tok operator">...</span><span class="tok identifier">tilmeldValibotProps</span><span class="tok punctuation">,</span></span>
<span class="l"></span>
<span class="l">  <span class="tok comment">// Then we define our own data schema.</span></span>
<span class="l">  <span class="tok property">name</span><span class="tok punctuation">:</span> <span class="tok identifier">v</span><span class="tok punctuation">.</span><span class="tok function">pipe</span><span class="tok punctuation">(</span><span class="tok identifier">v</span><span class="tok punctuation">.</span><span class="tok function">string</span><span class="tok punctuation">(),</span> <span class="tok identifier">v</span><span class="tok punctuation">.</span><span class="tok function">nonEmpty</span><span class="tok punctuation">()),</span></span>
<span class="l">  <span class="tok property">done</span><span class="tok punctuation">:</span> <span class="tok identifier">v</span><span class="tok punctuation">.</span><span class="tok function">boolean</span><span class="tok punctuation">(),</span></span>
<span class="l"><span class="tok punctuation">&#125;);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Infer the type, leaving out the guid, dates, and tags, which are already</span></span>
<span class="l"><span class="tok comment">// defined on the Entity class.</span></span>
<span class="l"><span class="tok keyword">type</span> <span class="tok type">TodoData</span> <span class="tok operator">=</span> <span class="tok type">Omit</span><span class="tok punctuation">&lt;</span></span>
<span class="l">  <span class="tok type">v</span><span class="tok punctuation">.</span><span class="tok type">InferInput</span><span class="tok punctuation">&lt;</span><span class="tok keyword">typeof</span> <span class="tok type">TodoSchema</span><span class="tok punctuation">&gt;,</span></span>
<span class="l">  <span class="tok keyword">keyof</span> <span class="tok keyword">typeof</span> <span class="tok type">nymphValibotProps</span></span>
<span class="l"><span class="tok punctuation">&gt;;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">export</span> <span class="tok keyword">interface</span> <span class="tok class_name">Todo</span> <span class="tok keyword">extends</span> <span class="tok class_name">TodoData</span> <span class="tok punctuation">&#123;&#125;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">export</span> <span class="tok keyword">class</span> <span class="tok class_name">Todo</span> <span class="tok keyword">extends</span> <span class="tok class_name">Entity</span><span class="tok punctuation">&lt;</span><span class="tok type">TodoData</span><span class="tok punctuation">&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok comment">// The ETYPE determines which table(s) the data is stored in.</span></span>
<span class="l">  <span class="tok keyword">static</span> <span class="tok constant">ETYPE</span> <span class="tok operator">=</span> <span class="tok string">&#39;todo&#39;</span><span class="tok punctuation">;</span></span>
<span class="l">  <span class="tok comment">// The class lets Nymph map entities in the DB and client to their classes.</span></span>
<span class="l">  <span class="tok keyword">static</span> <span class="tok keyword">class</span> <span class="tok operator">=</span> <span class="tok string">&#39;Todo&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok comment">// Let the client use the $archive method.</span></span>
<span class="l">  <span class="tok keyword">protected</span> <span class="tok identifier">$clientEnabledMethods</span> <span class="tok operator">=</span> <span class="tok punctuation">[</span><span class="tok string">&#39;$archive&#39;</span><span class="tok punctuation">];</span></span>
<span class="l">  <span class="tok comment">// And let the client update the proper data.</span></span>
<span class="l">  <span class="tok keyword">protected</span> <span class="tok identifier">$allowlistData</span><span class="tok operator">?</span> <span class="tok operator">=</span> <span class="tok punctuation">[</span><span class="tok string">&#39;name&#39;</span><span class="tok punctuation">,</span> <span class="tok string">&#39;done&#39;</span><span class="tok punctuation">];</span></span>
<span class="l">  <span class="tok comment">// Don&#39;t let the client modify any tags.</span></span>
<span class="l">  <span class="tok keyword">protected</span> <span class="tok identifier">$allowlistTags</span><span class="tok operator">?</span> <span class="tok operator">=</span> <span class="tok punctuation">[];</span></span>
<span class="l"></span>
<span class="l">  <span class="tok function">constructor</span><span class="tok punctuation">()</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok keyword">super</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l">    <span class="tok comment">// Data defaults.</span></span>
<span class="l">    <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">name</span> <span class="tok operator">=</span> <span class="tok string">&#39;&#39;</span><span class="tok punctuation">;</span></span>
<span class="l">    <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">done</span> <span class="tok operator">=</span> <span class="tok boolean">false</span><span class="tok punctuation">;</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok keyword">async</span> <span class="tok function">$getUniques</span><span class="tok punctuation">()</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok comment">// Make sure this isn&#39;t a duplicate Todo for this user.</span></span>
<span class="l">    <span class="tok keyword">return</span> <span class="tok punctuation">[</span><span class="tok template">\`</span><span class="tok punctuation">$&#123;</span><span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">user</span><span class="tok operator">?.</span><span class="tok identifier">guid</span><span class="tok punctuation">&#125;</span><span class="tok template">:</span><span class="tok punctuation">$&#123;</span><span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">name</span><span class="tok punctuation">&#125;</span><span class="tok template">\`</span><span class="tok punctuation">];</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok comment">// Since this method modifies the entity&#39;s data, send the state to the client</span></span>
<span class="l">  <span class="tok comment">// after the method runs.</span></span>
<span class="l">  <span class="tok decorator">@sendStateToClient</span></span>
<span class="l">  <span class="tok keyword">async</span> <span class="tok function">$archive</span><span class="tok punctuation">()</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok keyword">if</span> <span class="tok punctuation">(</span><span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok function">$hasTag</span><span class="tok punctuation">(</span><span class="tok string">&#39;archived&#39;</span><span class="tok punctuation">))</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok keyword">return</span><span class="tok punctuation">;</span></span>
<span class="l">    <span class="tok punctuation">&#125;</span></span>
<span class="l">    <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok function">$addTag</span><span class="tok punctuation">(</span><span class="tok string">&#39;archived&#39;</span><span class="tok punctuation">);</span></span>
<span class="l">    <span class="tok keyword">await</span> <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok function">$save</span><span class="tok punctuation">();</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok keyword">public</span> <span class="tok keyword">async</span> <span class="tok function">$validate</span><span class="tok punctuation">()</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok comment">// This returns a plain object, which can be used to validate the entity&#39;s</span></span>
<span class="l">    <span class="tok comment">// complete data, including guid, dates, and tags.</span></span>
<span class="l">    <span class="tok keyword">const</span> <span class="tok constant">obj</span> <span class="tok operator">=</span> <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok function">$getValidatable</span><span class="tok punctuation">();</span></span>
<span class="l">    <span class="tok keyword">try</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok identifier">v</span><span class="tok punctuation">.</span><span class="tok function">parse</span><span class="tok punctuation">(</span><span class="tok identifier">TodoSchema</span><span class="tok punctuation">,</span> <span class="tok identifier">obj</span><span class="tok punctuation">);</span></span>
<span class="l">    <span class="tok punctuation">&#125;</span> <span class="tok keyword">catch</span> <span class="tok punctuation">(</span><span class="tok identifier">e</span><span class="tok punctuation">:</span> <span class="tok type">any</span><span class="tok punctuation">)</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok keyword">throw</span> <span class="tok keyword">new</span> <span class="tok class_name">HttpError</span><span class="tok punctuation">(</span></span>
<span class="l">        <span class="tok template">\`Invalid </span><span class="tok punctuation">$&#123;(</span><span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">constructor</span> <span class="tok keyword">as</span> <span class="tok type">EntityConstructor</span><span class="tok punctuation">).</span><span class="tok identifier">class</span><span class="tok punctuation">&#125;</span><span class="tok template">: \`</span> <span class="tok operator">+</span></span>
<span class="l">          <span class="tok punctuation">(</span><span class="tok identifier">e</span> <span class="tok keyword">instanceof</span> <span class="tok identifier">v</span><span class="tok punctuation">.</span><span class="tok class_name">ValiError</span></span>
<span class="l">            <span class="tok operator">?</span> <span class="tok identifier">Object</span><span class="tok punctuation">.</span><span class="tok function">entries</span><span class="tok punctuation">(</span><span class="tok identifier">v</span><span class="tok punctuation">.</span><span class="tok function">flatten</span><span class="tok punctuation">(</span><span class="tok identifier">e</span><span class="tok punctuation">.</span><span class="tok identifier">issues</span><span class="tok punctuation">).</span><span class="tok identifier">nested</span> <span class="tok operator">||</span> <span class="tok punctuation">&#123;&#125;)</span></span>
<span class="l">                <span class="tok punctuation">.</span><span class="tok function">map</span><span class="tok punctuation">(([</span><span class="tok identifier">field</span><span class="tok punctuation">,</span> <span class="tok identifier">messages</span><span class="tok punctuation">])</span> <span class="tok operator">=&gt;</span> <span class="tok template">\`&quot;</span><span class="tok punctuation">$&#123;</span><span class="tok identifier">field</span><span class="tok punctuation">&#125;</span><span class="tok template">&quot;: </span><span class="tok punctuation">$&#123;</span><span class="tok identifier">messages</span><span class="tok punctuation">&#125;</span><span class="tok template">\`</span><span class="tok punctuation">)</span></span>
<span class="l">                <span class="tok punctuation">.</span><span class="tok function">join</span><span class="tok punctuation">(</span><span class="tok string">&#39;, &#39;</span><span class="tok punctuation">)</span></span>
<span class="l">            <span class="tok punctuation">:</span> <span class="tok identifier">e</span><span class="tok operator">?.</span><span class="tok identifier">message</span><span class="tok punctuation">),</span></span>
<span class="l">        <span class="tok number">400</span><span class="tok punctuation">,</span></span>
<span class="l">      <span class="tok punctuation">);</span></span>
<span class="l">    <span class="tok punctuation">&#125;</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok keyword">async</span> <span class="tok function">$save</span><span class="tok punctuation">()</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok keyword">const</span> <span class="tok constant">tilmeld</span> <span class="tok operator">=</span> <span class="tok function">enforceTilmeld</span><span class="tok punctuation">(</span><span class="tok keyword">this</span><span class="tok punctuation">);</span></span>
<span class="l">    <span class="tok keyword">if</span> <span class="tok punctuation">(</span><span class="tok operator">!</span><span class="tok identifier">tilmeld</span><span class="tok punctuation">.</span><span class="tok function">gatekeeper</span><span class="tok punctuation">())</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok comment">// Only allow logged in users to save.</span></span>
<span class="l">      <span class="tok keyword">throw</span> <span class="tok keyword">new</span> <span class="tok class_name">Error</span><span class="tok punctuation">(</span><span class="tok string">&#39;You are not logged in.&#39;</span><span class="tok punctuation">);</span></span>
<span class="l">    <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">    <span class="tok comment">// Validate the entity&#39;s data.</span></span>
<span class="l">    <span class="tok keyword">await</span> <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok function">$validate</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l">    <span class="tok keyword">try</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok keyword">await</span> <span class="tok keyword">super</span><span class="tok punctuation">.</span><span class="tok function">$save</span><span class="tok punctuation">();</span></span>
<span class="l">    <span class="tok punctuation">&#125;</span> <span class="tok keyword">catch</span> <span class="tok punctuation">(</span><span class="tok identifier">e</span><span class="tok punctuation">:</span> <span class="tok type">any</span><span class="tok punctuation">)</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok keyword">if</span> <span class="tok punctuation">(</span><span class="tok identifier">e</span> <span class="tok keyword">instanceof</span> <span class="tok class_name">EntityUniqueConstraintError</span><span class="tok punctuation">)</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">        <span class="tok keyword">throw</span> <span class="tok keyword">new</span> <span class="tok class_name">Error</span><span class="tok punctuation">(</span><span class="tok string">&#39;There is already a todo for that.&#39;</span><span class="tok punctuation">);</span></span>
<span class="l">      <span class="tok punctuation">&#125;</span></span>
<span class="l">      <span class="tok keyword">throw</span> <span class="tok identifier">e</span><span class="tok punctuation">;</span></span>
<span class="l">    <span class="tok punctuation">&#125;</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"><span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Elsewhere, after initializing Nymph.</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Todo</span> <span class="tok keyword">as</span> <span class="tok identifier">TodoClass</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;./Todo.js&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok comment">// It is important to use the Todo class returned by addEntityClass (or</span></span>
<span class="l"><span class="tok comment">// getEntityClass) because it has a reference to the instance of Nymph.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">Todo</span> <span class="tok operator">=</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">addEntityClass</span><span class="tok punctuation">(</span><span class="tok identifier">TodoClass</span><span class="tok punctuation">);</span></span></code></pre>`),T=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Entity</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/client&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">export</span> <span class="tok keyword">interface</span> <span class="tok class_name">TodoData</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok property">name</span><span class="tok punctuation">:</span> <span class="tok type">string</span><span class="tok punctuation">;</span></span>
<span class="l">  <span class="tok property">done</span><span class="tok punctuation">:</span> <span class="tok type">boolean</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">export</span> <span class="tok keyword">interface</span> <span class="tok class_name">Todo</span> <span class="tok keyword">extends</span> <span class="tok class_name">TodoData</span> <span class="tok punctuation">&#123;&#125;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">export</span> <span class="tok keyword">class</span> <span class="tok class_name">Todo</span> <span class="tok keyword">extends</span> <span class="tok class_name">Entity</span><span class="tok punctuation">&lt;</span><span class="tok type">TodoData</span><span class="tok punctuation">&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok comment">// The name of the server class. It must match.</span></span>
<span class="l">  <span class="tok keyword">static</span> <span class="tok keyword">class</span> <span class="tok operator">=</span> <span class="tok string">&#39;Todo&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok function">constructor</span><span class="tok punctuation">()</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok keyword">super</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l">    <span class="tok comment">// Data defaults.</span></span>
<span class="l">    <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">name</span> <span class="tok operator">=</span> <span class="tok string">&#39;&#39;</span><span class="tok punctuation">;</span></span>
<span class="l">    <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">done</span> <span class="tok operator">=</span> <span class="tok boolean">false</span><span class="tok punctuation">;</span></span>
<span class="l">    <span class="tok comment">// Defining the defaults causes them to be marked dirty. Since they&#39;re not,</span></span>
<span class="l">    <span class="tok comment">// we can mark the whole entity as clean.</span></span>
<span class="l">    <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok function">$markClean</span><span class="tok punctuation">();</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok keyword">async</span> <span class="tok function">$archive</span><span class="tok punctuation">():</span> <span class="tok type">Promise</span><span class="tok punctuation">&lt;</span><span class="tok keyword">void</span><span class="tok punctuation">&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok comment">// Since this method modifies the entity&#39;s data, pull the state from the</span></span>
<span class="l">    <span class="tok comment">// server after the method runs.</span></span>
<span class="l">    <span class="tok keyword">return</span> <span class="tok keyword">await</span> <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok function">$serverCall</span><span class="tok punctuation">(</span><span class="tok string">&#39;$archive&#39;</span><span class="tok punctuation">,</span> <span class="tok punctuation">[],</span> <span class="tok punctuation">&#123;</span> <span class="tok property">pullState</span><span class="tok punctuation">:</span> <span class="tok boolean">true</span> <span class="tok punctuation">&#125;);</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"><span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Elsewhere, after initializing Nymph.</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Todo</span> <span class="tok keyword">as</span> <span class="tok identifier">TodoClass</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;./Todo.js&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok comment">// It is important to use the Todo class returned by addEntityClass (or</span></span>
<span class="l"><span class="tok comment">// getEntityClass) because it has a reference to the instance of Nymph.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">Todo</span> <span class="tok operator">=</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">addEntityClass</span><span class="tok punctuation">(</span><span class="tok identifier">TodoClass</span><span class="tok punctuation">);</span></span></code></pre>`),E=e(`<!><p>To create a new type of data object in Nymph, you extend the <code>Entity</code> class. This is equivalent to creating a new table in a relational database. If you are going to use the class on the client side, you also need to create a corresponding client class. Below are two examples, one for Node.js, and one for the client. A more in depth explanation follows the examples.</p><!><!><p>In both cases, defaults are set in the constructor (the <code>done</code> property is set to false and the <code>name</code> property is set to an empty string). In the client, after you do this, you can mark the entity as clean using <code>$markClean</code> to prevent <code>$isDirty</code> from returning true on brand new entities with default data.</p><p>When using Nymph from within an entity's methods, there is an instance of Nymph available in <code>this.$nymph</code> (or <code>this.nymph</code> in static methods). In Node.js, these instances will know which user is logged in and add appropriate permission checks, and will maintain a persistent DB connection during a transaction. On the client, these instances will know how to communicate with the configured REST server. Basically, you have to use these instances. You can also use <code>this.$nymph.getEntityClass</code> and <code>this.nymph.getEntityClass</code> to get the right class for calling static methods.</p><p>In Node.js, the etype is set to <code>&quot;todo&quot;</code>. The etype of an entity determines which table(s) the entity will be placed in. When you search for an entity, you give Nymph a class. Nymph will use that class' etype to determine where to perform the search. If you don't provide a class, the <code>Entity</code> class and the &quot;entity&quot; etype will be used.</p><p>The <code>$clientEnabledMethods</code> property and the <code>clientEnabledStaticMethods</code> static property in Node.js determine which methods and static methods can be called from the client using <code>$serverCall</code> and <code>serverCallStatic</code>. In the client class, the <code>$serverCall('$archive', ...</code> statement takes advantage of this feature. You can optionally push state to the server and pull state to the client by using the decorators and options for the method. Remember that when you accept state from the client, it could be malicious.</p><p>You can define a <code>$updateDataProtection()</code> method on your entity. You can then call this method from the <code>constructor()</code> and the <code>$putData()</code> method to update the security related instance properties, <code>$privateData</code>, <code>$protectedData</code>, <code>$allowlistData</code>, <code>$protectedTags</code>, <code>$allowlistTags</code>, and <code>$clientEnabledMethods</code>, based on the currently logged in user.</p><p>To geth the currently logged in user, you can use <code>enforceTilmeld(this)</code> to get the Tilmeld instance, then <code>tilmeld.currentUser</code>. In the client, you would use <code>await User.current()</code> instead, since there is no Tilmeld instance.</p><p>On both the Node.js class and the client class, the class name is set in the <code>class</code> static property. This class name should match on each side. It is how Nymph maps the client class to the Node.js class and vice versa.</p><p>Nymph provides a mechanism to ensure uniqueness among entities. Any strings returned by the <code>$getUniques</code> method will have a uniqueness constraint enforced by the database across this entity's etype. The <code>Todo</code> class returns a string containing both the user's GUID and the todo name. This ensures that the user can't have two todos with the same name. The <code>$save</code> method checks for a thrown <code>EntityUniqueConstraintError</code> when calling the super class' <code>$save</code>.</p><p>Finally, in Node.js, the <code>Todo</code> class validates all of its data in the <code>$save</code> method using <!>. Without this validation, a malicious user could send invalid data types or even megabytes worth of data in an entity. Any validation library should support validation in Nymph using the <code>$getValidatable</code> method, but Nymph and Tilmeld provide Valibot properties for common entity data. The <code>$allowlistData</code> property will ensure no extra properties are set.</p><p><strong><strong>Caution:</strong></strong> When changing an entity's class name, any entities referencing it must be resaved after setting the reference again using the new class name.</p>`,1);function D(e,i){let o=p(i,C);x(e,f(()=>o,{children:(e,i)=>{var o=E(),c=s(o);y(c,{level:1,children:(e,t)=>{u();var i=n(`Defining Entities`);r(e,i)},$$slots:{default:!0}});var l=t(c,2);S(l,{lang:`ts`,meta:`title="Extending Entity in Node.js"`,title:`Extending Entity in Node.js`,code:`import {
  Entity,
  EntityUniqueConstraintError,
  HttpError,
  nymphValibotProps,
  sendStateToClient,
  type EntityConstructor,
} from '@nymphjs/nymph';
import { enforceTilmeld, tilmeldValibotProps } from '@nymphjs/tilmeld';
import * as v from 'valibot';

// Let's define a schema for our entity data.
const TodoSchema = v.strictObject({
  // This adds the guid, dates, and tags.
  ...nymphValibotProps,
  // This adds the user, group, access levels, and access control lists.
  ...tilmeldValibotProps,

  // Then we define our own data schema.
  name: v.pipe(v.string(), v.nonEmpty()),
  done: v.boolean(),
});

// Infer the type, leaving out the guid, dates, and tags, which are already
// defined on the Entity class.
type TodoData = Omit<
  v.InferInput<typeof TodoSchema>,
  keyof typeof nymphValibotProps
>;

export interface Todo extends TodoData {}

export class Todo extends Entity<TodoData> {
  // The ETYPE determines which table(s) the data is stored in.
  static ETYPE = 'todo';
  // The class lets Nymph map entities in the DB and client to their classes.
  static class = 'Todo';

  // Let the client use the $archive method.
  protected $clientEnabledMethods = ['$archive'];
  // And let the client update the proper data.
  protected $allowlistData? = ['name', 'done'];
  // Don't let the client modify any tags.
  protected $allowlistTags? = [];

  constructor() {
    super();

    // Data defaults.
    this.name = '';
    this.done = false;
  }

  async $getUniques() {
    // Make sure this isn't a duplicate Todo for this user.
    return [\`\${this.user?.guid}:\${this.name}\`];
  }

  // Since this method modifies the entity's data, send the state to the client
  // after the method runs.
  @sendStateToClient
  async $archive() {
    if (this.$hasTag('archived')) {
      return;
    }
    this.$addTag('archived');
    await this.$save();
  }

  public async $validate() {
    // This returns a plain object, which can be used to validate the entity's
    // complete data, including guid, dates, and tags.
    const obj = this.$getValidatable();
    try {
      v.parse(TodoSchema, obj);
    } catch (e: any) {
      throw new HttpError(
        \`Invalid \${(this.constructor as EntityConstructor).class}: \` +
          (e instanceof v.ValiError
            ? Object.entries(v.flatten(e.issues).nested || {})
                .map(([field, messages]) => \`"\${field}": \${messages}\`)
                .join(', ')
            : e?.message),
        400,
      );
    }
  }

  async $save() {
    const tilmeld = enforceTilmeld(this);
    if (!tilmeld.gatekeeper()) {
      // Only allow logged in users to save.
      throw new Error('You are not logged in.');
    }

    // Validate the entity's data.
    await this.$validate();

    try {
      await super.$save();
    } catch (e: any) {
      if (e instanceof EntityUniqueConstraintError) {
        throw new Error('There is already a todo for that.');
      }
      throw e;
    }
  }
}

// Elsewhere, after initializing Nymph.
import { Todo as TodoClass } from './Todo.js';
// It is important to use the Todo class returned by addEntityClass (or
// getEntityClass) because it has a reference to the instance of Nymph.
const Todo = nymph.addEntityClass(TodoClass);`,children:(e,t)=>{var n=w();r(e,n)},$$slots:{default:!0}});var d=t(l);S(d,{lang:`ts`,meta:`title="Extending Entity in the Client"`,title:`Extending Entity in the Client`,code:`import { Entity } from '@nymphjs/client';

export interface TodoData {
  name: string;
  done: boolean;
}

export interface Todo extends TodoData {}

export class Todo extends Entity<TodoData> {
  // The name of the server class. It must match.
  static class = 'Todo';

  constructor() {
    super();

    // Data defaults.
    this.name = '';
    this.done = false;
    // Defining the defaults causes them to be marked dirty. Since they're not,
    // we can mark the whole entity as clean.
    this.$markClean();
  }

  async $archive(): Promise<void> {
    // Since this method modifies the entity's data, pull the state from the
    // server after the method runs.
    return await this.$serverCall('$archive', [], { pullState: true });
  }
}

// Elsewhere, after initializing Nymph.
import { Todo as TodoClass } from './Todo.js';
// It is important to use the Todo class returned by addEntityClass (or
// getEntityClass) because it has a reference to the instance of Nymph.
const Todo = nymph.addEntityClass(TodoClass);`,children:(e,t)=>{var n=T();r(e,n)},$$slots:{default:!0}});var f=t(d,9),p=t(a(f),5);b(p,{href:`https://valibot.dev/`,children:(e,t)=>{u();var i=n(`Valibot`);r(e,i)},$$slots:{default:!0}}),u(5),g(f),u(),r(e,o)},$$slots:{default:!0}}))}var O=e(`<section><!></section> <section class="page-steps"><a class="button" style="margin: .5em;">Previous: Entity Class</a> <a class="button" style="margin: .5em;">Next: UIDs</a></section>`,1);function k(e,n){h(n,!1),d();var u=O();i(`h9rasy`,e=>{c(()=>{o.title=`Defining Entities - User Guide - Nymph.js`})});var f=s(u);D(a(f),{}),g(f);var p=t(f,2),y=a(p),b=t(y,2);g(p),l((e,t)=>{v(y,`href`,e),v(b,`href`,t)},[()=>m(`user-guide/entity-class/`),()=>m(`user-guide/uids/`)]),r(e,u),_()}export{k as component};