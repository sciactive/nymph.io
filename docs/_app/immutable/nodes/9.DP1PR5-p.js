import{B as e,E as t,G as n,J as r,K as i,L as a,T as o,U as s,_ as c,at as l,l as u,m as d,nt as f,ot as p,tt as m,w as h,x as g}from"../chunks/H09IMVH7.js";import{o as _}from"../chunks/8y-qEzhb.js";import"../chunks/xihTtKlq.js";import"../chunks/D8EN8fFf.js";import{t as v}from"../chunks/D_gJAAal.js";import{t as y}from"../chunks/BF3MJUBc.js";import{t as b}from"../chunks/DDTgMnDM.js";import{t as x}from"../chunks/Ciszbs-_.js";var S=t(`<section><header class="major"><h1 style="font-size: 3em;">Nymph</h1></header> <p>Nymph.js includes a relational Object Graph Persistence Layer (Nymph) with
    nested, atomic transactions, a powerful query language, a user and group
    manager (Tilmeld) with granular access controls, a REST server, a
    publish/subscribe server (PubSub) for real time collaboration, and a client
    for Node.js and the browser. It allows rapid prototyping and production
    ready speed and features.</p> <p>Nymph uses the entity–attribute–value model and can use SQLite3, MySQL, or
    PostgreSQL as its database backend. You can use SQLite in development, and
    MySQL or Postgres in production. You can even use Nymph.js with SQLite in an
    Electron app.</p> <p>Nymph.js is the framework that powers the <a href="https://port87.com" target="_blank">Port87</a> email service. It also powers <a href="https://forge.sciactive.com/sciactive/nephele" target="_blank">Nephele</a>'s deduplication adapter.</p> <p>The Nymph package provides the base level classes and utilities to query the
    database, save data to it, and define different data types.</p> <header class="major"><h2>Installation</h2></header> <!> <header class="major"><h2>Drivers</h2></header> <p>To use Nymph, you need a database driver. Nymph.js provides a <a>MySQL driver</a>, a <a>PostgreSQL driver</a>,
    and a <a>SQLite3 driver</a>. They
    all provide the exact same functionality (with the exception of
    alphanumerical sort order, which is dependent on database collation).</p> <header class="major"><h2>Usage</h2></header> <p>Here's an overview:</p> <!> <!> <header class="major"><h2>Options</h2></header> <p>See the <a href="https://forge.sciactive.com/sciactive/nymphjs/src/branch/master/packages/nymph/src/conf/index.ts" target="_blank" rel="external noreferrer">config declaration file</a>.</p> <header class="major"><h2>Live Migrations</h2></header> <p>Sometimes database changes can be live migrated. In these cases, running <code>needsMigration()</code> will tell you about them, and the docblock for that method will give you more
    information. You should always run this method after updating to a new version
    of Nymph to see what needs to be migrated, if anything.</p> <p>If a migration is needed, you should export the DB in the version you were
    using before, in case anything goes wrong during the migration.</p> <p>The next step is to use the <code>liveMigration(migrationType)</code> method with
    the correct migration type.</p> <p>If required (explained in the docblock), you might then need to run a
    specific import on all of your entities. This is very important, and you
    might not be able to use new features or upgrade further without performing
    this step.</p> <p>Note that you can always export the DB in the version you were previously
    using, completely clear the DB (drop all of the tables), then import the DB
    in the new version.</p></section>`);function C(t,C){f(C,!1),u();var w=S();c(`1p50s03`,e=>{var t=o(),n=i(t);g(n,()=>x),a(()=>{s.title=`Nymph - Packages - Nymph.js`}),h(e,t)});var T=r(n(w),12);v(T,{get language(){return b},code:`npm install --save @nymphjs/nymph`});var E=r(T,4),D=r(n(E)),O=r(D,2),k=r(O,2);l(),p(E);var A=r(E,6);v(A,{get language(){return y},code:`// main.ts
import { Nymph } from '@nymphjs/nymph';
import MySQLDriver from '@nymphjs/driver-mysql';
import TodoClass from './Todo';

const mysqlConfig = {
  host: 'your_db_host',
  database: 'your_database',
  user: 'your_user',
  password: 'your_password',
};

// Create a new instance of Nymph.
const nymph = new Nymph({}, new MySQLDriver(mysqlConfig));
// addEntityClass returns the class you should use for this instance of Nymph.
const Todo = nymph.addEntityClass(TodoClass);

// You are set up. Now you can use entity classes like \`Todo\` to store data,
// and Nymph's query methods like \`getEntities\` to retrieve them.

async function run() {
  const myEntity = await Todo.factory();
  myEntity.text = 'Get it done!';
  await myEntity.$save();

  const otherPendingTodos = await nymph.getEntities(
    { class: Todo },
    {
      type: '&',
      '!guid': myEntity.guid,
      equal: ['done', false],
    },
  );

  const total = otherPendingTodos.length;
  const single = total === 1;
  console.log(
    \`Besides the one I just created, there \${
      single ? 'is' : 'are'
    } \${total} pending todo\${single ? '' : 's'} in the database.\`,
  );
}`});var j=r(A,2);v(j,{get language(){return y},code:`// Todo.ts
import { Entity } from '@nymphjs/nymph';

export interface TodoData {
  text: string;
  done: boolean;
}

export interface Todo extends TodoData {}

export class Todo extends Entity<TodoData> {
  static ETYPE = 'todo'; // This is used for the table name(s) in the DB.
  static class = 'Todo'; // This is used to map references to their class.

  constructor() {
    super();

    this.text = '';
    this.done = false;
  }

  async $getOtherTodos() {
    // this.$nymph (or this.nymph in a static function) is the instance of Nymph
    // this entity was loaded with. Creating transactions will create a new
    // instance of Nymph, so it could be a transactional instance.
    const otherTodos = await this.$nymph.getEntities(
      { class: Todo },
      {
        type: '!&',
        guid: this.guid,
      },
    );
    return otherTodos;
  }
}`}),l(16),p(w),e((e,t,n)=>{d(D,`href`,e),d(O,`href`,t),d(k,`href`,n)},[()=>_(`/packages/driver-mysql`),()=>_(`/packages/driver-postgresql`),()=>_(`/packages/driver-sqlite3`)]),h(t,w),m()}export{C as component};