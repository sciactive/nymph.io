<svelte:head>
  <title>Introduction - User Guide - Nymph.js</title>
</svelte:head>

<section>
  <Introduction />
</section>

<section class="page-steps">
  <a href={resolve('/')} class="button" style="margin: .5em;">
    Previous: Homepage
  </a>
  <a
    href={resolve('user-guide/creating-entities/')}
    class="button"
    style="margin: .5em;"
  >
    Next: Creating Entities
  </a>
</section>

<script lang="ts">
  import { resolve } from '$app/paths';
  import Introduction from '#userguide/01-Introduction.md';
</script>
