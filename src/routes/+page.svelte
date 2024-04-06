<script>
  import logo from "../images/logo.svg";
  import searchlogo from "../images/search.svg";
  import cartlogo from "../images/cart.svg";
  import logowhite from "../images/logowhite.svg";
  import bosch from "../images/boschlogo.png";
  import cat from "../images/catlogo.png";
  import wei from "../images/weilogo.png";
  import elementlogo from "../images/elementlogo.svg";

  let isBurgerMenuOpen = false;

  function toggleBurgerMenu() {
    isBurgerMenuOpen = !isBurgerMenuOpen;
    const logoTop = document.querySelector(".logo-top");
    const burgerMenuButton = document.querySelector(".burger-menu-button");
    if (isBurgerMenuOpen) {
      logoTop.style.background =
        "linear-gradient(90deg, #e62a33 0%, #e41616 58%, #c12127 85%, #aa2022 100%)";
      burgerMenuButton.style.background = "black";
      burgerMenuButton.style.outline = "22px solid black";
    } else {
      logoTop.style.background = "";
      burgerMenuButton.style.background = "";
      burgerMenuButton.style.outline = "";
    }
  }
</script>

<div class="main-desktop">
  <nav class="logo-top">
    <img src={logo} alt="logo" class="logo" />
    <img src={logowhite} alt="logowhite" class="logowhite" />
    <div class="logo-searchcart">
      <h1 class="textphoneboldtop">info@oookst.com</h1>
      <h1 class="textphoneboldtop">8 800 770-00-59</h1>
      <img src={searchlogo} alt="searchlogo" class="searchlogo" />
      <img src={cartlogo} alt="cartlogo" class="cartlogo" />
    </div>
  </nav>

  <!-- Burger menu for mobile version -->
  <nav class="burger-menu">
    <button on:click={toggleBurgerMenu} class="burger-menu-button">
      {#if isBurgerMenuOpen}
        ✕
      {:else}
        ☰
      {/if}
    </button>
    <ul style="display: {isBurgerMenuOpen ? 'block' : 'none'};">
      <li>Магазин</li>
      <li>Сервис</li>
      <li>Контакты</li>
    </ul>
  </nav>

  <div class="button-row">
    <button class="button-main">Магазин</button>
    <button class="button-main">Сервис</button>
    <button class="button-main">Контакты</button>
  </div>
</div>

<div class="aboutmain">
  <img src={elementlogo} alt="elementlogo" />
  <p class="textabout">
    Компания «К2-СПЕЦТЕХ» - это гарантия надежности и долгой службы вашей
    специальной автотехники. Мы проводим плановое и сервисное обслуживание
    строительной и другой техники. Наши высококвалифицированные специалисты
    осуществляют ремонт двигателей и трансмиссий в полном соответствии со
    стандартами производителей.
    <br /><br />
    В нашем распоряжении современный техцентр с новейшим оборудованием и инструментами.
  </p>
</div>

<div class="Repair">
  <div class="RepairBlock">
    <p class="textFon1">Топливный насос высокого давления</p>
    <div class="repairboxflex">
      <p class="textFon2">
        ОРИГИНАЛ ТНВД COMMON RAIL Weichai WP7 Евро4-5 610800080979 BOSCH
      </p>
      <img src={bosch} alt="boschlogo" class="boschlogo" />
    </div>
    <button class="repairbutton"> Добавить в корзину </button>
  </div>
  <div class="RepairBlock">
    <p class="textFon1">Втулка</p>
    <div class="repairboxflex">
      <p class="textFon2">40x50x45 54A0019 XGMA</p>
      <img src={cat} alt="catlogo" class="catlogo" />
    </div>
    <button class="repairbutton"> Добавить в корзину </button>
  </div>
  <div class="RepairBlock">
    <p class="textFon1">Элемент масляного фильтра</p>
    <div class="repairboxflex">
      <p class="textFon2">WP7/WP8 1002003545 (Аналог) КАЧЕСТВО</p>
      <img src={wei} alt="weilogo" class="weilogo" />
    </div>
    <button class="repairbutton"> Добавить в корзину </button>
  </div>
</div>

<div class="info">
  <div class="logo-bottom">
    <img src={logo} alt="logo" />
    <div class="phone">
      <h1 class="textphonebold">8 800 770-00-59</h1>
      <h2 class="textphonegray">Бесплатно для звонков по РФ</h2>
    </div>
  </div>
  <h3 class="textlinkgray">
    Политика конфиденциальности <br />
    Пользовательское соглашение
  </h3>
  <div class="logo-bottom">
    <div>
      <p class="textgray">
        Обращаем Ваше внимание на то, что данный сайт носит исключительно
        информационный характер <br />и ни при каких условиях не является
        публичной офертой, определяемой положениями <br />Статьи 437
        Гражданского кодекса Российской Федерации.
      </p>
      <h2 class="textbold">© 2024 ООО «КСТ»</h2>
    </div>
    <div class="adress">
      <h2 class="textwhite">
        <br />
        Центральный офис: <br />
        443056 г. Самара, ул. Подшипниковая, д. 8, стр. 2, оф. 215
        <br /><br /><br />
      </h2>
      <h1 class="textphonebold">info@oookst.com<br /></h1>
    </div>
  </div>
</div>

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .main-desktop {
    background-image: url("../video/fon.mp4");
    background-size: cover;
    background-position: center;
    min-height: 100vh;
  }

  .logowhite {
    display: none;
  }

  .info {
    background: black;
    padding: 1% 5%;
  }

  .logo-top {
    display: flex;
    padding: 1% 5%;
    justify-content: space-between;
  }

  .logo-searchcart {
    display: flex;
    justify-content: space-between;
    gap: 30px;
    margin-right: 10px;
  }

  .searchlogo {
    display: flex;
    justify-content: space-between;
  }

  .logo-bottom {
    display: flex;
    justify-content: space-between;
    margin-top: 10px;
  }

  .textbold {
    color: white;
    font-size: 14px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
  }

  .textphonebold {
    color: white;
    font-size: 16px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
    text-align: right;
    line-height: 1;
    margin: 0%;
  }

  .textphoneboldtop {
    color: white;
    font-size: 16px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
    text-align: right;
    line-height: 1;
  }

  .textphonegray {
    color: gray;
    font-size: 10px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    text-align: right;
    line-height: 1;
    margin-top: 2%;
  }

  .textwhite {
    color: white;
    font-size: 10px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    text-align: right;
    line-height: 1;
  }

  .textabout {
    color: black;
    font-size: 20px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    line-height: 1.5;
  }

  .aboutmain {
    display: flex;
    margin: 20px 320px;
    justify-content: center; 

  }

  .textgray {
    color: gray;
    font-size: 10px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
  }

  .textlinkgray {
    color: gray;
    font-size: 10px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    text-decoration: underline;
  }

  .button-row {
    display: flex;
    gap: 2%;
    padding: 80vh 3% 2% 3%;
    height: 40px;
  }

  .button-main {
    display: flex;
    background: linear-gradient(
      90deg,
      #e62a33 0%,
      #e41616 58%,
      #c12127 85%,
      #aa2022 100%
    );
    border: none;
    border-radius: 11px;
    color: white;
    font-family: "Montserrat", sans-serif;
    font-weight: 400;
    font-size: 14px;
    text-align: center;
    cursor: pointer;
    padding: 10px 2%;
  }

  .button-main:hover {
    background: black;
  }

  .burger-menu {
    display: none;
  }

  .Repair {
    display: flex;
    gap: 30px;
    justify-content: center; 
  }

  .RepairBlock {
    background-image: url("../images/fonblockrepair.png");
    border-radius: 20px;
    padding: 10px 20px 20px 20px;
    margin: 1.5% 0;
    box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
    width: 300px;
    height: 200px;
  }

  .repairboxflex {
    display: flex;
    gap: 20px;
    align-items: center;
  }

  .repairbutton {
    width: 100%;
    height: 35px;
    background: linear-gradient(
      90deg,
      #e62a33 0%,
      #e41616 58%,
      #c12127 85%,
      #aa2022 100%
    );
    border: none;
    border-radius: 11px;
    color: white;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    font-size: 14px;
    text-transform: uppercase;
    cursor: pointer;
  }

  .textFon1 {
    color: black;
    font-size: 14px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
  }

  .textFon2 {
    color: gray;
    font-size: 12px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
  }

  @media only screen and (max-width: 800px) {
    .logo {
      display: none;
    }

    .logowhite {
      display: block;
    }

    .textphoneboldtop {
      display: none;
    }

    .burger-menu {
      display: block;
    }

    .logo-top {
      display: flex;
      padding: 2% 12% 2% 3%;
      justify-content: space-between;
    }

    .burger-menu-button {
      background-color: transparent;
      border: 0;
      padding: 0;
      color: white;
      font-weight: 600;
      font-size: 48px;
      position: absolute;
      top: -2px;
      right: 3%;
    }

    .button-row {
      display: none;
    }

    .burger-menu ul {
      list-style-type: none;
      padding: 0;
      margin: 0;
    }

    .burger-menu li {
      padding: 32px;
      background-color: black;
      color: white;
      font-family: "Montserrat", sans-serif;
      font-weight: 400;
      font-size: 28px;
      /* border-bottom: 1px solid white; */
    }

    .burger-menu ul :last-child {
      padding-bottom: 80vh;
    }
  }
</style>
