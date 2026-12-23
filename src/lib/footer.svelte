<script>
  import { base } from "$app/paths";
  import arrow from "../images/arrow.svg";
  import { requested } from "$lib/request.js";

  const empty = { name: "", email: "", phone: "", message: "", consent: false };

  let formData = { ...empty };
  let sent = false;
  let messageField;

  $: if ($requested) addToMessage($requested);

  // Vult het bericht aan, zodat een klant meerdere artikelen in één keer kan aanvragen.
  function addToMessage(item) {
    const lines = formData.message.split("\n");
    if (!lines.includes(item)) formData.message = [formData.message.trimEnd(), item].filter(Boolean).join("\n");
    messageField?.setCustomValidity(""); // Invullen via code geeft geen input-event.
    sent = false;
    requested.set(null);
  }

  // Eigen meldingen: de standaardteksten volgen de taal van de browser, niet die van de site.
  const errors = {
    name: "Vul uw naam in.",
    email: "Vul uw e-mailadres in, zodat wij kunnen antwoorden.",
    message: "Schrijf kort wat u nodig heeft.",
    consent: "Vink dit vakje aan om uw bericht te versturen.",
  };

  function showError({ target }) {
    // Een oude eigen melding telt mee in validity, dus eerst wissen.
    target.setCustomValidity("");
    if (target.validity.valid) return;
    target.setCustomValidity(
      target.validity.typeMismatch ? "Dit e-mailadres klopt niet. Gebruik de vorm naam@voorbeeld.nl." : errors[target.name]
    );
  }

  const clearError = ({ target }) => target.setCustomValidity("");

  // Portfolioversie: het formulier werkt, maar verstuurt en bewaart niets.
  function handleSubmit() {
    formData = { ...empty };
    sent = true;
  }
</script>

<footer class="on-dark">
  <div class="wrap grid" id="offerte">
    <div class="intro">
      <h2>Neem contact op</h2>
      <img class="arrow" src={arrow} alt="" />
      <div class="direct">
        <a href="tel:+78000000000">8 800 000-00-00</a>
        <span>Gratis bellen binnen Rusland</span>
        <a href="mailto:info@example.com">info@example.com</a>
      </div>
    </div>

    <form name="contact" on:submit|preventDefault={handleSubmit} on:invalid|capture={showError} on:input={clearError}>
      <p class="wide">Wilt u een offerte of heeft u service nodig? Stuur ons een bericht.</p>
      <p class="note wide">Velden met een * zijn verplicht. Dit formulier is een demo en verstuurt niets.</p>
      <div class="field">
        <label for="name">Naam <span class="star" aria-hidden="true">*</span></label>
        <input type="text" id="name" name="name" autocomplete="name" required bind:value={formData.name} />
      </div>
      <div class="field">
        <label for="email">E-mailadres <span class="star" aria-hidden="true">*</span></label>
        <input type="email" id="email" name="email" autocomplete="email" required bind:value={formData.email} />
      </div>
      <div class="field wide">
        <label for="phone">Telefoonnummer</label>
        <input type="tel" id="phone" name="phone" autocomplete="tel" bind:value={formData.phone} />
      </div>
      <div class="field wide">
        <label for="message">Bericht <span class="star" aria-hidden="true">*</span></label>
        <textarea
          id="message"
          name="message"
          rows="5"
          placeholder="Bijvoorbeeld: merk, type machine en artikelnummer"
          required
          bind:value={formData.message}
          bind:this={messageField}
        ></textarea>
      </div>
      <div class="consent wide">
        <input type="checkbox" id="consent" name="consent" required bind:checked={formData.consent} />
        <label for="consent">
          Ik heb de <a href="{base}/pd" target="_blank">privacyverklaring (opent in nieuw tabblad)</a> gelezen.
          <span class="star" aria-hidden="true">*</span>
        </label>
      </div>
      <div class="wide">
        <button class="button" type="submit">Verstuur bericht</button>
        <p class="status" role="status">
          {#if sent}
            Het formulier is goed ingevuld. Dit is een demo, dus uw bericht is niet verstuurd of opgeslagen.
          {/if}
        </p>
      </div>
    </form>
  </div>

  <div class="wrap legal">
    <p>Portfolioproject, niet de officiële website van Kadva Spechtech. Contactgegevens en artikelen zijn voorbeelden.</p>
    <a href="{base}/pd">Privacyverklaring</a>
  </div>
</footer>

<style>
  footer {
    background: #000;
    color: #fff;
  }

  .grid {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 2.5rem clamp(2.5rem, 6vw, 6rem);
    padding-block: var(--sectie) clamp(2.5rem, 5vw, 4rem);
  }

  .intro {
    display: flex;
    flex-direction: column;
  }

  h2 {
    font-size: 1.375rem;
    letter-spacing: 0.1em;
    text-transform: uppercase;
  }

  .arrow {
    width: min(100%, 20rem);
    margin-block: 1.5rem auto;
  }

  .direct {
    display: grid;
    justify-items: start;
    margin-top: 2rem;
  }

  .direct a {
    font-size: 1.125rem;
    font-weight: 600;
    text-decoration: none;
  }

  .direct a:hover {
    text-decoration: underline;
  }

  .direct span {
    margin-bottom: 0.75rem;
    color: #b3b3b3;
    font-size: 0.875rem;
  }

  form {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1.25rem;
  }

  .wide {
    grid-column: 1 / -1;
  }

  .note {
    color: #cfcfcf;
    font-size: 0.875rem;
  }

  .field label {
    display: block;
    margin-bottom: 0.375rem;
    font-size: 0.9375rem;
  }

  .star {
    color: #ff4d57;
  }

  .field input,
  textarea {
    display: block;
    width: 100%;
    min-height: 3rem;
    padding: 0.625rem 1rem;
    border: 0;
    border-radius: var(--radius);
    background: #fff;
    color: #000;
  }

  textarea {
    resize: vertical;
  }

  ::placeholder {
    color: #6b6b6b;
    opacity: 1;
  }

  .consent {
    display: flex;
    gap: 0.75rem;
    color: #cfcfcf;
    font-size: 0.875rem;
  }

  .consent input {
    flex: none;
    width: 1.375rem;
    height: 1.375rem;
    margin: 0;
    accent-color: var(--rood);
  }

  .button {
    width: 100%;
  }

  .status {
    min-height: 1.65em;
    margin-top: 0.75rem;
  }

  .legal {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 0.25rem 1.5rem;
    padding-bottom: 1.5rem;
    color: #a6a6a6;
    font-size: 0.8125rem;
    text-align: center;
  }

  .legal p {
    max-width: none;
  }

  @media (max-width: 64rem) {
    .grid {
      grid-template-columns: 1fr;
    }

    .arrow {
      display: none;
    }

    .direct {
      margin-top: 1.25rem;
    }
  }

  @media (max-width: 40rem) {
    form {
      grid-template-columns: 1fr;
    }

    .legal {
      padding-bottom: 5.5rem;
    }
  }
</style>
