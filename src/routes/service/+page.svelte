<script>
  import Nav from "../../lib/nav.svelte";
  import Footer from "../../lib/footer.svelte";
  import ScrollToTop from "../../lib/scrolltotop.svelte";

</script>

<svelte:head>
<title>Сервис - ООО «КАДВА СПЕЦТЕХ»</title>
<link rel="icon" href="/favicon.png" />
</svelte:head>

<Nav />

<div class="main">
  <p class="textbig">СЕРВИС</p>
  <p class="text">
    <b>Добро пожаловать в наш сервисный центр.</b> Мы постоянно обновляем ассортимент
    и всегда имеем в наличии основные расходные детали и фильтры. Наша команда
    осуществляет ремонт и техническое обслуживание топливной аппаратуры,
    гидравлических систем, а так же крупных узлов и агрегатов. Опыт наших
    специалистов и современное оснащение гарантируют высокое качество
    выполняемых работ по ремонту и обслуживанию Вашей спецтехники.
  </p>
  <br />
  <div class="parent-container">
    <div class="repair1">
      <!-- <p class="titlewhite">Ремонт ТНВД и форсунок дизельных двигателей</p> -->
    </div>
    <div class="block">
      <p class="textblack">Ремонт ТНВД и форсунок дизельных двигателей</p>
      <p class="text">
        Топливная аппаратура является «сердцем двигателя». От её работы зависят
        мощность, скорость и экономичность автомобиля, трактора или комбайна.
        Поэтому ООО «КАДВА СПЕЦТЕХ» специализируется на ремонте ТНВД и дизельных
        форсунок. Наши специалисты обладают многолетним опытом в обслуживании
        топливной системы.
      </p>
    </div>
  </div>

  <br />

  <div class="parent-container-inv">
    <div class="block">
      <p class="textblack">Комплексное техническое обслуживание и ремонт</p>

      <p class="text">
        Мы предлагаем профессиональное техническое обслуживание и ремонт вашего
        оборудования. Наши квалифицированные специалисты с богатым опытом готовы
        решить любые проблемы с вашей техникой. Они ежегодно проходят аттестацию
        в учебных центрах, что гарантирует высокий уровень сервиса.
        При проведении технического обслуживания мы используем как оригинальные
        расходные материалы, так и качественные аналоги по вашему выбору.
        Мы составляем графики проведения ТО и предоставляем сертификаты
        от завода-изготовителя по договорённости. Кроме того, наша компания
        располагает собственным складом масел TOTACHI и расходных материалов
        брендов CAT, KOMATSU, XCMG, DOOSAN JOHN DEER и т.д МАСЛО TOTACHI и ENEOS
        что обеспечивает оперативность и высокое качество обслуживания.
      </p>
    </div>
    <div class="repair2">
      <!-- <p class="titlewhite">Комплексное техническое обслуживание и ремонт</p> -->
    </div>
  </div>
  <br />
  <div class="parent-container">
    <div class="repair3">
      <!-- <p class="titlewhite">
        Запасные части: от болтов и гаек до крупных узлов и агрегатов
      </p> -->
    </div>
    <div class="block">
      <p class="textblack">
        Запасные части: от болтов и гаек до крупных узлов и агрегатов
      </p>
      <p class="text">
        ООО «КАДВА СПЕЦТЕХ» является современным и динамично развивающимся
        производителем сменных деталей для всех типов дорожно-строительной,
        грузоподъёмной и землеройной техники. Мы предлагаем более 90 тысяч
        наименований продукции, специально предназначенной для спецтехники таких
        марок, как Caterpillar, Komatsu, CASE, Hitachi, New Holland, Hyundai,
        Doosan и других. Вы можете отправить нам список необходимых запчастей,
        и мы предложим несколько вариантов, отличающихся по стоимости,
        производителю и стоимости доставки. На сегодняшний день мы предлагаем
        около 10 000 видов деталей для решения любых задач. Ваш заказ будет
        обработан в кратчайшие сроки, и по готовности вы получите уведомление.
        Мы осуществляем прямые поставки с завода, что гарантирует минимальные
        цены и качество продукции, подтверждённое гарантией от 6 месяцев до 1
        года.
      </p>
    </div>
  </div>

  <br />

  <div class="parent-container-inv">
    <div class="block">
      <p class="textblack">Навесное оборудование</p>

      <p class="text">
        Навесное оборудование предназначено для удовлетворения специфических
        требований <b>Заказчика</b>. Оно значительно повышает производительность
        машины, обеспечивая все необходимое для выполнения широкого спектра
        задач и условий работы. Мы предлагаем полные системные решения для любых
        видов работ, что позволяет эффективно использовать технику в различных
        областях применения.
      </p>
    </div>
    <div class="repair4">
      <!-- <p class="titlewhite">Навесное оборудование</p> -->
    </div>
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

  .repair1 {
    background-image: url("../../images/photo/serv1.jpeg");
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    border-radius: 20px;
    padding: 10px 20px 20px 20px;
    box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 70%;
  }

  .repair2 {
    background-image: url("../../images/photo/serv2.jpeg");
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    border-radius: 20px;
    padding: 10px 20px 20px 20px;
    box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 80%;
  }

  .repair3 {
    background-image: url("../../images/photo/serv3.jpeg");
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    border-radius: 20px;
    padding: 10px 20px 20px 20px;
    box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 70%;
  }

  .repair4 {
    background-image: url("../../images/photo/serv4.jpeg");
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    border-radius: 20px;
    padding: 10px 20px 20px 20px;
    box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
    display: flex;
    flex-direction: column;
    justify-content: center;
    width: 80%;
  }

  .parent-container {
    display: flex;
    justify-content: center;
    gap: 3%;
  }

  .parent-container-inv {
    display: flex;
    justify-content: center;
    gap: 3%;
  }

  .text {
    color: black;
    font-size: 16px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    line-height: 1.5;
    text-align: justify;
  }

  .textbig {
    display: none;
  }

  .titlewhite {
    color: white;
    font-size: 22px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    text-align: center;
  }

  .textblack {
    color: black;
    font-size: 22px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    text-align: center;
  }

  .block {
    /* display: flex; */
    width: 80%;
    justify-content: center;
  }

  @media only screen and (max-width: 1024px) {
    .text {
      margin-top: 0%;

      font-size: 14px;
    }

    .titlewhite {
      font-size: 18px;
    }

    .block {
      width: 100%;
      padding-top: 5%;
    }

    .repair1,
    .repair2,
    .repair3,
    .repair4 {
      height: 200px;
      width: 100%;
    }

    .parent-container {
      margin-bottom: 3%;
      flex-wrap: wrap;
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


    .parent-container-inv {
      flex-wrap: wrap-reverse;
    }
  }
</style>
