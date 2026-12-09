<svelte:head>
  <title>Access Controls - User Guide - Nymph.js</title>
</svelte:head>

<section>
  <AccessControls />
</section>

<section class="page-steps">
  <a
    href={resolve('user-guide/client-server-security/')}
    class="button"
    style="margin: .5em;"
  >
    Previous: Client-Server Security
  </a>
  <a
    href={resolve('user-guide/export-and-import/')}
    class="button"
    style="margin: .5em;"
  >
    Next: Export and Import
  </a>
</section>

<script lang="ts">
  import { resolve } from '$app/paths';
  import AccessControls from '#userguide/11-Access-Controls.md';
</script>
