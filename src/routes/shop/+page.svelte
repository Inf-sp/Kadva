<script context="module">
  export async function load({ fetch }) {
    try {
      const response = await fetch("../api/sheets.js");
      if (!response.ok) {
        console.error("Failed to load data:", response.statusText);
        return { props: { data: null, error: response.statusText } };
      }
      const data = await response.json();
      console.log("Data received in load function:", data); // Log the received data
      return { props: { data, error: null } };
    } catch (err) {
      console.error("Network error:", err);
      return { props: { data: null, error: "Network error" } };
    }
  }
</script>

<script>
  import Nav from "../../lib/nav.svelte";
  import Footer from "../../lib/footer.svelte";
  import ScrollToTop from "../../lib/scrolltotop.svelte";


  // import table from "../../images/table.svg";
  // import shopmobile from "../../images/shopmobile.svg";
  export let data;
  export let error;

  let searchQuery = "";

  // Initialize filteredData to an empty array if data is null or undefined
  $: filteredData = data?.values
    ? data.values.filter((row) =>
        row.some((cell) =>
          cell.toLowerCase().includes(searchQuery.toLowerCase())
        )
      )
    : [];
</script>

<Nav />

<div class="main">
  <p class="textbig">КАТАЛОГ</p>
  <p class="text">
    Всегда в наличии большой выбор коронок, зубьев и ножей для экскаваторов
    и погрузчиков. Эти детали изнашиваются первыми, поэтому их своевременная
    замена важна для надёжной и безопасной работы техники.
    У нас есть оригинальные детали с гарантией и качественные аналоги. Выбирайте
    расходные материалы ответственно, чтобы избежать простоев.
  </p>

  <div class="repair">
    <div>
      {#if error}
        <p>Error loading data: {error}</p>
      {:else if data}
        <input
          class="text"
          type="text"
          placeholder="Search..."
          bind:value={searchQuery}
        />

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
<ScrollToTop />


<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .main {
    padding: 1% 4%;
    text-align: center;
    padding-top: 95px;
  }

  .text {
    color: black;
    font-size: 16px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    line-height: 1.5;
    text-align: justify;
  }

  .textbig {
    display: none;
  }

  .repair {
    display: center;
    /* padding: 0 5% 5% 5%; */
    text-align: center;
    font-family: "Montserrat", sans-serif;
    font-size: 16px;
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }
  th,
  td {
    border: 1px solid black;
    padding: 5px;
    text-align: left;
  }
  th {
    background-color: #f2f2f2;
  }
  input {
    margin-bottom: 20px;
    padding: 1% 0% 1% 1%;
    width: 100%;
  }

  @media only screen and (max-width: 1024px) {
    .text {
      margin-top: 0%;
      font-size: 14px;
    }

    .textbig {
      margin-top: 0%;
      font-size: 18px;
      color: black;
      font-family: "Montserrat", sans-serif;
      font-weight: 600;
      text-align: center;
      display: block;
    }

    table,
    thead,
    tbody,
    th,
    td,
    tr {
      display: block;
    }

    thead tr {
      /* position: absolute; */
      top: -9999px;
      left: -9999px;
    }

    tr {
      margin-bottom: 15px;
    }

    td {
      border: none;
      position: relative;
      padding-left: 50%;
    }

    td:before {
      content: attr(data-label);
      position: absolute;
      left: 6px;
      width: 45%;
      padding-right: 10px;
      white-space: nowrap;
      font-weight: bold;
    }
  }



  table {
    width: 100%;
    border-collapse: collapse;
  }

  th,
  td {
    border: 1px solid black;
    padding: 8px;
    text-align: left;
  }

  th {
    background-color: #f2f2f2;
  }

  input {
    margin-bottom: 20px;
    padding: 10px;
    width: 100%;
    box-sizing: border-box;
  }
</style>
