<script>
  import { onMount } from "svelte";
  import { page } from "$app/stores";

  const PAGE_SIZE = 24;
  const LOAD_MORE = 72;
  const headers = ["Artikel", "Fabrikant", "Code", "Eenheid", "Prijs (₽)", "Voorraad"];
  // De prijslijst wordt in het Russisch bijgehouden.
  const units = { шт: "stuk", компл: "set", "к-т": "set", кг: "kg", л: "liter", м: "meter" };
  const number = new Intl.NumberFormat("nl-NL");

  let rows = [];
  let status = "loading";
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
    const cells = headers.map((_, index) => String(source[index] ?? "").trim());
    cells[3] = units[cells[3].toLowerCase().replace(/\.$/, "")] ?? cells[3];
    const toOrder = cells[5] === "0";
    if (toOrder) cells[5] = "Op bestelling";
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

  async function load() {
    status = "loading";
    try {
      const response = await fetch("/.netlify/functions/fetchSheet");
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      rows = (await response.json()).map(toRow);
      status = "ready";
    } catch (error) {
      console.error("Catalogus niet geladen:", error);
      status = "error";
    }
  }

  onMount(load);
</script>

<svelte:head>
  <title>Onderdelen zoeken | Kadva Spechtech</title>
  <meta
    name="description"
    content="Zoek onderdelen voor zwaar materieel op artikelnummer, naam of merk. Met actuele prijzen en voorraad."
  />
</svelte:head>

<div class="wrap page-head">
  <h1>Onderdelen zoeken</h1>
  <p>Zoek op artikelnummer, naam of merk. Prijzen en voorraad worden doorlopend bijgewerkt.</p>
</div>

<div class="search">
  <div class="wrap">
    <label for="search">Artikelnummer, naam of merk</label>
    <input id="search" type="search" autocomplete="off" bind:value={query} />
  </div>
</div>

<section class="wrap results" aria-label="Resultaten">
  <p class="count" role="status">
    {#if status === "loading"}
      Catalogus wordt geladen.
    {:else if status === "ready" && needle}
      {number.format(found.length)} {found.length === 1 ? "artikel" : "artikelen"} gevonden
    {:else if status === "ready"}
      {number.format(rows.length)} artikelen in de catalogus
    {/if}
  </p>

  {#if status === "error"}
    <div class="message">
      <h2>De catalogus kan niet worden geladen</h2>
      <p>
        Probeer het opnieuw of vraag het onderdeel aan via
        <a href="mailto:parts@oookst.com">parts@oookst.com</a>.
      </p>
      <button class="button" type="button" on:click={load}>Opnieuw laden</button>
    </div>
  {:else if status === "ready" && found.length === 0}
    <div class="message">
      <h2>Geen artikelen gevonden</h2>
      <p>Controleer het artikelnummer of zoek op een deel ervan. Staat uw onderdeel er niet bij, vraag het dan aan.</p>
      <a class="button" href="#offerte">Onderdeel aanvragen</a>
    </div>
  {:else if visible.length}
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
    position: sticky;
    top: var(--kop);
    z-index: 10;
    padding-block: 1.25rem;
    background: var(--rood);
    color: #fff;
  }

  .search label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 550;
  }

  .search input {
    display: block;
    width: 100%;
    height: 3.75rem;
    padding: 0 1.25rem;
    border: 0;
    background: #fff;
    color: var(--tekst);
    font-size: 1.25rem;
    appearance: none;
  }

  .search input:focus-visible {
    outline: 3px solid var(--tekst);
    outline-offset: 0;
  }

  .results {
    min-height: 24rem;
    padding-block: 2rem var(--sectie);
  }

  .count {
    min-height: 1.6em;
    margin-bottom: 1rem;
    color: var(--grijs);
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-variant-numeric: tabular-nums;
  }

  th,
  td {
    padding: 0.875rem 1.5rem 0.875rem 0;
    border-bottom: 1px solid var(--lijn);
    text-align: left;
    vertical-align: top;
  }

  th {
    border-bottom: 2px solid var(--tekst);
    font-weight: 650;
    white-space: nowrap;
  }

  td:first-child {
    width: 38%;
    font-weight: 600;
    overflow-wrap: anywhere;
  }

  .num {
    text-align: right;
    white-space: nowrap;
  }

  th:last-child,
  td:last-child {
    width: 11rem;
    padding-inline: 1.5rem 0;
  }

  .order {
    color: var(--rood-donker);
  }

  mark {
    background: #ffd84d;
    color: inherit;
  }

  .more {
    margin-top: 2rem;
  }

  .message {
    display: grid;
    justify-items: start;
    gap: 1rem;
    padding-block: 1rem;
  }

  .message h2 {
    font-size: 1.625rem;
  }

  .range {
    padding-block: var(--sectie);
    background: var(--staal);
  }

  .grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem clamp(2rem, 6vw, 6rem);
  }

  .grid h2 + p,
  .grid p + p {
    margin-top: 1.25rem;
  }

  .grid ul {
    margin: 0.75rem 0 2rem;
    padding-left: 1.125rem;
  }

  .grid li::marker {
    color: var(--rood);
  }

  .grid h3 + p {
    margin-top: 0.75rem;
  }

  @media (max-width: 60rem) {
    .grid {
      grid-template-columns: 1fr;
    }

    .search {
      padding-block: 1rem;
    }

    .search input {
      height: 3.25rem;
      font-size: 1.0625rem;
    }

    thead {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
    }

    table,
    tbody,
    tr {
      display: block;
    }

    tr {
      padding-block: 1.25rem;
      border-bottom: 1px solid var(--lijn);
    }

    td,
    td.num,
    td:last-child {
      display: grid;
      grid-template-columns: 7rem 1fr;
      width: auto;
      padding: 0.125rem 0;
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
      margin-bottom: 0.5rem;
      font-size: 1.125rem;
    }

    td:first-child::before {
      content: none;
    }

    .more {
      width: 100%;
    }
  }
</style>
