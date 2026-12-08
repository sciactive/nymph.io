import{F as e,K as t,L as n,N as r,S as i,U as a,V as o,W as s,X as c,Z as l,at as u,g as d,h as f,m as p,n as m,nt as h,ot as g,tt as _,y as v}from"../chunks/DHoFqgLN.js";import"../chunks/DSOcP94Q.js";import{i as y,n as b,r as x,t as S}from"../chunks/C_7nGMVz.js";import{t as C}from"../chunks/DuMvpDJF.js";var w=new Set([`$$slots`,`$$events`,`$$legacy`]),T=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">const</span> <span class="tok constant">baz</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">FoobarBaz</span><span class="tok punctuation">.</span><span class="tok function">factory</span><span class="tok punctuation">(</span><span class="tok identifier">guid</span><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok keyword">if</span> <span class="tok punctuation">(</span><span class="tok identifier">baz</span><span class="tok punctuation">.</span><span class="tok identifier">guid</span> <span class="tok operator">==</span> <span class="tok keyword">null</span><span class="tok punctuation">)</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok identifier">console</span><span class="tok punctuation">.</span><span class="tok function">error</span><span class="tok punctuation">(</span><span class="tok string">&quot;Can&#39;t find the Foobar Baz!&quot;</span><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok punctuation">&#125;</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Tilmeld&#39;s User class has a username factory function.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">cronUser</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">User</span><span class="tok punctuation">.</span><span class="tok function">factoryUsername</span><span class="tok punctuation">(</span><span class="tok string">&#39;cron&#39;</span><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok keyword">if</span> <span class="tok punctuation">(</span><span class="tok identifier">cronUser</span><span class="tok punctuation">.</span><span class="tok identifier">guid</span> <span class="tok operator">==</span> <span class="tok keyword">null</span><span class="tok punctuation">)</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok identifier">console</span><span class="tok punctuation">.</span><span class="tok function">error</span><span class="tok punctuation">(</span><span class="tok string">&quot;Can&#39;t find the cron user!&quot;</span><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok punctuation">&#125;</span></span></code></pre>`),ee=e(`<thead><tr><th>Option</th><th>Type</th><th>Default</th><th>Description</th></tr></thead> <tbody><tr><td>class</td><td>typeof Entity</td><td>Entity</td><td>The Entity class to query.</td></tr><tr><td>limit</td><td>number</td><td>undefined</td><td>The limit of entities to be returned. Not needed when using <code>getEntity</code>, as it always returns only one.</td></tr><tr><td>offset</td><td>number</td><td>0</td><td>The offset from the first matching entity, in order, to start retrieving.</td></tr><tr><td>reverse</td><td>boolean</td><td>false</td><td>If true, entities will be retrieved from newest to oldest/largest to smallest (with regard to <code>sort</code>).</td></tr><tr><td>sort</td><td>'cdate' | 'mdate' | string</td><td>'cdate'</td><td>How to sort the entities. Should be &quot;cdate&quot;, &quot;mdate&quot;, the name of a property, or null.</td></tr><tr><td>return</td><td>'entity' | 'object' | 'guid' | 'count'</td><td>'entity'</td><td>What to return, the entities with their data, just their data, just the GUIDs, or just a count.</td></tr><tr><td>source</td><td>string</td><td>undefined</td><td>Will be 'client' if the query came from a REST request or the PubSub server. (Mainly used in Tilmeld for access control.)</td></tr><tr><td>acRequest</td><td>TilmeldAccessRequest</td><td>ALL_LEVELS</td><td>Controls what kind of access levels the query looks for. For example, you can limit a query to only entities owned by one of the user's secondary groups. The levels can be ORed together (using <code>|</code>) to include multiple levels.</td></tr><tr><td>skipAc</td><td>boolean</td><td>false</td><td>If true, Tilmeld will not filter returned entities according to access controls. (If Tilmeld is installed.) (This is always set to false by the REST endpoint and PubSub server.)</td></tr></tbody>`,1),E=e(`<thead><tr><th>Type</th><th>Name</th><th>Description</th></tr></thead> <tbody><tr><td>&amp;</td><td>And</td><td>All clauses in the selector must match.</td></tr><tr><td>|</td><td>Or</td><td>At least one clause in the selector must match.</td></tr><tr><td>!&amp;</td><td>Not And</td><td>All clauses in the selector must not match.</td></tr><tr><td>!|</td><td>Not Or</td><td>At least one clause in the selector must not match.</td></tr></tbody>`,1),D=e(`<thead><tr><th>Name</th><th>Description</th><th>Example</th><th>Works On</th></tr></thead> <tbody><tr><td>guid</td><td>The entity's GUID is equal.</td><td><code>&#123;type: '&amp;', guid: '790229ae527f1511b3120b71'&#125;</code></td><td><code>entity.guid = '790229ae527f1511b3120b71'</code></td></tr><tr><td>tag</td><td>The entity has the tag.</td><td><code>&#123;type: '&amp;', tag: 'foobar'&#125;</code></td><td><code>entity.$addTag('foobar')</code></td></tr><tr><td>defined</td><td>The named property is not undefined (i.e. it has <strong><strong>any</strong></strong> value).</td><td><code>&#123;type: '&amp;', defined: 'foo'&#125;</code></td><td><code>entity.foo = null</code></td></tr><tr><td>truthy</td><td>The named property evaluates to true.</td><td><code>&#123;type: '&amp;', truthy: 'foo'&#125;</code></td><td><code>entity.foo = 1</code></td></tr><tr><td>equal</td><td>The named property is defined and equals the value (their JSON strings are identical).</td><td><code>&#123;type: '&amp;', equal: ['foo', 0]&#125;</code></td><td><code>entity.foo = 0</code></td></tr><tr><td>contain</td><td>The named property is an array that contains the value.</td><td><code>&#123;type: '&amp;', contain: ['foo', 'bar']&#125;</code></td><td><code>entity.foo = ['bar', 'baz']</code></td></tr><tr><td>search</td><td>The named property matches the query. See FTS docs for syntax. Case insensitive.</td><td><code>&#123;type: '&amp;', search: ['foo', 'bar']&#125;</code></td><td><code>entity.foo = 'A string with the word bar.'</code></td></tr><tr><td>match</td><td>The named property matches. Uses POSIX RegExp. Case sensitive. Must <em>not</em> be surrounded by any delimiters.</td><td><code>&#123;type: '&amp;', match: ['foo', 'bar.*z']&#125;</code></td><td><code>entity.foo = 'foobarbaz'</code></td></tr><tr><td>imatch</td><td>The named property matches. Uses POSIX RegExp. Case insensitive. Must <em>not</em> be surrounded by any delimiters.</td><td><code>&#123;type: '&amp;', imatch: ['foo', 'BaR.*Z']&#125;</code></td><td><code>entity.foo = 'foobarbaz'</code></td></tr><tr><td>like</td><td>The named property matches. Uses % for variable length wildcard and _ for single character wildcard. Case sensitive.</td><td><code>&#123;type: '&amp;', like: ['foo', 'f%bar_az']&#125;</code></td><td><code>entity.foo = 'foobarbaz'</code></td></tr><tr><td>ilike</td><td>The named property matches. Uses % for variable length wildcard and _ for single character wildcard. Case insensitive.</td><td><code>&#123;type: '&amp;', ilike: ['foo', 'F%bAr_aZ']&#125;</code></td><td><code>entity.foo = 'foobarbaz'</code></td></tr><tr><td>gt</td><td>The named property is greater than the value.</td><td><code>&#123;type: '&amp;', gt: ['foo', 5]&#125;</code></td><td><code>entity.foo = 6</code></td></tr><tr><td>gte</td><td>The named property is greater than or equal to the value.</td><td><code>&#123;type: '&amp;', gte: ['foo', 6]&#125;</code></td><td><code>entity.foo = 6</code></td></tr><tr><td>lt</td><td>The named property is less than the value.</td><td><code>&#123;type: '&amp;', lt: ['foo', 7]&#125;</code></td><td><code>entity.foo = 6</code></td></tr><tr><td>lte</td><td>The named property is less than or equal to the value.</td><td><code>&#123;type: '&amp;', lte: ['foo', 6]&#125;</code></td><td><code>entity.foo = 6</code></td></tr><tr><td>ref</td><td>The named property is the entity or contains the entity (you can give an entity or its GUID).</td><td><code>&#123;type: '&amp;', ref: ['foo', '790229ae527f1511b3120b71']&#125;</code></td><td><code>entity.foo = await Entity.factory('790229ae527f1511b3120b71')</code></td></tr><tr><td>qref</td><td>The named property is an entity that matches the query or contains an entity that matches the query.</td><td><code>&#123;type: '&amp;', qref: ['foo', [&#123;class: Entity&#125;, &#123;type: '&amp;', equal: ['name', 'Foobar']&#125;]]&#125;</code></td><td><code>entity.foo = await nymph.getEntity(&#123;class: Entity&#125;, &#123;type: '&amp;', equal: ['name', 'Foobar']&#125;)</code></td></tr><tr><td>selector</td><td>A selector. (Keep in mind, you can also use an array of these, just like any other clause.)</td><td><code>&#123;type: '&amp;', selector: &#123;type: '|', tag: ['foo', 'bar']&#125;&#125;</code></td><td><code>entity.$addTag('bar')</code></td></tr></tbody>`,1),O=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok keyword">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok identifier">gte</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span><span class="tok string">&#39;cdate&#39;</span><span class="tok punctuation">,</span> <span class="tok keyword">null</span><span class="tok punctuation">,</span> <span class="tok string">&#39;-1 day&#39;</span><span class="tok punctuation">]</span></span>
<span class="l"><span class="tok punctuation">&#125;</span></span></code></pre>`),k=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">const</span> <span class="tok constant">entity</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntity</span><span class="tok punctuation">(&#123;</span> <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">FoobarBaz</span> <span class="tok punctuation">&#125;);</span></span></code></pre>`),A=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">const</span> <span class="tok constant">entity</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntity</span><span class="tok punctuation">(&#123;</span></span>
<span class="l">  <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">FoobarBaz</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok property">reverse</span><span class="tok punctuation">:</span> <span class="tok boolean">true</span><span class="tok punctuation">,</span></span>
<span class="l"><span class="tok punctuation">&#125;);</span></span></code></pre>`),j=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">const</span> <span class="tok constant">entities</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntities</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span> <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">FoobarBaz</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">tag</span><span class="tok punctuation">:</span> <span class="tok string">&#39;baz&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">);</span></span></code></pre>`),M=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">const</span> <span class="tok constant">entities</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntities</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">FoobarBaz</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">reverse</span><span class="tok punctuation">:</span> <span class="tok boolean">true</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">limit</span><span class="tok punctuation">:</span> <span class="tok number">5</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">tag</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span><span class="tok string">&#39;bar&#39;</span><span class="tok punctuation">,</span> <span class="tok string">&#39;baz&#39;</span><span class="tok punctuation">],</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">);</span></span></code></pre>`),N=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">const</span> <span class="tok constant">entities</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntities</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">FoobarBaz</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">reverse</span><span class="tok punctuation">:</span> <span class="tok boolean">true</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">limit</span><span class="tok punctuation">:</span> <span class="tok number">5</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">sort</span><span class="tok punctuation">:</span> <span class="tok string">&#39;mdate&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">tag</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span><span class="tok string">&#39;bar&#39;</span><span class="tok punctuation">,</span> <span class="tok string">&#39;baz&#39;</span><span class="tok punctuation">],</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">);</span></span></code></pre>`),P=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">const</span> <span class="tok constant">entities</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntities</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">FoobarBaz</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">limit</span><span class="tok punctuation">:</span> <span class="tok number">5</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">offset</span><span class="tok punctuation">:</span> <span class="tok number">10</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">sort</span><span class="tok punctuation">:</span> <span class="tok string">&#39;name&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">tag</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span><span class="tok string">&#39;baz&#39;</span><span class="tok punctuation">],</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">);</span></span></code></pre>`),te=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">const</span> <span class="tok constant">entities</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntities</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span> <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">FoobarBaz</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">tag</span><span class="tok punctuation">:</span> <span class="tok string">&#39;baz&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">defined</span><span class="tok punctuation">:</span> <span class="tok string">&#39;name&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">);</span></span></code></pre>`),ne=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">const</span> <span class="tok constant">entities</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntities</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span> <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">FoobarBaz</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">tag</span><span class="tok punctuation">:</span> <span class="tok string">&#39;baz&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok string">&#39;!defined&#39;</span><span class="tok punctuation">:</span> <span class="tok string">&#39;name&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">);</span></span></code></pre>`),re=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">const</span> <span class="tok constant">entities</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntities</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span> <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">FoobarBaz</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;|&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">selector</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span></span>
<span class="l">      <span class="tok punctuation">&#123;</span></span>
<span class="l">        <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">        <span class="tok property">tag</span><span class="tok punctuation">:</span> <span class="tok string">&#39;baz&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">        <span class="tok string">&#39;!defined&#39;</span><span class="tok punctuation">:</span> <span class="tok string">&#39;name&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">      <span class="tok punctuation">&#125;,</span></span>
<span class="l">      <span class="tok punctuation">&#123;</span></span>
<span class="l">        <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">        <span class="tok property">tag</span><span class="tok punctuation">:</span> <span class="tok string">&#39;bar&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">        <span class="tok property">defined</span><span class="tok punctuation">:</span> <span class="tok string">&#39;name&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">      <span class="tok punctuation">&#125;,</span></span>
<span class="l">    <span class="tok punctuation">],</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">);</span></span></code></pre>`),ie=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">const</span> <span class="tok constant">entities</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntities</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span> <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">FoobarBaz</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">tag</span><span class="tok punctuation">:</span> <span class="tok string">&#39;baz&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;|&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">defined</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span><span class="tok string">&#39;firstName&#39;</span><span class="tok punctuation">,</span> <span class="tok string">&#39;lastName&#39;</span><span class="tok punctuation">],</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">);</span></span></code></pre>`),ae=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">const</span> <span class="tok constant">entities</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntities</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span> <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">FoobarBaz</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">tag</span><span class="tok punctuation">:</span> <span class="tok string">&#39;baz&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">gt</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span><span class="tok string">&#39;cdate&#39;</span><span class="tok punctuation">,</span> <span class="tok keyword">null</span><span class="tok punctuation">,</span> <span class="tok string">&#39;-1 day&#39;</span><span class="tok punctuation">],</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">);</span></span></code></pre>`),oe=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">const</span> <span class="tok constant">entities</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntities</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span> <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">FoobarBaz</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">tag</span><span class="tok punctuation">:</span> <span class="tok string">&#39;baz&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">defined</span><span class="tok punctuation">:</span> <span class="tok string">&#39;name&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;!|&#39;</span><span class="tok punctuation">,</span> <span class="tok comment">// at least one must be false</span></span>
<span class="l">    <span class="tok property">gte</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span><span class="tok string">&#39;age&#39;</span><span class="tok punctuation">,</span> <span class="tok number">22</span><span class="tok punctuation">],</span></span>
<span class="l">    <span class="tok property">gt</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span><span class="tok string">&#39;pay&#39;</span><span class="tok punctuation">,</span> <span class="tok number">8</span><span class="tok punctuation">],</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">);</span></span></code></pre>`),F=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">const</span> <span class="tok constant">entities</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntities</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span> <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">FoobarBaz</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">tag</span><span class="tok punctuation">:</span> <span class="tok string">&#39;baz&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;|&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">equal</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span></span>
<span class="l">      <span class="tok punctuation">[</span><span class="tok string">&#39;firstName&#39;</span><span class="tok punctuation">,</span> <span class="tok string">&#39;Clark&#39;</span><span class="tok punctuation">],</span></span>
<span class="l">      <span class="tok punctuation">[</span><span class="tok string">&#39;firstName&#39;</span><span class="tok punctuation">,</span> <span class="tok string">&#39;James&#39;</span><span class="tok punctuation">],</span></span>
<span class="l">    <span class="tok punctuation">],</span></span>
<span class="l">    <span class="tok property">match</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span></span>
<span class="l">      <span class="tok punctuation">[</span><span class="tok string">&#39;firstName&#39;</span><span class="tok punctuation">,</span> <span class="tok string">&#39;^Chris(topher)?$&#39;</span><span class="tok punctuation">],</span></span>
<span class="l">      <span class="tok punctuation">[</span><span class="tok string">&#39;firstName&#39;</span><span class="tok punctuation">,</span> <span class="tok string">&#39;^Ja(ke|cob)$&#39;</span><span class="tok punctuation">],</span></span>
<span class="l">    <span class="tok punctuation">],</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">);</span></span></code></pre>`),se=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">const</span> <span class="tok constant">entities</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntities</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span> <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">FoobarBaz</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;&amp;&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">tag</span><span class="tok punctuation">:</span> <span class="tok string">&#39;baz&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">qref</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span></span>
<span class="l">      <span class="tok string">&#39;user&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">      <span class="tok punctuation">[</span></span>
<span class="l">        <span class="tok punctuation">&#123;</span> <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">User</span> <span class="tok punctuation">&#125;,</span></span>
<span class="l">        <span class="tok punctuation">&#123;</span></span>
<span class="l">          <span class="tok property">type</span><span class="tok punctuation">:</span> <span class="tok string">&#39;|&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">          <span class="tok property">like</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span></span>
<span class="l">            <span class="tok punctuation">[</span><span class="tok string">&#39;name&#39;</span><span class="tok punctuation">,</span> <span class="tok string">&#39;John %&#39;</span><span class="tok punctuation">],</span></span>
<span class="l">            <span class="tok punctuation">[</span><span class="tok string">&#39;name&#39;</span><span class="tok punctuation">,</span> <span class="tok string">&#39;James %&#39;</span><span class="tok punctuation">],</span></span>
<span class="l">          <span class="tok punctuation">],</span></span>
<span class="l">        <span class="tok punctuation">&#125;,</span></span>
<span class="l">      <span class="tok punctuation">],</span></span>
<span class="l">    <span class="tok punctuation">],</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l"><span class="tok punctuation">);</span></span></code></pre>`),I=e(`<!><p>The real power of Nymph is the entity querying system.</p><!><p>The <code>Entity</code> class' factory method can take a GUID as an argument. You can provide other factory functions that can take things as well. For example, the <code>User</code> class in Tilmeld has a <code>factoryUsername</code> method that takes a username. The method will return a new entity if the queried entity is not found. You can determine if it was found by checking that its GUID is not null.</p><!><!><p>The powerful way of querying entities is using Nymph's <code>getEntities</code> and <code>getEntity</code> methods with NymphQL, Nymph's programmatic query language.</p><!><p>The first argument is an <code>Options</code> object.</p><!><!><p>Every argument following the <code>Options</code> is a <code>Selector</code> object. They contain a type and clauses. An entity must match each selector to be returned.</p><!><p>There are four selector types, and they are defined on the <code>type</code> property.</p><!><!><p>The other properties of the <code>Selector</code> are clauses. Clauses use the form <code>name: value</code>, or <code>name: [value1, value2, ...]</code>. They can be negated by prepending a bang (!) to the name, like <code>'!name': value</code>. A clause that has multiple values is considered as multiple clauses in terms of matching for &quot;or&quot; selectors.</p><!><p>The clauses &quot;equal&quot;, &quot;contain&quot;, &quot;gt&quot;, &quot;gte&quot;, &quot;lt&quot;, and &quot;lte&quot; can also accept a third element. If value is null and the third element is a string, the third element will be used with <!> to set the value to a relative timestamp. For example, the following selector will look for all entities that were created in the last day.</p><!><!><p>So putting it all together, you can specify the options and selectors to find the exact entities you want.</p><p>Get the first FoobarBaz entity.</p><!><p>Get the latest FoobarBaz entity.</p><!><p>Get all baz tagged entities, using the FoobarBaz class.</p><!><p>Get the five last created bar and baz tagged entities.</p><!><p>Get the five last modified bar and baz tagged entities.</p><!><p>Get the third page of sorted by name, baz tagged entities (if pages are 5 entities long).</p><!><p>Get baz tagged entities with names.</p><!><p>Get baz tagged entities without names.</p><!><p>Get baz tagged entities without names or bar tagged entities with names.</p><!><p>Get baz tagged entities with either first names or last names.</p><!><p>Get baz tagged entities created in the last day.</p><!><p>Get baz tagged entities with names, who either make only up to 8 dollars pay or are under 22.</p><!><p>Get baz tagged entities named Clark, James, Chris, Christopher, Jake, or Jacob.</p><!><p>Get baz tagged entities that belong to any user named &quot;John&quot; or &quot;James&quot;.</p><!>`,1);function L(e,i){let o=p(i,w);S(e,f(()=>o,{children:(e,i)=>{var o=I(),c=s(o);y(c,{level:1,children:(e,t)=>{u();var i=n(`Entity Querying`);r(e,i)},$$slots:{default:!0}});var l=t(c,2);y(l,{level:2,children:(e,t)=>{u();var i=n(`Factory Method`);r(e,i)},$$slots:{default:!0}});var d=t(l,2);C(d,{lang:`ts`,code:`const baz = await FoobarBaz.factory(guid);
if (baz.guid == null) {
  console.error("Can't find the Foobar Baz!");
}

// Tilmeld's User class has a username factory function.
const cronUser = await User.factoryUsername('cron');
if (cronUser.guid == null) {
  console.error("Can't find the cron user!");
}`,children:(e,t)=>{var n=T();r(e,n)},$$slots:{default:!0}});var f=t(d);y(f,{level:2,children:(e,t)=>{u();var i=n(`NymphQL`);r(e,i)},$$slots:{default:!0}});var p=t(f,2);y(p,{level:3,children:(e,t)=>{u();var i=n(`Options`);r(e,i)},$$slots:{default:!0}});var m=t(p,2);x(m,{children:(e,t)=>{var n=ee();u(2),r(e,n)},$$slots:{default:!0}});var h=t(m);y(h,{level:3,children:(e,t)=>{u();var i=n(`Selectors`);r(e,i)},$$slots:{default:!0}});var _=t(h,2);y(_,{level:4,children:(e,t)=>{u();var i=n(`Types`);r(e,i)},$$slots:{default:!0}});var v=t(_,2);x(v,{children:(e,t)=>{var n=E();u(2),r(e,n)},$$slots:{default:!0}});var S=t(v);y(S,{level:4,children:(e,t)=>{u();var i=n(`Clauses`);r(e,i)},$$slots:{default:!0}});var w=t(S,2);x(w,{children:(e,t)=>{var n=D();u(2),r(e,n)},$$slots:{default:!0}});var L=t(w),R=t(a(L));b(R,{href:`https://locutus.io/php/datetime/strtotime/`,children:(e,t)=>{u();var i=n(`Locutus' strtotime function`);r(e,i)},$$slots:{default:!0}}),u(),g(L);var z=t(L);C(z,{lang:`ts`,code:`{
  type: '&',
  gte: ['cdate', null, '-1 day']
}`,children:(e,t)=>{var n=O();r(e,n)},$$slots:{default:!0}});var B=t(z);y(B,{level:3,children:(e,t)=>{u();var i=n(`Examples`);r(e,i)},$$slots:{default:!0}});var V=t(B,3);C(V,{lang:`ts`,code:`const entity = await nymph.getEntity({ class: FoobarBaz });`,children:(e,t)=>{var n=k();r(e,n)},$$slots:{default:!0}});var H=t(V,2);C(H,{lang:`ts`,code:`const entity = await nymph.getEntity({
  class: FoobarBaz,
  reverse: true,
});`,children:(e,t)=>{var n=A();r(e,n)},$$slots:{default:!0}});var U=t(H,2);C(U,{lang:`ts`,code:`const entities = await nymph.getEntities(
  { class: FoobarBaz },
  {
    type: '&',
    tag: 'baz',
  },
);`,children:(e,t)=>{var n=j();r(e,n)},$$slots:{default:!0}});var W=t(U,2);C(W,{lang:`ts`,code:`const entities = await nymph.getEntities(
  {
    class: FoobarBaz,
    reverse: true,
    limit: 5,
  },
  {
    type: '&',
    tag: ['bar', 'baz'],
  },
);`,children:(e,t)=>{var n=M();r(e,n)},$$slots:{default:!0}});var G=t(W,2);C(G,{lang:`ts`,code:`const entities = await nymph.getEntities(
  {
    class: FoobarBaz,
    reverse: true,
    limit: 5,
    sort: 'mdate',
  },
  {
    type: '&',
    tag: ['bar', 'baz'],
  },
);`,children:(e,t)=>{var n=N();r(e,n)},$$slots:{default:!0}});var K=t(G,2);C(K,{lang:`ts`,code:`const entities = await nymph.getEntities(
  {
    class: FoobarBaz,
    limit: 5,
    offset: 10,
    sort: 'name',
  },
  {
    type: '&',
    tag: ['baz'],
  },
);`,children:(e,t)=>{var n=P();r(e,n)},$$slots:{default:!0}});var q=t(K,2);C(q,{lang:`ts`,code:`const entities = await nymph.getEntities(
  { class: FoobarBaz },
  {
    type: '&',
    tag: 'baz',
    defined: 'name',
  },
);`,children:(e,t)=>{var n=te();r(e,n)},$$slots:{default:!0}});var J=t(q,2);C(J,{lang:`ts`,code:`const entities = await nymph.getEntities(
  { class: FoobarBaz },
  {
    type: '&',
    tag: 'baz',
    '!defined': 'name',
  },
);`,children:(e,t)=>{var n=ne();r(e,n)},$$slots:{default:!0}});var Y=t(J,2);C(Y,{lang:`ts`,code:`const entities = await nymph.getEntities(
  { class: FoobarBaz },
  {
    type: '|',
    selector: [
      {
        type: '&',
        tag: 'baz',
        '!defined': 'name',
      },
      {
        type: '&',
        tag: 'bar',
        defined: 'name',
      },
    ],
  },
);`,children:(e,t)=>{var n=re();r(e,n)},$$slots:{default:!0}});var X=t(Y,2);C(X,{lang:`ts`,code:`const entities = await nymph.getEntities(
  { class: FoobarBaz },
  {
    type: '&',
    tag: 'baz',
  },
  {
    type: '|',
    defined: ['firstName', 'lastName'],
  },
);`,children:(e,t)=>{var n=ie();r(e,n)},$$slots:{default:!0}});var Z=t(X,2);C(Z,{lang:`ts`,code:`const entities = await nymph.getEntities(
  { class: FoobarBaz },
  {
    type: '&',
    tag: 'baz',
    gt: ['cdate', null, '-1 day'],
  },
);`,children:(e,t)=>{var n=ae();r(e,n)},$$slots:{default:!0}});var Q=t(Z,2);C(Q,{lang:`ts`,code:`const entities = await nymph.getEntities(
  { class: FoobarBaz },
  {
    type: '&',
    tag: 'baz',
    defined: 'name',
  },
  {
    type: '!|', // at least one must be false
    gte: ['age', 22],
    gt: ['pay', 8],
  },
);`,children:(e,t)=>{var n=oe();r(e,n)},$$slots:{default:!0}});var $=t(Q,2);C($,{lang:`ts`,code:`const entities = await nymph.getEntities(
  { class: FoobarBaz },
  {
    type: '&',
    tag: 'baz',
  },
  {
    type: '|',
    equal: [
      ['firstName', 'Clark'],
      ['firstName', 'James'],
    ],
    match: [
      ['firstName', '^Chris(topher)?$'],
      ['firstName', '^Ja(ke|cob)$'],
    ],
  },
);`,children:(e,t)=>{var n=F();r(e,n)},$$slots:{default:!0}});var ce=t($,2);C(ce,{lang:`ts`,code:`const entities = await nymph.getEntities(
  { class: FoobarBaz },
  {
    type: '&',
    tag: 'baz',
    qref: [
      'user',
      [
        { class: User },
        {
          type: '|',
          like: [
            ['name', 'John %'],
            ['name', 'James %'],
          ],
        },
      ],
    ],
  },
);`,children:(e,t)=>{var n=se();r(e,n)},$$slots:{default:!0}}),r(e,o)},$$slots:{default:!0}}))}var R=e(`<section><!></section> <section class="page-steps"><a class="button" style="margin: .5em;">Previous: Creating Entities</a> <a class="button" style="margin: .5em;">Next: Subscribing to Queries</a></section>`,1);function z(e,n){h(n,!1),d();var u=R();i(`1ab5vvc`,e=>{c(()=>{o.title=`Entity Querying - User Guide - Nymph.js`})});var f=s(u);L(a(f),{}),g(f);var p=t(f,2),y=a(p),b=t(y,2);g(p),l((e,t)=>{v(y,`href`,e),v(b,`href`,t)},[()=>m(`user-guide/creating-entities/`),()=>m(`user-guide/subscribing-to-queries/`)]),r(e,u),_()}export{z as component};