{@render children()}

<script module>
  export {
    default as h1,
    default as h2,
    default as h3,
    default as h4,
    default as h5,
    default as h6
  } from './docs/Heading.svelte';
  export { default as table } from './docs/Table.svelte';
  export { default as a } from './docs/Anchor.svelte';
</script>

<script>
  let { children } = $props();
</script>
