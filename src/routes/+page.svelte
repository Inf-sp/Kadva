<script>
  import { base } from "$app/paths";
  import { onMount } from "svelte";
  import FlippingCard from "$lib/flippingcard.svelte";
  import Marquee from "$lib/marquee.svelte";
  import video from "../video/fon.mp4";
  import poster from "../video/poster.jpg";

  let player;
  let paused = true;

  onMount(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      player.play().catch(() => {});
    }
  });
</script>

<svelte:head>
  <title>Onderdelen voor zwaar materieel | Kadva Spechtech</title>
  <meta
    name="description"
    content="Originele en vervangende onderdelen, filters en oliën voor graafmachines, laders, tractoren en ander zwaar materieel. Met advies, montage en levering door heel Rusland."
  />
</svelte:head>

<section class="hero on-dark">
  <video bind:this={player} bind:paused muted loop playsinline preload="metadata" {poster} aria-hidden="true" tabindex="-1">
    <source src={video} type="video/mp4" />
  </video>
  <div class="wrap hero-text">
    <h1>Sterk door samenwerking</h1>
    <p>Onderdelen en service voor zwaar materieel</p>
    <a class="button" href="{base}/shop">Bekijk de catalogus</a>
  </div>
  <a class="down" href="#welkom" aria-label="Naar beneden">
    <span></span>
    <span></span>
    <span></span>
  </a>
  <button class="playback" type="button" aria-label={paused ? "Video afspelen" : "Video pauzeren"} on:click={() => (paused = !paused)}>
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      {#if paused}
        <path d="M7 4v16l13-8z" />
      {:else}
        <path d="M6 4h4v16H6zM14 4h4v16h-4z" />
      {/if}
    </svg>
  </button>
</section>

<section class="wrap block" id="welkom">
  <h2 class="red">Welkom bij Kadva Spechtech</h2>
  <p class="lead">
    Uw machines moeten draaien. Wij leveren de onderdelen die daarvoor nodig zijn, tegen scherpe prijzen en met
    snelle levering door heel Rusland. Weet u niet zeker welk onderdeel past? Onze specialisten zoeken het met u
    uit.
  </p>
  <FlippingCard />
</section>

<section class="block brands">
  <div class="wrap">
    <h2>Onderdelen, filters en oliën, rechtstreeks geleverd</h2>
  </div>
  <Marquee />
  <div class="wrap">
    <p>
      Een ruime keuze aan <b>originele</b> en <b>vervangende</b> onderdelen, met kwaliteitsgarantie en hulp bij het
      kiezen.
    </p>
  </div>
</section>

<section class="wrap block sectors">
  <h2>Voor elke machine op de bouwplaats en de akker</h2>
  <p>
    Voor wegenbouw en grondverzet: <b>graafmachines, bulldozers, wielladers, asfaltspreidmachines, walsen en graders</b>.
    Voor de landbouw: <b>tractoren, maaidorsers en maaimachines</b>.
  </p>
</section>

<style>
  .hero {
    position: relative;
    display: flex;
    align-items: flex-end;
    min-height: 100vh;
    min-height: 100svh;
    background: #000;
    color: #fff;
    overflow: hidden;
  }

  video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: 65% 50%;
  }

  .hero::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgb(0 0 0 / 0.8), transparent 55%, rgb(0 0 0 / 0.45));
    pointer-events: none;
  }

  .hero-text {
    position: relative;
    z-index: 1;
    display: grid;
    justify-items: start;
    gap: 1rem;
    padding-bottom: clamp(4rem, 7vw, 6rem);
  }

  .hero h1 {
    max-width: 14ch;
    font-size: clamp(2rem, 5vw, 4.25rem);
    line-height: 1.08;
    text-transform: none;
  }

  .hero p {
    font-size: clamp(1.0625rem, 1.5vw, 1.375rem);
    font-weight: 500;
  }

  .hero .button {
    margin-top: 0.75rem;
  }

  .down {
    position: absolute;
    bottom: 1.5rem;
    left: 50%;
    z-index: 1;
    width: 3rem;
    height: 5rem;
    transform: translateX(-50%);
  }

  .down span {
    position: absolute;
    top: 0;
    left: 0.875rem;
    width: 1.25rem;
    height: 1.25rem;
    border: solid #fff;
    border-width: 0 4px 4px 0;
    opacity: 0;
    transform: rotate(45deg);
    animation: move 3s ease-out infinite;
  }

  .down span:nth-child(2) {
    animation-delay: 1s;
  }

  .down span:nth-child(3) {
    animation-delay: 2s;
  }

  @keyframes move {
    30%,
    65% {
      opacity: 1;
    }

    100% {
      opacity: 0;
      transform: translateY(3rem) rotate(45deg);
    }
  }

  .playback {
    position: absolute;
    right: calc(var(--rand) - 0.75rem);
    bottom: 1.5rem;
    z-index: 1;
    display: grid;
    place-items: center;
    width: 2.75rem;
    height: 2.75rem;
    border: 0;
    background: none;
    cursor: pointer;
  }

  .block {
    padding-top: var(--sectie);
    text-align: center;
  }

  .block p {
    margin-inline: auto;
  }

  .red {
    color: var(--rood);
    text-transform: uppercase;
  }

  .lead {
    margin-block: 1.25rem 2.5rem;
    font-size: 1.125rem;
  }

  .brands {
    display: grid;
    gap: 2.25rem;
  }

  .sectors {
    padding-bottom: var(--sectie);
  }

  .sectors p {
    margin-top: 1.25rem;
  }

  @media (prefers-reduced-motion: reduce) {
    .down span:first-child {
      opacity: 1;
    }
  }

  @media (max-width: 40rem) {
    .hero-text {
      padding-bottom: 7.5rem;
    }

    .down {
      bottom: 1rem;
    }
  }
</style>
