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
        Топливная аппаратура — «сердце двигателя». От того как она работает,
        зависит многое: мощность, скорость, экономичность автомобиля, трактора
        или комбайна. Именно поэтому КАДВА СПЕЦТЕХ специализируется на ремонте
        ТНВД и дизельных форсунок, ведь наши специалисты имеют многолетний опыт
        в обслуживании топливной системы.
      </p>
    </div>
  </div>

  <br />

  <div class="parent-container">
        <div class="block">
      <p class="textabout">
        Мы предлагаем профессиональное техническое обслуживание и ремонт вашего
        оборудования. Наши квалифицированные специалисты с богатым опытом готовы
        решить любые проблемы с вашей техникой. Они ежегодно проходят аттестацию
        в учебных центрах, что гарантирует высокий уровень сервиса. При
        проведении технического обслуживания мы применяем как оригинальные
        расходные материалы, так и качественные аналоги по вашему выбору. Мы
        составляем графики проведения ТО и, по договоренности, предоставляем
        сертификаты от завода-изготовителя. Кроме того, наша компания
        располагает собственным складом масел TOTACHI и расходных материалов
        брендов CAT, KOMATSU, CASE, DOOSAN и JOHN DEER, что обеспечивает
        оперативность и качество обслуживания.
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
        Компания КАДВА СПЕЦТЕХ - это современное, динамично развивающееся
        производство сменных деталей для всех видов дорожно-строительной,
        грузоподъемной и землеройной техники. Мы предлагаем более 90 тысяч
        наименований продукции, предназначенной для спецтехники следующих марок:
        Caterpillar, Komatsu, CASE, Hitachi, New Holland, Hyundai, Doosan. Вы
        можете отправить нам список необходимых запчастей. Мы сами составим для
        Вас несколько предложений, различных по стоимости, производителю и
        стоимости доставки. Сегодня производитель готов предложить порядка 10000
        видов деталей для решения любых возникших задач. Ваш заказ будет
        подготовлен за максимально короткое время, а по готовности вы непременно
        получите извещение. У нас ПРЯМЫЕ ПОСТАВКИ С ЗАВОДА, именно поэтому
        минимальная стоимость и гарантия качества от 6 месяцев НЕИЗМЕННО ВЫСОКОЕ
        КАЧЕСТВО - ВАША ЛУЧШАЯ ЗАЩИТА!
      </p>
    </div>
  </div>

  <br />

  <div class="parent-container">
    
    <div class="block">
      <p class="textabout">
        Навесное оборудование позволяет применять в соответствии с определенными
        требованиями для удовлетворения нужд Заказчика. Навесное оборудование от
        Нашей компании повышает производительность Машины, предоставляя все
        необходимое для широкого диапазона задач и условий работы, а также
        обеспечивает полные системные решения для любых работ.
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
        Наша компания производит ковши для экскаваторов, бульдозеров,
        фронтальных погрузчиков, экскаваторов-погрузчиков, а также для карьерной
        техники. Мы изготавливаем ножи для грейдеров, погрузчиков и бульдозеров,
        быстросъемные соединения, а также гусеницы в сборе, цепи гусеничные,
        башмаки, поддерживающие и опорные катки, группы сегментов и звездочки,
        защиту опорного катка, механизмы натяжения и направляющие колеса. Кроме
        того, наша продукция включает режущие элементы, такие как коронки,
        адаптеры, бокорезы, межзубьевая защита и боковая защита, а также пальцы
        и втулки.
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
    max-width: 400px;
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
    max-width: 400px;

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
    box-sizing: border-box;
    max-width: 400px;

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
    max-width: 400px;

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
    max-width: 400px;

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
    width: 100%

  }

  .RepairBlock1, .RepairBlock2, .RepairBlock3, .RepairBlock4, .RepairBlock5 {
    max-width: 100%;
  }

    .parent-container {
      margin-bottom: 3%;
      flex-wrap: wrap;
    }

    .aboutmain {
      padding: 2% 3%;
    }
  }
</style>
