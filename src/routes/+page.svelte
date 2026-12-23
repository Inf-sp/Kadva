<script>
  import { base } from "$app/paths";
  import FlippingCard from "$lib/flippingcard.svelte";
  import Hero from "$lib/hero.svelte";
  import Marquee from "$lib/marquee.svelte";
  import tracks from "../images/photo/rups.jpg";

  const steps = [
    { title: "Stuur het artikelnummer", text: "Geen nummer bij de hand? Merk, type machine en een omschrijving zijn genoeg." },
    { title: "Wij zoeken het onderdeel", text: "U krijgt een voorstel met prijs en levertijd, origineel of aftermarket." },
    { title: "Uw machine draait weer", text: "Wij bezorgen het onderdeel of monteren het bij u op locatie." },
  ];

  const sectors = [
    { title: "Grondverzet", text: "Graafmachines, minigravers, bulldozers en shovels" },
    { title: "Wegenbouw", text: "Asfaltspreidmachines, walsen en graders" },
    { title: "Waterbouw", text: "Kranen en graafmachines met lange giek" },
    { title: "Landbouw", text: "Trekkers, maaidorsers en maaimachines" },
  ];
</script>

<svelte:head>
  <title>Onderdelen voor zwaar materieel | Kadva</title>
  <meta
    name="description"
    content="Vind onderdelen voor graafmachines, shovels, trekkers en ander zwaar materieel. Klik op de machine of zoek in de catalogus."
  />
</svelte:head>

<Hero />

<section class="wrap block">
  <h2>Eén adres voor onderdeel, advies en montage</h2>
  <FlippingCard />
</section>

<section class="steps on-dark">
  <div class="wrap">
    <h2>Van storing tot draaiende machine</h2>
    <ol>
      {#each steps as { title, text }}
        <li>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      {/each}
    </ol>
    <a class="button light" href="#offerte">Vraag een onderdeel aan</a>
  </div>
</section>

<section class="brands">
  <h2 class="wrap">Kies uw merk</h2>
  <Marquee />
</section>

<section class="sectors on-dark">
  <img src={tracks} alt="" width="1600" height="900" loading="lazy" />
  <div class="wrap">
    <h2>Voor klei, zand, asfalt en water</h2>
    <dl>
      {#each sectors as { title, text }}
        <div>
          <dt>{title}</dt>
          <dd>{text}</dd>
        </div>
      {/each}
    </dl>
    <a class="button" href="{base}/service">Bekijk onze service</a>
  </div>
</section>

<style>
  h2 {
    max-width: 18ch;
    font-size: clamp(2rem, 4.8vw, 4.25rem);
    line-height: 1.04;
  }

  .block {
    display: grid;
    gap: clamp(2rem, 4vw, 3.5rem);
    padding-block: var(--sectie);
  }

  .steps {
    padding-block: var(--sectie);
    background: var(--rood);
    color: #fff;
  }

  ol {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2rem clamp(1.5rem, 4vw, 4rem);
    margin: clamp(2.5rem, 5vw, 4.5rem) 0;
    padding: 0;
    list-style: none;
    counter-reset: stap;
  }

  ol li {
    counter-increment: stap;
  }

  ol li::before {
    content: counter(stap);
    display: block;
    font-size: clamp(4rem, 9vw, 8.5rem);
    font-weight: 800;
    line-height: 0.9;
    letter-spacing: -0.05em;
  }

  h3 {
    margin-block: 1.25rem 0.5rem;
    font-size: 1.375rem;
  }

  .light {
    background: #000;
  }

  .light:hover {
    background: #2b2b2b;
  }

  .brands {
    padding-block: var(--sectie);
  }

  .brands h2 {
    max-width: 90rem;
    margin-bottom: clamp(1.5rem, 3vw, 2.5rem);
  }

  .sectors {
    position: relative;
    display: grid;
    align-items: end;
    min-height: min(90vh, 56rem);
    padding-block: var(--sectie);
    background: #000;
    color: #fff;
  }

  .sectors img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .sectors::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, #000, rgb(0 0 0 / 0.55) 55%, rgb(0 0 0 / 0.2));
  }

  .sectors .wrap {
    position: relative;
    z-index: 1;
  }

  dl {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1.5rem clamp(1.25rem, 3vw, 3rem);
    margin: clamp(2rem, 4vw, 3.5rem) 0 2.5rem;
  }

  dt {
    font-size: 1.375rem;
    font-weight: 700;
  }

  dd {
    margin: 0.25rem 0 0;
  }

  @media (max-width: 64rem) {
    dl {
      grid-template-columns: 1fr 1fr;
    }
  }

  @media (max-width: 40rem) {
    ol {
      grid-template-columns: 1fr;
    }

    ol li {
      display: grid;
      grid-template-columns: 4rem 1fr;
      column-gap: 1rem;
    }

    ol li::before {
      grid-row: span 2;
      font-size: 5rem;
    }

    h3 {
      margin-top: 0;
    }

    dl {
      grid-template-columns: 1fr;
    }
  }
</style>
