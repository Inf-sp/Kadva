<script>
  import fon from "../video/fon.mp4";
  import logo from "../images/logo.svg";
  import searchlogo from "../images/search.svg";
  import cartlogo from "../images/cart.svg";
  import logowhite from "../images/logowhite.svg";
  import bosch from "../images/boschlogo.png";
  import cat from "../images/catlogo.png";
  import wei from "../images/weilogo.png";
  import elementlogo from "../images/elementlogo.svg";
  import Footer from "../lib/footer.svelte"

  let isBurgerMenuOpen = false;

  function toggleBurgerMenu() {
    isBurgerMenuOpen = !isBurgerMenuOpen;
    const logoTop = document.querySelector(".logo-top");
    if (isBurgerMenuOpen) {
      logoTop.style.background = "black";
    } else {
      logoTop.style.background = "";
    }
  }
</script>

<div class="main-desktop">
  <div class="logo-top">
    <img src={logo} alt="logo" class="logo" />
    <img src={logowhite} alt="logowhite" class="logowhite" />
    <div class="logo-searchcart">
      <h1 class="textphoneboldtop">info@oookst.com</h1>
      <h1 class="textphoneboldtop">8 800 770-00-59</h1>
      <img src={searchlogo} alt="searchlogo" class="searchlogo" />
      <img src={cartlogo} alt="cartlogo" class="cartlogo" />
      <button on:click={toggleBurgerMenu} class="burger-menu-button">
        {#if isBurgerMenuOpen}
          ✕
        {:else}
          ☰
        {/if}
      </button>
    </div>
  </div>
  <!-- Burger menu  -->
  <nav class="burger-menu">
    <ul style="display: {isBurgerMenuOpen ? 'block' : 'none'};">
      <li><a href="/shop">Магазин</a></li>
      <li><a href="/service">Сервис</a></li>
      <li><a href="/contact">Контакты</a></li>
    </ul>
  </nav>
  <video autoplay muted loop id="background-video">
    <source src={fon} type="video/mp4" />
  </video>
</div>

<div class="aboutmain">
  <img src={elementlogo} alt="elementlogo" class="elementlogo" />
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
  <div class="RepairBlock">
    <p class="textFon1">Элемент масляного фильтра</p>
    <div class="repairboxflex">
      <p class="textFon2">WP7/WP8 1002003545 (Аналог) КАЧЕСТВО</p>
      <img src={wei} alt="weilogo" class="weilogo" />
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
<Footer />

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .main-desktop {
    position: relative;
    min-height: 100vh;
  }

  #background-video {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: -1;
  }

  .logowhite {
    display: none;
    width: 120px;
    height: 50px;
  }

  .logo {
    width: 120px;
    height: 50px;
  }

  .burger-menu-button {
    background-color: transparent;
    border: 0;
    padding: 0;
    color: white;
    font-weight: 600;
    font-size: 48px;
    min-width: 45px;
    margin-top: -10px;
  }

  .burger-menu ul {
    list-style-type: none;
    padding: 0;
    margin: 0;
  }

  .burger-menu li {
    padding: 32px 5%;
    background-color: black;
    color: white;
    font-family: "Montserrat", sans-serif;
    font-weight: 400;
    font-size: 28px;
  }

  .burger-menu ul :last-child {
    padding-bottom: 80vh;
  }

  .burger-menu a {
    text-decoration: none;
    color: inherit;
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

  .textphoneboldtop {
    color: white;
    font-size: 16px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
    text-align: right;
    line-height: 1;
    min-width: 30%;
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

  .elementlogo {
    width: 90px;
    height: 220px;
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
    display: flex;
    flex-direction: column;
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
    margin-top: auto;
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
  }
</style>
