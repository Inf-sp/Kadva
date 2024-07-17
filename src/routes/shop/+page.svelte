<script>
  import Nav from "../../lib/nav.svelte";
  import Footer from "../../lib/footer.svelte";
  import ScrollToTop from "../../lib/scrolltotop.svelte";
  import { onMount } from 'svelte';
  import data from "../../lib/test_data.json";

  let searchQuery = '';
  let filteredData = [];
  let visibleData = [];
  let isMobile = false;
  let totalItemsFound = 0;  // New variable to store the total count
  const desktopInitialLoadCount = 16;
  const mobileInitialLoadCount = 8;
  const desktopLoadMoreCount = 16;
  const mobileLoadMoreCount = 8;

  const headers = ["Артикул", "Производитель", "Код", "Единица", "Цена (₽)", "Наличие"];

  $: {
    filterData(searchQuery);
    updateVisibleData();
  }

  function filterData(query) {
    if (query.trim() === '') {
      filteredData = [...data];
    } else {
      const lowerCaseQuery = query.toLowerCase();
      filteredData = data.filter(row =>
        row.some(cell => 
          cell && cell.toString().toLowerCase().includes(lowerCaseQuery)
        )
      );
    }
    totalItemsFound = filteredData.length;  // Update the total count
    updateVisibleData();
  }

  function updateVisibleData() {
    const initialLoadCount = isMobile ? mobileInitialLoadCount : desktopInitialLoadCount;
    visibleData = filteredData.slice(0, initialLoadCount);
  }

  function loadMore() {
    const loadMoreCount = isMobile ? mobileLoadMoreCount : desktopLoadMoreCount;
    const currentLength = visibleData.length;
    const newLength = Math.min(currentLength + loadMoreCount, filteredData.length);
    visibleData = filteredData.slice(0, newLength);
  }

  function handleResize() {
    isMobile = window.innerWidth <= 1024;
    updateVisibleData();
  }

  onMount(() => {
    filterData('');
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  });
</script>

<svelte:head>
  <title>Каталог - ООО «КАДВА СПЕЦТЕХ»</title>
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
        class="text search-input"
        type="text"
        placeholder="Поиск..."
        bind:value={searchQuery}
      />
      
      <p class="total-count">Всего позиций найдено: {totalItemsFound}</p>

      <table>
        <thead class="desktop-header">
          <tr>
            {#each headers as header}
              <th>{header}</th>
            {/each}
          </tr>
        </thead>
        <tbody>
          {#each visibleData as row}
            <tr class:zero-availability={row[5] === '0'}>
              {#each row as cell, index}
                <td data-label={headers[index]}>{cell}</td>
              {/each}
            </tr>
          {/each}
        </tbody>
      </table>

      {#if visibleData.length < filteredData.length}
        <button class="load-more-button" on:click={loadMore}>
          Загрузить еще
        </button>
      {/if}
    </div>
  </div>
</div>
<br>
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
    font-weight: 800;
    font-size: 14px;
  }

  .zero-availability {
    color: red;
    text-decoration: line-through;

  }

  input {
    margin-bottom: 20px;
    padding: 2px;
    width: 100%;
    box-sizing: border-box;
  }

  .search-input {
    margin-bottom: 10px;
    padding: 10px;
    width: 100%;
    box-sizing: border-box;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 16px;
    outline: none; /* Убираем стандартную обводку */
    transition: border-color 0.3s, box-shadow 0.3s; /* Добавляем плавный переход */
  }

  .search-input:focus {
    border-color: red; /* Изменяем цвет границы на красный при фокусе */
    /* box-shadow: 0 0 0 2px rgba(255, 0, 0, 0.2); Добавляем красную тень для эффекта свечения */
  }

  .total-count {
    margin-bottom: 20px;
    font-size: 14px;
    font-weight: 600;
    text-align: left;
  }

  .load-more-button {
    display: block;
    margin: 20px auto;
    padding: 10px 20px;
    background-color: red;
    cursor: pointer;
    transition: background-color 0.3s;
    height: 36px;

    border: none;
    border-radius: 11px;
    color: white;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    font-size: 14px;
    text-transform: uppercase;
    cursor: pointer;
  }

  .load-more-button:hover {
    background-color: #e9ecef;
  }

  @media only screen and (max-width: 1024px) {
    .text {
      margin-top: 0%;
      font-size: 14px;
    }

    .textbig {
      margin-top: 0%;
      font-size: 26px;
      color: black;
      font-family: "Montserrat", sans-serif;
      font-weight: 600;
      text-align: left;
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
      top: 0;
      bottom: 0;
      display: flex;
      align-items: center;
      font-weight: 600;
    }
  }
</style>