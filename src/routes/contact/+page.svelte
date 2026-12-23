<script>
  import PageHead from "$lib/pagehead.svelte";
  import image from "../../images/photo/bak.jpg";

  const departments = [
    { title: "Onderdelen", text: "Prijzen, levertijden en het juiste artikelnummer.", email: "onderdelen@kadva.example" },
    { title: "Service", text: "Onderhoud, storingen en montage op locatie.", email: "service@kadva.example" },
    { title: "Algemeen", text: "Al het andere.", email: "info@kadva.example" },
  ];
</script>

<svelte:head>
  <title>Contact | Kadva</title>
  <meta name="description" content="Stel uw vraag over onderdelen, onderhoud of montage van zwaar materieel." />
</svelte:head>

<PageHead title="Contact" {image}>
  <p>Weet u het artikelnummer? Zet het in uw bericht, dan zoeken wij gericht.</p>
</PageHead>

<div class="wrap grid">
  {#each departments as { title, text, email }}
    <section>
      <h2>{title}</h2>
      <p>{text}</p>
      <a href="mailto:{email}">{email}</a>
    </section>
  {/each}
  <section class="hours">
    <h2>Werkplaats Rotterdam</h2>
    <p>Maandag t/m vrijdag van 7.30 tot 17.00 uur. In het weekend en op feestdagen gesloten.</p>
  </section>
</div>

<style>
  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 0 clamp(1.5rem, 4vw, 4rem);
    padding-block: clamp(1.5rem, 4vw, 3rem) var(--sectie);
  }

  section {
    padding-block: 2rem;
  }

  p {
    margin-block: 0.5rem 0.75rem;
  }

  a {
    display: inline-block;
    padding-block: 0.375rem;
    font-weight: 600;
    overflow-wrap: anywhere;
  }

  a:hover {
    color: var(--rood);
  }

  .hours {
    grid-column: 1 / -1;
    border-top: 1px solid var(--lijn);
  }

  @media (max-width: 64rem) {
    .grid {
      grid-template-columns: 1fr;
    }

    section {
      padding-block: 1.25rem;
    }
  }
</style>
