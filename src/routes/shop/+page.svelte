<script>
  import Nav from "../../lib/nav.svelte";
  import Footer from "../../lib/footer.svelte";
  import table from "../../images/table.svg";
  import shopmobile from "../../images/shopmobile.svg";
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
    <img src={table} alt="table" class="table" />
    <img src={shopmobile} alt="shopmobile" class="shopmobile" />
  </div>
</div>

<Footer />

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .shopmobile {
    display: none;
    max-width: 100%;
  }

  img {
    max-width: 100%;
    height: auto;
    display: block;
    margin: 0 auto;
  }

  .table {
    max-width: 100%;
    height: auto;
  }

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
  }

  .textbigblack {
    color: black;
    font-size: 28px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    text-align: center;
    padding-top: 70px;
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
