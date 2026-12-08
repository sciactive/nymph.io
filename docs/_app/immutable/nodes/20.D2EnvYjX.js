import{F as e,K as t,L as n,N as r,S as i,U as a,V as o,W as s,X as c,Z as l,at as u,g as d,h as f,m as p,n as m,nt as h,ot as g,tt as _,y as v}from"../chunks/DHoFqgLN.js";import"../chunks/DSOcP94Q.js";import{i as y,t as b}from"../chunks/C_7nGMVz.js";import{t as x}from"../chunks/DuMvpDJF.js";var S=new Set([`$$slots`,`$$events`,`$$legacy`]),C=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">const</span> <span class="tok constant">entity</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">MyEntity</span><span class="tok punctuation">.</span><span class="tok function">factory</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l"><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok function">$addTag</span><span class="tok punctuation">(</span><span class="tok string">&#39;foo&#39;</span><span class="tok punctuation">,</span> <span class="tok string">&#39;bar&#39;</span><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok function">$hasTag</span><span class="tok punctuation">(</span><span class="tok string">&#39;foo&#39;</span><span class="tok punctuation">);</span> <span class="tok comment">// True</span></span>
<span class="l"></span>
<span class="l"><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok function">$removeTag</span><span class="tok punctuation">(</span><span class="tok string">&#39;foo&#39;</span><span class="tok punctuation">,</span> <span class="tok string">&#39;bar&#39;</span><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok function">$hasTag</span><span class="tok punctuation">(</span><span class="tok string">&#39;foo&#39;</span><span class="tok punctuation">);</span> <span class="tok comment">// False</span></span></code></pre>`),w=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok comment">// Create some entities.</span></span>
<span class="l"><span class="tok keyword">let</span> <span class="tok identifier">entity</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">MyEntity</span><span class="tok punctuation">.</span><span class="tok function">factory</span><span class="tok punctuation">();</span></span>
<span class="l"><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">foo</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">MyEntity</span><span class="tok punctuation">.</span><span class="tok function">factory</span><span class="tok punctuation">();</span></span>
<span class="l"><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">foo</span><span class="tok punctuation">.</span><span class="tok identifier">bar</span> <span class="tok operator">=</span> <span class="tok string">&#39;Old value.&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">foo</span><span class="tok punctuation">.</span><span class="tok function">$save</span><span class="tok punctuation">();</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok function">$save</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Get a copy of the referenced entity.</span></span>
<span class="l"><span class="tok keyword">let</span> <span class="tok identifier">instOfFoo</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntity</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span> <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">MyEntity</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span> <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span> <span class="tok property">guid</span><span class="tok punctuation">:</span> <span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">foo</span><span class="tok punctuation">.</span><span class="tok identifier">guid</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok comment">// And change a value on it.</span></span>
<span class="l"><span class="tok identifier">instOfFoo</span><span class="tok punctuation">.</span><span class="tok identifier">bar</span> <span class="tok operator">=</span> <span class="tok string">&#39;New value.&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">instOfFoo</span><span class="tok punctuation">.</span><span class="tok function">$save</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l"><span class="tok identifier">console</span><span class="tok punctuation">.</span><span class="tok function">log</span><span class="tok punctuation">(</span><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">foo</span><span class="tok punctuation">.</span><span class="tok identifier">bar</span><span class="tok punctuation">);</span> <span class="tok comment">// Outputs &#39;Old value.&#39;</span></span>
<span class="l"><span class="tok comment">// If on Node.js</span></span>
<span class="l"><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok function">$clearCache</span><span class="tok punctuation">();</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">foo</span><span class="tok punctuation">.</span><span class="tok function">$wake</span><span class="tok punctuation">();</span></span>
<span class="l"><span class="tok comment">// Else if on the client</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok function">$refresh</span><span class="tok punctuation">();</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">foo</span><span class="tok punctuation">.</span><span class="tok function">$wake</span><span class="tok punctuation">();</span></span>
<span class="l"><span class="tok comment">// End if</span></span>
<span class="l"><span class="tok identifier">console</span><span class="tok punctuation">.</span><span class="tok function">log</span><span class="tok punctuation">(</span><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">foo</span><span class="tok punctuation">.</span><span class="tok identifier">bar</span><span class="tok punctuation">);</span> <span class="tok comment">// Outputs &#39;New value.&#39;</span></span></code></pre>`),T=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok comment">// Create an entity.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">entity</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">MyEntity</span><span class="tok punctuation">.</span><span class="tok function">factory</span><span class="tok punctuation">();</span></span>
<span class="l"><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">foo</span> <span class="tok operator">=</span> <span class="tok string">&#39;Old value.&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok function">$save</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Get a copy of the entity.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">instOfEnt</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntity</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span> <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">MyEntity</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span> <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span> <span class="tok property">guid</span><span class="tok punctuation">:</span> <span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">guid</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok comment">// And change a value on it.</span></span>
<span class="l"><span class="tok identifier">instOfEnt</span><span class="tok punctuation">.</span><span class="tok identifier">foo</span> <span class="tok operator">=</span> <span class="tok string">&#39;New value.&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">instOfEnt</span><span class="tok punctuation">.</span><span class="tok function">$save</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l"><span class="tok identifier">console</span><span class="tok punctuation">.</span><span class="tok function">log</span><span class="tok punctuation">(</span><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">foo</span><span class="tok punctuation">);</span> <span class="tok comment">// Outputs &#39;Old value.&#39;</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok function">$refresh</span><span class="tok punctuation">();</span></span>
<span class="l"><span class="tok identifier">console</span><span class="tok punctuation">.</span><span class="tok function">log</span><span class="tok punctuation">(</span><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok identifier">foo</span><span class="tok punctuation">);</span> <span class="tok comment">// Outputs &#39;New value.&#39;</span></span></code></pre>`),E=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">const</span> <span class="tok constant">entity</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">MyEntity</span><span class="tok punctuation">.</span><span class="tok function">factory</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Save the entity.</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok function">$save</span><span class="tok punctuation">();</span></span>
<span class="l"><span class="tok comment">// or</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">saveEntity</span><span class="tok punctuation">(</span><span class="tok identifier">entity</span><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok comment">// or</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">saveEntities</span><span class="tok punctuation">([</span><span class="tok identifier">entity</span><span class="tok punctuation">]);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// (Client only.) Save only the data that has changed.</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok function">$patch</span><span class="tok punctuation">();</span></span>
<span class="l"><span class="tok comment">// or</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">patchEntity</span><span class="tok punctuation">(</span><span class="tok identifier">entity</span><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok comment">// or</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">patchEntities</span><span class="tok punctuation">([</span><span class="tok identifier">entity</span><span class="tok punctuation">]);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Delete the entity.</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok function">$delete</span><span class="tok punctuation">();</span></span>
<span class="l"><span class="tok comment">// or</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">deleteEntity</span><span class="tok punctuation">(</span><span class="tok identifier">entity</span><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok comment">// or</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">deleteEntities</span><span class="tok punctuation">([</span><span class="tok identifier">entity</span><span class="tok punctuation">]);</span></span></code></pre>`),D=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok comment">// Assuming the entity with GUID &#39;a4c1591d6ea91c8450d2d360&#39; exists.</span></span>
<span class="l"><span class="tok keyword">let</span> <span class="tok identifier">entity</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">MyEntity</span><span class="tok punctuation">.</span><span class="tok function">factory</span><span class="tok punctuation">(</span><span class="tok string">&#39;a4c1591d6ea91c8450d2d360&#39;</span><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok keyword">let</span> <span class="tok identifier">entity2</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">MyEntity</span><span class="tok punctuation">.</span><span class="tok function">factory</span><span class="tok punctuation">(</span><span class="tok string">&#39;a4c1591d6ea91c8450d2d360&#39;</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok function">$is</span><span class="tok punctuation">(</span><span class="tok identifier">entity2</span><span class="tok punctuation">);</span> <span class="tok comment">// True</span></span>
<span class="l"><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok function">$equals</span><span class="tok punctuation">(</span><span class="tok identifier">entity2</span><span class="tok punctuation">);</span> <span class="tok comment">// True</span></span>
<span class="l"></span>
<span class="l"><span class="tok identifier">entity2</span><span class="tok punctuation">.</span><span class="tok identifier">someProp</span> <span class="tok operator">=</span> <span class="tok string">&#39;some new value&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok function">$is</span><span class="tok punctuation">(</span><span class="tok identifier">entity2</span><span class="tok punctuation">);</span> <span class="tok comment">// True</span></span>
<span class="l"><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok function">$equals</span><span class="tok punctuation">(</span><span class="tok identifier">entity2</span><span class="tok punctuation">);</span> <span class="tok comment">// False</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">arr</span> <span class="tok operator">=</span> <span class="tok punctuation">[</span><span class="tok keyword">null</span><span class="tok punctuation">,</span> <span class="tok keyword">null</span><span class="tok punctuation">,</span> <span class="tok identifier">entity2</span><span class="tok punctuation">];</span></span>
<span class="l"><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok function">$arraySearch</span><span class="tok punctuation">(</span><span class="tok identifier">arr</span><span class="tok punctuation">);</span> <span class="tok comment">// 2</span></span>
<span class="l"><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok function">$inArray</span><span class="tok punctuation">(</span><span class="tok identifier">arr</span><span class="tok punctuation">);</span> <span class="tok comment">// True</span></span>
<span class="l"><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok function">$arraySearch</span><span class="tok punctuation">(</span><span class="tok identifier">arr</span><span class="tok punctuation">,</span> <span class="tok boolean">true</span><span class="tok punctuation">);</span> <span class="tok comment">// -1</span></span>
<span class="l"><span class="tok identifier">entity</span><span class="tok punctuation">.</span><span class="tok function">$inArray</span><span class="tok punctuation">(</span><span class="tok identifier">arr</span><span class="tok punctuation">,</span> <span class="tok boolean">true</span><span class="tok punctuation">);</span> <span class="tok comment">// false</span></span></code></pre>`),O=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok comment">// You can define methods like this in your client class.</span></span>
<span class="l"><span class="tok keyword">class</span> <span class="tok class_name">Todo</span> <span class="tok keyword">extends</span> <span class="tok class_name">Entity</span><span class="tok punctuation">&lt;</span><span class="tok type">TodoData</span><span class="tok punctuation">&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok comment">// ...</span></span>
<span class="l"></span>
<span class="l">  <span class="tok keyword">static</span> <span class="tok keyword">async</span> <span class="tok function">archiveAllDone</span><span class="tok punctuation">(</span><span class="tok parameter">onlyOlderThanDay</span><span class="tok punctuation">:</span> <span class="tok type">boolean</span><span class="tok punctuation">):</span> <span class="tok type">Promise</span><span class="tok punctuation">&lt;</span><span class="tok keyword">void</span><span class="tok punctuation">&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok keyword">return</span> <span class="tok keyword">await</span> <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok function">serverCallStatic</span><span class="tok punctuation">(</span><span class="tok string">&#39;archiveAllDone&#39;</span><span class="tok punctuation">,</span> <span class="tok punctuation">[</span><span class="tok identifier">onlyOlderThanDay</span><span class="tok punctuation">]);</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok keyword">async</span> <span class="tok function">$archive</span><span class="tok punctuation">():</span> <span class="tok type">Promise</span><span class="tok punctuation">&lt;</span><span class="tok keyword">void</span><span class="tok punctuation">&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok keyword">return</span> <span class="tok keyword">await</span> <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok function">$serverCall</span><span class="tok punctuation">(</span><span class="tok string">&#39;$archive&#39;</span><span class="tok punctuation">,</span> <span class="tok punctuation">[],</span> <span class="tok punctuation">&#123;</span> <span class="tok property">pullState</span><span class="tok punctuation">:</span> <span class="tok boolean">true</span> <span class="tok punctuation">&#125;);</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l">  <span class="tok keyword">async</span> <span class="tok function">$someMethodWithAReturnValue</span><span class="tok punctuation">(</span><span class="tok parameter">someArg</span><span class="tok punctuation">:</span> <span class="tok type">string</span><span class="tok punctuation">):</span> <span class="tok type">Promise</span><span class="tok punctuation">&lt;</span><span class="tok type">string</span><span class="tok punctuation">&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok keyword">return</span> <span class="tok keyword">await</span> <span class="tok keyword">this</span><span class="tok punctuation">.</span><span class="tok function">$serverCall</span><span class="tok punctuation">(</span><span class="tok string">&#39;$someMethodWithAReturnValue&#39;</span><span class="tok punctuation">,</span> <span class="tok punctuation">[</span><span class="tok identifier">someArg</span><span class="tok punctuation">],</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok comment">// If this method relies on the client state.</span></span>
<span class="l">      <span class="tok property">pushState</span><span class="tok punctuation">:</span> <span class="tok boolean">true</span><span class="tok punctuation">,</span></span>
<span class="l">      <span class="tok comment">// If this method updates the state.</span></span>
<span class="l">      <span class="tok property">pullState</span><span class="tok punctuation">:</span> <span class="tok boolean">true</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok punctuation">&#125;);</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"><span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// You&#39;d use them like this.</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">Todo</span><span class="tok punctuation">.</span><span class="tok function">archiveAllDone</span><span class="tok punctuation">(</span><span class="tok boolean">true</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// And</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">todo</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">Todo</span><span class="tok punctuation">.</span><span class="tok function">factory</span><span class="tok punctuation">(</span><span class="tok identifier">someGuid</span><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok keyword">await</span> <span class="tok identifier">todo</span><span class="tok punctuation">.</span><span class="tok function">$archive</span><span class="tok punctuation">();</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">myValue</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">todo</span><span class="tok punctuation">.</span><span class="tok function">$someMethodWithAReturnValue</span><span class="tok punctuation">(</span><span class="tok string">&#39;Hello, world.&#39;</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Or you can use $serverCall and serverCallStatic directly, but that is less</span></span>
<span class="l"><span class="tok comment">// elegant, and elegance is what we all strive for.</span></span>
<span class="l"><span class="tok keyword">try</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok keyword">await</span> <span class="tok identifier">todo</span><span class="tok punctuation">.</span><span class="tok function">$serverCall</span><span class="tok punctuation">(</span><span class="tok string">&#39;$archive&#39;</span><span class="tok punctuation">,</span> <span class="tok punctuation">[],</span> <span class="tok punctuation">&#123;</span> <span class="tok property">pullState</span><span class="tok punctuation">:</span> <span class="tok boolean">true</span> <span class="tok punctuation">&#125;);</span></span>
<span class="l"><span class="tok punctuation">&#125;</span> <span class="tok keyword">catch</span> <span class="tok punctuation">(</span><span class="tok identifier">e</span><span class="tok punctuation">)</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok function">alert</span><span class="tok punctuation">(</span><span class="tok string">&#39;Error: &#39;</span> <span class="tok operator">+</span> <span class="tok identifier">e</span><span class="tok punctuation">.</span><span class="tok identifier">textStatus</span><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok punctuation">&#125;</span></span></code></pre>`),k=e(`<!><p>Entities in Nymph work pretty much like regular objects, and this is due to the Entity class. The Entity class constructor returns a proxy to allow accessing data on it just like a regular object while keeping track of changes and only unserializing data from the DB when it's first accessed. Instance methods and properties begin with &quot;$&quot; to differentiate them from data.</p><p>In the client, assigning a property internally marks that property as &quot;dirty&quot;, and calling <code>$patch</code> will send just the changed properties up to the server, whereas <code>$save</code> will send all properties.</p><p>Entities can be organized using tags. To add, remove, and check tags, the methods <code>$addTag</code>, <code>$removeTag</code>, and <code>$hasTag</code> are used, respectively. Each takes any number of tags as arguments.</p><!><p>Entities that have been saved inside another entity's property are loaded as &quot;sleeping references&quot;. This means their data is not actually pulled from the database/server. It will &quot;wake up&quot; when you use <code>$wake</code> on it or <code>$wakeAll</code> on the entity that contains it.</p><p>To clear the cache of referenced entities, so that the next time one is awoken, it will be pulled from the database, use the <code>$clearCache</code> method in Node.js or the <code>$refresh</code> method in the client.</p><!><p>Much like clearing the entity cache, you may need to refresh the entity's own data in Node.js. Use the <code>$refresh</code> method, just like in the client, for this.</p><!><p>To save an entity, use the <code>$save</code> method. Likewise, to delete the entity, use the <code>$delete</code> method. You can also call the <code>saveEntity</code>, <code>deleteEntity</code>, and <code>deleteEntityByID</code> methods of <code>Nymph</code>. The <code>Entity</code> class uses these methods.</p><!><p>Entities can't be checked using the <code>==</code> operator. Instead, you can use the following entity methods.</p><ul><li><code>$is</code> - Perform a less strict comparison of two entities (basically a GUID check). To return true, the entities must meet the following criteria.<ul><li>They must be entities.</li> <li>They must have equal GUIDs, or both can have no GUID.</li> <li>If they have no GUIDs, their data and tags must be equal.</li></ul></li> <li><code>$equals</code> - Perform a more strict comparison of two entities (basically a GUID + data + tags check). To return true, the entities must meet the following criteria. Unlike <code>$is</code>, this method can't be used on sleeping references.<ul><li>They must be entities.</li> <li>They must have equal GUIDs, or both can have no GUID.</li> <li>Their data and tags must be equal.</li></ul></li> <li><code>$inArray</code> - Check whether the entity is in an array. Takes two arguments, the array and a boolean <code>strict</code>. If <code>strict</code> is false or undefined, the function uses <code>$is</code> to compare, and if it's true, the function uses <code>$equals</code>.</li> <li><code>$arraySearch</code> - Search an array for the entity and return its index, or <code>-1</code> if it's not found. Takes two arguments, the array and a boolean <code>strict</code>. If <code>strict</code> is false or undefined, the function uses <code>$is</code> to compare, and if it's true, the function uses <code>$equals</code>. This method may return 0, which evaluates to false, so you should use <code>$inArray</code> if you are only checking whether the entity is in the array.</li></ul><!><p>Client side Nymph entities can use the <code>$serverCall</code> method to call methods on a server side instance of the entity. <code>$serverCall</code> expects three parameters.</p><ul><li><code>method</code> - the name of the method to call on the server side object.</li> <li><code>params</code> - an array of the parameters to pass to the method.</li> <li><code>options</code> - an object with state transfer options, &quot;pullState&quot; and &quot;pushState&quot;.</li></ul><p>If you use the <code>pushState</code> option, the state of the entity will be sent to the server, so that the function can operate on the same state the client has.</p><p>If you use the <code>pullState</code> option, just before the promise is fulfilled, the entity's data will be replaced with that of the entity on the server side after the method was run. This will cause any awoken entities in the data of your entity to be replaced with sleeping entities, so you will have to run <code>$wakeAll</code> again. If you know that the server side method will not change any of the data on the entity, you don't need <code>pullState</code>.</p><p>Note that both of these options require that a decorator (<code>acceptStateFromClient</code> and <code>sendStateToClient</code>, respectively) is added to the server side method in order to function. Without it, the server will return a <code>403 Forbidden</code> error.</p><p>You can also call server side static methods with <code>serverCallStatic</code> and static generator methods with <code>serverCallStaticIterator</code>.</p><p>In order to be called from the client side, the method must be listed in the <code>$clientEnabledMethods</code> or <code>clientEnabledStaticMethods</code> property in the Node.js class. This guards against a user submitting tailored requests to perform potentially dangerous tasks on the server side. If the method is not listed, the server will return a <code>403 Forbidden</code> error.</p><!>`,1);function A(e,i){let a=p(i,S);b(e,f(()=>a,{children:(e,i)=>{var a=k(),o=s(a);y(o,{level:1,children:(e,t)=>{u();var i=n(`Entity Class`);r(e,i)},$$slots:{default:!0}});var c=t(o,4);x(c,{lang:`ts`,code:`const entity = await MyEntity.factory();

entity.$addTag('foo', 'bar');
entity.$hasTag('foo'); // True

entity.$removeTag('foo', 'bar');
entity.$hasTag('foo'); // False`,children:(e,t)=>{var n=C();r(e,n)},$$slots:{default:!0}});var l=t(c,3);x(l,{lang:`ts`,code:`// Create some entities.
let entity = await MyEntity.factory();
entity.foo = await MyEntity.factory();
entity.foo.bar = 'Old value.';
await entity.foo.$save();
await entity.$save();

// Get a copy of the referenced entity.
let instOfFoo = await nymph.getEntity(
  { class: MyEntity },
  { type: '&', guid: entity.foo.guid },
);
// And change a value on it.
instOfFoo.bar = 'New value.';
await instOfFoo.$save();

console.log(entity.foo.bar); // Outputs 'Old value.'
// If on Node.js
entity.$clearCache();
await entity.foo.$wake();
// Else if on the client
await entity.$refresh();
await entity.foo.$wake();
// End if
console.log(entity.foo.bar); // Outputs 'New value.'`,children:(e,t)=>{var n=w();r(e,n)},$$slots:{default:!0}});var d=t(l,2);x(d,{lang:`ts`,code:`// Create an entity.
const entity = await MyEntity.factory();
entity.foo = 'Old value.';
await entity.$save();

// Get a copy of the entity.
const instOfEnt = await nymph.getEntity(
  { class: MyEntity },
  { type: '&', guid: entity.guid },
);
// And change a value on it.
instOfEnt.foo = 'New value.';
await instOfEnt.$save();

console.log(entity.foo); // Outputs 'Old value.'
await entity.$refresh();
console.log(entity.foo); // Outputs 'New value.'`,children:(e,t)=>{var n=T();r(e,n)},$$slots:{default:!0}});var f=t(d,2);x(f,{lang:`ts`,code:`const entity = await MyEntity.factory();

// Save the entity.
await entity.$save();
// or
await nymph.saveEntity(entity);
// or
await nymph.saveEntities([entity]);

// (Client only.) Save only the data that has changed.
await entity.$patch();
// or
await nymph.patchEntity(entity);
// or
await nymph.patchEntities([entity]);

// Delete the entity.
await entity.$delete();
// or
await nymph.deleteEntity(entity);
// or
await nymph.deleteEntities([entity]);`,children:(e,t)=>{var n=E();r(e,n)},$$slots:{default:!0}});var p=t(f,3);x(p,{lang:`ts`,code:`// Assuming the entity with GUID 'a4c1591d6ea91c8450d2d360' exists.
let entity = await MyEntity.factory('a4c1591d6ea91c8450d2d360');
let entity2 = await MyEntity.factory('a4c1591d6ea91c8450d2d360');

entity.$is(entity2); // True
entity.$equals(entity2); // True

entity2.someProp = 'some new value';
entity.$is(entity2); // True
entity.$equals(entity2); // False

const arr = [null, null, entity2];
entity.$arraySearch(arr); // 2
entity.$inArray(arr); // True
entity.$arraySearch(arr, true); // -1
entity.$inArray(arr, true); // false`,children:(e,t)=>{var n=D();r(e,n)},$$slots:{default:!0}});var m=t(p,8);x(m,{lang:`ts`,code:`// You can define methods like this in your client class.
class Todo extends Entity<TodoData> {
  // ...

  static async archiveAllDone(onlyOlderThanDay: boolean): Promise<void> {
    return await this.serverCallStatic('archiveAllDone', [onlyOlderThanDay]);
  }

  async $archive(): Promise<void> {
    return await this.$serverCall('$archive', [], { pullState: true });
  }

  async $someMethodWithAReturnValue(someArg: string): Promise<string> {
    return await this.$serverCall('$someMethodWithAReturnValue', [someArg], {
      // If this method relies on the client state.
      pushState: true,
      // If this method updates the state.
      pullState: true,
    });
  }
}

// You'd use them like this.
await Todo.archiveAllDone(true);

// And
const todo = await Todo.factory(someGuid);
await todo.$archive();
const myValue = await todo.$someMethodWithAReturnValue('Hello, world.');

// Or you can use $serverCall and serverCallStatic directly, but that is less
// elegant, and elegance is what we all strive for.
try {
  await todo.$serverCall('$archive', [], { pullState: true });
} catch (e) {
  alert('Error: ' + e.textStatus);
}`,children:(e,t)=>{var n=O();r(e,n)},$$slots:{default:!0}}),r(e,a)},$$slots:{default:!0}}))}var j=e(`<section><!></section> <section class="page-steps"><a class="button" style="margin: .5em;">Previous: Subscribing to Queries</a> <a class="button" style="margin: .5em;">Next: Defining Entities</a></section>`,1);function M(e,n){h(n,!1),d();var u=j();i(`1jwzn9u`,e=>{c(()=>{o.title=`Entity Class - User Guide - Nymph.js`})});var f=s(u);A(a(f),{}),g(f);var p=t(f,2),y=a(p),b=t(y,2);g(p),l((e,t)=>{v(y,`href`,e),v(b,`href`,t)},[()=>m(`user-guide/subscribing-to-queries/`),()=>m(`user-guide/defining-entities/`)]),r(e,u),_()}export{M as component};