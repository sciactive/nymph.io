<svelte:head>
  <title>UIDs - User Guide - Nymph.js</title>
</svelte:head>

<section>
  <UIDs />
</section>

<section class="page-steps">
  <a
    href={resolve('user-guide/defining-entities/')}
    class="button"
    style="margin: .5em;"
  >
    Previous: Defining Entities
  </a>
  <a
    href={resolve('user-guide/transactions/')}
    class="button"
    style="margin: .5em;"
  >
    Next: Transactions
  </a>
</section>

<script lang="ts">
  import { resolve } from '$app/paths';
  import UIDs from '#userguide/07-UIDs.md';
</script>
