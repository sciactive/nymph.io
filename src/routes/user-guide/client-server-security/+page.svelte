<svelte:head>
  <title>Client-Server Security - User Guide - Nymph.js</title>
</svelte:head>

<section>
  <ClientServerSecurity />
</section>

<section class="page-steps">
  <a
    href={resolve('user-guide/full-text-search/')}
    class="button"
    style="margin: .5em;"
  >
    Previous: Full Text Search
  </a>
  <a
    href={resolve('user-guide/access-controls/')}
    class="button"
    style="margin: .5em;"
  >
    Next: Access Controls
  </a>
</section>

<script lang="ts">
  import { resolve } from '$app/paths';
  import ClientServerSecurity from '#userguide/10-Client-Server-Security.md';
</script>
