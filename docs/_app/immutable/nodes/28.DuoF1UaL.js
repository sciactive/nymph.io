import{F as e,K as t,L as n,N as r,S as i,U as a,V as o,W as s,X as c,Z as l,at as u,g as d,h as f,m as p,n as m,nt as h,ot as g,tt as _,y as v}from"../chunks/DHoFqgLN.js";import"../chunks/DSOcP94Q.js";import{i as y,t as b}from"../chunks/C_7nGMVz.js";import{t as x}from"../chunks/DuMvpDJF.js";var S=new Set([`$$slots`,`$$events`,`$$legacy`]),C=e(`The <code>transactional</code> Decorator`,1),w=e(`The <code>transaction</code> Helper Function`,1),T=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok keyword">type</span> <span class="tok identifier">Nymph</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok identifier">Entity</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok identifier">EntityUniqueConstraintError</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok identifier">HttpError</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok identifier">nymphValibotProps</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok identifier">transactional</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok identifier">transaction</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok keyword">type</span> <span class="tok identifier">EntityConstructor</span><span class="tok punctuation">,</span></span>
<span class="l"><span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/nymph&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">enforceTilmeld</span><span class="tok punctuation">,</span> <span class="tok identifier">tilmeldValibotProps</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/tilmeld&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok constant">*</span> <span class="tok keyword">as</span> <span class="tok namespace">v</span> <span class="tok keyword">from</span> <span class="tok string">&#39;valibot&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">TodoSchema</span> <span class="tok operator">=</span> <span class="tok identifier">v</span><span class="tok punctuation">.</span><span class="tok function">strictObject</span><span class="tok punctuation">(&#123;</span></span>
<span class="l">  <span class="tok operator">...</span><span class="tok identifier">nymphValibotProps</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok operator">...</span><span class="tok identifier">tilmeldValibotProps</span><span class="tok punctuation">,</span></span>
<span class="l"></span>
<span class="l">  <span class="tok property">name</span><span class="tok punctuation">:</span> <span class="tok identifier">v</span><span class="tok punctuation">.</span><span class="tok function">pipe</span><span class="tok punctuation">(</span></span>
<span class="l">    <span class="tok identifier">v</span><span class="tok punctuation">.</span><span class="tok function">string</span><span class="tok punctuation">(),</span></span>
<span class="l">    <span class="tok identifier">v</span><span class="tok punctuation">.</span><span class="tok function">nonEmpty</span><span class="tok punctuation">(),</span></span>
<span class="l">    <span class="tok identifier">v</span><span class="tok punctuation">.</span><span class="tok function">regex</span><span class="tok punctuation">(</span></span>
<span class="l">      <span class="tok regex">/^(?!.*[\\x00-\\x1F\\x7F]).*$/</span><span class="tok punctuation">,</span></span>
<span class="l">      <span class="tok string">&#39;String must not contain control characters.&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok punctuation">),</span></span>
<span class="l">    <span class="tok identifier">v</span><span class="tok punctuation">.</span><span class="tok function">check</span><span class="tok punctuation">(</span></span>
<span class="l">      <span class="tok punctuation">(</span><span class="tok parameter">input</span><span class="tok punctuation">)</span> <span class="tok operator">=&gt;</span> <span class="tok identifier">input</span> <span class="tok operator">===</span> <span class="tok identifier">input</span><span class="tok punctuation">.</span><span class="tok function">trim</span><span class="tok punctuation">(),</span></span>
<span class="l">      <span class="tok string">&#39;String must not contain leading or trailing whitespace.&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok punctuation">),</span></span>
<span class="l">  <span class="tok punctuation">),</span></span>
<span class="l"></span>
<span class="l">  <span class="tok property">done</span><span class="tok punctuation">:</span> <span class="tok identifier">v</span><span class="tok punctuation">.</span><span class="tok function">boolean</span><span class="tok punctuation">(),</span></span>
<span class="l"></span>
<span class="l">  <span class="tok property">parent</span><span class="tok punctuation">:</span> <span class="tok identifier">v</span><span class="tok punctuation">.</span><span class="tok function">exactOptional</span><span class="tok punctuation">(</span><span class="tok identifier">v</span><span class="tok punctuation">.</span><span class="tok function">lazy</span><span class="tok punctuation">(()</span> <span class="tok operator">=&gt;</span> <span class="tok identifier">v</span><span class="tok punctuation">.</span><span class="tok function">instance</span><span class="tok punctuation">(</span><span class="tok identifier">Todo</span><span class="tok punctuation">))),</span></span>
<span class="l"><span class="tok punctuation">&#125;);</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">type</span> <span class="tok type">TodoData</span> <span class="tok operator">=</span> <span class="tok type">Omit</span><span class="tok punctuation">&lt;</span></span>
<span class="l">  <span class="tok type">v</span><span class="tok punctuation">.</span><span class="tok type">InferInput</span><span class="tok punctuation">&lt;</span><span class="tok keyword">typeof</span> <span class="tok type">TodoSchema</span><span class="tok punctuation">&gt;,</span></span>
<span class="l">  <span class="tok keyword">keyof</span> <span class="tok keyword">typeof</span> <span class="tok type">nymphValibotProps</span></span>
<span class="l"><span class="tok punctuation">&gt;;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">export</span> <span class="tok keyword">interface</span> <span class="tok class_name">Todo</span> <span class="tok keyword">extends</span> <span class="tok class_name">TodoData</span> <span class="tok punctuation">&#123;&#125;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">export</span> <span class="tok keyword">class</span> <span class="tok class_name">Todo</span> <span class="tok keyword">extends</span> <span class="tok class_name">Entity</span><span class="tok punctuation">&lt;</span><span class="tok type">TodoData</span><span class="tok punctuation">&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok keyword">static</span> <span class="tok constant">ETYPE</span> <span class="tok operator">=</span> <span class="tok string">&#39;todo&#39;</span><span class="tok punctuation">;</span></span>
<span class="l">  <span class="tok keyword">static</span> <span class="tok keyword">class</span> <span class="tok operator">=</span> <span class="tok string">&#39;Todo&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok keyword">protected</span> <span class="tok identifier">$clientEnabledMethods</span> <span class="tok operator">=</span> <span class="tok punctuation">[];</span></span>
<span class="l">  <span class="tok keyword">protected</span> <span class="tok identifier">$allowlistData</span><span class="tok operator">?</span> <span class="tok operator">=</span> <span class="tok punctuation">[</span><span class="tok string">&#39;name&#39;</span><span class="tok punctuation">,</span> <span class="tok string">&#39;done&#39;</span><span class="tok punctuation">,</span> <span class="tok string">&#39;parent&#39;</span><span class="tok punctuation">];</span></span>
<span class="l">  <span class="tok keyword">protected</span> <span class="tok identifier">$allowlistTags</span><span class="tok operator">?</span> <span class="tok operator">=</span> <span class="tok punctuation">[];</span></span>
<span class="l"></span>
<span class="l">  <span class="tok function">constructor</span><span class="tok punctuation">()</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok keyword">super</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l">    <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">name</span> <span class="tok operator">=</span> <span class="tok string">&#39;&#39;</span><span class="tok punctuation">;</span></span>
<span class="l">    <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">done</span> <span class="tok operator">=</span> <span class="tok boolean">false</span><span class="tok punctuation">;</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok keyword">async</span> <span class="tok function">$getUniques</span><span class="tok punctuation">()</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok keyword">return</span> <span class="tok punctuation">[</span><span class="tok template">\`</span><span class="tok punctuation">$&#123;</span><span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">user</span><span class="tok operator">?.</span><span class="tok identifier">guid</span><span class="tok punctuation">&#125;</span><span class="tok template">:</span><span class="tok punctuation">$&#123;</span><span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">parent</span><span class="tok operator">?.</span><span class="tok identifier">guid</span><span class="tok punctuation">&#125;</span><span class="tok template">:</span><span class="tok punctuation">$&#123;</span><span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">name</span><span class="tok punctuation">&#125;</span><span class="tok template">\`</span><span class="tok punctuation">];</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok keyword">public</span> <span class="tok keyword">async</span> <span class="tok function">$validate</span><span class="tok punctuation">()</span> <span class="tok punctuation">&#123;</span></span>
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
<span class="l"></span>
<span class="l">  <span class="tok comment">// Using the transactional decorator.</span></span>
<span class="l">  <span class="tok decorator">@transactional</span></span>
<span class="l">  <span class="tok keyword">async</span> <span class="tok function">$delete</span><span class="tok punctuation">()</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok comment">// Delete this todo&#39;s children.</span></span>
<span class="l">    <span class="tok keyword">const</span> <span class="tok constant">children</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">$nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntities</span><span class="tok punctuation">(</span></span>
<span class="l">      <span class="tok punctuation">&#123;</span> <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">Todo</span><span class="tok punctuation">,</span> <span class="tok property">skipAc</span><span class="tok punctuation">:</span> <span class="tok boolean">true</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l">      <span class="tok punctuation">&#123;</span> <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span> <span class="tok property">ref</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span><span class="tok string">&#39;parent&#39;</span><span class="tok punctuation">,</span> <span class="tok keyword">this</span><span class="tok punctuation">]</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l">    <span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l">    <span class="tok keyword">for</span> <span class="tok punctuation">(</span><span class="tok keyword">let</span> <span class="tok identifier">child</span> <span class="tok keyword">of</span> <span class="tok identifier">children</span><span class="tok punctuation">)</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok keyword">await</span> <span class="tok identifier">child</span><span class="tok punctuation">.</span><span class="tok function">$delete</span><span class="tok punctuation">();</span></span>
<span class="l">    <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">    <span class="tok comment">// Delete todo.</span></span>
<span class="l">    <span class="tok keyword">await</span> <span class="tok keyword">super</span><span class="tok punctuation">.</span><span class="tok function">$delete</span><span class="tok punctuation">();</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok comment">// Using the transaction helper function.</span></span>
<span class="l">  <span class="tok keyword">async</span> <span class="tok function">$delete</span><span class="tok punctuation">()</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok keyword">return</span> <span class="tok keyword">await</span> <span class="tok function">transaction</span><span class="tok punctuation">(</span></span>
<span class="l">      <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">$nymph</span><span class="tok punctuation">,</span></span>
<span class="l">      <span class="tok string">&#39;todo-delete-&#39;</span> <span class="tok operator">+</span> <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">guid</span><span class="tok punctuation">,</span></span>
<span class="l">      <span class="tok keyword">async</span> <span class="tok punctuation">(</span><span class="tok parameter">nymph</span><span class="tok punctuation">:</span> <span class="tok type">Nymph</span><span class="tok punctuation">)</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">        <span class="tok comment">// Set the instance nymph to the transactional nymph.</span></span>
<span class="l">        <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok function">$setNymph</span><span class="tok punctuation">(</span><span class="tok identifier">nymph</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l">        <span class="tok comment">// Delete this todo&#39;s children.</span></span>
<span class="l">        <span class="tok keyword">const</span> <span class="tok constant">children</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">$nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntities</span><span class="tok punctuation">(</span></span>
<span class="l">          <span class="tok punctuation">&#123;</span> <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">Todo</span><span class="tok punctuation">,</span> <span class="tok property">skipAc</span><span class="tok punctuation">:</span> <span class="tok boolean">true</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l">          <span class="tok punctuation">&#123;</span> <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span> <span class="tok property">ref</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span><span class="tok string">&#39;parent&#39;</span><span class="tok punctuation">,</span> <span class="tok keyword">this</span><span class="tok punctuation">]</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l">        <span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l">        <span class="tok keyword">for</span> <span class="tok punctuation">(</span><span class="tok keyword">let</span> <span class="tok identifier">child</span> <span class="tok keyword">of</span> <span class="tok identifier">children</span><span class="tok punctuation">)</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">          <span class="tok keyword">await</span> <span class="tok identifier">child</span><span class="tok punctuation">.</span><span class="tok function">$delete</span><span class="tok punctuation">();</span></span>
<span class="l">        <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">        <span class="tok comment">// Delete todo.</span></span>
<span class="l">        <span class="tok keyword">await</span> <span class="tok keyword">super</span><span class="tok punctuation">.</span><span class="tok function">$delete</span><span class="tok punctuation">();</span></span>
<span class="l">      <span class="tok punctuation">&#125;,</span></span>
<span class="l">      <span class="tok keyword">async</span> <span class="tok punctuation">(</span><span class="tok parameter">nymph</span><span class="tok punctuation">:</span> <span class="tok type">Nymph</span><span class="tok punctuation">)</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">        <span class="tok comment">// Set the instance nymph back to the original nymph.</span></span>
<span class="l">        <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok function">$setNymph</span><span class="tok punctuation">(</span><span class="tok identifier">nymph</span><span class="tok punctuation">);</span></span>
<span class="l">      <span class="tok punctuation">&#125;,</span></span>
<span class="l">    <span class="tok punctuation">);</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok comment">// Manually handling a transaction.</span></span>
<span class="l">  <span class="tok keyword">async</span> <span class="tok function">$delete</span><span class="tok punctuation">()</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok keyword">const</span> <span class="tok constant">transaction</span> <span class="tok operator">=</span> <span class="tok string">&#39;todo-delete-&#39;</span> <span class="tok operator">+</span> <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">guid</span><span class="tok punctuation">;</span></span>
<span class="l">    <span class="tok keyword">const</span> <span class="tok constant">nymph</span> <span class="tok operator">=</span> <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok identifier">$nymph</span><span class="tok punctuation">;</span></span>
<span class="l">    <span class="tok keyword">const</span> <span class="tok constant">tnymph</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">startTransaction</span><span class="tok punctuation">(</span><span class="tok identifier">transaction</span><span class="tok punctuation">);</span></span>
<span class="l">    <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok function">$setNymph</span><span class="tok punctuation">(</span><span class="tok identifier">tnymph</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l">    <span class="tok keyword">try</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok comment">// Delete this todo&#39;s children.</span></span>
<span class="l">      <span class="tok keyword">const</span> <span class="tok constant">children</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">tnymph</span><span class="tok punctuation">.</span><span class="tok function">getEntities</span><span class="tok punctuation">(</span></span>
<span class="l">        <span class="tok punctuation">&#123;</span> <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">Todo</span><span class="tok punctuation">,</span> <span class="tok property">skipAc</span><span class="tok punctuation">:</span> <span class="tok boolean">true</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l">        <span class="tok punctuation">&#123;</span> <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span> <span class="tok property">ref</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span><span class="tok string">&#39;parent&#39;</span><span class="tok punctuation">,</span> <span class="tok keyword">this</span><span class="tok punctuation">]</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l">      <span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l">      <span class="tok keyword">for</span> <span class="tok punctuation">(</span><span class="tok keyword">let</span> <span class="tok identifier">child</span> <span class="tok keyword">of</span> <span class="tok identifier">children</span><span class="tok punctuation">)</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">        <span class="tok keyword">await</span> <span class="tok identifier">child</span><span class="tok punctuation">.</span><span class="tok function">$delete</span><span class="tok punctuation">();</span></span>
<span class="l">      <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">      <span class="tok comment">// Delete todo.</span></span>
<span class="l">      <span class="tok keyword">await</span> <span class="tok keyword">super</span><span class="tok punctuation">.</span><span class="tok function">$delete</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l">      <span class="tok comment">// Commit transaction.</span></span>
<span class="l">      <span class="tok keyword">await</span> <span class="tok identifier">tnymph</span><span class="tok punctuation">.</span><span class="tok function">commit</span><span class="tok punctuation">(</span><span class="tok identifier">transaction</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l">      <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok function">$setNymph</span><span class="tok punctuation">(</span><span class="tok identifier">nymph</span><span class="tok punctuation">);</span></span>
<span class="l">    <span class="tok punctuation">&#125;</span> <span class="tok keyword">catch</span> <span class="tok punctuation">(</span><span class="tok identifier">e</span><span class="tok punctuation">:</span> <span class="tok type">any</span><span class="tok punctuation">)</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok keyword">await</span> <span class="tok identifier">tnymph</span><span class="tok punctuation">.</span><span class="tok function">rollback</span><span class="tok punctuation">(</span><span class="tok identifier">transaction</span><span class="tok punctuation">);</span></span>
<span class="l">      <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok function">$setNymph</span><span class="tok punctuation">(</span><span class="tok identifier">nymph</span><span class="tok punctuation">);</span></span>
<span class="l">      <span class="tok keyword">throw</span> <span class="tok identifier">e</span><span class="tok punctuation">;</span></span>
<span class="l">    <span class="tok punctuation">&#125;</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"><span class="tok punctuation">&#125;</span></span></code></pre>`),E=e(`<!><p>Nymph supports nested transactions. Nothing will be permanently written to the database's storage, and no PubSub subscribers will be notified, until the highest level transaction is committed. When a nested transaction is rolled back, the database will be in the state where the transaction above it started that nested transaction.</p><p>When you start a transaction, you give it a name, then you can commit or roll back that transaction, by name. This means if you're doing transactions recursively, you should use a counter or random ID in your name. Nymph uses internal transactions that start with the &quot;nymph-&quot; prefix, so don't use that. You should be sure to commit or rollback transactions in the reverse order that they were started, or you will run into errors.</p><!><p><code>Nymph</code> has the following instance methods for manually managing transactions.</p><ul><li><code>startTransaction</code> - Start a named transaction.</li> <li><code>commit</code> - Commit a named transaction.</li> <li><code>rollback</code> - Rollback a named transaction.</li> <li><code>inTransaction</code> - Check if Nymph is currently running within a transaction.</li></ul><p><code>startTransaction</code> will return a new, transactional instance of Nymph. For the rest of the transaction, until it is committed or rolled back, you should use this instance. It will be tied to a specific connection to the database.</p><!><p>Nymph also exports a decorator, <code>transactional</code>, that can be used on an async entity instance method to run the entire method in a transaction. If the method resolves, the transaction will be committed, and if the method throws, the transaction will be rolled back. If needed, you can then run <code>$refresh</code> on the entity to undo any changes to its data that didn't end up in the database. This decorator doesn't require that you name a transaction, because it will use the method's name, appended with a long random string.</p><!><p>Nymph also exports a <code>transaction</code> helper function that accepts another async function to run within a transaction. The passed in function is given a transactional instance of <code>Nymph</code>. If the function resolves, the transaction is committed, and if the function throws, the transaction is rolled back. Regardless, a finally function is allowed to run before promise resolution/rejection and is passed the original instance of <code>Nymph</code>. This is helpful if you need a transaction around only part of a method, or something that isn't an entity instance method.</p><!><p>The transactional instance of Nymph has its own set of classes. You can use its <code>getEntityClass</code> method to get the proper classes for that instance of Nymph. This is only stictly necessary for <code>factory</code> and other static methods, since <code>Nymph</code>'s <code>getEntities</code> and <code>getEntity</code> methods will always use the correct classes to instantiate entities, even if you pass in one from a higher instance.</p><p>When you start a new transaction, entity classes and instances retrieved from that transactional Nymph instance will have that instance within their static <code>nymph</code> property and instance <code>$nymph</code> property. As long as the code in your entities always uses these instances, every query and change should occur within that transaction.</p><p>Since it is <strong><strong>very</strong></strong> important to use the right instance when you are using transactions, you should use the <code>$setNymph(nymph)</code> method on your entities within transactions. When you are done with the transaction, you can call the <code>$setNymph</code> method again, with the original Nymph instance. The <code>transactional</code> decorator will do this for you, but you need to do it yourself if you are using the manual transaction functions or the <code>transaction</code> helper function.</p><!><p>Not all databases that Nymph.js supports (specifically, MySQL with an engine that doesn't support transactions, like the MyISAM engine) can use transactions. To ensure data consistency, it's highly recommended to use a configuration that supports transactions.</p><!><p>Here is an example of a class that uses a transaction to delete all of its children when it is deleted. If any of its children cannot be deleted, then the transaction is rolled back, meaning none of its children get deleted. There is an example for each method of creating this transaction.</p><!><p>The <code>$setNymph</code> method is used to make sure the entity and all referenced entities use the transactional Nymph instance. The <code>tnymph</code> Nymph instance is used during the transaction. You don't need to worry about which instance you pass to <code>getEntities</code>, because it will always retrieve and use the correct instance. Factory methods will not, however.</p>`,1);function D(e,i){let a=p(i,S);b(e,f(()=>a,{children:(e,i)=>{var a=E(),o=s(a);y(o,{level:1,children:(e,t)=>{u();var i=n(`Transactions`);r(e,i)},$$slots:{default:!0}});var c=t(o,3);y(c,{level:2,children:(e,t)=>{u();var i=n(`Manually Creating Transactions`);r(e,i)},$$slots:{default:!0}});var l=t(c,4);y(l,{level:2,children:(e,t)=>{u();var n=C();u(2),r(e,n)},$$slots:{default:!0}});var d=t(l,2);y(d,{level:2,children:(e,t)=>{u();var n=w();u(2),r(e,n)},$$slots:{default:!0}});var f=t(d,2);y(f,{level:2,children:(e,t)=>{u();var i=n(`Handling Transactional Instances`);r(e,i)},$$slots:{default:!0}});var p=t(f,4);y(p,{level:2,children:(e,t)=>{u();var i=n(`Transaction Support`);r(e,i)},$$slots:{default:!0}});var m=t(p,2);y(m,{level:2,children:(e,t)=>{u();var i=n(`Examples`);r(e,i)},$$slots:{default:!0}});var h=t(m,2);x(h,{lang:`ts`,code:`import {
  type Nymph,
  Entity,
  EntityUniqueConstraintError,
  HttpError,
  nymphValibotProps,
  transactional,
  transaction,
  type EntityConstructor,
} from '@nymphjs/nymph';
import { enforceTilmeld, tilmeldValibotProps } from '@nymphjs/tilmeld';
import * as v from 'valibot';

const TodoSchema = v.strictObject({
  ...nymphValibotProps,
  ...tilmeldValibotProps,

  name: v.pipe(
    v.string(),
    v.nonEmpty(),
    v.regex(
      /^(?!.*[\\x00-\\x1F\\x7F]).*$/,
      'String must not contain control characters.',
    ),
    v.check(
      (input) => input === input.trim(),
      'String must not contain leading or trailing whitespace.',
    ),
  ),

  done: v.boolean(),

  parent: v.exactOptional(v.lazy(() => v.instance(Todo))),
});

type TodoData = Omit<
  v.InferInput<typeof TodoSchema>,
  keyof typeof nymphValibotProps
>;

export interface Todo extends TodoData {}

export class Todo extends Entity<TodoData> {
  static ETYPE = 'todo';
  static class = 'Todo';

  protected $clientEnabledMethods = [];
  protected $allowlistData? = ['name', 'done', 'parent'];
  protected $allowlistTags? = [];

  constructor() {
    super();

    this.name = '';
    this.done = false;
  }

  async $getUniques() {
    return [\`\${this.user?.guid}:\${this.parent?.guid}:\${this.name}\`];
  }

  public async $validate() {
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

  // Using the transactional decorator.
  @transactional
  async $delete() {
    // Delete this todo's children.
    const children = await this.$nymph.getEntities(
      { class: Todo, skipAc: true },
      { type: '&', ref: ['parent', this] },
    );

    for (let child of children) {
      await child.$delete();
    }

    // Delete todo.
    await super.$delete();
  }

  // Using the transaction helper function.
  async $delete() {
    return await transaction(
      this.$nymph,
      'todo-delete-' + this.guid,
      async (nymph: Nymph) => {
        // Set the instance nymph to the transactional nymph.
        this.$setNymph(nymph);

        // Delete this todo's children.
        const children = await this.$nymph.getEntities(
          { class: Todo, skipAc: true },
          { type: '&', ref: ['parent', this] },
        );

        for (let child of children) {
          await child.$delete();
        }

        // Delete todo.
        await super.$delete();
      },
      async (nymph: Nymph) => {
        // Set the instance nymph back to the original nymph.
        this.$setNymph(nymph);
      },
    );
  }

  // Manually handling a transaction.
  async $delete() {
    const transaction = 'todo-delete-' + this.guid;
    const nymph = this.$nymph;
    const tnymph = await nymph.startTransaction(transaction);
    this.$setNymph(tnymph);

    try {
      // Delete this todo's children.
      const children = await tnymph.getEntities(
        { class: Todo, skipAc: true },
        { type: '&', ref: ['parent', this] },
      );

      for (let child of children) {
        await child.$delete();
      }

      // Delete todo.
      await super.$delete();

      // Commit transaction.
      await tnymph.commit(transaction);

      this.$setNymph(nymph);
    } catch (e: any) {
      await tnymph.rollback(transaction);
      this.$setNymph(nymph);
      throw e;
    }
  }
}`,children:(e,t)=>{var n=T();r(e,n)},$$slots:{default:!0}}),u(),r(e,a)},$$slots:{default:!0}}))}var O=e(`<section><!></section> <section class="page-steps"><a class="button" style="margin: .5em;">Previous: UIDs</a> <a class="button" style="margin: .5em;">Next: Full Text Search</a></section>`,1);function k(e,n){h(n,!1),d();var u=O();i(`12sv9mp`,e=>{c(()=>{o.title=`Transactions - User Guide - Nymph.js`})});var f=s(u);D(a(f),{}),g(f);var p=t(f,2),y=a(p),b=t(y,2);g(p),l((e,t)=>{v(y,`href`,e),v(b,`href`,t)},[()=>m(`user-guide/uids/`),()=>m(`user-guide/full-text-search/`)]),r(e,u),_()}export{k as component};