import{F as e,G as t,K as n,L as r,N as i,S as a,U as o,V as s,W as c,X as l,Z as u,at as d,g as f,h as p,m,n as h,nt as g,ot as _,tt as v,y}from"../chunks/DHoFqgLN.js";import"../chunks/DSOcP94Q.js";import{i as b,t as x}from"../chunks/C_7nGMVz.js";import{t as S}from"../chunks/DuMvpDJF.js";var C=new Set([`$$slots`,`$$events`,`$$legacy`]),w=e(`<pre class="twinkleplop language-ts" data-language="ts"><code><span class="l"><span class="tok comment">// Export entities to a file.</span></span>
<span class="l"><span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">export</span><span class="tok punctuation">(</span><span class="tok identifier">filename</span><span class="tok punctuation">);</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Export entities to the console.</span></span>
<span class="l"><span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">exportPrint</span><span class="tok punctuation">();</span></span>
<span class="l"></span>
<span class="l"><span class="tok comment">// Import entities from a file.</span></span>
<span class="l"><span class="tok identifier">nymph</span><span class="tok punctuation">.</span><span class="tok function">import</span><span class="tok punctuation">(</span><span class="tok identifier">filename</span><span class="tok punctuation">);</span></span></code></pre>`),T=e(`<pre class="twinkleplop language-text" data-language="text"><code><span class="l">#nex2</span>
<span class="l"># The above line must be the first thing in the file.</span>
<span class="l"># Comments begin with #</span>
<span class="l">   # And can have white space before them.</span>
<span class="l"># This defines a UID.</span>
<span class="l">&lt;name/of/uid&gt;[5]</span>
<span class="l">&lt;another uid&gt;[8000]</span>
<span class="l"># For UIDs, the name is in angle brackets (&lt;&gt;) and the value follows</span>
<span class="l"># in square brackets ([]).</span>
<span class="l"># This starts a new entity.</span>
<span class="l">&#123;1234abcd&#125;&lt;etype&gt;[tag,list,with,commas]</span>
<span class="l"># For entities, the GUID is in curly brackets (&#123;&#125;), then the etype in</span>
<span class="l">#  angle brackets, then the comma separated tag list follows in square</span>
<span class="l">#  brackets ([]).</span>
<span class="l"># Properties are stored like this:</span>
<span class="l"># propname=JSON.stringify(value)</span>
<span class="l">    abilities=[&quot;system/all&quot;]</span>
<span class="l">    groups=[]</span>
<span class="l">    inheritAbilities=false</span>
<span class="l">    name=&quot;admin&quot;</span>
<span class="l"># White space before/after &quot;=&quot; and at beginning/end of line is ignored.</span>
<span class="l">        username  =     &quot;admin&quot;</span>
<span class="l">&#123;2&#125;&lt;etype&gt;[tag,list]</span>
<span class="l">    another=&quot;This is another entity.&quot;</span>
<span class="l">    newline=&quot;\\\\n&quot;</span></code></pre>`),E=e(`<!><p>Nymph provides a method for exporting and importing its entities and UIDs, regardless of which driver is currently in use. This allows backup, restore, duplication, or transferring an entire database, even with different database drivers.</p><p>Nymph has the following methods for exporting and importing entities.</p><ul><li><code>export</code> - Export entities and UIDs to a file.</li> <li><code>exportPrint</code> - Export entities and UIDs to the console.</li> <li><code>exportEntity</code> - Return the export of a single entity.</li> <li><code>import</code> - Import entities from a file.</li> <li><code>importEntity</code> - Import a single entity.</li> <li><code>importEntityTokens</code> - Import just the FTS tokens for an entity.</li> <li><code>importEntityTilmeldAC</code> - Import an entity's access control properties.</li></ul><!><p>The format of a Nymph export file is simple, and readable by all drivers. The file extension, nex, stands for Nymph Entity eXchange.</p><!>`,1);function D(e,t){let a=m(t,C);x(e,p(()=>a,{children:(e,t)=>{var a=E(),o=c(a);b(o,{level:1,children:(e,t)=>{d();var n=r(`Export and Import`);i(e,n)},$$slots:{default:!0}});var s=n(o,4);S(s,{lang:`ts`,code:`// Export entities to a file.
nymph.export(filename);

// Export entities to the console.
nymph.exportPrint();

// Import entities from a file.
nymph.import(filename);`,children:(e,t)=>{var n=w();i(e,n)},$$slots:{default:!0}});var l=n(s,2);S(l,{lang:`text`,meta:`nocopy`,nocopy:!0,code:`#nex2
# The above line must be the first thing in the file.
# Comments begin with #
   # And can have white space before them.
# This defines a UID.
<name/of/uid>[5]
<another uid>[8000]
# For UIDs, the name is in angle brackets (<>) and the value follows
# in square brackets ([]).
# This starts a new entity.
{1234abcd}<etype>[tag,list,with,commas]
# For entities, the GUID is in curly brackets ({}), then the etype in
#  angle brackets, then the comma separated tag list follows in square
#  brackets ([]).
# Properties are stored like this:
# propname=JSON.stringify(value)
    abilities=["system/all"]
    groups=[]
    inheritAbilities=false
    name="admin"
# White space before/after "=" and at beginning/end of line is ignored.
        username  =     "admin"
{2}<etype>[tag,list]
    another="This is another entity."
    newline="\\\\n"`,children:(e,t)=>{var n=T();i(e,n)},$$slots:{default:!0}}),i(e,a)},$$slots:{default:!0}}))}var O=e(`<section><!></section> <section class="page-steps"><a class="button" style="margin: .5em;">Previous: Access Controls</a></section>`,1);function k(e,r){g(r,!1),f();var d=O();a(`1juh9vi`,e=>{l(()=>{s.title=`Export and Import - User Guide - Nymph.js`})});var p=c(d);D(o(p),{}),_(p);var m=n(p,2),b=t(m);u(e=>y(b,`href`,e),[()=>h(`user-guide/access-controls/`)]),i(e,d),v()}export{k as component};