<script>
  import Nav from "../../lib/nav.svelte";
  import Footer from "../../lib/footer.svelte";
  import ScrollToTop from "../../lib/scrolltotop.svelte";
  import { onMount } from "svelte";

  let fetchedData = [];
  let searchQuery = "";
  let filteredData = [];
  let visibleData = [];
  let isMobile = false;
  let totalItemsFound = 0;
  let isSearching = false;
  const desktopInitialLoadCount = 24;
  const mobileInitialLoadCount = 12;
  const desktopLoadMoreCount = 72;
  const mobileLoadMoreCount = 36;

  const headers = [
    "Артикул",
    "Производитель",
    "Код",
    "Единица",
    "Цена (₽)",
    "Наличие",
  ];

  function autofocus(node) {
    node.focus();
  }

  $: {
    filterData(searchQuery);
    updateVisibleData();
  }

  function filterData(query) {
    isSearching = query.trim() !== "";
    if (!isSearching) {
      filteredData = [...fetchedData];
    } else {
      const lowerCaseQuery = query.toLowerCase();
      filteredData = fetchedData
        .filter((row) =>
          row.some(
            (cell) =>
              cell && cell.toString().toLowerCase().includes(lowerCaseQuery)
          )
        )
        .map((row) => row.map((cell) => highlightText(cell, lowerCaseQuery)));
    }
    totalItemsFound = filteredData.length;
    updateVisibleData();
  }

  function highlightText(text, query) {
    if (!text || !query) return text;
    const regex = new RegExp(`(${query})`, "gi");
    return text.toString().replace(regex, "<strong>$1</strong>");
  }

  function updateVisibleData() {
    const initialLoadCount = isMobile
      ? mobileInitialLoadCount
      : desktopInitialLoadCount;
    visibleData = filteredData
      .slice(0, initialLoadCount)
      .map((row) =>
        row.map((cell, index) =>
          index === 5 && cell === "0" ? "Под заказ" : cell
        )
      );
  }

  function loadMore() {
    const loadMoreCount = isMobile ? mobileLoadMoreCount : desktopLoadMoreCount;
    const currentLength = visibleData.length;
    const newLength = Math.min(
      currentLength + loadMoreCount,
      filteredData.length
    );
    visibleData = filteredData
      .slice(0, newLength)
      .map((row) =>
        row.map((cell, index) =>
          index === 5 && cell === "0" ? "Под заказ" : cell
        )
      );
  }

  function handleResize() {
    isMobile = window.innerWidth <= 1024;
    updateVisibleData();
  }

  onMount(async () => {
    try {
      const response = await fetch("/.netlify/functions/fetchSheet");
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const sheetData = await response.json();
      fetchedData = sheetData;
    } catch (error) {
      console.error(
        "Error fetching sheet data, using local data instead:",
        error
      );
    } finally {
      filterData(searchQuery);
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  });
</script>

<svelte:head>
  <title>Каталог - ООО «КАДВА СПЕЦТЕХ»</title>
  <meta name="theme-color" content="#000000" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
<!-- Yandex.Metrika counter -->
<script type="text/javascript" >
  (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
  m[i].l=1*new Date();
  for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
  k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
  (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

  ym(98829607, "init", {
       clickmap:true,
       trackLinks:true,
       accurateTrackBounce:true
  });
</script>
<noscript><div><img src="https://mc.yandex.ru/watch/98829607" style="position:absolute; left:-9999px;" alt="" /></div></noscript>
<!-- /Yandex.Metrika counter -->
</svelte:head>

<Nav />
<div class="main">
  <p class="textbig">КАТАЛОГ</p>
  <p class="text">
    Здесь вы можете найти широкий ассортимент комплектующих для различной спецтехники от ведущих мировых производителей. Используйте поисковую строку ниже, чтобы найти необходимые запчасти по
    названию, артикулу или модели техники. Наша база данных постоянно обновляется, чтобы предоставить вам актуальную информацию о наличии и ценах.
  </p>

  <div class="repair">
    <div class="search-container">
      <div class="form_wrapper">
        <input
          class="styledInput"
          type="text"
          placeholder=" "
          bind:value={searchQuery}
          use:autofocus
        />
        <label for="search">Поиск...</label>
      </div>
    </div>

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
          <tr class:zero-availability={row[5] === "Под заказ"}>
            {#each row as cell, index}
              <td
                class={index === 0 ? "fixed-width-column" : ""}
                data-label={headers[index]}
              >
                {@html cell}
              </td>
            {/each}
          </tr>
        {/each}
      </tbody>
    </table>

    {#if isSearching}
      <p class="total-count">Найдено товаров в каталоге: {totalItemsFound}</p>
    {/if}

    {#if visibleData.length < filteredData.length}
      <button class="load-more-button" on:click={loadMore}>
        Загрузить еще
      </button>
    {/if}
  </div>

  <p class="text">
    Всегда в наличии большой выбор коронок, зубьев и ножей для экскаваторов и
 погрузчиков. Эти детали изнашиваются первыми, поэтому их своевременная
 замена важна для надёжной и безопасной работы техники. У нас есть
 оригинальные детали с гарантией и качественные аналоги. Выбирайте расходные материалы ответственно, чтобы избежать простоев.

  </p>
  <p class="text">
    <b>Наш ассортимент включает: </b>
  </p>

  <ul class="text">
    <li>Топливные системы: ТНВД, форсунки, фильтры</li>
    <li>Фильтры: воздушные, масляные, гидравлические, салонные</li>
    <li>Детали двигателя: ремни, натяжители, подшипники</li>
    <li>Тормозные системы: колодки, накладки</li>
    <li>Гидравлика: клапаны, ремкомплекты</li>
    <li>И многое другое!</li>
  </ul>

  <p class="text">
    <b>Бренды, с которыми мы работаем: </b> Caterpillar, Komatsu, John Deere, Hitachi,
    SEM, CASE, New Holland, Hyundai, Doosan и прочие.
  </p>
  <p class="text">
        Если вы не нашли нужную деталь или у вас возникли вопросы, свяжитесь с
    нашими специалистами. Мы всегда готовы помочь вам подобрать нужные запчасти
    для вашей техники!
  </p>
</div>
<br />
<Footer />
<ScrollToTop />

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  *,
  ::before,
  ::after {
    box-sizing: border-box;
    -webkit-box-sizing: border-box;
  }

  .main {
    padding: 1% 4%;
    text-align: center;
    padding-top: 95px;
  }

  .text,
  .total-count {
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

  .search-container {
    justify-content: center;
    align-items: center;
    margin-bottom: 15px;
  }

  .form_wrapper {
    height: 48px;
    position: relative;
  }

  .styledInput {
    width: 100%;
    height: 100%;
    background: none;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1;
    padding: 1rem;
    font-size: 1rem;
    border: 1px solid #6c757d;
    /* border-radius: 0.5rem; */
    outline: none;
    font-size: 16px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
  }

  .styledInput:focus {
    border: 1.5px solid red;
  }

  label {
    background-color: #fff;
    color: gray;
    position: absolute;
    left: 1rem;
    top: 1rem;
    padding: 0 0.25rem;
    font-size: 1rem;
    transition: 0.3s;
  }

  .styledInput:focus + label,
  .styledInput:not(:placeholder-shown).styledInput:not(:focus) + label {
    color: red;
    top: -0.5rem;
    left: 0.8rem;
    z-index: 10;
    font-size: 0.75rem;
    font-weight: 500;
  }

  table {
    width: 100%;
    border-collapse: collapse;
  }

  th,
  td {
    border: 1px solid black;
    padding: 4px;
    text-align: left;
    padding-left: 15px;
    font-size: 16px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
  }

  .fixed-width-column {
    width: 500px;
  }

  th {
    font-weight: 700;
  }

  .zero-availability {
    color: red;
    /* text-decoration: line-through; */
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
  }

  .load-more-button:hover {
    background-color: #e9ecef;
  }

  @media only screen and (max-width: 1024px) {
    .text {
      margin-top: 0%;
      font-size: 14px;
      font-family: "Montserrat", sans-serif;
      font-weight: 300;
      word-wrap: break-word;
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

    .fixed-width-column {
      width: auto;
      max-width: none;
      white-space: normal;
      overflow: visible;
      text-overflow: clip;
      word-wrap: break-word;
    }

    table,
    tbody,
    tr {
      display: block;
    }

    tr {
      margin-bottom: 15px;
      border: 1px solid black;
    }

    td {
      display: flex;
      border: none;
      position: relative;
      padding-left: 50%;
      text-align: left;
      font-size: 14px;
      font-family: "Montserrat", sans-serif;
      word-wrap: break-word;
      flex-wrap: wrap; /* Добавьте эту строку */
    }

    td:last-child {
      border-bottom: none;
      font-family: "Montserrat", sans-serif;
      word-wrap: break-word;
    }

    .repair {
      font-size: 14px;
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
      white-space: nowrap;
      font-weight: bold;
      text-align: left;
      top: 0;
      bottom: 0;
      display: flex;
      align-items: center;
      font-weight: 700;
      font-size: 14px;
      padding-left: 15px;
      font-family: "Montserrat", sans-serif;
      word-wrap: break-word;
    }

    .total-count {
      font-size: 14px;
    }
    .styledInput {
      font-size: 14px;
    }
  }
</style>
