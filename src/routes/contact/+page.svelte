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
  <h1 class="textbigblack"></h1>

  <p class="textabout">
    <b>ООО «КАДВА СПЕЦТЕХ» </b> - это гарантия надёжности и долгой службы вашей спецтехники. Наша компания предоставляет заказчикам возможность легко и удобно
    приобрести необходимые запчасти. Мы предлагаем конкурентоспособные цены
    и оперативную доставку по всей России. Наша команда экспертов всегда готова
    помочь вам с выбором подходящих деталей.
  </p>
</div>

<div class="worker">
  <h1 class="textbig">
    По интересующим вопросам вы можете обратиться к нашим сотрудникам
  </h1>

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
    <br />
  </div>
  <p class="textcenter">
    Время работы: Пн-Пт — с 9:00 до 18:00, Сб и Вс — выходной
  </p>
  <br />
  <p class="textcenter">
    443056, Самарская область, г Самара, Подшипниковая ул,  влд. 8 стр. 2,офис
    215
  </p>
  <br />
</div>

<Footer />

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .main-container {
    padding: 0 6% 0% 6%;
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
  }

  .textcenter {
    color: black;
    font-size: 18px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    line-height: 1.5;
    text-align: center;
    margin-top: 0%;
  }

  .textbigblack {
    color: black;
    font-size: 22px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    text-align: center;
    padding-top: 70px;
  }

  .textbig {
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
