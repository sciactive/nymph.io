<svelte:head>
  <title>Nymph - Packages - Nymph.js</title>
  {@html github}
</svelte:head>

<section>
  <header class="major">
    <h1 style="font-size: 3em;">Nymph</h1>
  </header>

  <p>
    Nymph.js includes a relational Object Graph Persistence Layer (Nymph) with
    nested, atomic transactions, a powerful query language, a user and group
    manager (Tilmeld) with granular access controls, a REST server, a
    publish/subscribe server (PubSub) for real time collaboration, and a client
    for Node.js and the browser. It allows rapid prototyping and production
    ready speed and features.
  </p>

  <p>
    Nymph uses the entity–attribute–value model and can use SQLite3, MySQL, or
    PostgreSQL as its database backend. You can use SQLite in development, and
    MySQL or Postgres in production. You can even use Nymph.js with SQLite in an
    Electron app.
  </p>

  <p>
    Nymph.js is the framework that powers the <a
      href="https://port87.com"
      target="_blank">Port87</a
    >
    email service. It also powers
    <a href="https://forge.sciactive.com/sciactive/nephele" target="_blank"
      >Nephele</a
    >'s deduplication adapter.
  </p>

  <p>
    The Nymph package provides the base level classes and utilities to query the
    database, save data to it, and define different data types.
  </p>

  <header class="major">
    <h2>Installation</h2>
  </header>

  <Highlight language={bash} code={`npm install --save @nymphjs/nymph`} />

  <header class="major">
    <h2>Drivers</h2>
  </header>

  <p>
    To use Nymph, you need a database driver. Nymph.js provides a <a
      href={resolve('/packages/driver-mysql')}>MySQL driver</a
    >, a <a href={resolve('/packages/driver-postgresql')}>PostgreSQL driver</a>,
    and a <a href={resolve('/packages/driver-sqlite3')}>SQLite3 driver</a>. They
    all provide the exact same functionality (with the exception of
    alphanumerical sort order, which is dependent on database collation).
  </p>

  <header class="major">
    <h2>Usage</h2>
  </header>

  <p>Here's an overview:</p>

  <Highlight
    language={typescript}
    code={`// main.ts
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
}`}
  />

  <Highlight
    language={typescript}
    code={`// Todo.ts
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
}`}
  />

  <header class="major">
    <h2>Options</h2>
  </header>

  <p>
    See the <a
      href="https://forge.sciactive.com/sciactive/nymphjs/src/branch/master/packages/nymph/src/conf/index.ts"
      target="_blank"
      rel="external noreferrer">config declaration file</a
    >.
  </p>

  <header class="major">
    <h2>Live Migrations</h2>
  </header>

  <p>
    Sometimes database changes can be live migrated. In these cases, running <code
      >needsMigration()</code
    > will tell you about them, and the docblock for that method will give you more
    information. You should always run this method after updating to a new version
    of Nymph to see what needs to be migrated, if anything.
  </p>
  <p>
    If a migration is needed, you should export the DB in the version you were
    using before, in case anything goes wrong during the migration.
  </p>
  <p>
    The next step is to use the <code>liveMigration(migrationType)</code> method with
    the correct migration type.
  </p>
  <p>
    If required (explained in the docblock), you might then need to run a
    specific import on all of your entities. This is very important, and you
    might not be able to use new features or upgrade further without performing
    this step.
  </p>
  <p>
    Note that you can always export the DB in the version you were previously
    using, completely clear the DB (drop all of the tables), then import the DB
    in the new version.
  </p>
</section>

<script lang="ts">
  import Highlight from 'svelte-highlight';
  import bash from 'svelte-highlight/languages/bash';
  import typescript from 'svelte-highlight/languages/typescript';
  import github from 'svelte-highlight/styles/github';

  import { resolve } from '$app/paths';
</script>
