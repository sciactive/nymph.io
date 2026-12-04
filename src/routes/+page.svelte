<svelte:head>
  <title>Nymph.js - Application Data and Access Framework</title>
</svelte:head>

<section id="banner" style="padding-top: 0;">
  <div class="content">
    <header style="text-align: center; max-width: 980px; margin: 1.5rem auto;">
      <h1 style="padding: 0; margin: 0;">
        <img
          src={asset('/images/logo.png')}
          alt="Nymph.js"
          style="width: 100%; max-width: 500px;"
        />
      </h1>
      <p style="font-size: 1.3em;">
        Application Data and Access Framework for Node.js and the browser.
      </p>
    </header>
    <div class="nymph-features" style="max-width: 800px; margin: 2.5rem auto;">
      <p>Nymph<span class="name-teal">.js</span> is</p>
      <ul>
        <li>
          <span style="display: flex; justify-content: space-between;">
            <span>An <em>Object Relational Mapper</em></span>
            <span>Nymph</span>
          </span>

          <ul>
            <li>for <strong>MySQL</strong></li>
            <li><strong>PostgreSQL</strong></li>
            <li>or <strong>SQLite3</strong></li>
          </ul>
          <ul>
            <li>with a <strong>REST</strong> Server</li>
            <li>
              <span style="display: flex; justify-content: space-between;">
                <span>a <strong>PubSub</strong> Server</span>
                <span
                  ><span
                    class="pubsub-animation"
                    aria-hidden="true"
                    title="Real time server push"
                  ></span></span
                >
              </span>
            </li>
            <li>and a full featured <strong>front end client</strong></li>
          </ul>
        </li>
        <li>
          <span style="display: flex; justify-content: space-between;">
            <span>A <em>User and Group</em> Manager</span>
            <span>Tilmeld</span>
          </span>

          <ul>
            <li>with granular <strong>access controls</strong></li>
            <li>two factor <strong>authentication</strong></li>
            <li>and <strong>LDAP</strong> integration</li>
          </ul>
        </li>
        <li>
          <span style="display: flex; justify-content: space-between;">
            <span>A <em>Querying</em> System</span>
            <span>NymphQL</span>
          </span>

          <ul>
            <li>with a powerful <strong>query language</strong></li>
            <li>atomic, nested <strong>transactions</strong></li>
            <li><strong>full text</strong> search</li>
            <li>a client safe <strong>query parser</strong></li>
          </ul>
        </li>
      </ul>
    </div>
    <p style="text-align: center; max-width: 980px; margin: 1.5rem auto;">
      Nymph.js is the framework that powers the <a
        href="https://port87.com"
        target="_blank">Port87</a
      >
      email service. It also powers
      <a href="https://forge.sciactive.com/sciactive/nephele" target="_blank"
        >Nephele</a
      >'s deduplication adapter.
    </p>
    <p style="text-align: center; max-width: 980px; margin: 1.5rem auto;">
      <a
        href="https://forge.sciactive.com/sciactive/nymphjs"
        target="_blank"
        rel="noreferrer"
        class="button big">Nymph.js on SciActive Forge</a
      >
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
        <h3>Speedy</h3>
        <p>
          Nymph.js is fast. Not just in processing, but Nymph.js can be used for
          rapid prototyping.
        </p>
      </div>
    </article>
    <article>
      <span class="icon"><Icon path={mdiShield} /></span>
      <div class="content">
        <h3>Secure</h3>
        <p>
          Nymph.js provides an optional user and group manager called Tilmeld
          that secures your app based on granular permission controls.
        </p>
      </div>
    </article>
    <article>
      <span class="icon"><Icon path={mdiForum} /></span>
      <div class="content">
        <h3>Reactive</h3>
        <p>
          Nymph.js' publish/subscribe server makes it easy to build <strong
            >collaborative</strong
          > apps. Subscribe to queries from the client and be updated when the queries'
          results have changed.
        </p>
      </div>
    </article>
    <article>
      <span class="icon"><Icon path={mdiAtom} /></span>
      <div class="content">
        <h3>Atomic Transactions</h3>
        <p>
          Nymph.js supports atomic, nested transactions to ensure data
          integrity. Nothing is actually written to the database until the top
          level transaction is committed.
        </p>
      </div>
    </article>
    <article>
      <span class="icon"><Icon path={mdiTextSearch} /></span>
      <div class="content">
        <h3>Full Text Search</h3>
        <p>
          Nymph.js provides a full text search engine to provide fast results
          when searching through millions of entities.
        </p>
      </div>
    </article>
    <article>
      <span class="icon"><Icon path={mdiSourceRepository} /></span>
      <div class="content">
        <h3>Open Source</h3>
        <p>
          Nymph.js is licensed under the Apache-2 license. It provides all you
          need to build the data layer in your app on both the server and the
          client.
        </p>
      </div>
    </article>
  </div>
</section>

<section>
  <header class="major">
    <h2>Framework Agnostic</h2>
    <p>
      Nymph.js is very easy to integrate into React, Svelte, Angular, Vue, and
      more.
    </p>
  </header>

  <p>
    Nymph.js' easy querying on the server and client makes it perfect for
    building complex apps with any frontend framework. Because you don't have to
    write SQL, almost all of your logic can be on the client side, if you
    prefer. You can also use backend logic in the client as if it were written
    on the frontend with asynchronous server method calls. You can even use
    generator functions for streamed communication on long running tasks.
  </p>
  <p>
    Nymph's REST server package makes it easy to integrate anywhere in your app.
    It provides an Express middleware that you can place on any convenient
    endpoint.
  </p>
  <p>
    Nymph's PubSub server package makes synchronizing your client with changes
    on the server super easy. With a reactive framework on the frontend, your UI
    will update in near real-time to changes to your data.
  </p>
</section>

<section>
  <header class="major">
    <h2>Full API Docs</h2>
  </header>

  <p>
    If you want to really dive deep into Nymph.js, you can also browse the <a
      href="/api/latest/"
      rel="external">API docs</a
    >, which covers every part of Nymph.js' API.
  </p>
</section>

<section>
  <header class="major">
    <h2>Migration</h2>
  </header>

  <p>
    Nymph was started in 2009 as part of a framework called
    <a href="https://sourceforge.net/projects/pines/" target="_blank">Pines</a>.
    In 2012, it was spun off into its own project, and in 2021, it was migrated
    to Node.js and renamed Nymph.js. As part of Pines, it powered TECHsmart's
    entire ERP system for over a decade. You can also visit
    <a href="/legacy/" rel="external">the site for the legacy version</a>.
  </p>
</section>

<section class="page-steps">
  <a href={resolve('/user-guide/introduction')} class="button"
    >Next: User Guide</a
  >
</section>

<script lang="ts">
  import Icon from '$lib/Icon.svelte';
  import {
    mdiAtom,
    mdiForum,
    mdiShield,
    mdiSourceRepository,
    mdiSpeedometer,
    mdiTextSearch
  } from '@mdi/js';

  import { resolve, asset } from '$app/paths';
</script>

<style>
  .nymph-features {
    padding: 0 1rem;
    color: var(--nymph-text);
    line-height: 1.5;
  }

  .nymph-features > p {
    font-size: 1.15rem;
    font-weight: 600;
    color: var(--nymph-indigo);
    margin: 0 0 1rem;
  }

  .nymph-features > p .name-teal {
    color: var(--nymph-teal);
  }

  /* Top-level feature cards */
  .nymph-features > ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 1.25rem;
  }

  .nymph-features > ul > li {
    background: var(--nymph-surface);
    border: 1px solid var(--nymph-border);
    border-left: 4px solid var(--nymph-indigo);
    border-radius: 10px;
    padding: 1.1rem 1.25rem;
    font-weight: 600;
    font-size: 1.05rem;
    color: var(--nymph-indigo);
  }

  /* Nested sub-lists */
  .nymph-features > ul > li > ul {
    list-style: none;
    padding: 0;
    margin: 0.75rem 0 0;
    display: grid;
    gap: 0.35rem;
    font-weight: 400;
    font-size: 0.96rem;
    color: var(--nymph-text);
  }

  /* Visually separate multiple sub-lists inside the same card */
  .nymph-features > ul > li > ul + ul {
    margin-top: 0.75rem;
    padding-top: 0.75rem;
    border-top: 1px dashed var(--nymph-border);
  }

  .nymph-features > ul > li > ul > li {
    position: relative;
    padding-left: 1.25rem;
  }

  .nymph-features > ul > li > ul > li::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0.52em;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background-color: var(--nymph-teal);
  }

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
