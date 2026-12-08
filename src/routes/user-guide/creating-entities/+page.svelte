<svelte:head>
  <title>Creating Entities - User Guide - Nymph.js</title>
</svelte:head>

<section>
  <CreatingEntities />
</section>

<section class="page-steps">
  <a href={resolve('user-guide/introduction/')} class="button">
    Previous: Introduction
  </a>
  <a href={resolve('user-guide/entity-querying/')} class="button">
    Next: Entity Querying
  </a>
</section>

<script lang="ts">
  import { resolve } from '$app/paths';
  import CreatingEntities from '#userguide/02-Creating-Entities.md';
</script>
