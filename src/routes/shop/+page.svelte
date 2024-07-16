<script>
  import Nav from "../../lib/nav.svelte";
  import Footer from "../../lib/footer.svelte";
  import ScrollToTop from "../../lib/scrolltotop.svelte";
  import data from "../../lib/test_data.json";

  let searchQuery = '';
  let filteredData = data;

  function filterData() {
    if (searchQuery === '') {
      filteredData = data;
    } else {
      const lowerCaseQuery = searchQuery.toLowerCase();
      filteredData = data.filter(row =>
        row.some(cell => cell.toLowerCase().includes(lowerCaseQuery))
      );
    }
  }

  $: filterData();

  const headers = ["Артикул", "Производитель", "Код", "Единица", "Цена", "Наличие"];
</script>

<svelte:head>
<title>Каталог - ООО «КАДВА СПЕЦТЕХ»</title>
<link rel="icon" href="/favicon.ico" />
</svelte:head>

<Nav />
<div class="main">
  <p class="textbig">КАТАЛОГ</p>
  <p class="text">
    Всегда в наличии большой выбор коронок, зубьев и ножей для экскаваторов
    и погрузчиков. Эти детали изнашиваются первыми, поэтому их своевременная
    замена важна для надёжной и безопасной работы техники.
    У нас есть оригинальные детали с гарантией и качественные аналоги. Выбирайте
    расходные материалы ответственно, чтобы избежать простоев.
  </p>

  <div class="repair">
    <div>
      <input
        class="text"
        type="text"
        placeholder="Поиск..."
        bind:value={searchQuery}
      />

      <table>
        <thead class="desktop-header">
          <tr>
            {#each headers as header}
              <th>{header}</th>
            {/each}
          </tr>
        </thead>
        <tbody>
          {#each filteredData as row}
            <tr>
              {#each row as cell, index}
                <td data-label={headers[index]}>{cell}</td>
              {/each}
            </tr>
          {/each}
        </tbody>
      </table>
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
    text-align: center;
    font-family: "Montserrat", sans-serif;
    font-size: 14px;
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  th, td {
    border: 1px solid black;
    padding: 4px;
    text-align: left;
    font-size: 14px;
  }

  th {
    /* background-color: black; */
    /* color: white; */
    font-weight: 800;
    font-size: 14px;
  }

  input {
    margin-bottom: 20px;
    padding: 2px;
    width: 100%;
    box-sizing: border-box;
  }

  @media only screen and (max-width: 1024px) {
    .text {
      margin-top: 0%;
      font-size: 14px;
    }

    .textbig {
      margin-top: 0%;
      font-size: 20px;
      color: black;
      font-family: "Montserrat", sans-serif;
      font-weight: 600;
      text-align: center;
      display: block;
    }

    .desktop-header {
      display: none;
    }

    table, tbody, tr {
      display: block;
    }

    tr {
      margin-bottom: 15px;
      border: 1px solid black;
    }

    td {
      display: flex;
      border: none;
      border-bottom: 1px solid black;
      position: relative;
      padding-left: 40%;
      text-align: left;
      
    }

    td:last-child {
      border-bottom: none;
    }

  

    .repair {
      font-size: 12px;
      font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    text-align: justify;
    }

    td:before {
      content: attr(data-label);
      position: absolute;
      left: 0;
      width: 45%;
      padding: 4px;
      white-space: nowrap;
      font-weight: bold;
      text-align: left;
      /* background-color: black; */
      /* color: white; */
      top: 0;
      bottom: 0;
      display: flex;
      align-items: center;
      font-weight: 600;

    }
  }
</style>