<svelte:window onresize={handleWindowResize} />
<svelte:head>
  <meta
    name="description"
    content="Data and Access Framework for Node.js applications featuring the Nymph object graph persistence layer, NymphQL queries, PubSub sync, and Tilmeld identity management."
  />
  <meta
    property="og:title"
    content="Nymph.js - Application Data and Access Framework"
  />
  <meta property="og:type" content="website" />
  <meta property="og:url" content="https://nymph.io/" />
  <meta property="og:site_name" content="Nymph.js" />
  <meta
    property="og:description"
    content="Data and Access Framework for Node.js applications featuring the Nymph object graph persistence layer, NymphQL queries, PubSub sync, and Tilmeld identity management."
  />
  <meta property="og:image" content="https://nymph.io/images/og-image.jpg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:type" content="image/jpeg" />

  <link
    rel="icon"
    href={asset('images/cropped-logo-32x32.png')}
    sizes="32x32"
  />
  <link
    rel="icon"
    href={asset('images/cropped-logo-192x192.png')}
    sizes="192x192"
  />
  <link
    rel="apple-touch-icon"
    href={asset('images/cropped-logo-180x180.png')}
  />
  <meta
    name="msapplication-TileImage"
    content={asset('images/cropped-logo-270x270.png')}
  />
  <link rel="stylesheet" href={asset('css/main.css')} />
</svelte:head>

<!-- Main -->
<div
  id="main"
  onclick={setSidebarInactive}
  onkeypress={(event) => event.key === 'Enter' || setSidebarInactive()}
  tabindex="0"
  role="button"
>
  <div class="inner">
    <Header />

    {@render children?.()}

    <!-- Footer -->
    <footer id="footer">
      <p class="copyright">
        &copy; SciActive Inc. All rights reserved. Design by:
        <a href="https://html5up.net">HTML5 UP</a>.
      </p>
    </footer>
  </div>
</div>

<!-- Sidebar -->
<!-- svelte-ignore a11y_no_noninteractive_element_interactions -->
<div
  id="sidebar"
  class:inactive={sidebarInactive}
  onclick={handleSidebarLinkActivate}
  onkeypress={handleSidebarLinkActivate}
  role="navigation"
>
  <div class="inner">
    <!-- Logo -->
    <section id="top-panel" class="alt">
      <div class="title">
        <img class="logo" src={asset('images/web-logo.png')} alt="SciActive" />
        <span class="name">SciActive</span>
      </div>
    </section>

    <!-- Menu -->
    <nav id="menu">
      <ul>
        <li><a href={resolve('/')}>Homepage</a></li>
        <li>
          <span class="opener static">User Guide</span>
          <ul>
            <li>
              <a href={resolve('user-guide/introduction/')}>Introduction</a>
            </li>
            <li>
              <a href={resolve('user-guide/creating-entities/')}>
                Creating Entities
              </a>
            </li>
            <li>
              <a href={resolve('user-guide/entity-querying/')}>
                Entity Querying
              </a>
            </li>
            <li>
              <a href={resolve('user-guide/subscribing-to-queries/')}>
                Subscribing to Queries
              </a>
            </li>
            <li>
              <a href={resolve('user-guide/entity-class/')}>Entity Class</a>
            </li>
            <li>
              <a href={resolve('user-guide/defining-entities/')}>
                Defining Entities
              </a>
            </li>
            <li>
              <a href={resolve('user-guide/uids/')}>UIDs</a>
            </li>
            <li>
              <a href={resolve('user-guide/transactions/')}>Transactions</a>
            </li>
            <li>
              <a href={resolve('user-guide/full-text-search/')}>
                Full Text Search
              </a>
            </li>
            <li>
              <a href={resolve('user-guide/client-server-security/')}>
                Client-Server Security
              </a>
            </li>
            <li>
              <a href={resolve('user-guide/access-controls/')}>
                Access Controls
              </a>
            </li>
            <li>
              <a href={resolve('user-guide/export-and-import/')}>
                Export and Import
              </a>
            </li>
          </ul>
        </li>
        <li>
          <span class="opener static">Packages</span>
          <ul>
            <li>
              <a href={resolve('packages/nymph/')}>Nymph</a>
            </li>
            <li>
              <a href={resolve('packages/driver-mysql/')}>MySQL Driver</a>
            </li>
            <li>
              <a href={resolve('packages/driver-postgresql/')}>
                PostgreSQL Driver
              </a>
            </li>
            <li>
              <a href={resolve('packages/driver-sqlite3/')}>SQLite3 Driver</a>
            </li>
            <li>
              <a href={resolve('packages/server/')}>API Server</a>
            </li>
            <li>
              <a href={resolve('packages/pubsub/')}>PubSub Server</a>
            </li>
            <li>
              <a href={resolve('packages/client/')}>Client</a>
            </li>
            <li>
              <a href={resolve('packages/tilmeld/')}>Tilmeld</a>
            </li>
            <li>
              <a href={resolve('packages/tilmeld-client/')}>Tilmeld Client</a>
            </li>
            <li>
              <a href={resolve('packages/tilmeld-components/')}>
                Tilmeld Components
              </a>
            </li>
            <li>
              <a href={resolve('packages/tilmeld-setup/')}>Tilmeld Setup</a>
            </li>
            <li>
              <a href={resolve('packages/sorter/')}>Entity Sorter</a>
            </li>
            <li>
              <a href={resolve('packages/query-parser/')}>Query Parser</a>
            </li>
            <li>
              <a href={resolve('packages/guid/')}>GUID Generator</a>
            </li>
          </ul>
        </li>
      </ul>
    </nav>

    <!-- Section -->
    <section>
      <header class="major">
        <h2>Get in touch</h2>
      </header>
      <p>
        Nymph.js is a product of SciActive Inc. You can contact SciActive by
        email or post, or follow on Mastodon.
      </p>
      <ul class="contact">
        <li class="icon">
          <Icon path={mdiMastodon} />
          <a
            href="https://port87.social/@hperrin"
            target="_blank"
            rel="noreferrer"
          >
            @hperrin@port87.social on Mastodon
          </a>
        </li>
        <li class="icon">
          <Icon path={mdiEmail} />
          <a href="mailto:someone@example.com" bind:this={email}>
            (loading...)
          </a>
        </li>
        <li class="icon">
          <Icon path={mdiMapMarker} />
          SciActive Inc<br />
          310 S Twin Oaks Valley Rd #107<br />
          PMB 422<br />
          San Marcos, CA 92078
        </li>
      </ul>
    </section>
  </div>

  {#if smallWindow}
    <a
      href="#sidebar"
      class="toggle"
      onclick={(event) => {
        // Prevent default.
        event.preventDefault();
        event.stopPropagation();

        // Toggle.
        sidebarInactive = !sidebarInactive;
      }}
      title="Toggle Sidebar"
    >
      <Icon path={mdiMenu} />
    </a>
  {/if}
</div>

<script lang="ts">
  import type { Snippet } from 'svelte';
  import { onMount } from 'svelte';
  import { mdiEmail, mdiMapMarker, mdiMenu, mdiMastodon } from '@mdi/js';
  import '@twinkleplop/theme-github';
  import { resolve, asset } from '$app/paths';
  import Header from '#lib/Header.svelte';
  import Icon from '#lib/Icon.svelte';

  interface Props {
    children?: Snippet;
  }
  let { children }: Props = $props();

  let email: HTMLAnchorElement | undefined = $state();
  let sidebarInactive = $state(false);
  let smallWindow = $state(false);

  onMount(() => {
    const contactEmail = ['port87.com', 'hperrin'].reverse().join('@');
    if (email) {
      email.href = 'mailto:' + contactEmail;
      email.textContent = contactEmail;
    }

    document.body.classList.remove('is-preload');
    setSidebarInactive();
  });

  let resizeTimeout: any;

  function handleWindowResize() {
    setSidebarInactive();

    if (!document.body) {
      return;
    }

    // Mark as resizing.
    document.body.classList.add('is-resizing');

    // Unmark after delay.
    clearTimeout(resizeTimeout);

    resizeTimeout = setTimeout(function () {
      document.body.classList.remove('is-resizing');
    }, 100);
  }

  function setSidebarInactive() {
    smallWindow = window.innerWidth <= 1280;
    sidebarInactive = smallWindow;
  }

  function handleSidebarLinkActivate(event: MouseEvent | KeyboardEvent) {
    if ('href' in (event.target ?? {})) {
      setSidebarInactive();
    }
  }
</script>
