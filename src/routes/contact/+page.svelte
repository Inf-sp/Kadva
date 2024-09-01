<script>
  import Nav from "../../lib/nav.svelte";
  import Footer from "../../lib/footer.svelte";
  import worker1 from "../../images/worker1.png";
  import worker2 from "../../images/worker2.png";
  import ScrollToTop from "../../lib/scrolltotop.svelte";
</script>

<svelte:head>
  <title>Контакты - ООО «КАДВА СПЕЦТЕХ»</title>
  <meta name="theme-color" content="#000000" />
</svelte:head>

<Nav />

<div class="main">
  <p class="textbig">КОНТАКТЫ</p>

  <div class="content-wrapper">
    <div class="map-container">
      <iframe
        src="https://yandex.ru/map-widget/v1/?z=12&ol=biz&oid=27904844121"
        width="95%"
        height="95%"
        frameborder="0"
      ></iframe>
    </div>
    <div class="text-container">
      <p class="text">
        <b>Адрес офиса: <br /> </b> 443056, Самарская область, г Самара,
        Подшипниковая ул, влд. 8 стр. 2, офис 215
        <br />

        <a href="tel:+78007700059" class="text">8 800 770-00-59</a> (бесплатно
        для звонков по РФ)
        <br />
        <a href="mailto:info@oookst.com" class="text">info@oookst.com</a> <br />

        Режим работы: Пн-Пт с 9:00 до 18:00, Сб и Вс  (выходной)
      </p>

      <div class="workerbox">
        <div class="workerblock">
          <img src={worker1} alt="worker" class="worker" />
          <p class="text">
            <b>Отдел запасных частей:</b>
            <br />
            <a href="mailto:parts@oookst.com" class="text">parts@oookst.com</a>
            <br />
            <a href="tel:+79178110090" class="text">+7 917 811-00-90</a>
          </p>
        </div>

        <div class="workerblock">
          <img src={worker2} alt="worker" class="worker" />
          <p class="text">
            <b>Отдел сервисного обслуживания:</b>
            <br />
            <a href="mailto:service@oookst.com" class="text"
              >service@oookst.com</a
            >
            <br />
            <a href="tel:+79178110059" class="text">+7 917 811-00-59</a>
          </p>
        </div>
      </div>

      <p class="text">
        <b>Реквизиты: </b><br />
        Общество с ограниченной ответственностью «КАДВА СПЕЦТЕХ» <br />

        Юридический адрес: 443056, Самарская область г. Самара, ул.
        Подшипниковая, д. 8, стр. 2, оф. 215 <br />

        Почтовый адрес: 443056, Самарская область г. Самара, ул. Подшипниковая,
        д. 8, стр. 2, оф. 215 <br />

        ИНН: 6316280059 <br />

        КПП: 631601001 <br />

        ОГРН: 1226300030285 <br />

        Банк: ФИЛИАЛ "НИЖЕГОРОДСКИЙ" АО "АЛЬФА-БАНК" <br />

        Расчетный счет: 40702810029180014704 <br />

        Корреспондентский счет: 30101810200000000824 <br />

        БИК: 042202824
      </p>
      <br />
    </div>
  </div>
</div>

<Footer />
<ScrollToTop />

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .main {
    padding: 1% 4%;
    text-align: left;
    padding-top: 95px;
  }

  .text {
    color: black;
    font-size: 16px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    line-height: 1.5;
    text-align: left;
    text-decoration: none;
  }

  .textbig {
    display: none;
  }
  .content-wrapper {
    display: flex;
    flex-direction: row;
    gap: 20px;
  }

  .map-container {
    flex: 1;
    min-width: 300px;
  }

  .worker {
    max-width: 100px;
    align-items: left;
  }

  .workerbox {
    display: flex;
    justify-content: left;
  }

  .workerblock {
    padding: 10px 60px 20px 0px;
    display: flex;
    flex-direction: column;
  }

  @media only screen and (max-width: 1024px) {
    .workerbox {
      display: block;
    }

    .workerblock {
      padding: 10px 0px 20px 0px;
      display: block;
    }

    .text {
      margin-top: 0%;
      font-size: 14px;
      text-align: justify;
    }

    .textbig {
      margin-top: 0%;
      font-size: 26px;
      color: black;
      font-family: "Montserrat", sans-serif;
      font-weight: 600;
      text-align: left;
      display: block;
    }
    .content-wrapper {
      flex-direction: column;
    }
  }
</style>
