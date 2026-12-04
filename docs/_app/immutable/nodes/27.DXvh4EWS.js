import{B as e,E as t,G as n,J as r,K as i,L as a,T as o,U as s,_ as c,at as l,l as u,m as d,nt as f,ot as p,tt as m,w as h,x as g}from"../chunks/H09IMVH7.js";import{o as _}from"../chunks/BUzysAx_.js";import"../chunks/xihTtKlq.js";import"../chunks/D8EN8fFf.js";import{t as v}from"../chunks/D_gJAAal.js";import{t as y}from"../chunks/BF3MJUBc.js";import{t as b}from"../chunks/Ciszbs-_.js";var x=t(`<section><header class="major"><h1 style="font-size: 3em;">UIDs</h1></header> <p>UIDs, or unique IDs, provide an easier way for users to identify entities.
    UIDs are just sequential numbers and can be used for anything you like, not
    just entities. As opposed to a GUID, which is a unique ID for all entities,
    a UID is only unique for its own sequence. Therefore, they are more visually
    appealing to be used as an ID. (Think Sale #615 vs Sale
    #790219d8fb67a1357707b71d.)</p> <p>Nymph has the following methods for handling UIDs:</p> <ul><li><code>deleteUID</code> - Delete a unique ID from the system.</li> <li><code>getUID</code> - Get the current value of a unique ID.</li> <li><code>newUID</code> - Increment or create a unique ID and return the new value.</li> <li><code>renameUID</code> - Rename a unique ID.</li> <li><code>setUID</code> - Set the value of a unique ID.</li></ul> <!> <p>You probably don't want to allow any UIDs from the client. Then a malicious
    user can mess with the UID. Instead, from the server side, you can create a
    UID when the entity is saved. You can also gate UIDs using abilities like
    "uid/get/nameofuid", "uid/new/nameofuid", and "uid/set/nameofuid". These
    abilities are <strong>only</strong> checked for client queries. If you're
    using UIDs from Node.js and want to gate them, use the <code>checkClientUIDPermissions</code> method on Tilmeld.</p> <p><strong>Caution:</strong> If a UID is incremented, and the entity you're using
    it on can't be saved, there is no safe way to decrement the UID back to its previous
    value. It's much better to just throw away that UID and live with the gap in your
    IDs.</p></section> <section class="page-steps"><a class="button" style="margin: .5em;">Previous: Defining Entities</a> <a class="button" style="margin: .5em;">Next: Transactions</a></section>`,1);function S(t,S){f(S,!1),u();var C=x();c(`19i047b`,e=>{var t=o(),n=i(t);g(n,()=>b),a(()=>{s.title=`UIDs - User Guide - Nymph.js`}),h(e,t)});var w=i(C),T=r(n(w),8);v(T,{get language(){return y},code:`let entity = await Post.factory();

entity.id = await nymph.newUID('Blog/Post');
await entity.$save();`}),l(4),p(w);var E=r(w,2),D=n(E),O=r(D,2);p(E),e((e,t)=>{d(D,`href`,e),d(O,`href`,t)},[()=>_(`/user-guide/defining-entities`),()=>_(`/user-guide/transactions`)]),h(t,C),m()}export{S as component};