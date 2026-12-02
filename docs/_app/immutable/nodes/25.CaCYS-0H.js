import{B as e,E as t,G as n,J as r,K as i,L as a,T as o,U as s,_ as c,at as l,l as u,m as d,nt as f,ot as p,tt as m,w as h,x as g}from"../chunks/H09IMVH7.js";import{o as _}from"../chunks/Bc5cpown.js";import"../chunks/xihTtKlq.js";import"../chunks/D8EN8fFf.js";import{t as v}from"../chunks/D_gJAAal.js";import{t as y}from"../chunks/BF3MJUBc.js";import{t as b}from"../chunks/Ciszbs-_.js";var x=t(`<section><header class="major"><h1 style="font-size: 3em;">Subscribing to Queries</h1></header> <p>Subscribing to a query lets you receive updates to that query. This is a
    powerful tool for collaborative apps. It's also just as easy as making a
    regular entity query.</p> <p>Before we get started, you can follow the <a>PubSub Server Package</a> page to set up a PubSub server.</p> <p>You can use the <code>subscribeEntities</code> method on PubSub to subscribe
    to a query. It will return a function you can call to subscribe to the
    query. That function accepts a resolve and reject callback, similar to a
    promise. The resolve function will receive an update, which will at first be
    an array of entities, then will be an update object with instructions that <code>updateArray</code> uses to update the original array. One thing to
    note is that this is <strong>not</strong> the same as a promise, because the
    resolve callback will be called multiple times, and you cannot use it with
    the <code>await</code> keyword.</p> <!> <p>You can also receive a count of how many subscribers there are to that query
    (if the option has been enabled on the server). The count is given to a
    third callback. It's probably a bad idea to enable this option for most
    applications, which is why it is disabled by default.</p> <!> <p>To unsubscribe from the query, use the <code>unsubscribe</code> method on
    the <code>PubSubSubscription</code> object returned by the function.</p> <!> <p>You can subscribe to changes to an entity with the <code>subscribeWith</code> method. This method accepts the callbacks directly and returns a <code>PubSubSubscription</code> object.</p> <!> <p><strong>Warning:</strong> Subscriptions can lead to resource leaks if left open.
    Take care to unsubscribe to every query you are no longer watching.</p> <p><strong>Warning:</strong> The PubSub server is smart about removing entities that
    no longer match a query, but there are some queries that can have changes in their
    matching entities without any change to their data (like relative time queries).
    These queries won't necessarily be updated correctly in due time by the PubSub
    server.</p></section> <section class="page-steps"><a class="button" style="margin: .5em;">Previous: Entity Querying</a> <a class="button" style="margin: .5em;">Next: Entity Class</a></section>`,1);function S(t,S){f(S,!1),u();var C=x();c(`jfcefu`,e=>{var t=o(),n=i(t);g(n,()=>b),a(()=>{s.title=`Subscribing to Queries - User Guide - Nymph.js`}),h(e,t)});var w=i(C),T=r(n(w),4),E=r(n(T));l(),p(T);var D=r(T,4);v(D,{get language(){return y},code:`let smiths: User[] = [];
pubsub.subscribeEntities(
  {
    class: User
  },
  {
    type: '&',
    like: ['name', '% Smith']
  }
)(
  (update) => {
    // This function will be called once initially with an array of
    // entities, then again every time there's a change with an
    // update object.
    // The updateArray function will add any newly matching entities,
    // update any existing entities that have changed, and remove any
    // entities that no longer match (including deleted entities).
    pubsub.updateArray(smiths, update);
  },
  (e) => {
    alert('Error: ' + e.textStatus);
  }
);`});var O=r(D,4);v(O,{get language(){return y},code:`let smiths: User[] = [];
pubsub.subscribeEntities(
  {
    class: User
  },
  {
    type: '&',
    like: ['name', '% Smith']
  }
)(
  (update) => {
    pubsub.updateArray(smiths, update);
  },
  (e) => {
    alert('Error: ' + e.textStatus);
  },
  (count) => {
    // This function will be called each time the count of
    // subscribers to this query changes.
    console.log(\`There are now \${count} users watching the Smiths.\`);
  }
);`});var k=r(O,4);v(k,{get language(){return y},code:`let smiths: User[] = [];
let subscription = pubsub.subscribeEntities(
  {
    class: User
  },
  {
    type: '&',
    like: ['name', '% Smith']
  }
)((update) => {
  pubsub.updateArray(smiths, update);
});

onDestroy(() => {
  subscription.unsubscribe();
});`});var A=r(k,4);v(A,{get language(){return y},code:`let subscription = pubsub.subscribeWith(
  smithEntity,
  () => {
    if (smithEntity.guid == null) {
      if (confirm('Someone deleted Mr. Smith! Do you want to restore him?')) {
        smithEntity.$save();
      }
    } else {
      alert("Mr. Smith's entity has changed!");
    }
  },
  (e) => {
    alert('Error: ' + e.textStatus);
  },
  (count) => {
    console.log(\`There are now \${count} users watching Mr. Smith.\`);
  }
);

onDestroy(() => {
  subscription.unsubscribe();
});`}),l(4),p(w);var j=r(w,2),M=n(j),N=r(M,2);p(j),e((e,t,n)=>{d(E,`href`,e),d(M,`href`,t),d(N,`href`,n)},[()=>_(`/packages/pubsub/`),()=>_(`/user-guide/entity-querying`),()=>_(`/user-guide/entity-class`)]),h(t,C),m()}export{S as component};