<script>
  const photos = import.meta.glob("../../images/photo/serv*.jpg", { eager: true, import: "default" });
  const photo = (id) => photos[`../../images/photo/serv${id}.jpg`];

  const services = [
    {
      id: "brandstofpompen",
      title: "Reparatie van brandstofpompen en verstuivers",
      text: [
        "Het brandstofsysteem is het hart van de motor. Het bepaalt het vermogen, de snelheid en het verbruik van uw voertuig, tractor of maaidorser.",
        "Daarom zijn wij gespecialiseerd in de reparatie van hogedrukpompen en dieselverstuivers. Onze monteurs hebben jarenlange ervaring met brandstofsystemen.",
      ],
      images: [
        [5, "Tandwielen in een dieselmotor"],
        [1, "Monteur met steeksleutels bij een motor"],
        [6, "Detail van metalen motoronderdelen"],
      ],
    },
    {
      id: "onderhoud",
      title: "Volledig onderhoud en reparatie",
      text: [
        "Onze ervaren monteurs lossen elk probleem met uw machine op. Elk jaar halen zij opnieuw hun certificering in een trainingscentrum.",
        "Bij onderhoud kiest u zelf: originele verbruiksdelen of vervangende delen van goede kwaliteit.",
      ],
      images: [
        [3, "Brandstof- en luchtfilters voor zware machines"],
        [2, "Brandstoffilter op een rupsband"],
        [4, "Monteur met een brandstoffilter in de hand"],
      ],
    },
    {
      id: "onderdelen",
      title: "Onderdelen, van bout tot compleet aggregaat",
      text: [
        "Wij leveren onderdelen voor alle soorten wegenbouw-, hijs- en grondverzetmachines. U kiest uit meer dan 90.000 artikelen.",
        "Onder meer voor Caterpillar, Komatsu, CASE, Hitachi, New Holland, Hyundai en Doosan.",
      ],
      link: { href: "/shop", label: "Zoek onderdelen" },
      images: [
        [10, "Startmotor en dynamo"],
        [11, "Verstuiver en hogedrukpomp"],
        [12, "Brandstofpomp"],
      ],
    },
    {
      id: "aanbouwdelen",
      title: "Aanbouwdelen",
      text: [
        "Met het juiste aanbouwdeel doet uw machine meer werk in dezelfde tijd en is hij inzetbaar voor meer soorten klussen.",
        "Wij leveren complete systemen, afgestemd op uw werk en de omstandigheden.",
      ],
      images: [
        [7, "Hydraulische cilinder op een graafarm"],
        [8, "Graafmachine met graafbak"],
        [9, "Hydraulische slang"],
      ],
    },
  ];
</script>

<svelte:head>
  <title>Service en reparatie | Kadva Spechtech</title>
  <meta
    name="description"
    content="Onderhoud en reparatie van zwaar materieel: brandstofpompen, verstuivers, hydrauliek en complete aggregaten."
  />
</svelte:head>

<div class="wrap page-head">
  <h1>Service en reparatie</h1>
  <p>
    Wij onderhouden en repareren brandstofsystemen, hydrauliek en grote aggregaten. Filters en veelgebruikte
    verbruiksdelen liggen altijd op voorraad.
  </p>
  <nav aria-label="Op deze pagina">
    {#each services as { id, title }}
      <a href="#{id}">{title}</a>
    {/each}
  </nav>
</div>

{#each services as { id, title, text, images, link }}
  <section {id}>
    <div class="wrap grid">
      <div class="text">
        <h2>{title}</h2>
        {#each text as paragraph}
          <p>{paragraph}</p>
        {/each}
        {#if link}
          <a class="button" href={link.href}>{link.label}</a>
        {/if}
      </div>
      <div class="images">
        {#each images as [number, alt]}
          <img src={photo(number)} {alt} width="700" height="300" loading="lazy" />
        {/each}
      </div>
    </div>
  </section>
{/each}

<section class="closing">
  <div class="wrap">
    <h2>Afspraak maken?</h2>
    <p>Bel de serviceafdeling of stuur een bericht. Wij kijken samen met u wat uw machine nodig heeft.</p>
    <p class="links">
      <a href="tel:+78000000000">8 800 000-00-00</a>
      <a href="mailto:service@example.com">service@example.com</a>
    </p>
  </div>
</section>

<style>
  nav {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem 2rem;
    margin-top: 1rem;
  }

  nav a {
    font-weight: 550;
  }

  section {
    padding-block: clamp(3rem, 6vw, 5.5rem);
  }

  section:nth-of-type(odd) {
    background: var(--staal);
  }

  .grid {
    display: grid;
    grid-template-columns: 5fr 7fr;
    gap: 2rem clamp(2rem, 6vw, 6rem);
    align-items: start;
  }

  .text h2 {
    font-size: clamp(1.625rem, 2.6vw, 2.375rem);
    hyphens: auto;
  }

  .text p {
    margin-top: 1.25rem;
  }

  .text .button {
    margin-top: 2rem;
  }

  .images {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.5rem;
  }

  .images img {
    width: 100%;
    height: auto;
    aspect-ratio: 4 / 3;
    object-fit: cover;
  }

  .images img:first-child {
    grid-column: 1 / -1;
    aspect-ratio: 7 / 3;
  }

  section.closing {
    background: var(--rood);
    color: #fff;
  }

  .closing p {
    margin-top: 1rem;
    font-size: 1.1875rem;
  }

  .links {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem 2rem;
    font-weight: 650;
  }

  .closing :focus-visible {
    outline-color: #fff;
  }

  @media (max-width: 60rem) {
    .grid {
      grid-template-columns: 1fr;
    }
  }
</style>
