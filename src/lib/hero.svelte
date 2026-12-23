<script>
  import { base } from "$app/paths";
  import { onMount } from "svelte";
  import { fade } from "svelte/transition";
  import catalog from "$lib/catalog.json";
  import intro from "../video/intro.mp4";
  import machine from "../video/machine.jpg";

  // x en y zijn percentages van het beeld (16:9), zodat elk punt bij elke schermmaat op het onderdeel blijft.
  const parts = [
    { query: "tandpunt", name: "Tandpunten", text: "Slijten als eerste. Vervang ze voordat de houder meeslijt.", x: 39.6, y: 46.3 },
    { query: "reparatieset cilinder", name: "Cilinders", text: "Lekt een cilinder? Met een reparatieset hoeft u hem niet te vervangen.", x: 57.6, y: 25 },
    { query: "cabinefilter", name: "Cabine", text: "Een schoon cabinefilter houdt stof buiten bij de machinist.", x: 71.5, y: 42 },
    { query: "oliefilter", name: "Motor", text: "Schone olie is de goedkoopste manier om een motor lang te laten draaien.", x: 84.4, y: 52 },
    { query: "lager", name: "Onderstel", text: "Versleten lagers hoort u vaak eerder dan u ze ziet.", x: 56, y: 70 },
  ].map((part) => ({
    ...part,
    count: catalog.filter(([article]) => article.toLowerCase().includes(part.query)).length,
  }));

  let player;
  let playing = false;
  let selected = null;

  onMount(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) play();
  });

  function play() {
    selected = null;
    player.currentTime = 0;
    player.play().catch(() => {});
  }

  function stop() {
    player.pause();
    playing = false;
  }
</script>

<section class="on-dark" aria-label="Vind uw onderdeel op de machine">
  <div class="wrap text">
    <h1>Uw machines moeten draaien</h1>
    <p>Onderdelen en service voor zwaar materieel, in heel Nederland.</p>
    <a class="button" href="{base}/shop">Bekijk de catalogus</a>
  </div>

  <div class="stage">
    <div class="frame">
      <img src={machine} alt="Graafmachine van opzij, met de graafbak naar links" width="1920" height="1080" />
      <video
        bind:this={player}
        class:playing
        src={intro}
        muted
        playsinline
        preload="auto"
        aria-hidden="true"
        tabindex="-1"
        on:playing={() => (playing = true)}
        on:ended={() => (playing = false)}
      ></video>
      {#each parts as part, index}
        <button
          type="button"
          class="spot"
          class:hidden={playing}
          style="left: {part.x}%; top: {part.y}%; --delay: {index * 90}ms"
          aria-pressed={selected === part}
          on:click={() => (selected = selected === part ? null : part)}
        >
          <span class="dot"></span>
          <span class="name">{part.name}</span>
        </button>
      {/each}
    </div>
  </div>

  <div class="panel" class:hidden={playing} aria-live="polite">
    {#key selected}
      <div in:fade={{ duration: 180 }}>
        {#if selected}
          <h2>{selected.name}</h2>
          <p>{selected.text}</p>
          <a href="{base}/shop?q={encodeURIComponent(selected.query)}">Bekijk {selected.count} artikelen</a>
        {:else}
          <p>Kies een punt op de machine en vind het onderdeel dat erbij hoort.</p>
        {/if}
      </div>
    {/key}
  </div>

  <button class="replay" type="button" on:click={playing ? stop : play}>
    {playing ? "Sla intro over" : "Speel intro af"}
  </button>
</section>

<style>
  section {
    position: relative;
    height: 100vh;
    height: 100svh;
    min-height: 38rem;
    background: #000;
    color: #fff;
    overflow: hidden;
  }

  .stage {
    position: absolute;
    inset: 0;
    container-type: size;
  }

  .frame {
    --breedte: max(100cqw, 100cqh * 16 / 9);
    position: absolute;
    top: calc((100cqh - var(--breedte) * 9 / 16) / 2);
    left: calc((100cqw - var(--breedte)) * 0.62);
    width: var(--breedte);
    aspect-ratio: 16 / 9;
  }

  img,
  video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
  }

  video {
    opacity: 0;
    transition: opacity 0.4s;
  }

  video.playing {
    opacity: 1;
  }

  .stage::after {
    content: "";
    position: absolute;
    inset: 0;
    z-index: 1;
    background:
      linear-gradient(to top, rgb(0 0 0 / 0.85), transparent 50%),
      linear-gradient(to right, rgb(0 0 0 / 0.6), transparent 40%),
      linear-gradient(to bottom, rgb(0 0 0 / 0.6), transparent 20%);
    pointer-events: none;
  }

  .text {
    position: absolute;
    inset: auto 0 0;
    z-index: 2;
    display: grid;
    justify-items: start;
    gap: 1.25rem;
    padding-bottom: clamp(3rem, 6vw, 5rem);
    pointer-events: none;
  }

  .text > * {
    pointer-events: auto;
  }

  h1 {
    max-width: 10ch;
    font-size: clamp(2.75rem, 5.8vw, 6.25rem);
    line-height: 0.98;
  }

  .text p {
    max-width: 32ch;
    font-size: clamp(1.0625rem, 1.4vw, 1.3125rem);
    font-weight: 500;
  }

  .spot {
    position: absolute;
    z-index: 3;
    display: flex;
    align-items: center;
    height: 2.75rem;
    padding: 0;
    border: 0;
    background: none;
    color: #fff;
    cursor: pointer;
    transform: translate(-1.375rem, -50%);
    transition:
      opacity 0.35s var(--delay),
      visibility 0s;
  }

  .spot.hidden {
    opacity: 0;
    visibility: hidden;
    transition: none;
  }

  .dot {
    position: relative;
    flex: none;
    width: 2.75rem;
    height: 2.75rem;
  }

  .dot::before {
    content: "";
    position: absolute;
    inset: 0.625rem;
    border: 3px solid #fff;
    border-radius: 50%;
    background: var(--rood);
    transition: inset 0.2s;
  }

  .spot:hover .dot::before,
  .spot[aria-pressed="true"] .dot::before {
    inset: 0.25rem;
  }

  .name {
    padding: 0.25rem 0.75rem;
    border-radius: var(--radius);
    background: rgb(0 0 0 / 0.72);
    font-size: 0.9375rem;
    font-weight: 600;
    white-space: nowrap;
    transition: background-color 0.2s;
  }

  .spot:hover .name,
  .spot[aria-pressed="true"] .name {
    background: var(--rood);
  }

  .panel {
    position: absolute;
    right: max(var(--rand), (100vw - 90rem) / 2 + var(--rand));
    bottom: clamp(5rem, 8vw, 7rem);
    z-index: 2;
    width: min(23rem, 32vw);
    transition: opacity 0.35s;
  }

  .panel.hidden {
    opacity: 0;
    visibility: hidden;
  }

  .panel > div {
    display: grid;
    justify-items: start;
    gap: 0.5rem;
    padding: 1.25rem 1.5rem;
    border-radius: var(--radius-kaart);
    background: #fff;
    color: #000;
  }

  .panel h2 {
    font-size: 1.375rem;
  }

  .panel a {
    padding-block: 0.375rem;
    color: var(--rood);
    font-weight: 700;
  }

  .panel :focus-visible {
    outline-color: var(--rood);
  }

  .replay {
    position: absolute;
    right: max(var(--rand), (100vw - 90rem) / 2 + var(--rand));
    bottom: 1.25rem;
    z-index: 2;
    min-height: 2.75rem;
    padding: 0;
    border: 0;
    background: none;
    font-size: 0.9375rem;
    text-decoration: underline;
    text-underline-offset: 0.25em;
    cursor: pointer;
  }

  /* Smal scherm: titel, machine en uitleg onder elkaar, zodat de hele machine zichtbaar blijft. */
  @media (max-width: 72rem) {
    section {
      display: flex;
      flex-direction: column;
      height: auto;
      min-height: 100svh;
      padding-top: calc(var(--kop) + 1.5rem);
      padding-bottom: 1rem;
    }

    .text {
      position: static;
      padding-bottom: 0;
    }

    h1 {
      font-size: clamp(2.75rem, 13vw, 6rem);
    }

    .stage {
      position: relative;
      inset: auto;
      flex: none;
      width: 100%;
      aspect-ratio: 4 / 3;
      margin-top: 1rem;
    }

    .stage::after {
      background: linear-gradient(to top, #000 2px, transparent 18%, transparent 86%, #000 calc(100% - 2px));
    }

    .panel {
      position: static;
      width: auto;
      min-height: 10.5rem;
      margin-inline: var(--rand);
    }

    .replay {
      position: static;
      align-self: center;
      margin-top: auto;
    }

    .spot {
      transform: translate(-50%, -50%);
    }

    .name {
      position: absolute;
      top: 2.375rem;
      left: 50%;
      padding: 0.0625rem 0.375rem;
      font-size: clamp(0.75rem, 1.8vw, 0.9375rem);
      transform: translateX(-50%);
    }
  }
</style>
