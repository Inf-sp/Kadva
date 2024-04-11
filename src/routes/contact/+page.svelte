<script>
  import Nav from "../../lib/nav.svelte";
  import Footer from "../../lib/footer.svelte";
  import faces from "../../images/faces.png";
  import map from "../../images/map.png";
</script>

<Nav />
<div class="main-container">
  <div><p class="textlink"><a href="/">Главная</a> - О компании</p></div>
  <div>
    <p class="textabout">
      Компания ООО «КАДВА СПЕЦТЕХ» - это гарантия надёжности и долгой службы
      вашей специальной автотехники. Мы проводим плановое и сервисное
      обслуживание строительной и др. техники. Наши высококвалифицированные
      специалисты осуществляют ремонт двигателей и трансмиссий в полном
      соответствии со стандартами производителей.
      <br /><br />
      В нашем распоряжении современный техцентр с новейшим оборудованием и инструментами.
    </p>
  </div>
  <div class="about-container">
    <img src={faces} alt="Faces" />
    <div class="middle-div">
      <p class="textabout">
        Центральный офис: г. Самара 443056, Самарская область, г Самара,
        Подшипниковая ул,  влд. 8 стр. 2, офис 215<br /><br />
        Тел. 8 800 770-00-59<br /><br />
        Время работы: Пн-Пт — с 8:00 до 17:00<br />
        На складе обед с 12:00 до 13:00 Сб, Вс — выходной<br /><br />
        ОГРН 1226300030285<br />
        ИНН 6316280059<br />
        КПП 631601001<br />
      </p>
    </div>
    <img src={map} alt="Map" />
  </div>
</div>
<Footer />

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .main-container {
    padding: 0 6% 3% 6%;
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

  .textabout {
    color: black;
    font-size: 18px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    line-height: 1.5;
    text-align: center;
  }

  .about-container {
    display: flex;
    gap: 2.5%;
    justify-content: center;
    padding: 2.5% 0;
  }

  .middle-div {
    max-width: 35%;
  }

  @media only screen and (max-width: 800px) {
    .about-container {
      align-items: center;
      flex-wrap: wrap;
      flex-direction: column;
    }
  }
</style>
