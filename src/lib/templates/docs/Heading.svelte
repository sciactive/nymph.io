{#if level == 1}
  <header class="major">
    <h1 {id} style="font-size: 3em;">{@render children()}</h1>
  </header>
{:else if level == 2}
  <header class="major">
    <h2 {id}>
      {@render children()}
    </h2>
  </header>
{:else}
  <svelte:element this={`h${level}`} {id}>
    {@render children()}
  </svelte:element>
{/if}

<script>
  let { level, id, children } = $props();
</script>
