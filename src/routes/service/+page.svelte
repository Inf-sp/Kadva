<script>
  import Nav from "../../lib/nav.svelte";
  import Footer from "../../lib/footer.svelte";
</script>

<Nav />

<div class="main-container">
  <div><p class="textlink"><a href="/">Главная</a> - Сервис</p></div>
  <h1 class="textbigblack">УСЛУГИ</h1>
</div>

<div class="aboutmain">
  <div class="parent-container">
    <div class="RepairBlock1">
      <p class="titlewhite">Ремонт ТНВД и форсунок дизельных двигателей</p>
    </div>
    <div class="block">
      <p class="textabout">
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
      <p class="textabout">
        Мы предлагаем профессиональное техническое обслуживание и ремонт вашего
        оборудования. Наши квалифицированные специалисты с богатым опытом готовы
        решить любые проблемы с вашей техникой. Они ежегодно проходят аттестацию
        в учебных центрах, что гарантирует высокий уровень сервиса.
        При проведении технического обслуживания мы используем как оригинальные
        расходные материалы, так и качественные аналоги по вашему выбору.
        Мы составляем графики проведения ТО и предоставляем сертификаты
        от завода-изготовителя по договорённости. Кроме того, наша компания
        располагает собственным складом масел TOTACHI и расходных материалов
        брендов CAT, KOMATSU, CASE, DOOSAN и JOHN DEER, что обеспечивает
        оперативность и высокое качество обслуживания.
      </p>
    </div>
    <div class="RepairBlock2">
      <p class="titlewhite">Комплексное техническое обслуживание и ремонт</p>
    </div>
  </div>
  <br />
  <div class="parent-container">
    <div class="RepairBlock3">
      <p class="titlewhite">
        Запасные части: от болтов и гаек до крупных узлов и агрегатов
      </p>
    </div>
    <div class="block">
      <p class="textabout">
        ООО «КАДВА СПЕЦТЕХ» является современным и динамично развивающимся
        производителем сменных деталей для всех типов дорожно-строительной,
        грузоподъёмной и землеройной техники. Мы предлагаем более 90 тысяч
        наименований продукции, специально предназначенной для спецтехники таких
        марок, как Caterpillar, Komatsu, CASE, Hitachi, New Holland, Hyundai,
        Doosan. Вы можете отправить нам список необходимых запчастей,
        и мы предложим несколько вариантов, отличающихся по стоимости,
        производителю и стоимости доставки. На сегодняшний день мы предлагаем
        около 10 000 видов деталей для решения любых задач. Ваш заказ будет
        обработан в кратчайшие сроки, и по готовности вы получите уведомление.
        Мы осуществляем прямые поставки с завода, что гарантирует минимальные
        цены и качество продукции, подтверждённое гарантией на 6 месяцев. Наше
        неизменно высокое качество — ваша лучшая защита!
      </p>
    </div>
  </div>

  <br />

  <div class="parent-container-inv">
    <div class="block">
      <p class="textabout">
        Наше навесное оборудование предназначено для удовлетворения
        специфических требований заказчика. Оно значительно повышает
        производительность машины, обеспечивая все необходимое для выполнения
        широкого спектра задач и условий работы. Мы предлагаем полные системные
        решения для любых видов работ, что позволяет эффективно использовать
        технику в различных областях применения.
      </p>
    </div>
    <div class="RepairBlock4">
      <p class="titlewhite">Навесное оборудование</p>
    </div>
  </div>

  <br />

  <div class="parent-container">
    <div class="RepairBlock5">
      <p class="titlewhite">Ходовая часть</p>
    </div>
    <div class="block">
      <p class="textabout">
        Наша компания производит ковши для экскаваторов, бульдозеров,
        фронтальных погрузчиков, экскаваторов-погрузчиков, а также для карьерной
        техники. Мы изготавливаем ножи для грейдеров, погрузчиков и бульдозеров,
        быстросъёмные соединения, а также гусеницы в сборе, цепи гусеничные,
        башмаки, поддерживающие и опорные катки, группы сегментов и звёздочки,
        защиту опорного катка, механизмы натяжения и направляющие колеса. Кроме
        того, наша продукция включает режущие элементы, такие как коронки,
        адаптеры, бокорезы, межзубьевая защита и боковая защита, а также пальцы
        и втулки.
      </p>
    </div>
  </div>
</div>

<Footer />

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .main-container {
    padding: 0 3% 1% 3%;
  }

  .aboutmain {
    padding: 1% 4%;
    text-align: center;
  }

  .RepairBlock1 {
    background-image: url("../../images/photo/serv1.jpeg");
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    border-radius: 20px;
    padding: 10px 20px 20px 20px;
    margin: 1.5% 0;
    box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 70%;
  }

  .RepairBlock2 {
    background-image: url("../../images/photo/serv2.jpeg");
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    border-radius: 20px;
    padding: 10px 20px 20px 20px;
    margin: 1.5% 0;
    box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 90%;
  }

  .RepairBlock3 {
    background-image: url("../../images/photo/serv3.jpeg");
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    border-radius: 20px;
    padding: 10px 20px 20px 20px;
    margin: 1.5% 0;
    box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 70%;
  }

  .RepairBlock4 {
    background-image: url("../../images/photo/serv4.jpeg");
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    border-radius: 20px;
    padding: 10px 20px 20px 20px;
    margin: 1.5% 0;
    box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 70%;
  }

  .RepairBlock5 {
    background-image: url("../../images/photo/serv5.jpeg");
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    border-radius: 20px;
    padding: 10px 20px 20px 20px;
    margin: 1.5% 0;
    box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 70%;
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

  .parent-container {
    display: flex;
    justify-content: center;
    gap: 3%;
    padding: 0% 1%;
  }

  .parent-container-inv {
    display: flex;
    justify-content: center;
    gap: 3%;
    padding: 0% 1%;
  }

  .textabout {
    color: black;
    font-size: 18px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    line-height: 1.5;
    text-align: justify;
  }

  .titlewhite {
    color: white;
    font-size: 22px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    text-align: center;
    margin-top: 0%;
  }

  .textbigblack {
    color: black;
    font-size: 28px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    text-align: center;
  }

  .block {
    display: flex;
    padding: 0 20px;
    width: 80%;
    justify-content: center;
  }

  @media only screen and (max-width: 800px) {
    .textabout {
      padding: 0% 0%;
      font-size: 14px;
    }

    .titlewhite {
      font-size: 18px;
    }

    .block {
      width: 100%;
    }

    .RepairBlock1,
    .RepairBlock2,
    .RepairBlock3,
    .RepairBlock4,
    .RepairBlock5 {
      width: 90%;
    }

    .parent-container {
      margin-bottom: 3%;
      flex-wrap: wrap;
    }

    .parent-container-inv {
      flex-wrap: wrap-reverse;
    }

    .aboutmain {
      padding: 2% 3%;
    }
  }
</style>
