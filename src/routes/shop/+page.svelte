<script>
  import Nav from "../../lib/nav.svelte";
  import Footer from "../../lib/footer.svelte";
  import bosch from "../../images/boschlogo.svg";
</script>

<Nav />
<div><p class="textlink"><a href="/">Главная</a> - Магазин</p></div>

<div class="Repair">
  <h1 class="textbigblack">
    Лучший выбор скидочных предложений на популярные товары!
  </h1>
  <p class="textabout">
    Постоянное обновление ассортимента. Наличие основных расходных деталей
    и фильтров. Наличие собственного сервиса с возможностью ремонта различных
    узлов вашей техники.
  </p>

  <div class="repairbox">
    <div class="parent-container">
      <div class="RepairBlock">
        <p class="textFon1">Топливный насос высокого давления</p>
        <p class="textFon2">
          ОРИГИНАЛ ТНВД COMMON RAIL Weichai WP7 Евро4-5 610800080979 BOSCH
        </p>
        <img src={bosch} alt="boschlogo" class="boschlogo" />
        <button class="repairbutton"> Добавить </button>
      </div>
      <div class="RepairBlock">
        <p class="textFon1">Топливный насос высокого давления</p>
        <p class="textFon2">
          ОРИГИНАЛ ТНВД COMMON RAIL Weichai WP7 Евро4-5 610800080979 BOSCH
        </p>
        <img src={bosch} alt="boschlogo" class="boschlogo" />
        <button class="repairbuttonblack"> Перейти в корзину </button>
      </div>
    </div>

    <div class="parent-container">
      <div class="RepairBlock">
        <p class="textFon1">Топливный насос высокого давления</p>
        <p class="textFon2">
          ОРИГИНАЛ ТНВД COMMON RAIL Weichai WP7 Евро4-5 610800080979 BOSCH
        </p>
        <img src={bosch} alt="boschlogo" class="boschlogo" />
        <button class="repairbutton"> Добавить </button>
      </div>

      <div class="RepairBlock">
        <p class="textFon1">Топливный насос высокого давления</p>
        <p class="textFon2">
          ОРИГИНАЛ ТНВД COMMON RAIL Weichai WP7 Евро4-5 610800080979 BOSCH
        </p>
        <img src={bosch} alt="boschlogo" class="boschlogo" />
        <button class="repairbutton"> Добавить </button>
      </div>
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
    text-align: center;
    padding: 0% 10%;
    margin-top: 0%;

  }

  .textbigblack {
    color: black;
    font-size: 22px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    text-align: center;
  }

  .textbigblack {
    color: black;
    font-size: 22px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    text-align: center;
  }

  .Repair {
    display: center;
    padding: 1% 6%;
  }

  .parent-container {
    display: flex;
    gap: 5%;
  }

  .repairbox {
    display: flex;
    justify-content: space-between;
    gap: 2.5%;
  }

  .RepairBlock {
    background-image: url("../../images/fonblockrepair.png");
    background-repeat: no-repeat;
    background-position: center;
    border-radius: 20px;
    padding: 10px 20px 20px 20px;
    margin: 1.5% 0;
    box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .RepairBlock img {
    width: 50%;
    height: 50%;
  }

  .repairbutton {
    width: 100%;
    height: 36px;
    background: linear-gradient(
      90deg,
      #e62a33 0%,
      #e41616 58%,
      #c12127 85%,
      #aa2022 100%
    );
    border: none;
    border-radius: 8px;
    color: white;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    font-size: 12px;
    text-transform: uppercase;
    cursor: pointer;
    margin-top: auto;
  }

  .repairbuttonblack {
    width: 100%;
    height: 36px;
    background: black;
    border: none;
    border-radius: 8px;
    color: white;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    font-size: 12px;
    text-transform: uppercase;
    cursor: pointer;
    margin-top: auto;
  }

  .textFon1 {
    color: black;
    font-size: 14px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
    text-align: center;
  }

  .textFon2 {
    color: gray;
    font-size: 14px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    text-align: center;
    margin: 0%;
  }

  .textlink {
    color: gray;
    font-size: 14px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    text-align: center;
    padding-top: 2%;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  a:hover {
    color: black;
  }

  @media only screen and (max-width: 800px) {
    .repairbox {
      flex-direction: column;
    }

    .textabout {
      font-size: 16px;
    }
  }
</style>
