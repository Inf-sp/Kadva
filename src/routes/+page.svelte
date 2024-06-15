<script>
  import fon from "../video/fon.mp4";
  import poster from "../video/poster.jpg";
  import logo from "../images/logo.svg";
  import searchlogo from "../images/search.svg";
  import cartlogo from "../images/cart.svg";
  import bosch from "../images/boschlogo.svg";
  import elementlogo from "../images/elementlogo.svg";
  import Footer from "../lib/footer.svelte";
  import brand1 from "../images/brands/1.svg";
  import brand2 from "../images/brands/2.svg";
  import brand3 from "../images/brands/3.svg";
  import brand4 from "../images/brands/4.svg";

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

  function scrollToAbout() {
    const aboutMain = document.querySelector(".aboutmain");
    if (aboutMain) {
      aboutMain.scrollIntoView({ behavior: "smooth" });
    }
  }

</script>

<div class="main-desktop">
  <div class="logo-top">
    <img src={logo} alt="logo" class="logo" />
    <img src={logo} alt="logowhite" class="logowhite" />
    <div class="logo-searchcart">
      <h1 class="textmailphone">8 800 770-00-59</h1>
      <h1 class="textmailphone">info@oookst.com</h1>
    </div>
    <div class="logo-searchcart">
      <a href="/shop"
        ><img src={searchlogo} alt="searchlogo" class="navicon" /></a
      >
      <a href="/cart"><img src={cartlogo} alt="cartlogo" class="navicon" /></a>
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
      <li><a href="/contact">О компании</a></li>
    </ul>
  </nav>
  <video autoplay muted loop playsinline poster={poster} id="background-video">
    <source src={fon} type="video/mp4" />
  </video>

  <h1 class="textbig">Наши запчасти - это гарантия надежности</h1>

  <div class="container" on:click={scrollToAbout}>
    <div class="chevron"></div>
    <div class="chevron"></div>
    <div class="chevron"></div>
  </div>
</div>

<div class="aboutmain">
  <h1 class="textred"><strong>УВАЖАЕМЫЕ ГОСПОДА!</strong></h1>
  <p class="textabout">
    ООО «КАДВА СПЕЦТЕХ» - это гарантия надёжности и долгой службы вашей специальной автотехники. Наш магазин предоставляет клиентам возможность легко и удобно приобрести необходимые запчасти. Мы предлагаем конкурентоспособные цены и оперативную доставку по всей России. Наша команда экспертов всегда готова помочь вам с выбором подходящих деталей. 
    <div class="servistable">
      <div class="block-container">
        <div class="block">
          <div class="blockico">🛠️</div>
          <div class="twotext">
            <p class="textFon1">Изобилие вариантов</p>
            <p class="textFon2">
              Широкий выбор оригинальных и неоригинальных деталей для вашей
              техники.
            </p>
          </div>
        </div>
        <div class="block">
          <div class="blockico">🔍</div>
          <div class="twotext">
            <p class="textFon1">Экспертные советы</p>
            <p class="textFon2">
              Профессиональные консультации при подборе идеальных деталей.
            </p>
          </div>
        </div>
      </div>
  
  
      <div class="block-container">
        <div class="block">
          <div class="blockico">🚚</div>
          <div class="twotext">
            <p class="textFon1">Прямо к вам</p>
            <p class="textFon2">Доставка по всей России прямо к вам.</p>
          </div>
        </div>
        <div class="block">
          <div class="blockico">🔒</div>
          <div class="twotext">
            <p class="textFon1">Надежная гарантия</p>
            <p class="textFon2">Гарантия качества через строгий контроль.</p>
          </div>
        </div>
      </div>
  
  
      <div class="block-container">
        <div class="block">
          <div class="blockico">👨‍🔧</div>
          <div class="twotext">
            <p class="textFon1">Всегда готовы</p>
            <p class="textFon2">
              Квалифицированные специалисты всегда готовы помочь.
            </p>
          </div>
        </div>
        <div class="block">
          <div class="blockico">💼</div>
          <div class="twotext">
            <p class="textFon1">Выгода</p>
            <p class="textFon2">
              Оптовые цены и специальные предложения для бизнес-партнёров.
            </p>
          </div>
        </div>
      </div>
    </div>
    <br>
    <p class="textabout">
    Мы понимаем, что надёжность и производительность вашей специальной техники играют важную роль в вашем бизнесе. Поэтому мы стремимся предоставить нашим клиентам только лучшие запчасти и высокий уровень обслуживания. Наш магазин — это не просто место покупки, это партнёрство, направленное на ваш успех. С нами вы можете быть уверены, что ваша техника всегда будет в отличной рабочей форме. Сделайте правильный выбор, выбирая нашу компанию для поставки запчастей и сервиса. Надёжность, качество и удовлетворённость клиентов — наши приоритеты.
  </p>
</div>


<div class="brands">
  <h1 class="textbigblack">Мы поставщики запчастей, фильтров и масел</h1>
  <p class="textabout">
    У нас имеется широкий выбор оригинальных и неоригинальных запчастей, а также
    мы предоставляем консультации и помощь в подборе, гарантируя качество всех
    продаваемых деталей.
  </p>
  <div class="brands-container">
    <img src={brand1} alt="Brand 1" />
    <img src={brand2} alt="Brand 2" />
    <img src={brand3} alt="Brand 3" />
    <img src={brand4} alt="Brand 4" />
  </div>
  <br />
</div>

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

  .container {
    width: 24px;
    height: 24px;
    text-align: center;
    padding: 11% 49% 0 49%;
  }

  .container:hover {
    cursor: pointer;
  }

  .chevron {
    position: absolute;
    width: 28px;
    height: 8px;
    opacity: 0;
    transform: scale3d(0.5, 0.5, 0.5);
    animation: move 3s ease-out infinite;
  }

  .chevron:first-child {
    animation: move 3s ease-out 1s infinite;
  }

  .chevron:nth-child(2) {
    animation: move 3s ease-out 2s infinite;
  }

  .chevron:before,
  .chevron:after {
    content: " ";
    position: absolute;
    top: 0;
    height: 100%;
    width: 51%;
    background: #fff;
  }

  .chevron:before {
    left: 0;
    transform: skew(0deg, 30deg);
  }

  .chevron:after {
    right: 0;
    width: 50%;
    transform: skew(0deg, -30deg);
  }

  @keyframes move {
    25% {
      opacity: 1;
    }
    33% {
      opacity: 1;
      transform: translateY(30px);
    }
    67% {
      opacity: 1;
      transform: translateY(40px);
    }
    100% {
      opacity: 0;
      transform: translateY(55px) scale3d(0.5, 0.5, 0.5);
    }
  }

  @keyframes pulse {
    to {
      opacity: 1;
    }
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
    padding: 3% 6%;
    background-color: black;
    color: white;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    font-size: 28px;
  }

  .burger-menu ul :last-child {
    padding-bottom: 80vh;
  }

  .burger-menu a {
    text-decoration: none;
    color: inherit;
  }

  .burger-menu a:hover {
    color: red;
  }

  .logo-top {
    display: flex;
    padding: 1% 6%;
    justify-content: space-between;
  }

  .logo-searchcart {
    display: flex;
    justify-content: space-between;
    gap: 30px;
  }

  .navicon {
    padding-top: 9px;
  }

  .textmailphone {
    color: white;
    font-size: 18px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    text-align: center;
  }

  .textbig {
    color: white;
    font-size: 45px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
    text-align: center;
    padding: 10%;
  }

  .textabout {
    color: black;
    font-size: 18px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    line-height: 1.5;
    text-align: center;
    padding: 0% 5%;
    margin-top: 0%;
  }


  .twotext {
    display: flex;
    flex-direction: column;
    padding: 0 6%;
    gap: 5%;
  }

  .servistable {
    display: flex;
    justify-content: center;
    gap: 5%;
    padding: 2% 0;
  }

  .block-container {
    max-width: 30%;
    display: flex;
    flex-direction: column;
    gap: 15%;
  }

  .block {
    display: flex;
    padding: 0 20px;
    min-height: 50%;
  }

  .blockico {
    display: flex;
    justify-content: center;
    gap: 20%;
    margin-top: 5%;
  }

  .textFon1 {
    color: black;
    font-size: 14px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
    text-align: left;
    margin-bottom: 1%;
  }

  .textFon2 {
    color: gray;
    font-size: 14px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    text-align: left;
    margin: 0%;
  }

  .aboutmain {
    padding: 1% 10%;
    text-align: center;
  }

  .elementlogo {
    max-height: 50px;
  }

  .textbigblack {
    color: black;
    font-size: 22px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    text-align: center;
  }

  .textred {
    color: rgb(255, 0, 0);
    font-size: 22px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
    line-height: 1;
    min-width: 30%;
    padding: 1% 5%;
    text-align: center;
  }

  .brands-container {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
  }

  .brands-container img {
    max-height: 45px;
    margin: 20px;
  }

  .Repair {
    padding: 2% 6%;
  }

  .parent-container {
    display: flex;
    justify-content: center;
    gap: 5%;
  }

  .repairbox {
    display: flex;
    justify-content: space-between;
    gap: 2.5%;
  }

  .RepairBlock {
    background-image: url("../images/fonblockrepair.png");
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
    min-height: 36px;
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
    min-height: 36px;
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

  @media only screen and (max-width: 800px) {
    .logo {
      display: none;
    }

    .logowhite {
      display: block;
    }

    .container {
      padding: 40% 49% 0 49%;
    }

    .textmailphone {
      display: none;
    }

    .textabout {
      padding: 0% 0%;
      font-size: 14px;
    }
   
    .aboutmain,
    .brands {
      padding: 2% 6%;
    }

    .repairbox {
      flex-wrap: wrap;
    }

    .RepairBlock {
      flex-grow: 0;
      flex-shrink: 0;
      flex-basis: 35%;
    }

    .servistable {
      flex-direction: column;
    }

    .block-container {
      max-width: 100%;
    }

    .block {
    display: block;
    padding: 0%;
  }
  }
</style>
