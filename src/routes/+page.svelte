<script>
  import { onMount } from "svelte";
  import Brands from "$lib/brands.svelte";
  import video from "../video/fon.mp4";
  import poster from "../video/poster.jpg";
  import fon1 from "../images/photo/fon1.jpg";
  import fon2 from "../images/photo/fon2.jpg";
  import fon3 from "../images/photo/fon3.jpg";
  import fon4 from "../images/photo/fon4.jpg";
  import fon5 from "../images/photo/fon5.jpg";
  import fon6 from "../images/photo/fon6.jpg";
  import machine from "../images/photo/serv8.jpg";

  const benefits = [
    { title: "Magazijn", text: "Een ruime keuze aan originele en vervangende onderdelen voor uw machines.", image: fon1 },
    { title: "Levering", text: "Wij bezorgen zelf of via een transportbedrijf. Afhalen kan ook.", image: fon2 },
    { title: "Montage", text: "Onze monteurs plaatsen of vervangen elk onderdeel dat u bij ons koopt.", image: fon3 },
    { title: "Advies van specialisten", text: "Hulp bij onderhoud, reparatie en het kiezen van het juiste onderdeel.", image: fon4 },
    { title: "Garantie op alle onderdelen", text: "Op elk onderdeel geldt de garantie van de fabrikant.", image: fon5 },
    { title: "Korting", text: "Koopt u uw onderdelen bij ons, dan krijgt u korting op onderhoud en reparatie. Vaste klanten krijgen ook korting.", image: fon6 },
  ];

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
  <div class="panel">
    <h1>Onderdelen voor zwaar materieel</h1>
    <p>Zoek direct in meer dan 90.000 artikelen voor grondverzet, wegenbouw en landbouw.</p>
    <form action="/shop" role="search">
      <label class="visually-hidden" for="q">Artikelnummer of merk</label>
      <input id="q" name="q" type="search" placeholder="Artikelnummer of merk" />
      <button type="submit">Zoeken</button>
    </form>
  </div>
  <button class="playback" type="button" on:click={() => (paused = !paused)}>
    {paused ? "Video afspelen" : "Video pauzeren"}
  </button>
</section>

<section class="wrap intro">
  <h2>Sterk door samenwerking</h2>
  <div>
    <p>
      Uw machines moeten draaien. Kadva Spechtech levert de onderdelen die daarvoor nodig zijn, tegen
      scherpe prijzen en met snelle levering door heel Rusland.
    </p>
    <p>
      Weet u niet zeker welk onderdeel past? Onze specialisten zoeken het met u uit. Zo bent u niet alleen
      klant, maar ook partner.
    </p>
  </div>
</section>

<section class="benefits" aria-labelledby="voordelen">
  <h2 id="voordelen" class="visually-hidden">Wat wij voor u doen</h2>
  <ul>
    {#each benefits as { title, text, image }}
      <li>
        <img src={image} alt="" width="600" height="338" loading="lazy" />
        <div>
          <h3>{title}</h3>
          <p>{text}</p>
        </div>
      </li>
    {/each}
  </ul>
</section>

<section class="wrap brands">
  <div class="brands-head">
    <h2>Onderdelen, filters en oliën, rechtstreeks geleverd</h2>
    <p>Origineel of vervangend, altijd met kwaliteitsgarantie en hulp bij het kiezen.</p>
  </div>
  <Brands />
</section>

<section class="sectors">
  <img src={machine} alt="Gele graafmachine op een bouwterrein" width="700" height="300" loading="lazy" />
  <div class="sectors-text">
    <h2>Van bouwplaats tot akker</h2>
    <div class="lists">
      <div>
        <h3>Wegenbouw en grondverzet</h3>
        <ul>
          <li>Graafmachines</li>
          <li>Bulldozers</li>
          <li>Wielladers</li>
          <li>Asfaltspreidmachines</li>
          <li>Walsen</li>
          <li>Graders</li>
        </ul>
      </div>
      <div>
        <h3>Landbouw</h3>
        <ul>
          <li>Tractoren</li>
          <li>Maaidorsers</li>
          <li>Maaimachines</li>
        </ul>
      </div>
    </div>
    <a class="button" href="/service">Bekijk onze service</a>
  </div>
</section>

<style>
  .hero {
    --snede: clamp(7rem, 17vw, 17rem);
    position: relative;
    display: grid;
    grid-template-columns: minmax(0, 58fr) minmax(0, 42fr);
    min-height: min(calc(100svh - var(--kop)), 54rem);
    background: #000;
    overflow: hidden;
  }

  video {
    position: absolute;
    inset: 0 0 0 auto;
    width: 72%;
    height: 100%;
    object-fit: cover;
    object-position: 60% 50%;
  }

  /* De schuine snede onder 45 graden komt uit het logo. */
  .panel {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 4rem calc(var(--snede) * 0.55) 4rem max(var(--rand), calc((100vw - 100rem) / 2 + var(--rand)));
    background: var(--rood);
    color: #fff;
    clip-path: polygon(0 0, 100% 0, 100% calc(100% - var(--snede)), calc(100% - var(--snede)) 100%, 0 100%);
  }

  .panel p {
    margin-top: 1.5rem;
    max-width: 38ch;
    font-size: 1.25rem;
    line-height: 1.45;
  }

  form {
    display: flex;
    max-width: 34rem;
    margin-top: 2.5rem;
  }

  form input {
    flex: 1;
    min-width: 0;
    height: 3.75rem;
    padding: 0 1.25rem;
    border: 0;
    background: #fff;
    color: var(--tekst);
    appearance: none;
  }

  form input::placeholder {
    color: var(--grijs);
    opacity: 1;
  }

  form button {
    padding: 0 1.75rem;
    border: 0;
    background: var(--tekst);
    color: #fff;
    font-weight: 650;
    cursor: pointer;
  }

  form button:hover {
    background: #000;
  }

  .playback {
    position: absolute;
    right: var(--rand);
    bottom: 1.5rem;
    min-height: 2.75rem;
    padding: 0;
    border: 0;
    background: none;
    color: #fff;
    font-size: 0.9375rem;
    text-decoration: underline;
    text-underline-offset: 0.2em;
    cursor: pointer;
  }

  .intro {
    display: grid;
    grid-template-columns: 5fr 7fr;
    gap: 1.5rem clamp(2rem, 6vw, 6rem);
    padding-block: var(--sectie);
  }

  .intro p {
    font-size: 1.25rem;
    line-height: 1.55;
  }

  .intro p + p {
    margin-top: 1.25rem;
  }

  .benefits {
    background: var(--staal);
  }

  .benefits ul {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    padding: 0;
    list-style: none;
  }

  .benefits img {
    width: 100%;
    height: auto;
    aspect-ratio: 16 / 9;
    object-fit: cover;
  }

  .benefits div {
    padding: 1.75rem clamp(1.25rem, 2.5vw, 2.5rem) 3rem;
  }

  .benefits li:nth-child(3n + 1) div {
    padding-left: var(--rand);
  }

  .benefits p {
    margin-top: 0.5rem;
    max-width: 40ch;
  }

  .brands {
    padding-block: var(--sectie);
  }

  .brands-head {
    display: grid;
    gap: 1.25rem;
    max-width: 46rem;
    margin-bottom: 2.5rem;
  }

  .sectors {
    display: grid;
    grid-template-columns: 1fr 1fr;
    background: var(--staal);
  }

  .sectors > img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    clip-path: polygon(0 0, 100% 0, 100% calc(100% - 9rem), calc(100% - 9rem) 100%, 0 100%);
  }

  .sectors-text {
    padding: var(--sectie) var(--rand);
  }

  .lists {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    margin-block: 2.5rem;
  }

  .lists ul {
    margin-top: 1rem;
    padding: 0;
    list-style: none;
    line-height: 1.9;
  }

  @media (max-width: 60rem) {
    .hero {
      display: flex;
      flex-direction: column;
      min-height: 0;
    }

    video {
      position: static;
      width: 100%;
      height: auto;
      aspect-ratio: 16 / 10;
    }

    .panel {
      --snede: 4.5rem;
      margin-top: calc(var(--snede) * -1);
      padding: 5rem var(--rand) 3rem;
      clip-path: polygon(0 0, calc(100% - var(--snede)) 0, 100% var(--snede), 100% 100%, 0 100%);
    }

    .panel p {
      margin-top: 1rem;
      font-size: 1.125rem;
    }

    form {
      max-width: none;
      margin-top: 2rem;
    }

    form input {
      padding-inline: 1rem;
    }

    form button {
      padding-inline: 1.25rem;
    }

    .playback {
      top: 0.75rem;
      bottom: auto;
    }

    .intro,
    .sectors {
      grid-template-columns: 1fr;
    }

    .benefits ul {
      grid-template-columns: 1fr 1fr;
    }

    .benefits li div,
    .benefits li:nth-child(3n + 1) div {
      padding: 1.5rem var(--rand) 2.5rem;
    }

    .sectors > img {
      aspect-ratio: 16 / 9;
      clip-path: polygon(0 0, 100% 0, 100% calc(100% - 4.5rem), calc(100% - 4.5rem) 100%, 0 100%);
    }
  }

  @media (max-width: 36rem) {
    .benefits ul {
      grid-template-columns: 1fr;
    }

    .lists {
      gap: 1.25rem;
    }

    .lists h3 {
      font-size: 1.0625rem;
    }
  }

  @media (max-width: 22rem) {
    .lists {
      grid-template-columns: 1fr;
    }
  }
</style>
