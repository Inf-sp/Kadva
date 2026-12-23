<script>
  import { afterNavigate, replaceState } from "$app/navigation";
  import PageHead from "$lib/pagehead.svelte";
  import image from "../../images/photo/slangen.jpg";
  import catalog from "$lib/catalog.json";
  import { requested } from "$lib/request.js";

  const PAGE_SIZE = 24;
  const LOAD_MORE = 72;
  const headers = ["Artikel", "Merk", "Code", "Eenheid", "Prijs excl. btw", "Voorraad"];
  const euro = new Intl.NumberFormat("nl-NL", { style: "currency", currency: "EUR" });

  const SEARCHABLE = 3; // Artikel, merk en code; prijs en voorraad geven valse treffers.

  const rows = catalog.map(toRow);
  const brands = [...new Set(catalog.map(([, brand]) => brand))].sort();

  let query = "";
  let brand = "";
  let limit = PAGE_SIZE;

  $: terms = query.split(/\s+/).map(normalize).filter(Boolean);
  $: pattern = toPattern(terms);
  $: found = rows.filter((row) => (!brand || row.brand === brand) && terms.every((term) => matches(row, term)));
  $: resetLimit(query, brand);
  $: visible = found.slice(0, limit);

  function resetLimit() {
    limit = PAGE_SIZE;
  }

  // Zoekopdracht en merk staan in de URL, zodat ze blijven staan na 'terug' en deelbaar zijn.
  afterNavigate(() => {
    const params = new URLSearchParams(location.search);
    query = params.get("q") ?? "";
    brand = brands.find((name) => name === params.get("merk")) ?? "";
  });

  function saveToUrl() {
    const url = new URL(location.href);
    for (const [key, value] of [["q", query.trim()], ["merk", brand]]) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    replaceState(url, {});
  }

  function chooseBrand(name) {
    brand = name;
    saveToUrl();
  }

  function clearFilters() {
    query = "";
    chooseBrand("");
  }

  function normalize(text) {
    return text.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  }

  // 'filters' vindt ook 'filter'.
  function singular(term) {
    return term.length > 4 && term.endsWith("s") ? term.slice(0, -1) : term;
  }

  function matches(row, term) {
    return row.search.includes(singular(term));
  }

  // Letters mogen in de tekst door een streepje of spatie gescheiden zijn: 'sm1455' markeert 'SM-1455'.
  function toPattern(list) {
    if (!list.length) return null;
    const parts = list.map((term) => [...singular(term)].join("[^\\p{L}\\p{N}]?"));
    return new RegExp(`(${parts.join("|")})`, "giu");
  }

  function toRow(source) {
    const [article, brand, code, unit, price, stock] = source;
    const toOrder = stock === 0;
    const cells = [article, brand, code, unit, euro.format(price), toOrder ? "Op bestelling" : String(stock)];
    return {
      cells,
      toOrder,
      article,
      brand,
      request: `${article}, ${brand}, code ${code}`,
      search: cells.slice(0, SEARCHABLE).map(normalize).join("\n"),
    };
  }

  // Splitst tekst in delen, zodat treffers zonder {@html} gemarkeerd worden.
  function split(text, regex) {
    if (!regex) return [{ text, hit: false }];
    return text
      .split(regex)
      .map((part, index) => ({ text: part, hit: index % 2 === 1 }))
      .filter((part) => part.text);
  }
</script>

<svelte:head>
  <title>Catalogus | Kadva</title>
  <meta
    name="description"
    content="Zoek onderdelen voor zwaar materieel op artikelnummer, naam of merk."
  />
</svelte:head>

<PageHead title="Catalogus" {image}>
  <p>Voor zakelijke klanten. De artikelen, prijzen en voorraad op deze pagina zijn voorbeelden.</p>
</PageHead>

<div class="wrap search">
  <input id="search" type="search" autocomplete="off" placeholder=" " bind:value={query} on:input={saveToUrl} />
  <label for="search">Artikelnummer, naam of merk</label>
</div>

<div class="wrap brands" role="group" aria-label="Filter op merk">
  {#each ["", ...brands] as name}
    <button type="button" aria-pressed={brand === name} on:click={() => chooseBrand(name)}>{name || "Alle merken"}</button>
  {/each}
</div>

<section class="wrap results" aria-label="Resultaten">
  <p class="count" role="status">
    {#if terms.length || brand}
      {found.length} {found.length === 1 ? "artikel" : "artikelen"} gevonden
    {:else}
      {rows.length} voorbeeldartikelen
    {/if}
  </p>

  {#if found.length === 0}
    <div class="message">
      <h2>Geen artikelen gevonden voor “{query.trim()}”</h2>
      <p>Controleer het artikelnummer of zoek op een deel ervan. Staat uw onderdeel er niet bij? Vraag het bij ons aan.</p>
      <div class="actions">
        <a class="button" href="#offerte" on:click={() => requested.set([query.trim(), brand].filter(Boolean).join(", "))}>Vraag een onderdeel aan</a>
        <button class="clear" type="button" on:click={clearFilters}>Wis filters</button>
      </div>
    </div>
  {:else}
    <table>
      <thead>
        <tr>
          {#each headers as header, index}
            <th scope="col" class:num={index === 4}>{header}</th>
          {/each}
          <th scope="col"><span class="visually-hidden">Aanvragen</span></th>
        </tr>
      </thead>
      <tbody>
        {#each visible as row}
          <tr>
            {#each row.cells as cell, index}
              <td data-label={headers[index]} class:num={index === 4} class:order={index === 5 && row.toOrder}>
                <span>{#each split(cell, index < SEARCHABLE ? pattern : null) as part}{#if part.hit}<mark>{part.text}</mark>{:else}{part.text}{/if}{/each}</span>
              </td>
            {/each}
            <td class="request">
              <a href="#offerte" aria-label="Vraag aan: {row.article}" on:click={() => requested.set(row.request)}>Vraag aan</a>
            </td>
          </tr>
        {/each}
      </tbody>
    </table>
    {#if visible.length < found.length}
      <button class="button more" type="button" on:click={() => (limit += LOAD_MORE)}>Toon meer artikelen</button>
    {/if}
  {/if}
</section>

<section class="range">
  <div class="wrap grid">
    <div>
      <h2>Vervang slijtdelen op tijd</h2>
      <p>
        Tandpunten, graaftanden en snijmessen voor graafmachines en laders slijten het eerst. Vervangt u ze
        op tijd, dan blijft uw machine veilig en voorkomt u stilstand.
      </p>
      <p>U kiest uit originele en aftermarket delen.</p>
    </div>
    <div>
      <h3>In ons assortiment</h3>
      <ul>
        <li>Brandstofsysteem: hogedrukpompen, verstuivers en filters</li>
        <li>Filters: lucht, olie, hydrauliek en cabine</li>
        <li>Motor: riemen, spanners en lagers</li>
        <li>Remmen: remblokken en remvoeringen</li>
        <li>Hydrauliek: kleppen en reparatiesets</li>
      </ul>
      <h3>Merken</h3>
      <p>
        Onder meer Caterpillar, Komatsu, John Deere, Hitachi, CASE, New Holland, Hyundai en Doosan.
      </p>
    </div>
  </div>
</section>

<style>
  .search {
    position: relative;
    margin-top: clamp(2rem, 4vw, 3rem);
  }

  .search input {
    display: block;
    width: 100%;
    height: 3.75rem;
    padding: 0 1.25rem;
    border: 1px solid #767676;
    border-radius: var(--radius);
    background: #fff;
    font-size: 1.0625rem;
    outline: none;
    appearance: none;
  }

  .search input:focus {
    border-color: var(--rood);
    box-shadow: 0 0 0 1px var(--rood);
  }

  .search label {
    position: absolute;
    top: 50%;
    left: calc(var(--rand) + 0.875rem);
    padding-inline: 0.375rem;
    background: #fff;
    color: var(--grijs);
    pointer-events: none;
    transform: translateY(-50%);
    transition:
      top 0.2s,
      font-size 0.2s;
  }

  .search input:focus + label,
  .search input:not(:placeholder-shown) + label {
    top: 0;
    color: var(--rood);
    font-size: 0.8125rem;
    font-weight: 600;
  }

  .brands {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    padding-top: 1rem;
  }

  .brands button {
    flex: none;
    min-height: 2.75rem;
    padding: 0.25rem 1rem;
    border: 1px solid #767676;
    border-radius: var(--radius);
    background: #fff;
    font-size: 0.9375rem;
    cursor: pointer;
  }

  .brands button:hover {
    border-color: #000;
  }

  .brands button[aria-pressed="true"] {
    border-color: #000;
    background: #000;
    color: #fff;
  }

  .results {
    min-height: 24rem;
    padding-block: 1.25rem var(--sectie);
  }

  .count {
    margin-bottom: 1rem;
    color: var(--grijs);
  }

  table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    font-variant-numeric: tabular-nums;
  }

  th,
  td {
    padding: 0.8125rem 1.25rem;
    text-align: left;
  }

  th {
    background: #000;
    color: #fff;
    font-size: 0.9375rem;
    font-weight: 600;
    white-space: nowrap;
  }

  th:first-child {
    border-radius: var(--radius) 0 0 var(--radius);
  }

  th:last-child {
    border-radius: 0 var(--radius) var(--radius) 0;
  }

  td {
    border-bottom: 1px solid var(--lijn);
  }

  td:first-child {
    width: 36%;
    font-weight: 600;
    overflow-wrap: anywhere;
  }

  .num {
    text-align: right;
    white-space: nowrap;
  }

  .order {
    color: var(--rood);
    font-weight: 600;
  }

  .request {
    text-align: right;
  }

  .request a {
    display: inline-flex;
    align-items: center;
    min-height: 1.75rem;
    font-weight: 600;
  }

  .request a:hover {
    color: var(--rood);
  }

  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem 2rem;
  }

  .clear {
    min-height: 2.75rem;
    padding: 0;
    border: 0;
    background: none;
    text-decoration: underline;
    text-underline-offset: 0.2em;
    cursor: pointer;
  }

  mark {
    background: #ffd9db;
    color: inherit;
  }

  .more {
    display: flex;
    margin: 2rem auto 0;
  }

  .message {
    display: grid;
    justify-items: start;
    gap: 1rem;
    padding-block: 1rem;
  }

  .range {
    padding-bottom: var(--sectie);
  }

  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2.5rem clamp(2rem, 6vw, 6rem);
  }

  .grid h2 + p,
  .grid p + p {
    margin-top: 1rem;
  }

  .grid ul {
    margin: 0.5rem 0 1.5rem;
    padding-left: 1.125rem;
  }

  .grid li::marker {
    color: var(--rood);
  }

  .grid h3 + p {
    margin-top: 0.5rem;
  }

  @media (max-width: 64rem) {
    .grid {
      grid-template-columns: 1fr;
    }

    thead {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }

    table,
    tbody {
      display: block;
    }

    .brands {
      flex-wrap: nowrap;
      overflow-x: auto;
      scrollbar-width: none;
    }

    tr {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 0.75rem 1rem;
      margin-bottom: 1rem;
      padding: 1rem 1.25rem;
      border: 1px solid var(--lijn);
      border-radius: var(--radius-kaart);
    }

    td,
    td.num {
      display: block;
      padding: 0;
      line-height: 1.4;
      border: 0;
      text-align: left;
      white-space: normal;
    }

    td::before {
      content: attr(data-label);
      display: block;
      font-size: 0.8125rem;
      color: var(--grijs);
      font-weight: 400;
    }

    td:first-child {
      grid-column: 1 / -1;
      width: auto;
      font-size: 1.0625rem;
    }

    td:first-child::before,
    td.request::before {
      content: none;
    }

    td.request a {
      justify-content: center;
      width: 100%;
      min-height: 2.75rem;
      border: 1px solid #000;
      border-radius: var(--radius);
      text-decoration: none;
    }

    .more {
      width: 100%;
    }
  }
</style>
