<script>
  import { base } from "$app/paths";
  import { onMount } from "svelte";
  import catalog from "$lib/catalog.json";

  const counts = new Map();
  for (const [, brand] of catalog) counts.set(brand, (counts.get(brand) ?? 0) + 1);

  const brands = [...counts].map(([name, count]) => ({ name, count, href: `${base}/shop?merk=${encodeURIComponent(name)}` }));
  const rows = [brands.filter((_, index) => index % 2 === 0), brands.filter((_, index) => index % 2 === 1)];

  let element;
  let progress = 0;

  // De regels schuiven alleen mee met het scrollen, dus er beweegt niets uit zichzelf.
  onMount(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame;
    const update = () => {
      const { top, height } = element.getBoundingClientRect();
      progress = Math.min(1, Math.max(0, 1 - (top + height) / (window.innerHeight + height)));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  });
</script>

<div class="marquee" bind:this={element} style="--p: {progress}">
  {#each rows as row, index}
    <div class="row" class:reverse={index === 1}>
      {#each [false, true] as copy}
        <ul aria-hidden={copy}>
          {#each row as { name, count, href }}
            <li><a {href} tabindex={copy ? -1 : undefined} aria-label="{name}, {count} artikelen">{name}<sup>{count}</sup></a></li>
          {/each}
        </ul>
      {/each}
    </div>
  {/each}
</div>

<style>
  .marquee {
    overflow: hidden;
  }

  .row {
    display: flex;
    width: max-content;
    transform: translateX(calc(var(--p) * -35%));
  }

  .row.reverse {
    transform: translateX(calc(-35% + var(--p) * 35%));
  }

  ul {
    display: flex;
    padding: 0;
    list-style: none;
  }

  a {
    display: block;
    padding: 0.08em 0.28em;
    font-size: clamp(3rem, 8.5vw, 8.5rem);
    font-weight: 800;
    line-height: 1.12;
    letter-spacing: -0.04em;
    text-decoration: none;
    white-space: nowrap;
    transition: color 0.2s;
  }

  a:hover,
  a:focus-visible {
    color: var(--rood);
    outline-offset: -4px;
  }

  sup {
    margin-left: 0.3em;
    color: var(--rood);
    font-size: 0.2em;
    font-weight: 700;
    letter-spacing: 0;
    vertical-align: 2.4em;
    line-height: 0;
  }
</style>
