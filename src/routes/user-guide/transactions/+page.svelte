<svelte:head>
  <title>Transactions - User Guide - Nymph.js</title>
</svelte:head>

<section>
  <Transactions />
</section>

<section class="page-steps">
  <a href={resolve('user-guide/uids/')} class="button" style="margin: .5em;">
    Previous: UIDs
  </a>
  <a
    href={resolve('user-guide/full-text-search/')}
    class="button"
    style="margin: .5em;"
  >
    Next: Full Text Search
  </a>
</section>

<script lang="ts">
  import { resolve } from '$app/paths';
  import Transactions from '#userguide/08-Transactions.md';
</script>
