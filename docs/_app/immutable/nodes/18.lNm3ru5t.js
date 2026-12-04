import{B as e,E as t,G as n,J as r,K as i,L as a,T as o,U as s,_ as c,at as l,l as u,m as d,nt as f,ot as p,tt as m,w as h,x as g}from"../chunks/H09IMVH7.js";import{o as _}from"../chunks/BUzysAx_.js";import"../chunks/xihTtKlq.js";import"../chunks/D8EN8fFf.js";import{t as v}from"../chunks/D_gJAAal.js";import{t as y}from"../chunks/BF3MJUBc.js";import{t as b}from"../chunks/Ciszbs-_.js";var x=t(`<section><header class="major"><h1 style="font-size: 3em;">Creating Entities</h1></header> <p>To create or retrieve an entity, you can call the <code>factory</code> async static method of an entity's class and pass in an optional GUID. You can
    also use the <code>factorySync</code> method if you need to create a new
    entity synchronously (or you can just use the <code>new</code> keyword to
    instantiate it normally). To check that an entity hasn't been saved yet,
    check that the GUID is null (<code>entity.guid == null</code>).</p> <!> <p>Much like entries in many blogging systems, entities can be organized using
    tags. The tags provide a fast way to query entities.</p> <!> <p>Be cautious when saving an entity in another entity's property. If the
    referenced entity is newly created and does not have a GUID, Nymph might not
    be able to retrieve it later. Always save the referenced entity first, so
    any errors can be caught. (If you're in a transaction, this is less of a
    concern, because you can roll back the transaction, but it's still better to
    be cautious. Technically, as long as both entities are saved successfully,
    doing it the wrong way will work, because the referenced entity is given a
    guaranteed GUID when the parent entity is saved, but also don't rely on
    that.)</p> <div><div style="text-align: end;">Saving a Referenced Entity the <strong>Right</strong> Way</div> <!></div> <div><div style="text-align: end;">Saving a Referenced Entity the <strong>Wrong</strong> Way</div> <!></div> <p>Caution: Since the referenced entity's class name is stored in the reference
    on the parent entity, if you change the class name in an update, you need to
    reassign all referenced entities of that class and resave.</p> <p>When an entity is loaded, it does not request its referenced entities from
    Nymph. Instead, it creates instances without data called "sleeping
    references". You can use \`$wake\` on the entity or \`$wakeAll\` on the parent
    entity to get the entity's data from the DB. The <code>$wakeAll</code> method will awaken all sleeping references in the entity's data. You can call <code>$clearCache</code> in Node.js or <code>$refresh</code> in the client to turn all the entities back
    into sleeping references.</p></section> <section class="page-steps"><a class="button">Previous: Introduction</a> <a class="button">Next: Entity Querying</a></section>`,1);function S(t,S){f(S,!1),u();var C=x();c(`bgoxg5`,e=>{var t=o(),n=i(t);g(n,()=>b),a(()=>{s.title=`Creating Entities - User Guide - Nymph.js`}),h(e,t)});var w=i(C),T=r(n(w),4);v(T,{get language(){return y},code:`// BlogPost extends the Entity class.
let blogPost = await BlogPost.factory();

// Check that the entity is new.
if (someBlogPost.guid == null) {
  alert("This blog post hasn't been saved yet!");
}`});var E=r(T,4);v(E,{get language(){return y},code:`blogPost.$addTag('super-post');
await blogPost.$save();

let superPosts = await nymph.getEntities(
  { class: BlogPost },
  { type: '&', tag: 'super-post' }
);

blogPost.$inArray(superPosts); // true`});var D=r(E,4),O=r(n(D),2);v(O,{get language(){return y},code:`let entity = await Entity.factory();
entity.foo = await Entity.factory();

entity.foo.bar = 'It works!';
await entity.foo.$save(); // Saving the referenced entity first! :)
await entity.$save(); // now foo has been saved.

const guid = entity.guid;
entity = await Entity.factory(guid);

entity.foo.guid == null; // False
console.log(entity.foo.bar); // Outputs 'It works!'.`}),p(D);var k=r(D,2),A=r(n(k),2);v(A,{get language(){return y},code:`let entity = await Entity.factory();
entity.foo = await Entity.factory();

await entity.$save(); // foo hasn't been saved yet!

entity.foo.bar = 'It works!';
await entity.foo.$save();

const guid = entity.guid;
entity = await Entity.factory(guid);

entity.foo.guid == null; // True
console.log(entity.foo.bar); // Outputs undefined.`}),p(k),l(4),p(w);var j=r(w,2),M=n(j),N=r(M,2);p(j),e((e,t)=>{d(M,`href`,e),d(N,`href`,t)},[()=>_(`/user-guide/introduction`),()=>_(`/user-guide/entity-querying`)]),h(t,C),m()}export{S as component};