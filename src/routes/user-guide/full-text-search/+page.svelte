<svelte:head>
  <title>Full Text Search - User Guide - Nymph.js</title>
</svelte:head>

<section>
  <FullTextSearch />
</section>

<section class="page-steps">
  <a
    href={resolve('user-guide/transactions/')}
    class="button"
    style="margin: .5em;"
  >
    Previous: Transactions
  </a>
  <a
    href={resolve('user-guide/client-server-security/')}
    class="button"
    style="margin: .5em;"
  >
    Next: Client-Server Security
  </a>
</section>

<script lang="ts">
  import { resolve } from '$app/paths';
  import FullTextSearch from '#userguide/09-Full-Text-Search.md';
</script>
