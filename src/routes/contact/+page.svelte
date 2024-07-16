<script>
  import Nav from "../../lib/nav.svelte";
  import Footer from "../../lib/footer.svelte";
  import worker1 from "../../images/worker1.png";
  import worker2 from "../../images/worker2.png";
  import ScrollToTop from "../../lib/scrolltotop.svelte";
</script>

<svelte:head>
<title>Контакты - ООО «КАДВА СПЕЦТЕХ»</title>
<link rel="icon" href="/favicon.png" />
</svelte:head>

<Nav />

<div class="main">
  <p class="textbig">КОНТАКТЫ</p>

  <p class="text">
    <b>Центральный офис ООО «КАДВА СПЕЦТЕХ»: <br /> </b> 443056, Самарская область, г Самара,
    Подшипниковая ул, влд. 8 стр. 2, офис 215
    <br />

8 800 770-00-59 (бесплатно для звонков по РФ)
    <br />
info@oookst.com <br />

Пн-Пт с 9:00 до 18:00, Сб и Вс  (выходной)
  </p>

  <div class="worker">
    <div class="workerbox">
      <div class="workerblock">
        <img src={worker1} alt="worker" class="worker" />
        <p class="text">
          <b>Отдел <br /> запасных частей</b>
          <br /> <br />
          parts@oookst.com
          <br /> <br />

          +7 996 341-79-25<br /> +7 917 811-00-90
        </p>
      </div>

      <div class="workerblock">
        <img src={worker2} alt="worker" class="worker" />
        <p class="text">
          <b>Отдел <br /> сервисного обслуживания</b>
          <br /> <br />

          service@oookst.com
          <br /> <br />

          +7 937 307-47-85 <br /> +7 917 811-02-11
        </p>
      </div>
    </div>

    <p class="text">
      
      <b>Реквизиты: </b><br /> 
      Общество с ограниченной ответственностью «КАДВА СПЕЦТЕХ» <br />
  
      Юридический адрес: 443056, Самарская область г. Самара, ул. Подшипниковая,
      д. 8, стр. 2, оф. 215 <br />
  
      Почтовый адрес: 443056, Самарская область г. Самара, ул. Подшипниковая, д.
      8, стр. 2, оф. 215 <br />
  
      ИНН: 6316280059 <br />
  
      КПП: 631601001 <br />
  
      ОГРН: 1226300030285 <br />
  
      Банк: ФИЛИАЛ "НИЖЕГОРОДСКИЙ" АО "АЛЬФА-БАНК" <br />
  
      Расчетный счет: 40702810029180014704 <br />
  
      Корреспондентский счет: 30101810200000000824 <br />
  
      БИК: 042202824
    </p>
   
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
    text-align: left;
  }

  .textbig {
    display: none;
  }

  .worker {
    display: flex;
    flex-direction: column;
    /* padding: 2% 6% 0 6%; */
  }

  .worker img {
    max-width: 150px;
  }

  .workerbox {
    display: flex;
    justify-content: left;
  }

  .workerblock {
    padding: 10px 60px 20px 0px;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  @media only screen and (max-width: 1024px) {
    .workerbox {
      flex-wrap: wrap;
      justify-content: center;
      
    }

    .workerblock {
    padding: 10px 0px 20px 0px;
  }

    .text {
      margin-top: 0%;
      font-size: 14px;
      text-align: center;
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
