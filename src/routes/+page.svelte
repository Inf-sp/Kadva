<script>
  import logo from "../images/logo.svg";
  import searchlogo from "../images/search.svg";
  import cartlogo from "../images/cart.svg";
  import logowhite from "../images/logowhite.svg";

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
        Обращаем Ваше внимание на то, что данный интернет-сайт носит
        исключительно информационный характер <br />и ни при каких условиях не
        является публичной офертой, определяемой положениями <br />Статьи 437
        Гражданского кодекса Российской Федерации.
      </p>
      <h2 class="textbold">© 2024 ООО «КСТ»</h2>
    </div>
    <div class="adress">
      <h1 class="textphonebold">info@oookst.com<br /></h1>
      <h2 class="textwhite">
        <br />
        Центральный офис: <br />
        443056 г. Самара, ул. Подшипниковая, д. 8, стр. 2, оф. 215
      </h2>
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

  .logowhite{
    display:none;
  }

  .info {
    background: black;
    padding: 1% 3%;
  }

  .logo-top {
    display: flex;
    padding: 1% 3%;
    justify-content: space-between;
  }

  .logo-searchcart {
    display: flex;
    justify-content: space-between;
    gap: 15px;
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
  }

  .textphonegray {
    color: gray;
    font-size: 10px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    text-align: right;
    line-height: 1;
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

  @media only screen and (max-width: 800px) {
    .logo{
    display:none;
  }

  .logowhite{
    display:block;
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
