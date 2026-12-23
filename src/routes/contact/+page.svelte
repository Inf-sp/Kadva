<script>
  const departments = [
    { title: "Onderdelen", email: "parts@oookst.com", tel: "+79178110090", label: "+7 917 811-00-90" },
    { title: "Service en onderhoud", email: "service@oookst.com", tel: "+79178110059", label: "+7 917 811-00-59" },
  ];

  const company = [
    ["Bedrijfsnaam", "OOO Kadva Spechtech (ООО «КАДВА СПЕЦТЕХ»)"],
    ["Vestigings- en postadres", "ul. Podshipnikovaya 8, gebouw 2, kantoor 215, 443056 Samara, regio Samara, Rusland"],
    ["Belastingnummer (INN)", "6316280059"],
    ["Registratiecode belastingdienst (KPP)", "631601001"],
    ["Handelsregisternummer (OGRN)", "1226300030285"],
    ["Bank", "AO Alfa-Bank, filiaal Nizjni Novgorod"],
    ["Rekeningnummer", "40702810029180014704"],
    ["Correspondentrekening", "30101810200000000824"],
    ["Bankcode (BIK)", "042202824"],
  ];
</script>

<svelte:head>
  <title>Contact | Kadva Spechtech</title>
  <meta
    name="description"
    content="Adres, telefoonnummers en openingstijden van Kadva Spechtech in Samara, Rusland."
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
        ul. Podshipnikovaya 8, gebouw 2, kantoor 215<br />
        443056 Samara, Rusland
      </address>
      <p>
        Maandag t/m vrijdag van 9.00 tot 18.00 uur (lokale tijd)<br />
        Zaterdag en zondag gesloten
      </p>
      <p>
        <a href="tel:+78007700059">8 800 770-00-59</a> (gratis binnen Rusland)<br />
        <a href="mailto:info@oookst.com">info@oookst.com</a>
      </p>
    </section>

    <div class="departments">
      {#each departments as { title, email, tel, label }}
        <section>
          <h2>{title}</h2>
          <p>
            <a href="tel:{tel}">{label}</a><br />
            <a href="mailto:{email}">{email}</a>
          </p>
        </section>
      {/each}
    </div>
  </div>

  <iframe
    title="Kaart met de locatie van Kadva Spechtech"
    src="https://yandex.ru/map-widget/v1/?lang=en_US&z=12&ol=biz&oid=27904844121"
    loading="lazy"
  ></iframe>
</div>

<section class="company">
  <div class="wrap">
    <h2>Bedrijfsgegevens</h2>
    <dl>
      {#each company as [term, value]}
        <div>
          <dt>{term}</dt>
          <dd>{value}</dd>
        </div>
      {/each}
    </dl>
  </div>
</section>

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

  iframe {
    width: 100%;
    height: 100%;
    min-height: 28rem;
    border: 0;
    background: var(--staal);
  }

  .company {
    padding-block: clamp(3rem, 6vw, 5rem);
    background: var(--staal);
  }

  dl {
    margin-top: 1.5rem;
  }

  dl div {
    display: grid;
    grid-template-columns: 5fr 7fr;
    gap: 0 clamp(2rem, 6vw, 6rem);
    padding-block: 0.75rem;
    border-bottom: 1px solid var(--lijn);
  }

  dt {
    color: var(--grijs);
  }

  dd {
    font-variant-numeric: tabular-nums;
    overflow-wrap: anywhere;
  }

  @media (max-width: 60rem) {
    .grid,
    dl div {
      grid-template-columns: 1fr;
    }

    iframe {
      min-height: 22rem;
    }
  }

  @media (max-width: 36rem) {
    .departments {
      grid-template-columns: 1fr;
    }
  }
</style>
