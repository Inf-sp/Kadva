<script>
  import { page } from "$app/stores";
  import catalog from "$lib/catalog.json";

  const PAGE_SIZE = 24;
  const LOAD_MORE = 72;
  const headers = ["Artikel", "Fabrikant", "Code", "Eenheid", "Prijs (₽)", "Voorraad"];
  const number = new Intl.NumberFormat("nl-NL");

  const rows = catalog.map(toRow);

  let query = $page.url.searchParams.get("q") ?? "";
  let limit = PAGE_SIZE;

  $: needle = query.trim().toLowerCase();
  $: found = needle ? rows.filter((row) => row.search.includes(needle)) : rows;
  $: resetLimit(needle);
  $: visible = found.slice(0, limit);

  function resetLimit() {
    limit = PAGE_SIZE;
  }

  function toRow(source) {
    const [article, brand, code, unit, price, stock] = source;
    const toOrder = stock === 0;
    const cells = [article, brand, code, unit, number.format(price), toOrder ? "Op bestelling" : String(stock)];
    return { cells, toOrder, search: cells.join("\n").toLowerCase() };
  }

  // Splitst tekst in delen, zodat treffers zonder {@html} gemarkeerd worden.
  function split(text, term) {
    if (!term) return [{ text, hit: false }];
    const lower = text.toLowerCase();
    const parts = [];
    let from = 0;
    let at;
    while ((at = lower.indexOf(term, from)) !== -1) {
      if (at > from) parts.push({ text: text.slice(from, at), hit: false });
      parts.push({ text: text.slice(at, at + term.length), hit: true });
      from = at + term.length;
    }
    if (from < text.length) parts.push({ text: text.slice(from), hit: false });
    return parts;
  }
</script>

<svelte:head>
  <title>Catalogus | Kadva Spechtech</title>
  <meta
    name="description"
    content="Zoek onderdelen voor zwaar materieel op artikelnummer, naam of merk."
  />
</svelte:head>

<div class="wrap page-head">
  <h1>Catalogus</h1>
  <p>Zoek op artikelnummer, naam of merk. De artikelen, prijzen en voorraad op deze pagina zijn voorbeelden.</p>
</div>

<div class="wrap search">
  <input id="search" type="search" autocomplete="off" placeholder=" " bind:value={query} />
  <label for="search">Artikelnummer, naam of merk</label>
</div>

<section class="wrap results" aria-label="Resultaten">
  <p class="count" role="status">
    {#if needle}
      {found.length} {found.length === 1 ? "artikel" : "artikelen"} gevonden
    {:else}
      {rows.length} voorbeeldartikelen
    {/if}
  </p>

  {#if found.length === 0}
    <div class="message">
      <h2>Geen artikelen gevonden</h2>
      <p>Controleer het artikelnummer of zoek op een deel ervan. Staat uw onderdeel er niet bij, vraag het dan aan.</p>
      <a class="button" href="#offerte">Onderdeel aanvragen</a>
    </div>
  {:else}
    <table>
      <thead>
        <tr>
          {#each headers as header, index}
            <th scope="col" class:num={index === 4}>{header}</th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each visible as row}
          <tr>
            {#each row.cells as cell, index}
              <td data-label={headers[index]} class:num={index === 4} class:order={index === 5 && row.toOrder}>
                <span>{#each split(cell, needle) as part}{#if part.hit}<mark>{part.text}</mark>{:else}{part.text}{/if}{/each}</span>
              </td>
            {/each}
          </tr>
        {/each}
      </tbody>
    </table>
    {#if visible.length < found.length}
      <button class="button more" type="button" on:click={() => (limit += LOAD_MORE)}>Meer artikelen tonen</button>
    {/if}
  {/if}
</section>

<section class="range">
  <div class="wrap grid">
    <div>
      <h2>Slijtdelen op voorraad</h2>
      <p>
        Tandpunten, graaftanden en snijmessen voor graafmachines en laders slijten het eerst. Vervang ze op tijd,
        dan blijft uw machine veilig en voorkomt u stilstand.
      </p>
      <p>U kiest uit originele delen met garantie en vervangende delen van goede kwaliteit.</p>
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
        Onder meer Caterpillar, Komatsu, John Deere, Hitachi, SEM, CASE, New Holland, Hyundai en Doosan.
      </p>
    </div>
  </div>
</section>

<style>
  .search {
    position: relative;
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

    tr {
      display: block;
      margin-bottom: 1rem;
      padding: 1rem 1.25rem;
      border: 1px solid var(--lijn);
      border-radius: var(--radius-kaart);
    }

    td,
    td.num {
      display: grid;
      grid-template-columns: 7rem 1fr;
      padding: 0.1875rem 0;
      border: 0;
      text-align: left;
      white-space: normal;
    }

    td::before {
      content: attr(data-label);
      color: var(--grijs);
      font-weight: 400;
    }

    td:first-child {
      display: block;
      width: auto;
      margin-bottom: 0.375rem;
      font-size: 1.0625rem;
    }

    td:first-child::before {
      content: none;
    }

    .more {
      width: 100%;
    }
  }
</style>
