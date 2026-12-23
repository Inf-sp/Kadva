<script>
  import { fade } from "svelte/transition";

  let y = 0;
  let height = 0;
</script>

<svelte:window bind:scrollY={y} bind:innerHeight={height} />

{#if height && y > height * 1.5}
  <button
    type="button"
    aria-label="Naar boven"
    on:click={() => window.scrollTo({ top: 0 })}
    transition:fade={{ duration: 150 }}
  >
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true">
      <path d="M12 21V4M4 12l8-8 8 8" />
    </svg>
  </button>
{/if}

<style>
  button {
    position: fixed;
    right: var(--rand);
    bottom: 1.5rem;
    z-index: 10;
    display: grid;
    place-items: center;
    width: 3.125rem;
    height: 3.125rem;
    border: 2px solid #fff;
    border-radius: 50%;
    background: var(--rood);
    color: #fff;
    cursor: pointer;
  }

  button:hover {
    background: var(--rood-donker);
  }
</style>
