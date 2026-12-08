<!-- Header -->
<header id="header">
  <div class="logo">
    <a href={resolve('/')} class="logo">
      <strong style="color: var(--nymph-indigo);">
        Nymph<span style="color: var(--nymph-teal);">.js</span>
      </strong>
    </a>
  </div>
  <ul class="icons">
    <li>
      <a
        href="https://port87.social/@hperrin"
        target="_blank"
        rel="noreferrer"
        class="icon brands"
        title="Mastodon"
      >
        <Icon path={mdiMastodon} />
      </a>
    </li>
    <li>
      <a
        href="https://forge.sciactive.com/sciactive/nymphjs"
        target="_blank"
        rel="noreferrer"
        class="icon brands"
        title="Repo"
      >
        <Icon path={mdiGit} />
      </a>
    </li>
  </ul>
</header>

<script lang="ts">
  import { mdiMastodon, mdiGit } from '@mdi/js';
  import { resolve } from '$app/paths';
  import Icon from '#lib/Icon.svelte';
</script>
