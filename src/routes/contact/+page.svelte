<script>
  import photo from "../../images/photo/serv8.jpg";
  import parts from "../../images/worker1.png";
  import service from "../../images/worker2.png";

  const departments = [
    { title: "Afdeling onderdelen", email: "parts@example.com", image: parts },
    { title: "Afdeling service", email: "service@example.com", image: service },
  ];
</script>

<svelte:head>
  <title>Contact | Kadva Spechtech</title>
  <meta name="description" content="Contactgegevens en openingstijden van Kadva Spechtech in Samara, Rusland." />
</svelte:head>

<div class="wrap page-head">
  <h1>Contact</h1>
</div>

<div class="wrap grid">
  <img class="photo" src={photo} alt="Gele graafmachine op een bouwterrein" width="700" height="300" />

  <div>
    <h2>Kantoor</h2>
    <p>
      Samara, Rusland<br />
      <a href="tel:+78000000000">8 800 000-00-00</a> (gratis binnen Rusland)<br />
      <a href="mailto:info@example.com">info@example.com</a>
    </p>
    <p>
      Maandag t/m vrijdag van 9.00 tot 18.00 uur (lokale tijd)<br />
      Zaterdag en zondag gesloten
    </p>

    <div class="departments">
      {#each departments as { title, email, image }}
        <section>
          <img src={image} alt="" width="120" height="120" />
          <h2>{title}</h2>
          <p><a href="mailto:{email}">{email}</a></p>
        </section>
      {/each}
    </div>
  </div>
</div>

<style>
  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2.5rem clamp(2rem, 5vw, 5rem);
    padding-bottom: var(--sectie);
  }

  .photo {
    width: 100%;
    height: 100%;
    min-height: 30rem;
    border-radius: var(--radius-kaart);
    object-fit: cover;
    object-position: 65% 50%;
  }

  h2 {
    font-size: 1.25rem;
  }

  p {
    margin-top: 0.75rem;
  }

  .grid a {
    display: inline-block;
    padding-block: 0.25rem;
  }

  .departments {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
    margin-top: 2.5rem;
  }

  .departments img {
    margin: 0 0 1rem -0.75rem;
  }

  .departments p {
    margin-top: 0.25rem;
  }

  @media (max-width: 64rem) {
    .grid {
      grid-template-columns: 1fr;
    }

    .photo {
      height: auto;
      min-height: 0;
      aspect-ratio: 16 / 9;
    }
  }

  @media (max-width: 26rem) {
    .departments {
      grid-template-columns: 1fr;
    }
  }
</style>
