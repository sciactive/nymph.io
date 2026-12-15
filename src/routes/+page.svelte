<svelte:head>
  <title>Nymph.js - Application Data and Access Framework</title>
</svelte:head>

<section id="banner" style="padding-top: 0;">
  <div class="content">
    <header style="text-align: center; max-width: 980px; margin: 1.5rem auto;">
      <h1 style="padding: 0; margin: 0;">
        <img
          src={asset('images/logo.png')}
          alt="Nymph.js"
          style="width: 100%; max-width: 500px;"
        />
      </h1>
      <p style="font-size: 1.3em;">Application Data and Access Framework</p>
    </header>
    <div class="definition-box" style="max-width: 800px; margin: 2.5rem auto;">
      <p>Nymph<span class="name-teal">.js</span> is</p>
      <ul class="cards">
        <li class="card">
          <span style="display: flex; justify-content: space-between;">
            <span>An <em>Object Graph</em> Persistence Layer</span>
            <span style="opacity: .6;">Nymph</span>
          </span>

          <ul>
            <li>on <strong>MySQL</strong></li>
            <li><strong>PostgreSQL</strong></li>
            <li>or <strong>SQLite3</strong></li>
          </ul>
          <ul>
            <li>with an <strong>API</strong> Server</li>
            <li>
              <span style="display: flex; justify-content: space-between;">
                <span>a <strong>PubSub</strong> Server</span>
                <span>
                  <span
                    class="pubsub-animation"
                    aria-hidden="true"
                    title="Real time server push"
                  ></span>
                </span>
              </span>
            </li>
            <li>and a <strong>front end client library</strong></li>
          </ul>
        </li>
        <li class="card">
          <span style="display: flex; justify-content: space-between;">
            <span>An <em>Identity</em> Management System</span>
            <span style="opacity: .6;">Tilmeld</span>
          </span>

          <ul>
            <li>with granular <strong>access controls</strong></li>
            <li>ability based <strong>permissions</strong></li>
            <li>two factor <strong>authentication</strong></li>
            <li>and <strong>LDAP</strong> integration</li>
          </ul>
        </li>
        <li class="card">
          <span style="display: flex; justify-content: space-between;">
            <span>A <em>Querying</em> System</span>
            <span style="opacity: .6;">NymphQL</span>
          </span>

          <ul>
            <li>
              with a powerful, programmatic <strong>query language</strong>
            </li>
            <li>atomic, nested <strong>transactions</strong></li>
            <li>and <strong>full text</strong> search</li>
            <li>that can be used <strong>from the browser</strong></li>
            <li>with a client-safe <strong>query parser</strong></li>
          </ul>
        </li>
      </ul>
    </div>
    <p style="text-align: center; max-width: 980px; margin: 1.5rem auto;">
      Nymph.js is the framework that powers the <a
        href="https://port87.com"
        target="_blank"
      >
        Port87
      </a>
      email service. It also powers
      <a href="https://forge.sciactive.com/sciactive/nephele" target="_blank">
        Nephele
      </a>'s deduplication adapter.
    </p>
    <p style="text-align: center; max-width: 980px; margin: 1.5rem auto;">
      <a
        href="https://forge.sciactive.com/sciactive/nymphjs"
        target="_blank"
        rel="noreferrer"
        class="button big"
      >
        Nymph.js on SciActive Forge
      </a>
    </p>
  </div>
</section>

<section>
  <header class="major">
    <h2>Features</h2>
  </header>
  <p>
    Write simple JSON search queries, with automatic access control built right
    in, and get updated on the client automatically with any changes. You work
    with the data the same way on both the server and the client.
  </p>
  <div class="features">
    <article>
      <span class="icon"><Icon path={mdiSpeedometer} /></span>
      <div class="content">
        <h3>Fast</h3>
        <p>
          Nymph<span class="name-teal">.js</span> is blazing fast. Not just in
          processing, but Nymph<span class="name-teal">.js</span> can be used for
          rapid prototyping.
        </p>
      </div>
    </article>
    <article>
      <span class="icon"><Icon path={mdiShield} /></span>
      <div class="content">
        <h3>Secure</h3>
        <p>
          Nymph<span class="name-teal">.js</span> provides an optional user and group
          manager called Tilmeld that secures your app based on granular permission
          controls.
        </p>
      </div>
    </article>
    <article>
      <span class="icon"><Icon path={mdiForum} /></span>
      <div class="content">
        <h3>Reactive</h3>
        <p>
          Nymph<span class="name-teal">.js</span>' publish/subscribe server
          makes it easy to build <strong>collaborative</strong> apps. Subscribe to
          queries from the client and be updated when the data changes.
        </p>
      </div>
    </article>
    <article>
      <span class="icon"><Icon path={mdiAtom} /></span>
      <div class="content">
        <h3>Consistent</h3>
        <p>
          Nymph<span class="name-teal">.js</span> supports atomic, nested transactions
          to ensure data integrity. Nothing is actually written to the database until
          the top level transaction is committed.
        </p>
      </div>
    </article>
    <article>
      <span class="icon"><Icon path={mdiTextSearch} /></span>
      <div class="content">
        <h3>Powerful</h3>
        <p>
          Nymph<span class="name-teal">.js</span> provides a robust query language
          with a full text search engine to provide fast results when searching through
          millions of entities.
        </p>
      </div>
    </article>
    <article>
      <span class="icon"><Icon path={mdiSourceRepository} /></span>
      <div class="content">
        <h3>Open Source</h3>
        <p>
          Nymph<span class="name-teal">.js</span> is licensed under the Apache License
          2.0. It's what you need to build the data layer in your app, and can never
          be taken away from you.
        </p>
      </div>
    </article>
  </div>
</section>

<section>
  <header class="major">
    <h2>The Object Graph</h2>
  </header>

  <p>
    Data in Nymph.js applications are stored in objects called <em>
      entities
    </em>. Entities can contain any data representable in JSON <em>and</em>
    other entities. <em>Connecting entities</em> by storing them inside the data
    of other entities creates the <strong>object graph</strong>. Nymph is the
    application <strong>layer</strong> that <strong>persists</strong>
    this object graph to the underlying database.
  </p>
  <p>
    The object graph for a team's task manager app might look something like
    this:
  </p>
  <pre
    class="mermaid"
    style="display: flex; justify-content: center;"
    title="Example Object Graph">
---
config:
  flowchart:
    look: neo
    theme: redux-color
---
flowchart TB
    subgraph projectGraph["Project"]
      Project1@{`{ shape: rect, label: "<b>Project Entity #1</b><br />name: 'Website Redesign'<br />status: 'active'<br />tags: ['q4']" }`}
    end

    subgraph taskGraph["Task"]
      Task1@{`{ shape: rect, label: "<b>Task Entity #1</b><br />title: 'Wireframe home'<br />done: true" }`}
      Task2@{`{ shape: rect, label: "<b>Task Entity #2</b><br />title: 'Build API'<br />done: false" }`}
      Task3@{`{ shape: rect, label: "<b>Task Entity #3</b><br />title: 'QA & launch'<br />done: false" }`}
    end

    projectGraph ~~~ taskGraph

    subgraph attachGraph["Attachment"]
      Attach1@{`{ shape: rect, label: "<b>Attachment Entity #1</b><br />file: 'home-wireframe.fig'<br />sizeKB: 420<br />s3Key: '...'" }`}
      Attach2@{`{ shape: rect, label: "<b>Attachment Entity #2</b><br />file: 'api-contract.docx'<br />sizeKB: 1307<br />s3Key: '...'" }`}
    end

    taskGraph ~~~ attachGraph

    subgraph commentGraph["Comment"]
      Comment1@{`{ shape: rect, label: "<b>Comment Entity #1</b><br />text: 'Looks great!'" }`}
      Comment2@{`{ shape: rect, label: "<b>Comment Entity #2</b><br />text: 'API Contract is ready, Matt.'" }`}
      Comment3@{`{ shape: rect, label: "<b>Comment Entity #3</b><br />text: 'Thanks, Ryan.'" }`}
      Comment2 ~~~ Comment3
    end

    attachGraph ~~~ commentGraph

    subgraph userGraph["User"]
      UserRyan@{`{ shape: rect, label: "<b>User Entity</b><br />username: 'ryan'<br />role: 'project-lead'" }`}
      UserJenna@{`{ shape: rect, label: "<b>User Entity</b><br />username: 'jenna'<br />role: 'designer'" }`}
      UserMatt@{`{ shape: rect, label: "<b>User Entity</b><br />username: 'matt'<br />role: 'backend'" }`}
    end

    commentGraph ~~~ userGraph

    tasksSplit@{`{ shape: fork }`}

    Project1 -->|"lead: ryan"| UserRyan

    Project1 -->|"tasks: [task1, task2, task3]"| tasksSplit
    tasksSplit --> Task1
    tasksSplit --> Task3
    tasksSplit --> Task2

    Task1 -->|"attachments: [attach1]"| Attach1
    Task2 -->|"attachments: [attach2]"| Attach2

    Comment1 -->|"commenter: ryan"| UserRyan
    Comment2 -->|"commenter: ryan"| UserRyan
    Comment3 -->|"commenter: matt"| UserMatt

    Comment1 -->|"target: attach1"| Attach1
    Comment2 -->|"target: task2"| Task2
    Comment3 -->|"target: comment2"| Comment2

    Task1 -->|"assignee: jenna"| UserJenna
    Task3 -->|"assignee: jenna"| UserJenna
    Task2 -->|"assignee: matt"| UserMatt

    Attach1 -->|"uploader: jenna"| UserJenna
    Attach2 -->|"uploader: ryan"| UserRyan
</pre>
  <p>
    Nymph is <a href="https://en.wikipedia.org/wiki/ACID" target="_blank">
      ACID compliant
    </a>. It supports nested, atomic transactions, ensuring database
    consistency.
  </p>
  <p>
    <strong>NymphQL</strong> is the query language that Nymph.js applications use
    to select entities from the object graph. With NymphQL, nearly any application
    that could use a relational database to store its data could just as easily use
    an object graph.
  </p>
  <p>
    NymphQL features a <strong>Full-Text-Search engine</strong>, that works
    consistently across all of its database drivers, with a simple, intuitive
    syntax.
  </p>
  <p>
    <!--
      I don't know what these – characters are. I copied this from Wikipedia, so
      I don't want to change them to hyphens, but they light up in my IDE and
      that concerns me. Whatever ¯\_(ツ)_/¯

      I looked it up. It's an en-dash apparently. https://unicodeplus.com/U+2013
    -->
    Nymph uses the entity–attribute–value model to map the object graph into relational
    data without requiring strict schemas and can use SQLite3, MySQL, or PostgreSQL
    as its database backend. Nymph works anywhere Node.js does, from highly-available
    data center hosted apps to using SQLite in an Electron app.
  </p>
</section>

<section>
  <header class="major">
    <h2>Framework Agnostic</h2>
    <p>Integrate with React, Svelte, Angular, Vue, and more.</p>
  </header>

  <p>
    Querying on the server <em>and</em> client makes it perfect for building complex
    apps with any frontend framework. The HTTP API server integrates anywhere in your
    app, because it's simply an Express middleware.
  </p>

  <p>
    The PubSub server makes synchronizing your client with changes on the server
    fast and reliable. With a reactive framework on the frontend, your UI
    updates immediately.
  </p>
</section>

<section>
  <header class="major">
    <h2>Full API Docs</h2>
  </header>

  <p>
    If you want to really dive deep into Nymph.js, you can also browse the <a
      href="/api/latest/"
      rel="external"
    >
      API docs
    </a>, which covers every part of Nymph.js' API.
  </p>
</section>

<section>
  <header class="major">
    <h2>Made by People</h2>
  </header>

  <p>
    Nymph was <a
      href="https://github.com/sciactive/pines-components/blob/144ce877e1ec9af7fa34c8eb8b11aeb7ae0efb5e/com_entity/common.php"
      target="_blank"
    >
      started in 2009
    </a>
    as part of a framework called
    <a href="https://sourceforge.net/projects/pines/" target="_blank">Pines</a>.
    In 2012, it was spun off into its own project, and in 2021, it was migrated
    to Node.js and renamed Nymph.js. As part of Pines, it powered TECHsmart's
    entire ERP system for over a decade.
  </p>

  <p>
    Nymph.js now powers the <a href="https://port87.com" target="_blank">
      Port87
    </a>
    email service, and is maintained by SciActive Inc.
  </p>

  <p>
    Nymph.js adheres to the <a
      href="https://sciactive.com/human-contribution-policy/version-2-ne/"
      target="_blank"
    >
      SciActive Human Contribution Policy
    </a>.
  </p>

  <div style="display: flex; justify-content: center; align-items: center;">
    <a
      href="https://sciactive.com/human-contribution-policy/version-2-ne/"
      target="_blank"
      style="text-decoration: none; border-bottom: 0;"
    >
      <img
        src="https://sciactive.com/wp-content/uploads/2026/03/Seal-of-Human-Authorship-300.png"
        alt="Seal of Human Authorship"
      />
    </a>
  </div>
</section>

<section class="page-steps">
  <a href={resolve('user-guide/introduction/')} class="button">
    Next: User Guide
  </a>
</section>

<script lang="ts">
  import { onMount } from 'svelte';
  import mermaid from 'mermaid';
  import Icon from '#lib/Icon.svelte';
  import {
    mdiAtom,
    mdiForum,
    mdiShield,
    mdiSourceRepository,
    mdiSpeedometer,
    mdiTextSearch
  } from '@mdi/js';

  import { resolve, asset } from '$app/paths';

  onMount(() => {
    mermaid.run({
      querySelector: '.mermaid'
    });
  });
</script>

<style>
  .pubsub-animation {
    display: inline-flex;
    align-items: center;
    vertical-align: middle;
    position: relative;
    width: 42px;
    height: 16px;
    margin-left: 0.55rem;

    /* Nodes */
    background:
    /* Server node */
      radial-gradient(
        circle at 5px 50%,
        var(--nymph-indigo) 4px,
        transparent 4.5px
      ),
      /* Client node */
      radial-gradient(
          circle at calc(100% - 5px) 50%,
          var(--nymph-indigo) 4px,
          transparent 4.5px
        );
  }

  /* L'internet (a dotted line) */
  .pubsub-animation::before {
    content: '';
    position: absolute;
    left: 9px;
    right: 9px;
    top: 50%;
    height: 2px;
    transform: translateY(-50%);
    background-image: radial-gradient(circle, #b8c0d4 1px, transparent 1.2px);
    background-size: 5px 2px;
    background-repeat: repeat-x;
  }

  /* Pcket */
  .pubsub-animation::after {
    content: '';
    position: absolute;
    left: 3px;
    top: 50%;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: var(--nymph-teal);
    box-shadow: 0 0 0 2px rgba(36, 142, 123, 0.25);
    transform: translateY(-50%);
    animation: pubsub-packet 2.4s cubic-bezier(0.4, 0, 0.2, 1) infinite;
  }

  @keyframes pubsub-packet {
    0%,
    10% {
      left: 2px;
      opacity: 0;
      transform: translateY(-50%) scale(0.6);
    }
    20% {
      left: 2px;
      opacity: 1;
      transform: translateY(-50%) scale(1.15);
    }
    65% {
      left: calc(100% - 8px);
      opacity: 1;
      transform: translateY(-50%) scale(1);
    }
    80% {
      left: calc(100% - 8px);
      opacity: 1;
      transform: translateY(-50%) scale(1.45);
      box-shadow: 0 0 0 5px rgba(36, 142, 123, 0);
    }
    90%,
    100% {
      left: calc(100% - 8px);
      opacity: 0;
      transform: translateY(-50%) scale(0.6);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .pubsub-animation::after {
      animation: none;
      left: 50%;
      transform: translate(-50%, -50%);
    }
  }
</style>
