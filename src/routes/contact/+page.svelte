<script>
  import photo from "../../images/photo/serv7.jpg";

  const departments = [
    { title: "Onderdelen", email: "parts@example.com" },
    { title: "Service en onderhoud", email: "service@example.com" },
  ];
</script>

<svelte:head>
  <title>Contact | Kadva Spechtech</title>
  <meta
    name="description"
    content="Contactgegevens en openingstijden van Kadva Spechtech in Samara, Rusland."
  />
</svelte:head>

<div class="wrap page-head">
  <h1>Contact</h1>
</div>

<div class="wrap grid">
  <div class="details">
    <section>
      <h2>Kantoor</h2>
      <address>
        Samara, Rusland
      </address>
      <p>
        Maandag t/m vrijdag van 9.00 tot 18.00 uur (lokale tijd)<br />
        Zaterdag en zondag gesloten
      </p>
      <p>
        <a href="tel:+78000000000">8 800 000-00-00</a> (gratis binnen Rusland)<br />
        <a href="mailto:info@example.com">info@example.com</a>
      </p>
    </section>

    <div class="departments">
      {#each departments as { title, email }}
        <section>
          <h2>{title}</h2>
          <p>
            <a href="mailto:{email}">{email}</a>
          </p>
        </section>
      {/each}
    </div>
  </div>

  <img src={photo} alt="Hydraulische cilinder op een graafarm" width="700" height="300" />
</div>

<style>
  .grid {
    display: grid;
    grid-template-columns: 5fr 7fr;
    gap: 3rem clamp(2rem, 6vw, 6rem);
    padding-bottom: var(--sectie);
  }

  h2 {
    font-size: 1.5rem;
  }

  address,
  .details p {
    margin-top: 0.75rem;
    font-style: normal;
  }

  .departments {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
    margin-top: 3rem;
  }

  img {
    width: 100%;
    height: 100%;
    min-height: 28rem;
    object-fit: cover;
  }

  @media (max-width: 60rem) {
    .grid {
      grid-template-columns: 1fr;
    }

    img {
      min-height: 0;
      aspect-ratio: 16 / 9;
    }
  }

  @media (max-width: 36rem) {
    .departments {
      grid-template-columns: 1fr;
    }
  }
</style>
