import{B as e,E as t,G as n,J as r,K as ee,L as te,T as ne,U as re,_ as ie,l as ae,m as oe,nt as se,ot as i,tt as ce,w as le,x as ue}from"../chunks/H09IMVH7.js";import{o as de}from"../chunks/pHIpQjCC.js";import"../chunks/xihTtKlq.js";import"../chunks/D8EN8fFf.js";import{t as a}from"../chunks/D_gJAAal.js";import{t as o}from"../chunks/BF3MJUBc.js";import{t as fe}from"../chunks/Ciszbs-_.js";var pe=t(`<section><header class="major"><h1 style="font-size: 3em;">Entity Querying</h1></header> <p>The real power of Nymph is the entity querying system.</p> <header class="major"><h2>Factory Method</h2></header> <p>The <code>Entity</code> class' factory method can take a GUID as an
    argument. You can provide other factory functions that can take things as
    well. For example, the <code>User</code> class in Tilmeld has a <code>factoryUsername</code> method that takes a username. The method will return
    a new entity if the queried entity is not found. You can determine if it was found
    by checking that its GUID is not null.</p> <!> <header class="major"><h2>Nymph's Query Language</h2></header> <p>The powerful way of querying entities is Nymph's <code>getEntities</code> and <code>getEntity</code> methods. The first argument is an Options object.</p> <div class="table-wrapper"><table><thead><tr><th>Option</th><th>Type</th><th>Default</th><th>Description</th></tr></thead><tbody><tr><td>class</td><td>typeof Entity</td><td>Entity</td><td>The Entity class to query.</td></tr><tr><td>limit</td><td>number</td><td>undefined</td><td>The limit of entities to be returned. Not needed when using <code>getEntity</code>, as it always returns only one.</td></tr><tr><td>offset</td><td>number</td><td>0</td><td>The offset from the first matching entity, in order, to start
            retrieving.</td></tr><tr><td>reverse</td><td>boolean</td><td>false</td><td>If true, entities will be retrieved from newest to oldest/largest
            to smallest (with regard to <code>sort</code>).</td></tr><tr><td>sort</td><td>'cdate' | 'mdate' | string</td><td>'cdate'</td><td>How to sort the entities. Should be "cdate", "mdate", the name of a
            property, or null.</td></tr><tr><td>return</td><td>'entity' | 'object' | 'guid' | 'count'</td><td>'entity'</td><td>What to return, the entities with their data, just their data, just
            the GUIDs, or just a count.</td></tr><tr><td>source</td><td>string</td><td>undefined</td><td>Will be 'client' if the query came from a REST request or the
            PubSub server. (Mainly used in Tilmeld for access control.)</td></tr><tr><td>acRequest</td><td>TilmeldAccessRequest</td><td>ALL_LEVELS</td><td>Controls what kind of access levels the query looks for. For
            example, you can limit a query to only entities owned by one of the
            user's secondary groups. The levels can be ORed together (using <code>|</code>) to include multiple levels.</td></tr><tr><td>skipAc</td><td>boolean</td><td>false</td><td>If true, Tilmeld will not filter returned entities according to
            access controls. (If Tilmeld is installed.) (This is always set to
            false by the REST endpoint and PubSub server.)</td></tr></tbody></table></div> <p>Every argument following the Options is a Selector object. They contain
    clauses and a type. An entity must match each selector to be returned. There
    are four selector types, and they are defined on the <code>type</code> property.</p> <div class="table-wrapper"><table><thead><tr><th>Type</th><th>Name</th><th>Description</th></tr></thead><tbody><tr><td>&amp;</td><td>And</td><td>All clauses in the selector must match.</td></tr><tr><td>|</td><td>Or</td><td>At least one clause in the selector must match.</td></tr><tr><td>!&amp;</td><td>Not And</td><td>All clauses in the selector must not match.</td></tr><tr><td>!|</td><td>Not Or</td><td>At least one clause in the selector must not match.</td></tr></tbody></table></div> <p>The other properties of the Selector are clauses. Clauses use the form <code>name: value</code>, or <code>name: [value1, value2, ...]</code>. They can be negated by prepending
    a bang (!) to the name, like <code>'!name': value</code>. A clause that has
    multiple values is considered as multiple clauses in terms of matching for
    "or" selectors.</p> <div class="table-wrapper"><table><thead><tr><th>Property</th><th>Description</th><th>Example</th><th>Works On</th></tr></thead><tbody><tr><td>guid</td><td>The entity's GUID is equal.</td><td><pre style="white-space: pre-wrap;"></pre></td><td><pre style="white-space: pre-wrap;"></pre></td></tr><tr><td>tag</td><td>The entity has the tag.</td><td><pre style="white-space: pre-wrap;"></pre></td><td><pre style="white-space: pre-wrap;"></pre></td></tr><tr><td>defined</td><td>The named property is not undefined (i.e. it has <strong>any</strong> value).</td><td><pre style="white-space: pre-wrap;"></pre></td><td><pre style="white-space: pre-wrap;"></pre></td></tr><tr><td>truthy</td><td>The named property evaluates to true.</td><td><pre style="white-space: pre-wrap;"></pre></td><td><pre style="white-space: pre-wrap;"></pre></td></tr><tr><td>equal</td><td>The named property is defined and equals the value (their JSON
            strings are identical).</td><td><pre style="white-space: pre-wrap;"></pre></td><td><pre style="white-space: pre-wrap;"></pre></td></tr><tr><td>contain</td><td>The named property is an array that contains the value.</td><td><pre style="white-space: pre-wrap;"></pre></td><td><pre style="white-space: pre-wrap;"></pre></td></tr><tr><td>search</td><td>The named property matches the query. Single quotes find sequential
            terms. Double quotes find exact terms. "or" is the or operator. "-"
            before a term is the negation operator. Stop words and punctuation
            are stripped. Case insensitive.</td><td><pre style="white-space: pre-wrap;"></pre></td><td><pre style="white-space: pre-wrap;"></pre></td></tr><tr><td>match</td><td>The named property matches. Uses POSIX RegExp. Case sensitive. Must
            *not* be surrounded by any delimiters.</td><td><pre style="white-space: pre-wrap;"></pre></td><td><pre style="white-space: pre-wrap;"></pre></td></tr><tr><td>imatch</td><td>The named property matches. Uses POSIX RegExp. Case insensitive.
            Must *not* be surrounded by any delimiters.</td><td><pre style="white-space: pre-wrap;"></pre></td><td><pre style="white-space: pre-wrap;"></pre></td></tr><tr><td>like</td><td>The named property matches. Uses % for variable length wildcard and
            _ for single character wildcard. Case sensitive.</td><td><pre style="white-space: pre-wrap;"></pre></td><td><pre style="white-space: pre-wrap;"></pre></td></tr><tr><td>ilike</td><td>The named property matches. Uses % for variable length wildcard and
            _ for single character wildcard. Case insensitive.</td><td><pre style="white-space: pre-wrap;"></pre></td><td><pre style="white-space: pre-wrap;"></pre></td></tr><tr><td>gt</td><td>The named property is greater than the value.</td><td><pre style="white-space: pre-wrap;"></pre></td><td><pre style="white-space: pre-wrap;"></pre></td></tr><tr><td>gte</td><td>The named property is greater than or equal to the value.</td><td><pre style="white-space: pre-wrap;"></pre></td><td><pre style="white-space: pre-wrap;"></pre></td></tr><tr><td>lt</td><td>The named property is less than the value.</td><td><pre style="white-space: pre-wrap;"></pre></td><td><pre style="white-space: pre-wrap;"></pre></td></tr><tr><td>lte</td><td>The named property is less than or equal to the value.</td><td><pre style="white-space: pre-wrap;"></pre></td><td><pre style="white-space: pre-wrap;"></pre></td></tr><tr><td>ref</td><td>The named property is the entity or contains the entity (you can
            give an entity or its GUID).</td><td><pre style="white-space: pre-wrap;"></pre></td><td><pre style="white-space: pre-wrap;"></pre></td></tr><tr><td>qref</td><td>The named property is an entity that matches the query or contains
            an entity that matches the query.</td><td><pre style="white-space: pre-wrap;"></pre></td><td><pre style="white-space: pre-wrap;"></pre></td></tr><tr><td>selector</td><td>A selector. (Keep in mind, you can also use an array of these, just
            like any other clause.)</td><td><pre style="white-space: pre-wrap;"></pre></td><td><pre></pre></td></tr></tbody></table></div> <p>The clauses "equal", "contain", "gt", "gte", "lt", and "lte" can also accept
    a third element. If value is null and the third element is a string, the
    third element will be used with <a href="https://locutus.io/php/datetime/strtotime/" target="_blank" rel="noreferrer">Locutus' strtotime function</a> to set the value to a relative timestamp. For example, the following selector
    will look for all entities that were created in the last day.</p> <!> <header class="major"><h2>Querying Examples</h2></header> <p>So putting it all together, you can specify the options and selectors to
    find the exact entities you want.</p> <p>Get the first FoobarBaz entity.</p> <!> <p>Get the latest FoobarBaz entity.</p> <!> <p>Get all baz tagged entities, using the FoobarBaz class.</p> <!> <p>Get the five last created bar and baz tagged entities.</p> <!> <p>Get the five last modified bar and baz tagged entities.</p> <!> <p>Get the third page of sorted by name, baz tagged entities (if pages are 5
    entities long).</p> <!> <p>Get baz tagged entities with names.</p> <!> <p>Get baz tagged entities without names.</p> <!> <p>Get baz tagged entities without names or bar tagged entities with names.</p> <!> <p>Get baz tagged entities with either first names or last names.</p> <!> <p>Get baz tagged entities created in the last day.</p> <!> <p>Get baz tagged entities with names, who either make only up to 8 dollars pay
    or are under 22.</p> <!> <p>Get baz tagged entities named Clark, James, Chris, Christopher, Jake, or
    Jacob.</p> <!> <p>Get baz tagged entities that belong to any user named "John" or "James".</p> <!></section> <section class="page-steps"><a class="button" style="margin: .5em;">Previous: Creating Entities</a> <a class="button" style="margin: .5em;">Next: Subscribing to Queries</a></section>`,1);function s(t,s){se(s,!1),ae();var c=pe();ie(`1ab5vvc`,e=>{var t=ne(),n=ee(t);ue(n,()=>fe),te(()=>{re.title=`Entity Querying - User Guide - Nymph.js`}),le(e,t)});var l=ee(c),u=r(n(l),8);a(u,{get language(){return o},code:`const baz = await FoobarBaz.factory(guid);
if (baz.guid == null) {
  console.error("Can't find the Foobar Baz!");
}

// Tilmeld's User class has a username factory function.
const cronUser = await User.factoryUsername('cron');
if (cronUser.guid == null) {
  console.error("Can't find the cron user!");
}`});var d=r(u,14),f=n(d),me=r(n(f)),p=n(me),m=r(n(p),2),he=n(m);he.textContent=`{type: '&', guid: '790229ae527f1511b3120b71'}`,i(m);var ge=r(m),_e=n(ge);_e.textContent=`entity.guid = '790229ae527f1511b3120b71'`,i(ge),i(p);var h=r(p),g=r(n(h),2),ve=n(g);ve.textContent=`{type: '&', tag: 'foobar'}`,i(g);var ye=r(g),be=n(ye);be.textContent=`entity.$addTag('foobar')`,i(ye),i(h);var _=r(h),v=r(n(_),2),xe=n(v);xe.textContent=`{type: '&', defined: 'foo'}`,i(v);var Se=r(v),Ce=n(Se);Ce.textContent=`entity.foo = null`,i(Se),i(_);var y=r(_),b=r(n(y),2),we=n(b);we.textContent=`{type: '&', truthy: 'foo'}`,i(b);var x=r(b),Te=n(x);Te.textContent=`entity.foo = 1`,i(x),i(y);var S=r(y),C=r(n(S),2),Ee=n(C);Ee.textContent=`{type: '&', equal: ['foo', 0]}`,i(C);var w=r(C),De=n(w);De.textContent=`entity.foo = 0`,i(w),i(S);var T=r(S),E=r(n(T),2),Oe=n(E);Oe.textContent=`{type: '&', contain: ['foo', 'bar']}`,i(E);var D=r(E),ke=n(D);ke.textContent=`entity.foo = ['bar', 'baz']`,i(D),i(T);var O=r(T),k=r(n(O),2),Ae=n(k);Ae.textContent=`{type: '&', search: ['foo', 'bar']}`,i(k);var A=r(k),je=n(A);je.textContent=`entity.foo = 'A string with the word bar.'`,i(A),i(O);var j=r(O),M=r(n(j),2),Me=n(M);Me.textContent=`{type: '&', match: ['foo', 'bar.*z']}`,i(M);var N=r(M),Ne=n(N);Ne.textContent=`entity.foo = 'foobarbaz'`,i(N),i(j);var P=r(j),F=r(n(P),2),Pe=n(F);Pe.textContent=`{type: '&', imatch: ['foo', 'BaR.*Z']}`,i(F);var Fe=r(F),Ie=n(Fe);Ie.textContent=`entity.foo = 'foobarbaz'`,i(Fe),i(P);var I=r(P),L=r(n(I),2),Le=n(L);Le.textContent=`{type: '&', like: ['foo', 'f%bar_az']}`,i(L);var R=r(L),Re=n(R);Re.textContent=`entity.foo = 'foobarbaz'`,i(R),i(I);var z=r(I),B=r(n(z),2),ze=n(B);ze.textContent=`{type: '&', ilike: ['foo', 'F%bAr_aZ']}`,i(B);var Be=r(B),Ve=n(Be);Ve.textContent=`entity.foo = 'foobarbaz'`,i(Be),i(z);var V=r(z),H=r(n(V),2),He=n(H);He.textContent=`{type: '&', gt: ['foo', 5]}`,i(H);var Ue=r(H),We=n(Ue);We.textContent=`entity.foo = 6`,i(Ue),i(V);var U=r(V),W=r(n(U),2),Ge=n(W);Ge.textContent=`{type: '&', gte: ['foo', 6]}`,i(W);var Ke=r(W),qe=n(Ke);qe.textContent=`entity.foo = 6`,i(Ke),i(U);var G=r(U),K=r(n(G),2),Je=n(K);Je.textContent=`{type: '&', lt: ['foo', 7]}`,i(K);var Ye=r(K),Xe=n(Ye);Xe.textContent=`entity.foo = 6`,i(Ye),i(G);var q=r(G),J=r(n(q),2),Ze=n(J);Ze.textContent=`{type: '&', lte: ['foo', 6]}`,i(J);var Qe=r(J),$e=n(Qe);$e.textContent=`entity.foo = 6`,i(Qe),i(q);var Y=r(q),X=r(n(Y),2),et=n(X);et.textContent=`{
  type: '&',
  ref: [
    'foo',
    '790229ae527f1511b3120b71'
  ]
}`,i(X);var tt=r(X),nt=n(tt);nt.textContent=`entity.foo =
  await Entity.factory(
    '790229ae527f1511b3120b71'
  )`,i(tt),i(Y);var Z=r(Y),Q=r(n(Z),2),rt=n(Q);rt.textContent=`{
  type: '&',
  qref: [
    'foo',
    [
      {class: Entity},
      {
        type: '&',
        equal: ['name', 'Foobar']
      }
    ]
  ]
}`,i(Q);var it=r(Q),at=n(it);at.textContent=`entity.foo =
  await nymph.getEntity(
    {class: Entity},
    {
      type: '&',
      equal: ['name', 'Foobar']
    }
  )`,i(it),i(Z);var ot=r(Z),$=r(n(ot),2),st=n($);st.textContent=`{
  type: '&',
  selector: {
    type: '|',
    tag: ['foo', 'bar']
  }
}`,i($);var ct=r($),lt=n(ct);lt.textContent=`entity.$addTag('bar')`,i(ct),i(ot),i(me),i(f),i(d);var ut=r(d,4);a(ut,{get language(){return o},code:`{
  type: '&',
  gte: ['cdate', null, '-1 day']
}`});var dt=r(ut,8);a(dt,{get language(){return o},code:`const entity = await nymph.getEntity({ class: FoobarBaz });`});var ft=r(dt,4);a(ft,{get language(){return o},code:`const entity = await nymph.getEntity({
  class: FoobarBaz,
  reverse: true
});`});var pt=r(ft,4);a(pt,{get language(){return o},code:`const entities = await nymph.getEntities(
  {
    class: FoobarBaz
  },
  {
    type: '&',
    tag: 'baz'
  }
);`});var mt=r(pt,4);a(mt,{get language(){return o},code:`const entities = await nymph.getEntities(
  {
    class: FoobarBaz,
    reverse: true,
    limit: 5
  },
  {
    type: '&',
    tag: ['bar', 'baz']
  }
);`});var ht=r(mt,4);a(ht,{get language(){return o},code:`const entities = await nymph.getEntities(
  {
    class: FoobarBaz,
    reverse: true,
    limit: 5,
    sort: 'mdate'
  },
  {
    type: '&',
    tag: ['bar', 'baz']
  }
);`});var gt=r(ht,4);a(gt,{get language(){return o},code:`const entities = await nymph.getEntities(
  {
    class: FoobarBaz,
    limit: 5,
    offset: 10,
    sort: 'name'
  },
  {
    type: '&',
    tag: ['baz']
  }
);`});var _t=r(gt,4);a(_t,{get language(){return o},code:`const entities = await nymph.getEntities(
  {
    class: FoobarBaz
  },
  {
    type: '&',
    tag: 'baz',
    defined: 'name'
  }
);`});var vt=r(_t,4);a(vt,{get language(){return o},code:`const entities = await nymph.getEntities(
  {
    class: FoobarBaz
  },
  {
    type: '&',
    tag: 'baz',
    '!defined': 'name'
  }
);`});var yt=r(vt,4);a(yt,{get language(){return o},code:`const entities = await nymph.getEntities(
  {
    class: FoobarBaz
  },
  {
    type: '|',
    selector: [
      {
        type: '&',
        tag: 'baz',
        '!defined': 'name'
      },
      {
        type: '&',
        tag: 'bar',
        defined: 'name'
      }
    ]
  }
);`});var bt=r(yt,4);a(bt,{get language(){return o},code:`const entities = await nymph.getEntities(
  {
    class: FoobarBaz
  },
  {
    type: '&',
    tag: 'baz'
  },
  {
    type: '|',
    defined: ['firstName', 'lastName']
  }
);`});var xt=r(bt,4);a(xt,{get language(){return o},code:`const entities = await nymph.getEntities(
  {
    class: FoobarBaz
  },
  {
    type: '&',
    tag: 'baz',
    gt: ['cdate', null, '-1 day']
  }
);`});var St=r(xt,4);a(St,{get language(){return o},code:`const entities = await nymph.getEntities(
  {
    class: FoobarBaz
  },
  { type: '&', tag: 'baz', defined: 'name' },
  {
    type: '!|', // at least one must be false
    gte: ['age', 22],
    gt: ['pay', 8]
  }
);`});var Ct=r(St,4);a(Ct,{get language(){return o},code:`const entities = await nymph.getEntities(
  { class: FoobarBaz },
  { type: '&', tag: 'baz' },
  {
    type: '|',
    equal: [
      ['firstName', 'Clark'],
      ['firstName', 'James']
    ],
    match: [
      ['firstName', '^Chris(topher)?$'],
      ['firstName', '^Ja(ke|cob)$']
    ]
  }
);`});var wt=r(Ct,4);a(wt,{get language(){return o},code:`const entities = await nymph.getEntities(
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
            ['name', 'James %']
          ]
        }
      ]
    ]
  }
);`}),i(l);var Tt=r(l,2),Et=n(Tt),Dt=r(Et,2);i(Tt),e((e,t)=>{oe(Et,`href`,e),oe(Dt,`href`,t)},[()=>de(`/user-guide/creating-entities`),()=>de(`/user-guide/subscribing-to-queries`)]),le(t,c),ce()}export{s as component};