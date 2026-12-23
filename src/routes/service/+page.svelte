<script>
  import { base } from "$app/paths";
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
      link: { href: `${base}/shop`, label: "Zoek onderdelen" },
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
  <h1>Service</h1>
  <p>
    Wij onderhouden en repareren brandstofsystemen, hydrauliek en grote aggregaten. Filters en veelgebruikte
    verbruiksdelen liggen altijd op voorraad.
  </p>
</div>

<div class="wrap list">
  {#each services as { id, title, text, images, link }}
    <details {id} open>
      <summary>
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="3" aria-hidden="true">
          <path d="M4 12h16" />
          <path class="vertical" d="M12 4v16" />
        </svg>
        <h2>{title}</h2>
      </summary>
      <div class="content">
        <div class="text">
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
    </details>
  {/each}

  <div class="closing">
    <h2>Laat uw machines onderhouden door vakmensen</h2>
    <p>Stuur een bericht voor advies of een afspraak. Wij kijken samen met u wat uw machine nodig heeft.</p>
    <a class="button" href="#offerte">Afspraak maken</a>
  </div>
</div>

<style>
  details {
    border-top: 1px solid var(--lijn);
  }

  summary {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding-block: 1.5rem;
    list-style: none;
    cursor: pointer;
  }

  summary::-webkit-details-marker {
    display: none;
  }

  summary svg {
    flex: none;
    color: var(--rood);
  }

  details[open] .vertical {
    display: none;
  }

  summary h2 {
    font-size: clamp(1.125rem, 1.8vw, 1.5rem);
    transition: color 0.2s;
  }

  summary:hover h2 {
    color: var(--rood);
  }

  .content {
    padding: 0 0 2.5rem 2.5rem;
  }

  .text {
    display: grid;
    justify-items: start;
    gap: 0.75rem;
  }

  .text .button {
    margin-top: 0.5rem;
  }

  .images {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem;
    margin-top: 1.75rem;
  }

  .images img {
    width: 100%;
    height: clamp(12rem, 17vw, 15rem);
    border-radius: var(--radius-kaart);
    object-fit: cover;
  }

  #onderdelen img {
    border: 1px solid var(--lijn);
  }

  .closing {
    display: grid;
    justify-items: center;
    gap: 1rem;
    padding-block: var(--sectie);
    border-top: 1px solid var(--lijn);
    text-align: center;
  }

  @media (max-width: 40rem) {
    .content {
      padding-left: 0;
    }

    .images {
      grid-template-columns: 1fr 1fr;
      gap: 0.75rem;
    }

    .images img {
      height: 8.5rem;
    }

    .images img:first-child {
      grid-column: 1 / -1;
      height: 12rem;
    }
  }
</style>
