<script context="module">
  export async function load({ fetch }) {
    try {
      const response = await fetch('../api/sheets.js');
      if (!response.ok) {
        console.error('Failed to load data:', response.statusText);
        return { props: { data: null, error: response.statusText } };
      }
      const data = await response.json();
      console.log('Data received in load function:', data);  // Log the received data
      return { props: { data, error: null } };
    } catch (err) {
      console.error('Network error:', err);
      return { props: { data: null, error: 'Network error' } };
    }
  }
</script>

<script>
  import Nav from "../../lib/nav.svelte";
  import Footer from "../../lib/footer.svelte";
  // import table from "../../images/table.svg";
  // import shopmobile from "../../images/shopmobile.svg";
  export let data;
  export let error;

  let searchQuery = '';

  // Initialize filteredData to an empty array if data is null or undefined
  $: filteredData = data?.values ? data.values.filter(row => 
    row.some(cell => cell.toLowerCase().includes(searchQuery.toLowerCase()))
  ) : [];
</script>

<Nav />

<div class="main-container">
  <h1 class="textbigblack"></h1>

  <p class="textabout">Всегда в наличии большой выбор коронок, зубьев и ножей на экскаваторы
      и погрузчики. Те, кто работают со спецтехникой, знают, что коронки, зубья
      и ножи изнашиваются первыми. Чтобы техника работала надёжно и безопасно,
      важно своевременно заменять эти детали. Выбирайте расходные материалы
      для экскаваторов и погрузчиков ответственно, даже если это аналоги
      высокого качества. Важно заменять их вовремя, чтобы избежать простоев.
      У нас есть как оригинальные детали с гарантией производителя, так и более
      дешёвые аналоги. Все комплектующие качественные и износостойкие,
      хотя лицензионные запчасти могут быть немного менее долговечными,
      чем брендовые.
  </p>

  <div class="Repair">
    <div>
      {#if error}
        <p>Error loading data: {error}</p>
      {:else if data}
        <input type="text" placeholder="Search..." bind:value={searchQuery} />
    
        <table>
          <thead>
            <tr>
              <th>Артикул</th>
              <th>Производитель</th>
              <th>Код</th>
              <th>Единица</th>
              <th>Цена</th>
              <th>Наличие</th>
            </tr>
          </thead>
          <tbody>
            {#each filteredData as row}
              <tr>
                {#each row as cell}
                  <td>{cell}</td>
                {/each}
              </tr>
            {/each}
          </tbody>
        </table>
        {:else}
        <p>Loading data...</p>
      {/if}
      </div>
  </div>
</div>

<Footer />

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .textabout {
    color: black;
    font-size: 18px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    line-height: 1.5;
    text-align: justify;
    margin-top: 0%;
    padding: 0% 5%;
  }

  .Repair {
    display: center;
    padding: 0 6% 6% 6%;
    text-align: center;
    font-family: "Montserrat", sans-serif;
    font-size: 18px;

  }

  .textbigblack {
    color: black;
    font-size: 28px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    text-align: center;
    padding-top: 70px;
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }
  th, td {
    border: 1px solid black;
    padding: 8px;
    text-align: left;
  }
  th {
    background-color: #f2f2f2;
  }
  input {
    margin-bottom: 20px;
    padding: 8px;
    width: 100%;
  }

  @media only screen and (max-width: 800px) {
    .table {
      display: none;
    }
    .shopmobile {
      display: block;
    }
  }
</style>
