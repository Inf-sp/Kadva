<script>
  import Logo from "../images/Logo.svg";
  import SearchLogo from "../images/search.svg";
  import Photoblock1 from "../images/photoblock1.png";
  import Photoblock2 from "../images/photoblock2.png";
  import Photoblock3 from "../images/photoblock3.png";
  import Photoblock4 from "../images/photoblock4.png";

  let menuOpen = false;
</script>

<nav class="menu-container">
  <img src={Logo} alt="Logo" class="Logo" />
  <ul class="menu-items">
    <li><a href="#" class="menu-link">Магазин</a></li>
    <li><a href="#" class="menu-link">Сервис</a></li>
    <li><a href="#" class="menu-link">Контакты</a></li>
  </ul>
  <img src={SearchLogo} alt="SearchLogo" class="SearchLogo" />
</nav>

<div class="main-container">
  <div class="photoblock">
    <img src={Photoblock1} alt="Photoblock1" />
    <img src={Photoblock4} alt="Photoblock4" />
    <img src={Photoblock2} alt="Photoblock2" />
    <img src={Photoblock3} alt="Photoblock3" />
  </div>

  <div class="About">
    <h3 class="textred">О нас</h3>
    <h2 class="textbold">«К2-СПЕЦТЕХ»</h2>
    <p class="textnormal">
      Наши запчасти - это гарантия надежности и долгой службы вашей специальной
      автотехники. Мы проводим плановое и сервисное обслуживание строительной и
      др. техники. Наши высококвалифицированные специалисты осуществляют ремонт
      двигателей и трансмиссий в полном соответствии со стандартами
      производителей. В нашем распоряжении современный техцентр с новейшим
      оборудованием и инструментами. <br><br> В ассортименте запчасти для:
      китайских, японских, корейских и американских производителей: XCMG, SDLG,
      XGMA, Lonking, SEM, Shantui, Shacman, HOWO, Hitachi, Hyundai, Cat, Doosan
      и других.
    </p>
  </div>
</div>

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .menu-container {
    display: flex;
    background: linear-gradient(
      90deg,
      #e62a33 0%,
      #e41616 58%,
      #c12127 85%,
      #aa2022 100%
    );
    padding: 0.5% 2%;
    justify-content: space-between;
  }

  .menu-items {
    list-style: none;
    display: flex;
    margin-left: -80%;
  }

  .menu-link {
    color: white;
    font-size: 14px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    text-transform: uppercase;
    word-wrap: break-word;
    text-decoration: none;
    margin: 10px;
  }

  .main-container {
    margin: 1.5% 2%;
  }

  .SearchLogo {
    float: right;
  }

  .photoblock {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

  .About {
    background: rgba(207, 27, 43, 0.1);
    border-radius: 20px;
    padding: 10px 20px;
    margin: 1.5% 0;
  }

  .textbold {
    color: black;
    font-size: 14px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
  }

  .textnormal {
    color: black;
    font-size: 12px;
    font-family: "Montserrat", sans-serif;
    font-weight: 400;
    word-wrap: break-word;
  }

  .textred {
    color: #aa2022;
    font-size: 12px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    text-transform: uppercase;
    word-wrap: break-word;
  }

</style>
