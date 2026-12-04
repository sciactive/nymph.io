import{B as e,E as t,G as n,J as r,K as i,L as a,T as o,U as s,_ as c,at as l,l as u,m as d,nt as f,ot as p,tt as m,w as h,x as g}from"../chunks/H09IMVH7.js";import{o as _}from"../chunks/BUzysAx_.js";import"../chunks/xihTtKlq.js";import"../chunks/D8EN8fFf.js";import{t as v}from"../chunks/D_gJAAal.js";import{t as y}from"../chunks/BF3MJUBc.js";import{t as b}from"../chunks/Ciszbs-_.js";var x={name:`plaintext`,aliases:[`text`,`txt`],register:{name:`plaintext`,caseInsensitive:!1,unicode:!1,disableAutodetect:!0,states:[{rules:[]}],aliases:[`text`,`txt`]}},S=t(`<section><header class="major"><h1 style="font-size: 3em;">Export and Import</h1></header> <p>Nymph provides a method for exporting and importing its entities and UIDs,
    regardless of which driver is currently in use. This allows backup, restore,
    duplication, or transferring an entire database, even with different
    database drivers.</p> <p>Nymph has the following methods for exporting and importing entities.</p> <ul><li><code>export</code> - Export entities and UIDs to a file.</li> <li><code>exportPrint</code> - Export entities and UIDs to the console.</li> <li><code>exportEntity</code> - Return the export of a single entity.</li> <li><code>import</code> - Import entities from a file.</li> <li><code>importEntity</code> - Import a single entity.</li> <li><code>importEntityTokens</code> - Import just the FTS tokens for an entity.</li> <li><code>importEntityTilmeldAC</code> - Import an entity's access control properties.</li></ul> <!> <p>The format of a Nymph export file is simple, and readable by all drivers.
    The file extension, nex, stands for Nymph Entity eXchange.</p> <!></section> <section class="page-steps"><a class="button" style="margin: .5em;">Previous: Full Text Search</a> <span></span></section>`,1);function C(t,C){f(C,!1),u();var w=S();c(`1juh9vi`,e=>{var t=o(),n=i(t);g(n,()=>b),a(()=>{s.title=`Export and Import - User Guide - Nymph.js`}),h(e,t)});var T=i(w),E=r(n(T),8);v(E,{get language(){return y},code:`// Export entities to a file.
nymph.export(filename);

// Export entities to the console.
nymph.exportPrint();

// Import entities from a file.
nymph.import(filename);`});var D=r(E,4);v(D,{get language(){return x},code:`#nex2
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
    newline="\\n"`}),p(T);var O=r(T,2),k=n(O);l(2),p(O),e(e=>d(k,`href`,e),[()=>_(`/user-guide/full-text-search`)]),h(t,w),m()}export{C as component};