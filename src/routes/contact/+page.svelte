<script>
  import Nav from "../../lib/nav.svelte";
  import Footer from "../../lib/footer.svelte";
  import worker from "../../images/worker.png";
  import telegram from "../../images/telegram.svg";
  import whatsapp from "../../images/whatsapp.svg";
  import viber from "../../images/viber.svg";
</script>

<Nav />

<div class="main-container">
  <div><p class="textlink"><a href="/">Главная</a> - О компании</p></div>
  <div>
    <br />
    <h1 class="textbigblack">ООО «КАДВА СПЕЦТЕХ»</h1>
    <p class="textabout">
      Наша компания — это гарантия надёжности и долгой службы вашей специальной
      автотехники. Мы проводим плановое и сервисное обслуживание
      строительной и другой техники. Наши высококвалифицированные специалисты
      осуществляют ремонт двигателей и трансмиссий в полном соответствии
      со стандартами производителей.
    </p>
  </div>
  <br />
  <div>
    <h1 class="textbigblack">Центральный офис в Самаре</h1>

    <p class="textabout">
      443056, Самарская область, г Самара, Подшипниковая ул,  влд. 8 стр. 2,
      офис 215
    </p>
  </div>

  <div class="worker">
    <h1 class="textbigblack">
      По интересующим вопросам вы можете обратиться к нашим сотрудникам
    </h1>
    <p class="textabout">
      Время работы: Пн-Пт — с 9:00 до 18:00, Сб и Вс — выходной
    </p>

    <div class="workerbox">
      <div class="workerblock">
        <img src={worker} alt="worker" class="worker" />
        <p class="textFon1">ИВАНОВ ИВАН</p>
        <p class="textFon2">Руководитель отдела продаж</p>
        <div class="contact-icons">
          <img src={whatsapp} alt="whatsapp" class="whatsapp" />
          <img src={telegram} alt="telegram" class="telegram" />
        </div>
      </div>

      <div class="workerblock">
        <img src={worker} alt="worker" class="worker" />
        <p class="textFon1">ИВАНОВ ИВАН</p>
        <p class="textFon2">Руководитель отдела продаж</p>
        <div class="contact-icons">
          <img src={whatsapp} alt="whatsapp" class="whatsapp" />
          <img src={telegram} alt="telegram" class="telegram" />
          <img src={viber} alt="viber" class="viber" />
        </div>
      </div>

      <div class="workerblock">
        <img src={worker} alt="worker" class="worker" />
        <p class="textFon1">ИВАНОВ ИВАН</p>
        <p class="textFon2">Руководитель отдела продаж</p>
        <div class="contact-icons">
          <img src={whatsapp} alt="whatsapp" class="whatsapp" />
          <img src={telegram} alt="telegram" class="telegram" />
        </div>
      </div>
    </div>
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
    margin-top: 0%;
    padding: 0% 10%;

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

  .worker {
    display: flex;
    flex-direction: column;
    padding: 2% 6% 0 6%;
  }

  .workerbox {
    display: flex;
    justify-content: center;
    gap: 5%;
  }

  .workerblock {
    padding: 10px 20px 20px 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .contact-icons {
    display: flex;
    justify-content: center;
    gap: 20%;
    margin-top: 5%;
  }

  .contact-icons img {
    max-height: 30px;
  }
  .telegram {
    max-height: 30px;
  }

  .viber {
    max-height: 30px;
    max-height: 30px;
  }

  .whatsapp {
    max-width: 30px;
    max-height: 30px;
  }

  .textFon1 {
    color: black;
    font-size: 14px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
    text-align: center;
    margin-top: 3%;
    margin-bottom: 1%;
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
    .workerbox {
      flex-wrap: wrap;
    }

    .textabout {
      font-size: 16px;
    }
  }
</style>
