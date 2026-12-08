<svelte:head>
  <title>Defining Entities - User Guide - Nymph.js</title>
</svelte:head>

<section>
  <DefiningEntities />
</section>

<section class="page-steps">
  <a
    href={resolve('user-guide/entity-class/')}
    class="button"
    style="margin: .5em;"
  >
    Previous: Entity Class
  </a>
  <a href={resolve('user-guide/uids/')} class="button" style="margin: .5em;">
    Next: UIDs
  </a>
</section>

<script lang="ts">
  import { resolve } from '$app/paths';
  import DefiningEntities from '#userguide/06-Defining-Entities.md';
</script>
