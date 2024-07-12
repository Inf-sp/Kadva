<script>
  import Nav from "../../lib/nav.svelte";
  import Footer from "../../lib/footer.svelte";
  import worker1 from "../../images/worker1.png";
  import worker2 from "../../images/worker2.png";
  import worker3 from "../../images/worker3.png";
  import worker4 from "../../images/worker4.png";
  import telegram from "../../images/telegram.svg";
  import whatsapp from "../../images/whatsapp.svg";
  import viber from "../../images/viber.svg";
  import ScrollToTop from "../../lib/scrolltotop.svelte";
</script>

<Nav />

<div class="main">
  <p class="textbig">КОНТАКТЫ</p>
  <!-- <p class="text">
    <b>ООО «КАДВА СПЕЦТЕХ» </b> - это гарантия надёжности и долгой службы вашей
    спецтехники. Наша компания предоставляет <b>заказчикам</b> возможность легко
    и удобно приобрести необходимые запчасти. Мы предлагаем конкурентоспособные цены
    и оперативную доставку по всей России. Наша команда экспертов всегда готова помочь
    вам с выбором подходящих деталей.
  </p> -->

  <h1 class="text">
    По интересующим вопросам вы можете обратиться к нашим сотрудникам:
  </h1>

  <div class="worker">
    <div class="workerbox">
      <div class="workerblock">
        <img src={worker1} alt="worker" class="worker" />
        <br />
        <p class="textFon1">ВЛАДИСЛАВ ШИМКО</p>
        <p class="textFon2">Руководитель отдела <br />продаж запасных частей</p><br>
        <p class="text">K2specteh@yandex.ru</p>
        <p class="text">+7 996 341-79-25</p>
        <div class="contact-icons">
          <img src={whatsapp} alt="whatsapp" class="whatsapp" />
          <img src={telegram} alt="telegram" class="telegram" />
        </div>
      </div>

      <div class="workerblock">
        <img src={worker2} alt="worker" class="worker" />
        <br />

        <p class="textFon1">АНТОН ШУЛЬГИН</p>
        <p class="textFon2">Руководитель отдела <br />продаж запасных частей</p><br>
        <p class="text">info@oookst.com</p>
        <p class="text">+7 917 811-02-11</p>
        <div class="contact-icons">
          <img src={whatsapp} alt="whatsapp" class="whatsapp" />
          <img src={telegram} alt="telegram" class="telegram" />
          <img src={viber} alt="viber" class="viber" />
        </div>
      </div>

      <div class="workerblock">
        <img src={worker3} alt="worker" class="worker" />
        <br />

        <p class="textFon1">СЕРГЕЙ ИНЧАКОВ</p>
        <p class="textFon2">Руководитель отдела <br />продаж запасных частей</p><br>
        <p class="text">service@oookst.com</p>
        <p class="text">+7 917 811-00-59</p>
        <div class="contact-icons">
          <img src={whatsapp} alt="whatsapp" class="whatsapp" />
          <img src={telegram} alt="telegram" class="telegram" />
          <img src={viber} alt="viber" class="viber" />
        </div>
      </div>

      <div class="workerblock">
        <img src={worker4} alt="worker" class="worker" />
        <br />
        <p class="textFon1">ДЕНИС МОЛОСТОВ</p>
        <p class="textFon2">Специалист отдела <br />продаж запасных частей</p><br>
        <p class="text">parts@oookst.com</p>
        <p class="text">+7 917 811-00-90</p>
        <div class="contact-icons">
          <img src={whatsapp} alt="whatsapp" class="whatsapp" />
          <img src={telegram} alt="telegram" class="telegram" />
        </div>
      </div>
      <br />
    </div>
    <p class="text">
      <b>Время работы:</b> Пн-Пт с 9:00 до 18:00, Сб и Вс  (выходной)
      <br /> <br />
      <b>Общий телефон:</b> 8 800 770-00-59 (бесплатно для звонков по РФ)
      <br /> <br />

      <b>Адрес:</b> 443056, Самарская область, г Самара, Подшипниковая ул, влд. 8 стр. 2,
      офис 215
    </p>
    <br />
  </div>
</div>

<Footer />
<ScrollToTop />

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .main {
    padding: 1% 4%;
    text-align: center;
    padding-top: 95px;
  }

  .text {
    color: black;
    font-size: 16px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    line-height: 1.5;
    text-align: center;
  }

  .textbig {
    display: none;
  }

  .worker {
    display: flex;
    flex-direction: column;
    padding: 2% 6% 0 6%;
  }

  .worker img {
    max-width: 150px;
  }

  .workerbox {
    display: flex;
    justify-content: center;
  }

  .workerblock {
    padding: 10px 40px 20px 20px;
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
    font-size: 16px;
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

  @media only screen and (max-width: 1024px) {
    .workerbox {
      flex-wrap: wrap;
    }

    .text {
      margin-top: 0%;
      font-size: 14px;
    }

    .textbig {
      margin-top: 0%;
      font-size: 18px;
      color: black;
      font-family: "Montserrat", sans-serif;
      font-weight: 600;
      text-align: center;
      display: block;
    }
  }
</style>
