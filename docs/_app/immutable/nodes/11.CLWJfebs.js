import{F as e,K as t,L as n,N as r,S as i,U as a,V as o,W as s,X as c,at as l,h as u,m as d,ot as f}from"../chunks/DHoFqgLN.js";import"../chunks/DSOcP94Q.js";import{i as p,t as m}from"../chunks/C_7nGMVz.js";import{t as h}from"../chunks/DuMvpDJF.js";var g=new Set([`$$slots`,`$$events`,`$$legacy`]),_=e(`<pre class="twinkleplop language-sh" data-language="sh"><code><span class="l"><span class="tok identifier">npm</span> <span class="tok identifier">install</span> <span class="tok operator">--</span><span class="tok identifier">save</span> @<span class="tok identifier">nymphjs</span><span class="tok operator">/</span><span class="tok identifier">query</span><span class="tok operator">-</span><span class="tok identifier">parser</span></span></code></pre>`),v=e(`<pre class="twinkleplop"><code><span class="l">Either enabled is truthy and abilities contains &quot;subscriber&quot;, or abilities contains &quot;lifelong-subscriber&quot;.</span>
<span class="l"></span>
<span class="l">(| ([enabled] abilities&lt;&quot;subscriber&quot;&gt;) abilities&lt;&quot;lifeline-subscriber&quot;&gt;)</span>
<span class="l"></span>
<span class="l"></span>
<span class="l">Published is not truthy and cdate is not greater than 6 months ago.</span>
<span class="l"></span>
<span class="l">(! [published] cdate&gt;&quot;6 months ago&quot;)</span></code></pre>`),y=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok keyword">import</span> <span class="tok identifier">queryParser</span> <span class="tok keyword">from</span> <span class="tok string">&#39;@nymphjs/query-parser&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok identifier">BlogPost</span> <span class="tok keyword">from</span> <span class="tok string">&#39;./BlogPost&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"><span class="tok keyword">import</span> <span class="tok identifier">Category</span> <span class="tok keyword">from</span> <span class="tok string">&#39;./Category&#39;</span><span class="tok punctuation">;</span></span>
<span class="l"></span>
<span class="l"><span class="tok keyword">async</span> <span class="tok keyword">function</span> <span class="tok function">doQuery</span><span class="tok punctuation">()</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">  <span class="tok keyword">const</span> <span class="tok punctuation">[</span><span class="tok constant">options</span><span class="tok punctuation">,</span> <span class="tok operator">...</span><span class="tok constant">selectors</span><span class="tok punctuation">]</span> <span class="tok operator">=</span> <span class="tok function">queryParser</span><span class="tok punctuation">(&#123;</span></span>
<span class="l">    <span class="tok property">query</span><span class="tok punctuation">:</span></span>
<span class="l">      <span class="tok string">&#39;limit:4 sort:mdate foobar (| [archived] mdate&lt;&quot;2 weeks ago&quot;) category&lt;&#123;Cat Tech&#125;&gt;&#39;</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">entityClass</span><span class="tok punctuation">:</span> <span class="tok identifier">BlogPost</span><span class="tok punctuation">,</span></span>
<span class="l">    <span class="tok property">defaultFields</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span><span class="tok string">&#39;title&#39;</span><span class="tok punctuation">,</span> <span class="tok string">&#39;body&#39;</span><span class="tok punctuation">],</span></span>
<span class="l">    <span class="tok property">qrefMap</span><span class="tok punctuation">:</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">      <span class="tok property">Cat</span><span class="tok punctuation">:</span> <span class="tok punctuation">&#123;</span></span>
<span class="l">        <span class="tok property">class</span><span class="tok punctuation">:</span> <span class="tok identifier">Category</span><span class="tok punctuation">,</span></span>
<span class="l">        <span class="tok property">defaultFields</span><span class="tok punctuation">:</span> <span class="tok punctuation">[</span><span class="tok string">&#39;name&#39;</span><span class="tok punctuation">],</span></span>
<span class="l">      <span class="tok punctuation">&#125;,</span></span>
<span class="l">    <span class="tok punctuation">&#125;,</span></span>
<span class="l">  <span class="tok punctuation">&#125;);</span></span>
<span class="l">  <span class="tok comment">/*</span></span>
<span class="l"><span class="tok comment">  Options will be</span></span>
<span class="l"><span class="tok comment">    &#123;</span></span>
<span class="l"><span class="tok comment">      class: BlogPost,</span></span>
<span class="l"><span class="tok comment">      limit: 4,</span></span>
<span class="l"><span class="tok comment">      sort: &#39;mdate&#39;</span></span>
<span class="l"><span class="tok comment">    &#125;</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">  And selectors will be (equivalent to)</span></span>
<span class="l"><span class="tok comment">    [</span></span>
<span class="l"><span class="tok comment">      &#123;</span></span>
<span class="l"><span class="tok comment">        type: &quot;|&quot;,</span></span>
<span class="l"><span class="tok comment">        truthy: [</span></span>
<span class="l"><span class="tok comment">          &quot;archived&quot;</span></span>
<span class="l"><span class="tok comment">        ],</span></span>
<span class="l"><span class="tok comment">        lt: [</span></span>
<span class="l"><span class="tok comment">          [&quot;mdate&quot;, null, &quot;2 weeks ago&quot;]</span></span>
<span class="l"><span class="tok comment">        ]</span></span>
<span class="l"><span class="tok comment">      &#125;,</span></span>
<span class="l"><span class="tok comment">      &#123;</span></span>
<span class="l"><span class="tok comment">        type: &quot;&amp;&quot;,</span></span>
<span class="l"><span class="tok comment">        qref: [</span></span>
<span class="l"><span class="tok comment">          &quot;category&quot;,</span></span>
<span class="l"><span class="tok comment">          [</span></span>
<span class="l"><span class="tok comment">            &#123;</span></span>
<span class="l"><span class="tok comment">              class: Category</span></span>
<span class="l"><span class="tok comment">            &#125;,</span></span>
<span class="l"><span class="tok comment">            &#123;</span></span>
<span class="l"><span class="tok comment">              type: &quot;|&quot;,</span></span>
<span class="l"><span class="tok comment">              ilike: [&quot;name&quot;, &quot;%Tech%&quot;]</span></span>
<span class="l"><span class="tok comment">            &#125;</span></span>
<span class="l"><span class="tok comment">          ]</span></span>
<span class="l"><span class="tok comment">        ]</span></span>
<span class="l"><span class="tok comment">      &#125;,</span></span>
<span class="l"><span class="tok comment">      &#123;</span></span>
<span class="l"><span class="tok comment">        type: &quot;|&quot;,</span></span>
<span class="l"><span class="tok comment">        ilike: [</span></span>
<span class="l"><span class="tok comment">          [&quot;title&quot;, &quot;%foobar%&quot;],</span></span>
<span class="l"><span class="tok comment">          [&quot;body&quot;, &quot;%foobar%&quot;]</span></span>
<span class="l"><span class="tok comment">        ]</span></span>
<span class="l"><span class="tok comment">      &#125;</span></span>
<span class="l"><span class="tok comment">    ]</span></span>
<span class="l"><span class="tok comment">  */</span></span>
<span class="l">  <span class="tok keyword">const</span> <span class="tok constant">entities</span> <span class="tok operator">=</span> <span class="tok keyword">await</span> <span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">getEntities</span><span class="tok punctuation">(</span><span class="tok identifier">options</span><span class="tok punctuation">,</span> <span class="tok operator">...</span><span class="tok identifier">selectors</span><span class="tok punctuation">);</span></span>
<span class="l"><span class="tok punctuation">&#125;</span></span></code></pre>`),b=e(`<div align="center"><img src="https://nymph.io/images/logo.png" width="400" height="400" alt="Nymph.js"/></div><!><p>Application Data and Access Framework - https://nymph.io/</p><p>The Query Parser is a utility for creating complex NymphQL queries from a simple text input. Essentially, it turns a string into a NymphQL query.</p><!><!><!><!><p>You can set limit, offset, sort, and reverse like this.</p><ul><li><code>limit:number</code></li> <li><code>offset:number</code></li> <li><code>sort:string</code>, <code>sort:-</code></li> <li><code>reverse:true</code>, <code>reverse:false</code>, <code>reverse:1</code>, or <code>reverse:0</code></li></ul><p>These must appear in the top level of the query (outside of any parentheses).</p><p>Using a dash for sort means the results will not be sorted in any particular order. You can also use &quot;cdate&quot; for created date and &quot;mdate&quot; for modified date.</p><!><p>These are the available clauses, and their syntax. A minus (-) before the clause negates the clause.</p><!><p>Check for string or JSON representation equality.</p><ul><li><code>name=string</code> or <code>-name=string</code></li> <li><code>name=&quot;string value&quot;</code> or <code>-name=&quot;string value&quot;</code><ul><li>(Use this if you have a space in your string, or if your string could be interpreted as valid JSON. Escape double quotes with a leading backslash.)</li></ul></li> <li><code>name=JSON</code> or <code>-name=JSON</code><ul><li>(Match a JSON encoded value (like <code>true</code>, <code>1</code>, <code>[1,2,3]</code>, or <code>&#123;&quot;prop&quot;:&quot;val&quot;&#125;</code>).)</li></ul></li></ul><!><p>Check for entity GUID.</p><ul><li><code>&#123;guid&#125;</code> or <code>-&#123;guid&#125;</code></li></ul><!><p>Check for a tag.</p><ul><li><code>&lt;name&gt;</code> or <code>-&lt;name&gt;</code></li></ul><!><p>Check for truthiness.</p><ul><li><code>[name]</code> or <code>-[name]</code></li></ul><!><p>Check for a reference to another entity.</p><ul><li><code>name&lt;&#123;guid&#125;&gt;</code> or <code>-name&lt;&#123;guid&#125;&gt;</code></li></ul><!><p>Check for a reference to another entity using a query.</p><ul><li><code>name&lt;&#123;refclassname inner query&#125;&gt;</code> or <code>-name&lt;&#123;refclassname inner query&#125;&gt;</code><ul><li>(Escape curly brackets with a leading backslash.)</li> <li>(Requires a map of refclassname to their actual class and default fields.)</li></ul></li></ul><!><p>Check if the array at the named property contains a value.</p><ul><li><code>name&lt;value&gt;</code> or <code>-name&lt;value&gt;</code><ul><li>(Escape angle brackets with a leading backslash. If your value could be interpreted as valid JSON, encode it as a JSON string and use the JSON syntax instead.)</li></ul></li> <li><code>name&lt;JSON&gt;</code> or <code>-name&lt;JSON&gt;</code><ul><li>(Search for a JSON encoded value (like <code>true</code>, <code>1</code>, <code>[1,2,3]</code>, or <code>&#123;&quot;prop&quot;:&quot;val&quot;&#125;</code>).)</li></ul></li></ul><!><p>Check for full-text search query match. Use single quotes to find sequential terms and double quotes to find exact terms. Use &quot;or&quot; as the or operator. Use &quot;-&quot; before a term as the negation operator. Stop words and punctuation are stripped. Case insensitive.</p><ul><li><code>name(query)</code> or <code>-name(query)</code></li> <li><code>name:query</code> or <code>name:'sequence query'</code> or <code>name:&quot;exact query&quot;</code> or <code>-name:query</code> or <code>-name:'sequence query'</code> or <code>-name:&quot;exact query&quot;</code><ul><li>(The &quot;limit&quot;, &quot;offset&quot;, &quot;sort&quot;, and &quot;reverse&quot; properties cannot be used with the colon syntax.)</li></ul></li></ul><!><p>Check for POSIX regex match.</p><ul><li><code>name~/pattern/</code> or <code>-name~/pattern/</code></li></ul><!><p>Check for case insensitive POSIX regex match.</p><ul><li><code>name~/pattern/i</code> or <code>-name~/pattern/i</code></li></ul><!><p>Check for pattern match where _ is single char wildcard and % is any length wildcard.</p><ul><li><code>name~pattern</code> or <code>-name~pattern</code></li> <li><code>name~&quot;pattern&quot;</code> or <code>-name~&quot;pattern&quot;</code><ul><li>(Use this if you have a space in your pattern.)</li></ul></li></ul><!><p>Check for case insensitive pattern match where _ is single char wildcard and % is any length wildcard.</p><ul><li><code>name~&quot;pattern&quot;i</code> or <code>-name~&quot;pattern&quot;i</code></li></ul><!><p>Check a prop's value is greater than a given value.</p><ul><li><code>name&gt;number</code> or <code>-name&gt;number</code></li> <li><code>name&gt;relative</code> or <code>-name&gt;relative</code><ul><li>(A single relative time value like <code>now</code> or <code>yesterday</code>.)</li></ul></li> <li><code>name&gt;&quot;relative time value&quot;</code> or <code>-name&gt;&quot;relative time value&quot;</code><ul><li>(Use this for a time value with a space like <code>&quot;two days from now&quot;</code>, <code>&quot;last thursday&quot;</code>, <code>&quot;+4 weeks&quot;</code>, or <code>&quot;5 minutes ago&quot;</code>.)</li></ul></li></ul><!><p>Check a prop's value is greater than or equal to a given value.</p><ul><li><code>name&gt;=number</code> or <code>-name&gt;=number</code></li> <li><code>name&gt;=relative</code> or <code>-name&gt;=relative</code><ul><li>(A single relative time value like <code>now</code> or <code>yesterday</code>.)</li></ul></li> <li><code>name&gt;=&quot;relative time value&quot;</code> or <code>-name&gt;=&quot;relative time value&quot;</code><ul><li>(Use this for a time value with a space like <code>&quot;two days from now&quot;</code>, <code>&quot;last thursday&quot;</code>, <code>&quot;+4 weeks&quot;</code>, or <code>&quot;5 minutes ago&quot;</code>.)</li></ul></li></ul><!><p>Check a prop's value is less than a given value.</p><ul><li><code>name&lt;number</code> or <code>-name&lt;number</code></li> <li><code>name&lt;relative</code> or <code>-name&lt;relative</code><ul><li>(A single relative time value like <code>now</code> or <code>yesterday</code>.)</li></ul></li> <li><code>name&lt;&quot;relative time value&quot;</code> or <code>-name&lt;&quot;relative time value&quot;</code><ul><li>(Use this for a time value with a space like <code>&quot;two days from now&quot;</code>, <code>&quot;last thursday&quot;</code>, <code>&quot;+4 weeks&quot;</code>, or <code>&quot;5 minutes ago&quot;</code>.)</li></ul></li></ul><!><p>Check a prop's value is less than or equal to a given value.</p><ul><li><code>name&lt;=number</code> or <code>-name&lt;=number</code></li> <li><code>name&lt;=relative</code> or <code>-name&lt;=relative</code><ul><li>(A single relative time value like <code>now</code> or <code>yesterday</code>.)</li></ul></li> <li><code>name&lt;=&quot;relative time value&quot;</code> or <code>-name&lt;=&quot;relative time value&quot;</code><ul><li>(Use this for a time value with a space like <code>&quot;two days from now&quot;</code>, <code>&quot;last thursday&quot;</code>, <code>&quot;+4 weeks&quot;</code>, or <code>&quot;5 minutes ago&quot;</code>.)</li></ul></li></ul><!><p>You can specify nested selectors with different types using pairs of parentheses. The first character (or two) inside the parentheses can be a type: &quot;&amp;&quot;, &quot;!&amp;&quot;, &quot;|&quot;, &quot;!|&quot;, or &quot;!&quot; (the same as &quot;!&amp;&quot;).</p><p>Here are some examples of nested selectors.</p><!><!><p>The query parser will turn a string into an Options and Selectors array for the Nymph Client. It has a syntax that allows for <em>most</em> features of a Nymph query to be expressed in a text input.</p><!><!><p>Anything contained in the query (including in selector parentheses) that doesn't match any of the options or clause syntaxes listed above (bare query parts) will be added (at the appropriate nesting level) to a selector with an <code>&quot;|&quot;</code> type in an <code>ilike</code> clause surrounded by &quot;%&quot; characters for each field passed in to the <code>defaultFields</code> argument.</p><!><p>You can also supply a function in the option <code>bareHandler</code> that will handle bare query parts instead of the &quot;Default Fields&quot; behavior described above. It will receive three arguments, the query parts, the entity class, and the default fields entry for that class. It should return a partial selector that will replace or extend the <code>&quot;|&quot;</code> selector.</p><!><p>Copyright 2021-2026 SciActive Inc</p><p>Licensed under the Apache License, Version 2.0 (the &quot;License&quot;);
you may not use this file except in compliance with the License.
You may obtain a copy of the License at</p><p>http://www.apache.org/licenses/LICENSE-2.0</p><p>Unless required by applicable law or agreed to in writing, software
distributed under the License is distributed on an &quot;AS IS&quot; BASIS,
WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
See the License for the specific language governing permissions and
limitations under the License.</p>`,1);function x(e,i){let a=d(i,g);m(e,u(()=>a,{children:(e,i)=>{var a=b(),o=t(s(a));p(o,{level:1,children:(e,t)=>{l();var i=n(`Query Parser`);r(e,i)},$$slots:{default:!0}});var c=t(o,3);p(c,{level:2,children:(e,t)=>{l();var i=n(`Installation`);r(e,i)},$$slots:{default:!0}});var u=t(c);h(u,{lang:`sh`,code:`npm install --save @nymphjs/query-parser`,children:(e,t)=>{var n=_();r(e,n)},$$slots:{default:!0}});var d=t(u);p(d,{level:2,children:(e,t)=>{l();var i=n(`Syntax`);r(e,i)},$$slots:{default:!0}});var f=t(d);p(f,{level:3,children:(e,t)=>{l();var i=n(`Options`);r(e,i)},$$slots:{default:!0}});var m=t(f,5);p(m,{level:3,children:(e,t)=>{l();var i=n(`Clauses`);r(e,i)},$$slots:{default:!0}});var g=t(m,2);p(g,{level:4,children:(e,t)=>{l();var i=n(`Equality`);r(e,i)},$$slots:{default:!0}});var x=t(g,3);p(x,{level:4,children:(e,t)=>{l();var i=n(`GUIDs`);r(e,i)},$$slots:{default:!0}});var S=t(x,3);p(S,{level:4,children:(e,t)=>{l();var i=n(`Tags`);r(e,i)},$$slots:{default:!0}});var C=t(S,3);p(C,{level:4,children:(e,t)=>{l();var i=n(`Truthiness`);r(e,i)},$$slots:{default:!0}});var w=t(C,3);p(w,{level:4,children:(e,t)=>{l();var i=n(`Entity References`);r(e,i)},$$slots:{default:!0}});var T=t(w,3);p(T,{level:4,children:(e,t)=>{l();var i=n(`Query References`);r(e,i)},$$slots:{default:!0}});var E=t(T,3);p(E,{level:4,children:(e,t)=>{l();var i=n(`Array Contains`);r(e,i)},$$slots:{default:!0}});var D=t(E,3);p(D,{level:4,children:(e,t)=>{l();var i=n(`Full Text Search`);r(e,i)},$$slots:{default:!0}});var O=t(D,3);p(O,{level:4,children:(e,t)=>{l();var i=n(`Regular Expressions`);r(e,i)},$$slots:{default:!0}});var k=t(O,3);p(k,{level:4,children:(e,t)=>{l();var i=n(`Case Insensitive Regular Expressions`);r(e,i)},$$slots:{default:!0}});var A=t(k,3);p(A,{level:4,children:(e,t)=>{l();var i=n(`Wildcard Patterns`);r(e,i)},$$slots:{default:!0}});var j=t(A,3);p(j,{level:4,children:(e,t)=>{l();var i=n(`Case Insensitive Wildcard Patterns`);r(e,i)},$$slots:{default:!0}});var M=t(j,3);p(M,{level:4,children:(e,t)=>{l();var i=n(`Greater Than`);r(e,i)},$$slots:{default:!0}});var N=t(M,3);p(N,{level:4,children:(e,t)=>{l();var i=n(`Greater Than or Equal`);r(e,i)},$$slots:{default:!0}});var P=t(N,3);p(P,{level:4,children:(e,t)=>{l();var i=n(`Less Than`);r(e,i)},$$slots:{default:!0}});var F=t(P,3);p(F,{level:4,children:(e,t)=>{l();var i=n(`Less Than or Equal`);r(e,i)},$$slots:{default:!0}});var I=t(F,3);p(I,{level:3,children:(e,t)=>{l();var i=n(`Selectors`);r(e,i)},$$slots:{default:!0}});var L=t(I,3);h(L,{code:`Either enabled is truthy and abilities contains "subscriber", or abilities contains "lifelong-subscriber".

(| ([enabled] abilities<"subscriber">) abilities<"lifeline-subscriber">)


Published is not truthy and cdate is not greater than 6 months ago.

(! [published] cdate>"6 months ago")`,children:(e,t)=>{var n=v();r(e,n)},$$slots:{default:!0}});var R=t(L);p(R,{level:2,children:(e,t)=>{l();var i=n(`Usage`);r(e,i)},$$slots:{default:!0}});var z=t(R,2);h(z,{lang:`ts`,code:`import queryParser from '@nymphjs/query-parser';

import BlogPost from './BlogPost';
import Category from './Category';

async function doQuery() {
  const [options, ...selectors] = queryParser({
    query:
      'limit:4 sort:mdate foobar (| [archived] mdate<"2 weeks ago") category<{Cat Tech}>',
    entityClass: BlogPost,
    defaultFields: ['title', 'body'],
    qrefMap: {
      Cat: {
        class: Category,
        defaultFields: ['name'],
      },
    },
  });
  /*
  Options will be
    {
      class: BlogPost,
      limit: 4,
      sort: 'mdate'
    }

  And selectors will be (equivalent to)
    [
      {
        type: "|",
        truthy: [
          "archived"
        ],
        lt: [
          ["mdate", null, "2 weeks ago"]
        ]
      },
      {
        type: "&",
        qref: [
          "category",
          [
            {
              class: Category
            },
            {
              type: "|",
              ilike: ["name", "%Tech%"]
            }
          ]
        ]
      },
      {
        type: "|",
        ilike: [
          ["title", "%foobar%"],
          ["body", "%foobar%"]
        ]
      }
    ]
  */
  const entities = await nymph.getEntities(options, ...selectors);
}`,children:(e,t)=>{var n=y();r(e,n)},$$slots:{default:!0}});var B=t(z);p(B,{level:2,children:(e,t)=>{l();var i=n(`Default Fields`);r(e,i)},$$slots:{default:!0}});var V=t(B,2);p(V,{level:2,children:(e,t)=>{l();var i=n(`Bare Query Handler`);r(e,i)},$$slots:{default:!0}});var H=t(V,2);p(H,{level:1,children:(e,t)=>{l();var i=n(`License`);r(e,i)},$$slots:{default:!0}}),l(4),r(e,a)},$$slots:{default:!0}}))}var S=e(`<section><!></section>`);function C(e){var t=S();i(`yrz37l`,e=>{c(()=>{o.title=`Query Parser - Packages - Nymph.js`})}),x(a(t),{}),f(t),r(e,t)}export{C as component};