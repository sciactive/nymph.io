import{B as e,E as t,G as n,J as r,K as i,L as a,T as o,U as s,_ as c,at as l,l as u,m as d,nt as f,ot as p,tt as m,w as h,x as g}from"../chunks/H09IMVH7.js";import{o as _}from"../chunks/8y-qEzhb.js";import"../chunks/xihTtKlq.js";import"../chunks/D8EN8fFf.js";import{t as v}from"../chunks/D_gJAAal.js";import{t as y}from"../chunks/BF3MJUBc.js";import{t as b}from"../chunks/Ciszbs-_.js";var x=t(`<section><header class="major"><h1 style="font-size: 3em;">Defining Entities</h1></header> <p>To create a new type of data object in Nymph, you extend the <code>Entity</code> class. This is equivalent to creating a new table in a relational database.
    If you are going to use the class on the client side, you also need to create
    a corresponding client class. Below are two examples, one for Node.js, and one
    for the client. A more in depth explanation follows the examples.</p> <div><div style="text-align: end;">Extending Entity in Node.js</div> <!></div> <div><div style="text-align: end;">Extending Entity in the Client</div> <!></div> <p>In both cases, defaults are set in the constructor (the <code>done</code> property is set to false and the <code>name</code> property is set to an
    empty string). In the client, after you do this, you can mark the entity as
    clean using <code>$markClean</code> to prevent <code>$isDirty</code> from returning
    true on brand new entities with default data.</p> <p>When using Nymph from within an entity's methods, there is an instance of
    Nymph available in <code>this.$nymph</code> (or <code>this.nymph</code> in static methods). In Node.js, these instances will
    know which user is logged in and add appropriate permission checks, and will
    maintain a persistent DB connection during a transaction. On the client,
    these instances will know how to communicate with the configured REST
    server. Basically, you have to use these instances. You can also use <code>this.$nymph.getEntityClass</code> and <code>this.nymph.getEntityClass</code> to get the right class for calling
    static methods.</p> <p>In Node.js, the etype is set to <code>"todo"</code>. The etype of an entity
    determines which table(s) the entity will be placed in. When you search for
    an entity, you give Nymph a class. Nymph will use that class' etype to
    determine where to perform the search. If you don't provide a class, the <code>Entity</code> class and the "entity" etype will be used.</p> <p>The <code>$clientEnabledMethods</code> property and the <code>clientEnabledStaticMethods</code> static property in Node.js determine which methods and static methods can be called
    from the client using <code>$serverCall</code> and <code>serverCallStatic</code>. In the client class, the <code>$serverCall('$archive', ...</code> statement takes advantage of this feature.
    You can optionally push state to the server and pull state to the client by using
    the decorators and options for the method. Remember that when you accept state
    from the client, it could be malicious.</p> <p>You can define a <code>$updateDataProtection()</code> method on your entity. You can then call this method from the <code>constructor()</code> and the <code>$putData()</code> method to update the security related
    instance properties, <code>$privateData</code>, <code>$protectedData</code>, <code>$allowlistData</code>, <code>$protectedTags</code>, <code>$allowlistTags</code>, and <code>$clientEnabledMethods</code>, based
    on the currently logged in user.</p> <p>To geth the currently logged in user, you can use <code>enforceTilmeld(this)</code> to get the Tilmeld instance, then <code>tilmeld.currentUser</code>. In the
    client, you would use <code>await User.current()</code> instead, since there is
    no Tilmeld instance.</p> <p>On both the Node.js class and the client class, the class name is set in the <code>class</code> static property. This class name should match on each side. It is how Nymph
    maps the client class to the Node.js class and vice versa.</p> <p>Nymph provides a mechanism to ensure uniqueness among entities. Any strings
    returned by the <code>$getUniques</code> method will have a uniqueness
    constraint enforced by the database across this entity's etype. The <code>Todo</code> class returns a string containing both the user's GUID and
    the todo name. This ensures that the user can't have two todos with the same
    name. The <code>$save</code> method checks for a thrown <code>EntityUniqueConstraintError</code> when calling the super class' <code>$save</code>.</p> <p>Finally, in Node.js, the <code>Todo</code> class validates all of its data
    in the <code>$save</code> method using <a href="https://valibot.dev/" target="_blank" rel="noreferrer">Valibot</a>.
    Without this validation, a malicious user could send invalid data types or
    even megabytes worth of data in an entity. Any validation library should
    support validation in Nymph using the <code>$getValidatable</code> method,
    but Nymph and Tilmeld provide Valibot properties for common entity data. The <code>$allowlistData</code> property will ensure no extra properties are set.</p> <p style="font-size: smaller;"><strong>Caution:</strong> When changing an entity's class name, any entities referencing
    it must be resaved after setting the reference again using the new class name.</p></section> <section class="page-steps"><a class="button" style="margin: .5em;">Previous: Entity Class</a> <a class="button" style="margin: .5em;">Next: UIDs</a></section>`,1);function S(t,S){f(S,!1),u();var C=x();c(`h9rasy`,e=>{var t=o(),n=i(t);g(n,()=>b),a(()=>{s.title=`Defining Entities - User Guide - Nymph.js`}),h(e,t)});var w=i(C),T=r(n(w),4),E=r(n(T),2);v(E,{get language(){return y},code:`import {
  Entity,
  EntityUniqueConstraintError,
  HttpError,
  nymphValibotProps,
  sendStateToClient,
  type EntityConstructor,
} from '@nymphjs/nymph';
import { enforceTilmeld, tilmeldValibotProps } from '@nymphjs/tilmeld';
import * as v from 'valibot';

// Let's define a schema for our entity data.
const TodoSchema = v.strictObject({
  // This adds the guid, dates, and tags.
  ...nymphValibotProps,
  // This adds the user, group, access levels, and access control lists.
  ...tilmeldValibotProps,

  // Then we define our own data schema.
  name: v.pipe(v.string(), v.nonEmpty()),
  done: v.boolean(),
});

// Infer the type, leaving out the guid, dates, and tags, which are already
// defined on the Entity class.
type TodoData = Omit<
  v.InferInput<typeof TodoSchema>,
  keyof typeof nymphValibotProps
>;

export interface Todo extends TodoData {}

export class Todo extends Entity<TodoData> {
  // The ETYPE determines which table(s) the data is stored in.
  static ETYPE = 'todo';
  // The class lets Nymph map entities in the DB and client to their classes.
  static class = 'Todo';

  // Let the client use the $archive method.
  protected $clientEnabledMethods = ['$archive'];
  // And let the client update the proper data.
  protected $allowlistData? = ['name', 'done'];
  // Don't let the client modify any tags.
  protected $allowlistTags? = [];

  constructor() {
    super();

    // Data defaults.
    this.name = '';
    this.done = false;
  }

  async $getUniques() {
    // Make sure this isn't a duplicate Todo for this user.
    return [\`\${this.user?.guid}:\${this.name}\`];
  }

  // Since this method modifies the entity's data, send the state to the client
  // after the method runs.
  @sendStateToClient
  async $archive() {
    if (this.$hasTag('archived')) {
      return;
    }
    this.$addTag('archived');
    await this.$save();
  }

  public async $validate() {
    // This returns a plain object, which can be used to validate the entity's
    // complete data, including guid, dates, and tags.
    const obj = this.$getValidatable();
    try {
      v.parse(TodoSchema, obj);
    } catch (e: any) {
      throw new HttpError(
        \`Invalid \${(this.constructor as EntityConstructor).class}: \` +
          (e instanceof v.ValiError
            ? Object.entries(v.flatten(e.issues).nested || {})
                .map(([field, messages]) => \`"\${field}": \${messages}\`)
                .join(', ')
            : e?.message),
        400,
      );
    }
  }

  async $save() {
    const tilmeld = enforceTilmeld(this);
    if (!tilmeld.gatekeeper()) {
      // Only allow logged in users to save.
      throw new Error('You are not logged in.');
    }

    // Validate the entity's data.
    await this.$validate();

    try {
      await super.$save();
    } catch (e: any) {
      if (e instanceof EntityUniqueConstraintError) {
        throw new Error('There is already a todo for that.');
      }
      throw e;
    }
  }
}

// Elsewhere, after initializing Nymph.
import { Todo as TodoClass } from './Todo.js';
// It is important to use the Todo class returned by addEntityClass (or
// getEntityClass) because it has a reference to the instance of Nymph.
const Todo = nymph.addEntityClass(TodoClass);`}),p(T);var D=r(T,2),O=r(n(D),2);v(O,{get language(){return y},code:`import { Entity } from '@nymphjs/client';

export interface TodoData {
  name: string;
  done: boolean;
}

export interface Todo extends TodoData {}

export class Todo extends Entity<TodoData> {
  // The name of the server class. It must match.
  static class = 'Todo';

  constructor() {
    super();

    // Data defaults.
    this.name = '';
    this.done = false;
    // Defining the defaults causes them to be marked dirty. Since they're not,
    // we can mark the whole entity as clean.
    this.$markClean();
  }

  async $archive(): Promise<void> {
    // Since this method modifies the entity's data, pull the state from the
    // server after the method runs.
    return await this.$serverCall('$archive', [], { pullState: true });
  }
}

// Elsewhere, after initializing Nymph.
import { Todo as TodoClass } from './Todo.js';
// It is important to use the Todo class returned by addEntityClass (or
// getEntityClass) because it has a reference to the instance of Nymph.
const Todo = nymph.addEntityClass(TodoClass);`}),p(D),l(20),p(w);var k=r(w,2),A=n(k),j=r(A,2);p(k),e((e,t)=>{d(A,`href`,e),d(j,`href`,t)},[()=>_(`/user-guide/entity-class`),()=>_(`/user-guide/uids`)]),h(t,C),m()}export{S as component};