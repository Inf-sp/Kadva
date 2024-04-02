<script>
  import Logo from "../images/Logo.svg";
  import SearchLogo from "../images/search.svg";
  // import Photoblock1 from "../images/photoblock1.png";
  // import Photoblock2 from "../images/photoblock2.png";
  // import Photoblock3 from "../images/photoblock3.png";
  // import Photoblock4 from "../images/photoblock4.png";
  import Boschlogo from "../images/Boschlogo.png";
  import BackgroundVideo from "../video/fon.mp4";
</script>

<nav class="main-desktop">
  <div class="logo-top">
    <img src={Logo} alt="Logo" class="Logo" />
    <img src={SearchLogo} alt="SearchLogo" class="SearchLogo" />
  </div>
  <div class="row">
    <button class="button">МАГАЗИН</button>
    <button class="button">СЕРВИС</button>
    <button class="button">КОНТАКТЫ</button>
  </div>
</nav>

<div class="info">
  <h3 class="textred">О нас</h3>
  <h2 class="textbold">«К2-СПЕЦТЕХ»</h2>
  <p class="textnormal">
    Наши запчасти - это гарантия надежности и долгой службы вашей специальной
    автотехники. Мы проводим плановое и сервисное обслуживание строительной и
    другой техники. Наши высококвалифицированные специалисты осуществляют ремонт
    двигателей и трансмиссий в полном соответствии со стандартами
    производителей. В нашем распоряжении современный техцентр с новейшим
    оборудованием и инструментами. <br /><br /> В ассортименте запчасти для: китайских,
    японских, корейских и американских производителей: XCMG, SDLG, XGMA, Lonking,
    SEM, Shantui, Shacman, HOWO, Hitachi, Hyundai, Cat, Doosan и других.
  </p>
</div>

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .main-desktop {
    background-image: url("../video/fon.mp4");
    background-size: cover;
    background-position: center;
    min-height: 100vh;
  }

  .info {
    background: black;
    padding: 1% 2%;
  }

  .logo-top {
    display: flex;
    padding: 1% 2%;
    justify-content: space-between;
  }

  .SearchLogo {
    float: right;
  }

  .textbold {
    color: white;
    font-size: 14px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
  }

  .textnormal {
    color: white;
    font-size: 12px;
    font-family: "Montserrat", sans-serif;
    font-weight: 400;
    word-wrap: break-word;
    margin: 0;
  }

  .textred {
    color: #aa2022;
    font-size: 12px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    text-transform: uppercase;
    word-wrap: break-word;
    margin: 0;
  }

  .button {
    display: flex;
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
    margin-right: 50px;
  }
</style>
