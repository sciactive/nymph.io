<a
  href={myHref}
  target={myHref.startsWith('https://') && !href.startsWith('https://nymph.io/')
    ? '_blank'
    : '_self'}
>
  {@render children()}
</a>

<script>
  import { resolve } from '$app/paths';
  import { page } from '$app/state';
  let { href, children } = $props();

  let myHref = $derived.by(() => {
    if (href.startsWith('../') && href.endsWith('/README.md')) {
      return resolve(
        // @ts-ignore
        `packages/${href.slice('../'.length, -1 * '/README.md'.length)}/`
      );
    }

    if (href.startsWith('src/') && page.route.id?.startsWith('/packages/')) {
      return `https://forge.sciactive.com/sciactive/nymphjs/src/branch/master${page.route.id}/${href}`;
    }

    return href;
  });
</script>
