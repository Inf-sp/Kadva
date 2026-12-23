<script>
  const empty = { name: "", email: "", phone: "", message: "", consent: false };

  let formData = { ...empty };
  let sent = false;

  // Portfolioversie: het formulier werkt, maar verstuurt en bewaart niets.
  function handleSubmit() {
    formData = { ...empty };
    sent = true;
  }
</script>

<footer class="on-dark">
  <div class="wrap grid" id="offerte">
    <div class="intro">
      <h2>Offerte of service nodig?</h2>
      <p>Vertel ons om welke machine het gaat en welk onderdeel of welke reparatie u nodig heeft.</p>
      <dl>
        <div>
          <dt>Telefoon</dt>
          <dd><a href="tel:+78000000000">8 800 000-00-00</a></dd>
          <dd class="note">Gratis bellen binnen Rusland</dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd><a href="mailto:info@example.com">info@example.com</a></dd>
        </div>
      </dl>
    </div>

    <form name="contact" on:submit|preventDefault={handleSubmit}>
      <div class="field">
        <label for="name">Naam</label>
        <input type="text" id="name" name="name" autocomplete="name" required bind:value={formData.name} />
      </div>
      <div class="field">
        <label for="email">E-mailadres</label>
        <input type="email" id="email" name="email" autocomplete="email" required bind:value={formData.email} />
      </div>
      <div class="field wide">
        <label for="phone">Telefoonnummer (niet verplicht)</label>
        <input type="tel" id="phone" name="phone" autocomplete="tel" bind:value={formData.phone} />
      </div>
      <div class="field wide">
        <label for="message">Bericht</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          placeholder="Bijvoorbeeld: merk, type machine en artikelnummer"
          required
          bind:value={formData.message}
        ></textarea>
      </div>
      <div class="consent wide">
        <input type="checkbox" id="consent" name="consent" required bind:checked={formData.consent} />
        <label for="consent">
          Ik heb gelezen hoe deze demo met gegevens omgaat:
          <a href="/pd" target="_blank">privacy (opent in nieuw tabblad)</a>.
        </label>
      </div>
      <div class="wide">
        <button class="button" type="submit">Bericht versturen</button>
        <p class="status" role="status">
          {#if sent}
            Dit is een demo: uw bericht is niet verstuurd of opgeslagen.
          {/if}
        </p>
      </div>
    </form>
  </div>

  <div class="wrap legal">
    <p>Portfolioproject, niet de officiële website van Kadva Spechtech. Contactgegevens en artikelen zijn voorbeelden.</p>
    <a href="/pd">Privacy</a>
  </div>
</footer>

<style>
  footer {
    background: var(--grafiet);
    color: #fff;
  }

  .grid {
    display: grid;
    grid-template-columns: 5fr 7fr;
    gap: 3rem clamp(3rem, 8vw, 8rem);
    padding-block: var(--sectie);
  }

  .intro p {
    margin-top: 1.25rem;
    max-width: 40ch;
  }

  dl {
    display: grid;
    gap: 1.5rem;
    margin-top: 2.5rem;
  }

  dt,
  .note {
    color: #b9c2c8;
    font-size: 0.9375rem;
  }

  dd a {
    font-size: 1.375rem;
    font-weight: 650;
    text-decoration: none;
  }

  dd a:hover {
    text-decoration: underline;
  }

  form {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
  }

  .wide {
    grid-column: 1 / -1;
  }

  .field label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 550;
  }

  .field input,
  textarea {
    display: block;
    width: 100%;
    min-height: 3.25rem;
    padding: 0.75rem 1rem;
    border: 0;
    background: #fff;
    color: var(--tekst);
  }

  textarea {
    resize: vertical;
  }

  ::placeholder {
    color: var(--grijs);
    opacity: 1;
  }

  .consent {
    display: flex;
    gap: 0.75rem;
    font-size: 0.9375rem;
  }

  .consent input {
    flex: none;
    width: 1.375rem;
    height: 1.375rem;
    margin: 0;
    accent-color: var(--rood);
  }

  .status {
    min-height: 1.6em;
    margin-top: 1rem;
  }

  .legal {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 0.5rem 2rem;
    padding-block: 1.5rem;
    color: #b9c2c8;
    font-size: 0.9375rem;
  }

  @media (max-width: 60rem) {
    .grid {
      grid-template-columns: 1fr;
    }
  }

  @media (max-width: 36rem) {
    form {
      grid-template-columns: 1fr;
    }

    form .button {
      width: 100%;
    }
  }
</style>
