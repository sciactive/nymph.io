<svelte:head>
  <title>Entity Class - User Guide - Nymph.js</title>
</svelte:head>

<section>
  <EntityClass />
</section>

<section class="page-steps">
  <a
    href={resolve('user-guide/subscribing-to-queries/')}
    class="button"
    style="margin: .5em;"
  >
    Previous: Subscribing to Queries
  </a>
  <a
    href={resolve('user-guide/defining-entities/')}
    class="button"
    style="margin: .5em;"
  >
    Next: Defining Entities
  </a>
</section>

<script lang="ts">
  import { resolve } from '$app/paths';
  import EntityClass from '#userguide/05-Entity-Class.md';
</script>
