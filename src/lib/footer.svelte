<script>
  const empty = { name: "", email: "", phone: "", message: "", myCheckbox: false };

  let formData = { ...empty };
  let status = "idle";

  async function handleSubmit() {
    status = "sending";
    try {
      const response = await fetch("/form.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({ "form-name": "contact", ...formData }).toString(),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      formData = { ...empty };
      status = "sent";
    } catch (error) {
      console.error("Formulier niet verzonden:", error);
      status = "error";
    }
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
          <dd><a href="tel:+78007700059">8 800 770-00-59</a></dd>
          <dd class="note">Gratis bellen binnen Rusland</dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd><a href="mailto:info@oookst.com">info@oookst.com</a></dd>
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
        <input type="checkbox" id="myCheckbox" name="myCheckbox" required bind:checked={formData.myCheckbox} />
        <label for="myCheckbox">
          Ik ga akkoord met de verwerking van mijn persoonsgegevens volgens het
          <a href="/pd" target="_blank">privacybeleid (opent in nieuw tabblad)</a>.
        </label>
      </div>
      <div class="wide">
        <button class="button" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Bezig met versturen" : "Bericht versturen"}
        </button>
        <p class="status" role="status">
          {#if status === "sent"}
            Uw bericht is verstuurd.
          {:else if status === "error"}
            Het bericht is niet verstuurd. Probeer het opnieuw of mail naar info@oookst.com.
          {/if}
        </p>
      </div>
    </form>
  </div>

  <div class="wrap legal">
    <p>© {new Date().getFullYear()} OOO Kadva Spechtech. Alle rechten voorbehouden.</p>
    <a href="/pd">Privacybeleid</a>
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
