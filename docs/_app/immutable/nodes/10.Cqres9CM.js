import{F as e,K as t,L as n,N as r,S as i,U as a,V as o,W as s,X as c,at as l,h as u,m as d,ot as f}from"../chunks/DHoFqgLN.js";import"../chunks/DSOcP94Q.js";import{i as p,n as m,t as h}from"../chunks/C_7nGMVz.js";import{t as g}from"../chunks/DuMvpDJF.js";var _=new Set([`$$slots`,`$$events`,`$$legacy`]),v=e(`<pre class="twinkleplop language-sh" data-language="sh"><code><span class="l"><span class="tok identifier">npm</span> <span class="tok identifier">install</span> <span class="tok operator">--</span><span class="tok identifier">save</span> @<span class="tok identifier">nymphjs</span><span class="tok operator">/</span><span class="tok identifier">pubsub</span></span></code></pre>`),y=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">SQLite3Driver</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/driver-sqlite3&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Nymph</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/nymph&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">PubSub</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/pubsub&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">pubSubConfig</span> <span class="tok operator">=</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok property">publishKey</span><span class="tok punctuation">:</span> <span class="tok string">&#39;shhhhh&#39;</span><span class="tok punctuation">,</span></span>
<span class="l"></span>
<span class="l">  <span class="tok comment">// For an entries/relays network:</span></span>
<span class="l">  <span class="tok property">entries</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span><span class="tok string">&#39;ws://yourpubsubserver.tld:8080/&#39;</span><span class="tok punctuation">],</span> <span class="tok comment">// This should be set to your PubSub server URL(s).</span></span>
<span class="l">  <span class="tok property">relays</span><span class="tok punctuation">:</span> <span class="tok punctuation">[],</span> <span class="tok comment">// This should be set to any additional servers that aren&#39;t published to directly.</span></span>
<span class="l"></span>
<span class="l">  <span class="tok comment">// For a Redis backed network:</span></span>
<span class="l">  <span class="tok property">redisUrl</span><span class="tok punctuation">:</span> <span class="tok string">&#39;redis://yourredisserver.tld&#39;</span><span class="tok punctuation">,</span> <span class="tok comment">// The address of your Redis server.</span></span>
<span class="l">  <span class="tok property">redisUsername</span><span class="tok punctuation">:</span> <span class="tok keyword">null</span><span class="tok punctuation">,</span> <span class="tok comment">// A username, if required, for your Redis server.</span></span>
<span class="l">  <span class="tok property">redisPassword</span><span class="tok punctuation">:</span> <span class="tok keyword">null</span><span class="tok punctuation">,</span> <span class="tok comment">// A password, if required, for your Redis server.</span></span>
<span class="l"><span class="tok punctuation">&#125;;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">nymph</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">Nymph</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;&#125;,</span></span>
<span class="l">  <span class="tok keyword">new</span> <span class="tok class_name">SQLite3Driver</span><span class="tok punctuation">(&#123;</span></span>
<span class="l">    <span class="tok property">filename</span><span class="tok punctuation">:</span> <span class="tok string">&#39;:memory:&#39;</span><span class="tok punctuation">,</span> <span class="tok comment">// Put the correct driver/config here.</span></span>
<span class="l">  <span class="tok punctuation">&#125;),</span></span>
<span class="l"><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Initialize the pubisher! This is what makes Nymph tell PubSub what has</span></span>
<span class="l"><span class="tok comment">// changed.</span></span>
<span class="l"><span class="tok identifier">PubSub</span><span class="tok punctuation">.</span><span class="tok function">initPublisher</span><span class="tok punctuation">(</span><span class="tok identifier">pubSubConfig</span><span class="tok punctuation">,</span> <span class="tok identifier">nymph</span><span class="tok punctuation">);</span></span></code></pre>`),b=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">SQLite3Driver</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/driver-sqlite3&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Nymph</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/nymph&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok identifier">createServer</span><span class="tok punctuation">,</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">PubSub</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/pubsub&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">pubSubConfig</span> <span class="tok operator">=</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok property">publishKey</span><span class="tok punctuation">:</span> <span class="tok string">&#39;shhhhh&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok function">originIsAllowed</span><span class="tok punctuation">:</span> <span class="tok punctuation">(</span><span class="tok parameter">origin</span><span class="tok punctuation">)</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok comment">// Your logic to determine allowed origins goes here.</span></span>
<span class="l">    <span class="tok keyword">return</span> <span class="tok boolean">true</span><span class="tok punctuation">;</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok property">entries</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span><span class="tok string">&#39;ws://yourpubsubserver.tld:8080/&#39;</span><span class="tok punctuation">],</span></span>
<span class="l"><span class="tok punctuation">&#125;;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">nymph</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">Nymph</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;&#125;,</span></span>
<span class="l">  <span class="tok keyword">new</span> <span class="tok class_name">SQLite3Driver</span><span class="tok punctuation">(&#123;</span></span>
<span class="l">    <span class="tok property">filename</span><span class="tok punctuation">:</span> <span class="tok string">&#39;:memory:&#39;</span><span class="tok punctuation">,</span> <span class="tok comment">// Put the correct driver/config here.</span></span>
<span class="l">  <span class="tok punctuation">&#125;),</span></span>
<span class="l"><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok comment">// Don&#39;t forget to do this; even here!</span></span>
<span class="l"><span class="tok identifier">PubSub</span><span class="tok punctuation">.</span><span class="tok function">initPublisher</span><span class="tok punctuation">(</span><span class="tok identifier">pubSubConfig</span><span class="tok punctuation">,</span> <span class="tok identifier">nymph</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">pubsub</span> <span class="tok operator">=</span> <span class="tok function">createServer</span><span class="tok punctuation">(</span><span class="tok number">8080</span><span class="tok punctuation">,</span> <span class="tok identifier">pubSubConfig</span><span class="tok punctuation">,</span> <span class="tok identifier">nymph</span><span class="tok punctuation">);</span></span></code></pre>`),x=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">import</span> <span class="tok identifier">http</span> <span class="tok keyword">from</span> <span class="tok string">&#39;node:http&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">WebSocketServer</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;ws&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">SQLite3Driver</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/driver-sqlite3&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Nymph</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/nymph&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">PubSub</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/pubsub&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">pubSubConfig</span> <span class="tok operator">=</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok property">publishKey</span><span class="tok punctuation">:</span> <span class="tok string">&#39;shhhhh&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok function">originIsAllowed</span><span class="tok punctuation">:</span> <span class="tok punctuation">(</span><span class="tok parameter">origin</span><span class="tok punctuation">)</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok comment">// Your logic to determine allowed origins goes here.</span></span>
<span class="l">    <span class="tok keyword">return</span> <span class="tok boolean">true</span><span class="tok punctuation">;</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok property">entries</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span><span class="tok string">&#39;ws://yourpubsubserver.tld:8080/&#39;</span><span class="tok punctuation">],</span></span>
<span class="l"><span class="tok punctuation">&#125;;</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Set up Nymph.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">nymph</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">Nymph</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;&#125;,</span></span>
<span class="l">  <span class="tok keyword">new</span> <span class="tok class_name">SQLite3Driver</span><span class="tok punctuation">(&#123;</span></span>
<span class="l">    <span class="tok property">filename</span><span class="tok punctuation">:</span> <span class="tok string">&#39;:memory:&#39;</span><span class="tok punctuation">,</span> <span class="tok comment">// Put the correct driver/config here.</span></span>
<span class="l">  <span class="tok punctuation">&#125;),</span></span>
<span class="l"><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok comment">// Don&#39;t forget to do this; even here!</span></span>
<span class="l"><span class="tok identifier">PubSub</span><span class="tok punctuation">.</span><span class="tok function">initPublisher</span><span class="tok punctuation">(</span><span class="tok identifier">pubSubConfig</span><span class="tok punctuation">,</span> <span class="tok identifier">nymph</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Set up the PubSub server.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">port</span> <span class="tok operator">=</span> <span class="tok number">8080</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">server</span> <span class="tok operator">=</span> <span class="tok identifier">http</span><span class="tok punctuation">.</span><span class="tok function">createServer</span><span class="tok punctuation">((</span><span class="tok parameter">_request</span><span class="tok punctuation">,</span> <span class="tok parameter">response</span><span class="tok punctuation">)</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok identifier">response</span><span class="tok punctuation">.</span><span class="tok function">writeHead</span><span class="tok punctuation">(</span><span class="tok number">404</span><span class="tok punctuation">);</span></span>
<span class="l">  <span class="tok identifier">response</span><span class="tok punctuation">.</span><span class="tok function">end</span><span class="tok punctuation">();</span></span>
<span class="l"><span class="tok punctuation">&#125;);</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">listener</span> <span class="tok operator">=</span> <span class="tok identifier">server</span><span class="tok punctuation">.</span><span class="tok function">listen</span><span class="tok punctuation">(</span><span class="tok identifier">port</span><span class="tok punctuation">,</span> <span class="tok punctuation">()</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok identifier">console</span><span class="tok punctuation">.</span><span class="tok function">log</span><span class="tok punctuation">(</span></span>
<span class="l">    <span class="tok keyword">new</span> <span class="tok class_name">Date</span><span class="tok punctuation">().</span><span class="tok function">toISOString</span><span class="tok punctuation">(),</span></span>
<span class="l">    <span class="tok template">\`Nymph-PubSub server started listening on port </span><span class="tok punctuation">$&#123;</span><span class="tok identifier">port</span><span class="tok punctuation">&#125;</span><span class="tok template">.\`</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok punctuation">);</span></span>
<span class="l"><span class="tok punctuation">&#125;);</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">wsServer</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">WebSocketServer</span><span class="tok punctuation">(&#123;</span> <span class="tok property">server</span><span class="tok punctuation">:</span> <span class="tok identifier">listener</span> <span class="tok punctuation">&#125;);</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">pubsub</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">PubSub</span><span class="tok punctuation">(</span><span class="tok identifier">pubSubConfig</span><span class="tok punctuation">,</span> <span class="tok identifier">nymph</span><span class="tok punctuation">,</span> <span class="tok identifier">wsServer</span><span class="tok punctuation">);</span></span></code></pre>`),S=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">WebSocketServer</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;ws&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">SQLite3Driver</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/driver-sqlite3&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">Nymph</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/nymph&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok punctuation">&#123;</span> <span class="tok identifier">PubSub</span> <span class="tok punctuation">&#125;</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/pubsub&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">pubSubConfig</span> <span class="tok operator">=</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok property">publishKey</span><span class="tok punctuation">:</span> <span class="tok string">&#39;shhhhh&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">  <span class="tok function">originIsAllowed</span><span class="tok punctuation">:</span> <span class="tok punctuation">(</span><span class="tok parameter">origin</span><span class="tok punctuation">)</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok comment">// Your logic to determine allowed origins goes here.</span></span>
<span class="l">    <span class="tok keyword">return</span> <span class="tok boolean">true</span><span class="tok punctuation">;</span></span>
<span class="l">  <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok property">redisUrl</span><span class="tok punctuation">:</span> <span class="tok string">&#39;redis://yourredisserver.tld&#39;</span><span class="tok punctuation">,</span></span>
<span class="l"><span class="tok punctuation">&#125;;</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Set up Nymph.</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">nymph</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">Nymph</span><span class="tok punctuation">(</span></span>
<span class="l">  <span class="tok punctuation">&#123;&#125;,</span></span>
<span class="l">  <span class="tok keyword">new</span> <span class="tok class_name">SQLite3Driver</span><span class="tok punctuation">(&#123;</span></span>
<span class="l">    <span class="tok property">filename</span><span class="tok punctuation">:</span> <span class="tok string">&#39;:memory:&#39;</span><span class="tok punctuation">,</span> <span class="tok comment">// Put the correct driver/config here.</span></span>
<span class="l">  <span class="tok punctuation">&#125;),</span></span>
<span class="l"><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok comment">// Don&#39;t forget to do this; even here!</span></span>
<span class="l"><span class="tok identifier">PubSub</span><span class="tok punctuation">.</span><span class="tok function">initPublisher</span><span class="tok punctuation">(</span><span class="tok identifier">pubSubConfig</span><span class="tok punctuation">,</span> <span class="tok identifier">nymph</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">//</span></span>
<span class="l"><span class="tok comment">// ... define your app&#39;s \`server\`, mount endpoints, etc ...</span></span>
<span class="l"><span class="tok comment">//</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">wsServer</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">WebSocketServer</span><span class="tok punctuation">(&#123;</span> <span class="tok property">noServer</span><span class="tok punctuation">:</span> <span class="tok boolean">true</span> <span class="tok punctuation">&#125;);</span></span>
<span class="l"><span class="tok keyword">const</span> <span class="tok constant">pubsub</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">PubSub</span><span class="tok punctuation">(</span><span class="tok identifier">pubSubConfig</span><span class="tok punctuation">,</span> <span class="tok identifier">nymph</span><span class="tok punctuation">,</span> <span class="tok identifier">wsServer</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok identifier">server</span><span class="tok punctuation">.</span><span class="tok function">on</span><span class="tok punctuation">(</span><span class="tok string">&#39;upgrade&#39;</span><span class="tok punctuation">,</span> <span class="tok keyword">async</span> <span class="tok punctuation">(</span><span class="tok parameter">request</span><span class="tok punctuation">,</span> <span class="tok parameter">socket</span><span class="tok punctuation">,</span> <span class="tok parameter">head</span><span class="tok punctuation">)</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok keyword">const</span> <span class="tok punctuation">&#123;</span> <span class="tok constant">pathname</span> <span class="tok punctuation">&#125;</span> <span class="tok operator">=</span> <span class="tok keyword">new</span> <span class="tok class_name">URL</span><span class="tok punctuation">(</span><span class="tok identifier">request</span><span class="tok punctuation">.</span><span class="tok identifier">url</span><span class="tok punctuation">,</span> <span class="tok string">&#39;wss://base.url&#39;</span><span class="tok punctuation">);</span></span>
<span class="l">  <span class="tok keyword">if</span> <span class="tok punctuation">(</span><span class="tok identifier">pathname</span> <span class="tok operator">===</span> <span class="tok string">&#39;/pubsub&#39;</span><span class="tok punctuation">)</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">    <span class="tok identifier">wsServer</span><span class="tok punctuation">.</span><span class="tok function">handleUpgrade</span><span class="tok punctuation">(</span><span class="tok identifier">request</span><span class="tok punctuation">,</span> <span class="tok identifier">socket</span><span class="tok punctuation">,</span> <span class="tok identifier">head</span><span class="tok punctuation">,</span> <span class="tok punctuation">(</span><span class="tok parameter">ws</span><span class="tok punctuation">)</span> <span class="tok operator">=&gt;</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok identifier">wsServer</span><span class="tok punctuation">.</span><span class="tok function">emit</span><span class="tok punctuation">(</span><span class="tok string">&#39;connection&#39;</span><span class="tok punctuation">,</span> <span class="tok identifier">ws</span><span class="tok punctuation">,</span> <span class="tok identifier">request</span><span class="tok punctuation">);</span></span>
<span class="l">    <span class="tok punctuation">&#125;);</span></span>
<span class="l">  <span class="tok punctuation">&#125;</span></span>
<span class="l"><span class="tok punctuation">&#125;);</span></span></code></pre>`),C=e(`<div align="center"><img src="https://nymph.io/images/logo.png" width="400" alt="Nymph.js"/></div><!><p>Application Data and Access Framework - https://nymph.io/</p><p>The PubSub server provides a WebSocket server that allows Nymph to publish changes and the Nymph.js Client to subscribe to those changes. You can subscribe to individual entities, entity queries, or UIDs.</p><!><!><!><!><p>Any Nymph instance will only publish changes if you initialize the PubSub publisher before Nymph is used! This step is <strong><strong>absolutely required</strong></strong> to have a working PubSub system.</p><p>Do this on your API server, your cron service, your management scripts, etc. Anywhere where you use Nymph to make changes.</p><!><p>Learn how to subscribe to queries and entities, check out the user guide:</p><p>https://nymph.io/user-guide/subscribing-to-queries/</p><!><p>Using an entries/relays network means PubSub can act on its own without any backing services, but it needs to know how your network is laid out if you have more than one PubSub server.</p><p>An &quot;entry&quot; is a PubSub server that Nymph will publish to. A &quot;relay&quot; is a PubSub server that entries will relay pubslishes to. All PubSub servers, both &quot;entries&quot; and &quot;relays&quot;, allow clients to connect and receive updates.</p><p>What this means:</p><ul><li>If you have one PubSub server, it goes into <code>entries</code> and <code>relays</code> remains empty.</li> <li>If you have up to maybe a half dozen PubSub servers, each one goes into <code>entries</code> and <code>relays</code> remains empty.</li> <li>If you have more PubSub servers, choose one to go into <code>entries</code>, and on that server, the rest go into <code>relays</code>, on all of the other servers, <code>relays</code> remains empty.</li></ul><p>This is an incredibly simple mechanism, so it's fine for services with up to a handful of PubSub servers that are always on. If you plan to scale beyond a few dozen PubSub servers or use automatic scaling though, you should use a Redis backed system.</p><!><p>You can back your PubSub server network with Redis. If you use this option, you should leave both <code>entries</code> and <code>relays</code> empty. PubSub publishers instead will use your Redis server to deliver any messages to the appropriate PubSub servers.</p><p>This has four huge advantages over an entries/relays network:</p><ul><li><p>You can cluster a PubSub server that uses Redis (like with PM2).</p><p>Clustering a PubSub server with the entries/relays model would result in only one process actually receiving publishes. All of the other processes in the cluster would be blissfully unaware of any publish that came in, and clients wouldn't receive updates. With a Redis backed system, every process subscribes on the Redis server, so they each will receive the appropriate publishes.</p></li> <li><p>You can scale this much larger than an entries/relays network.</p><p>An entries/relays setup can probably only scale to a few dozen hosts before your network traffic will start to get congested. A Redis backed setup should be able to scale to hundreds of PubSub servers.</p></li> <li><p>PubSub servers can be added and removed without affecting the network.</p><p>Since Redis backed PubSub servers only need to talk to the Redis server, they can come and go without any other PubSub server or Nymph instance needing to know about them.</p></li> <li><p>PubSub servers only listen for entities and UIDs they have subscribed.</p><p>In an entry/relay system, every server hears about every publish, regardless of what their clients are subscribed to, or if they even have any clients. As you can imagine, this causes network traffic to increase expontentially as the network grows. In a Redis backed system, PubSub servers only subscribe to an etype or UID when a client of theirs subscribes to it.</p></li></ul><p><strong><strong>Important:</strong></strong> DO NOT open your Redis server to the internet. If something has access to your Redis server, it can see all entity publishes, including user accounts. Keep your Redis server accessible only to your private network.</p><!><p>Now, on your PubSub server, you can use the createServer function to create a new PubSub server. If you want, this can be done on the same server you use as an API server, with a different port.</p><!><!><p>If you need to provide custom handling in your server (like TLS), you can use the PubSub class directly and provide it a WebSocket server instance.</p><!><!><p>You can mount PubSub to a specific path of an existing server by listening for the &quot;upgrade&quot; event. If you do this, <strong><strong>make sure to either not cluster the server or use a Redis backed network</strong></strong>, since PubSub is a stateful application.</p><!><!><p>See the <!>.</p><!><p>Copyright 2021-2026 SciActive Inc</p><p>Licensed under the Apache License, Version 2.0 (the &quot;License&quot;);
you may not use this file except in compliance with the License.
You may obtain a copy of the License at</p><p>http://www.apache.org/licenses/LICENSE-2.0</p><p>Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an &quot;AS IS&quot; BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.</p>`,1);function w(e,i){let o=d(i,_);h(e,u(()=>o,{children:(e,i)=>{var o=C(),c=t(s(o));p(c,{level:1,children:(e,t)=>{l();var i=n(`PubSub Server`);r(e,i)},$$slots:{default:!0}});var u=t(c,3);p(u,{level:2,children:(e,t)=>{l();var i=n(`Installation`);r(e,i)},$$slots:{default:!0}});var d=t(u);g(d,{lang:`sh`,code:`npm install --save @nymphjs/pubsub`,children:(e,t)=>{var n=v();r(e,n)},$$slots:{default:!0}});var h=t(d);p(h,{level:2,children:(e,t)=>{l();var i=n(`Usage`);r(e,i)},$$slots:{default:!0}});var _=t(h);p(_,{level:3,children:(e,t)=>{l();var i=n(`Init Publisher on Nymph`);r(e,i)},$$slots:{default:!0}});var w=t(_,3);g(w,{lang:`ts`,code:`import { SQLite3Driver } from '@nymphjs/driver-sqlite3';
import { Nymph } from '@nymphjs/nymph';
import { PubSub } from '@nymphjs/pubsub';

const pubSubConfig = {
  publishKey: 'shhhhh',

  // For an entries/relays network:
  entries: ['ws://yourpubsubserver.tld:8080/'], // This should be set to your PubSub server URL(s).
  relays: [], // This should be set to any additional servers that aren't published to directly.

  // For a Redis backed network:
  redisUrl: 'redis://yourredisserver.tld', // The address of your Redis server.
  redisUsername: null, // A username, if required, for your Redis server.
  redisPassword: null, // A password, if required, for your Redis server.
};

const nymph = new Nymph(
  {},
  new SQLite3Driver({
    filename: ':memory:', // Put the correct driver/config here.
  }),
);

// Initialize the pubisher! This is what makes Nymph tell PubSub what has
// changed.
PubSub.initPublisher(pubSubConfig, nymph);`,children:(e,t)=>{var n=y();r(e,n)},$$slots:{default:!0}});var T=t(w,3);p(T,{level:3,children:(e,t)=>{l();var i=n(`Entries/Relays Network`);r(e,i)},$$slots:{default:!0}});var E=t(T,6);p(E,{level:3,children:(e,t)=>{l();var i=n(`Redis Backed Network`);r(e,i)},$$slots:{default:!0}});var D=t(E,5);p(D,{level:3,children:(e,t)=>{l();var i=n(`Default Use: Plain HTTP`);r(e,i)},$$slots:{default:!0}});var O=t(D,2);g(O,{lang:`ts`,code:`import { SQLite3Driver } from '@nymphjs/driver-sqlite3';
import { Nymph } from '@nymphjs/nymph';
import createServer, { PubSub } from '@nymphjs/pubsub';

const pubSubConfig = {
  publishKey: 'shhhhh',
  originIsAllowed: (origin) => {
    // Your logic to determine allowed origins goes here.
    return true;
  },
  entries: ['ws://yourpubsubserver.tld:8080/'],
};

const nymph = new Nymph(
  {},
  new SQLite3Driver({
    filename: ':memory:', // Put the correct driver/config here.
  }),
);
// Don't forget to do this; even here!
PubSub.initPublisher(pubSubConfig, nymph);

const pubsub = createServer(8080, pubSubConfig, nymph);`,children:(e,t)=>{var n=b();r(e,n)},$$slots:{default:!0}});var k=t(O);p(k,{level:3,children:(e,t)=>{l();var i=n(`Advanced Use: HTTPS, Etc`);r(e,i)},$$slots:{default:!0}});var A=t(k,2);g(A,{lang:`ts`,code:`import http from 'node:http';
import { WebSocketServer } from 'ws';
import { SQLite3Driver } from '@nymphjs/driver-sqlite3';
import { Nymph } from '@nymphjs/nymph';
import { PubSub } from '@nymphjs/pubsub';

const pubSubConfig = {
  publishKey: 'shhhhh',
  originIsAllowed: (origin) => {
    // Your logic to determine allowed origins goes here.
    return true;
  },
  entries: ['ws://yourpubsubserver.tld:8080/'],
};

// Set up Nymph.
const nymph = new Nymph(
  {},
  new SQLite3Driver({
    filename: ':memory:', // Put the correct driver/config here.
  }),
);
// Don't forget to do this; even here!
PubSub.initPublisher(pubSubConfig, nymph);

// Set up the PubSub server.
const port = 8080;
const server = http.createServer((_request, response) => {
  response.writeHead(404);
  response.end();
});
const listener = server.listen(port, () => {
  console.log(
    new Date().toISOString(),
    \`Nymph-PubSub server started listening on port \${port}.\`,
  );
});
const wsServer = new WebSocketServer({ server: listener });

const pubsub = new PubSub(pubSubConfig, nymph, wsServer);`,children:(e,t)=>{var n=x();r(e,n)},$$slots:{default:!0}});var j=t(A);p(j,{level:3,children:(e,t)=>{l();var i=n(`Advanced Use: Existing Server`);r(e,i)},$$slots:{default:!0}});var M=t(j,2);g(M,{lang:`ts`,code:`import { WebSocketServer } from 'ws';
import { SQLite3Driver } from '@nymphjs/driver-sqlite3';
import { Nymph } from '@nymphjs/nymph';
import { PubSub } from '@nymphjs/pubsub';

const pubSubConfig = {
  publishKey: 'shhhhh',
  originIsAllowed: (origin) => {
    // Your logic to determine allowed origins goes here.
    return true;
  },
  redisUrl: 'redis://yourredisserver.tld',
};

// Set up Nymph.
const nymph = new Nymph(
  {},
  new SQLite3Driver({
    filename: ':memory:', // Put the correct driver/config here.
  }),
);
// Don't forget to do this; even here!
PubSub.initPublisher(pubSubConfig, nymph);

//
// ... define your app's \`server\`, mount endpoints, etc ...
//

const wsServer = new WebSocketServer({ noServer: true });
const pubsub = new PubSub(pubSubConfig, nymph, wsServer);

server.on('upgrade', async (request, socket, head) => {
  const { pathname } = new URL(request.url, 'wss://base.url');
  if (pathname === '/pubsub') {
    wsServer.handleUpgrade(request, socket, head, (ws) => {
      wsServer.emit('connection', ws, request);
    });
  }
});`,children:(e,t)=>{var n=S();r(e,n)},$$slots:{default:!0}});var N=t(M);p(N,{level:2,children:(e,t)=>{l();var i=n(`Options`);r(e,i)},$$slots:{default:!0}});var P=t(N),F=t(a(P));m(F,{href:`src/conf/index.ts`,children:(e,t)=>{l();var i=n(`config declaration file`);r(e,i)},$$slots:{default:!0}}),l(),f(P);var I=t(P);p(I,{level:1,children:(e,t)=>{l();var i=n(`License`);r(e,i)},$$slots:{default:!0}}),l(4),r(e,o)},$$slots:{default:!0}}))}var T=e(`<section><!></section>`);function E(e){var t=T();i(`1pw5vm`,e=>{c(()=>{o.title=`PubSub Server - Packages - Nymph.js`})}),w(a(t),{}),f(t),r(e,t)}export{E as component};