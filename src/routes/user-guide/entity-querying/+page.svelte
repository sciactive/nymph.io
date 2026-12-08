<svelte:head>
  <title>Entity Querying - User Guide - Nymph.js</title>
</svelte:head>

<section>
  <EntityQuerying />
</section>

<section class="page-steps">
  <a
    href={resolve('user-guide/creating-entities/')}
    class="button"
    style="margin: .5em;"
  >
    Previous: Creating Entities
  </a>
  <a
    href={resolve('user-guide/subscribing-to-queries/')}
    class="button"
    style="margin: .5em;"
  >
    Next: Subscribing to Queries
  </a>
</section>

<script lang="ts">
  import { resolve } from '$app/paths';
  import EntityQuerying from '#userguide/03-Entity-Querying.md';
</script>
