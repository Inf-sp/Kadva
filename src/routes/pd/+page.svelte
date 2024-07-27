<script>
    import Nav from "../../lib/nav.svelte";
    import Footer from "../../lib/footer.svelte";
    import ScrollToTop from "../../lib/scrolltotop.svelte";
  </script>
  
  <svelte:head>
    <title>Политика конфиденциальности - ООО «КАДВА СПЕЦТЕХ»</title>
    <meta name="theme-color" content="#000000" />
  </svelte:head>
  
  <Nav />
  
  <div class="main">
    <h1 class="textbig">ПОЛИТИКА КОНФИДЕНЦИАЛЬНОСТИ</h1>
    <p class="text">
      Настоящее Положение о политике конфиденциальности является официальным документом ООО «КАДВА СПЕЦТЕХ» и определяет порядок обработки и защиты информации о физических лицах, пользующихся сервисами, информацией, услугами и продуктами нашего интернет-сайта.
    </p>
  
    <div class="content-container">
      <div class="content-section">
        <h3 class="section-title">Обработка персональных данных</h3>
        <p class="text">
          Компания осуществляет обработку персональных данных Пользователей в соответствии с Федеральным законом №152-ФЗ от 27.07.2006 "О персональных данных". Мы обязуемся соблюдать конфиденциальность и обеспечивать безопасность персональных данных Пользователей в процессе их обработки.
        </p>
      </div>
  
      <div class="content-section">
        <h3 class="section-title">Цели сбора персональных данных</h3>
        <p class="text">
          Персональные данные Пользователей Сайта Компании собираются и обрабатываются в следующих целях:
        </p>
        <ul class="text">
          <li>Для коммуникации с Пользователями по их запросам</li>
          <li>Для предоставления информации о продуктах и услугах Компании</li>
          <li>Для улучшения качества обслуживания и услуг Компании</li>
          <li>Для выполнения обязательств перед Пользователями</li>
        </ul>
      </div>
  
      <div class="content-section">
        <h3 class="section-title">Конфиденциальность и безопасность</h3>
        <p class="text">
          ООО «КАДВА СПЕЦТЕХ» принимает необходимые организационные и технические меры для защиты персональных данных Пользователей от неправомерного или случайного доступа, уничтожения, изменения, блокирования, копирования, распространения, а также от иных неправомерных действий третьих лиц.
        </p>
        <p class="text important">
          Важно: Пожалуйста, не предоставляйте персональную информацию, если вы не согласны с условиями настоящей Политики конфиденциальности.
        </p>
      </div>
  
      <div class="content-section">
        <h3 class="section-title">Изменение Политики конфиденциальности</h3>
        <p class="text">
          Компания оставляет за собой право вносить изменения в настоящую Политику конфиденциальности. При внесении изменений в актуальной редакции указывается дата последнего обновления. Новая редакция Политики вступает в силу с момента ее размещения на Сайте, если иное не предусмотрено новой редакцией Политики.
        </p>
        <p class="text">
          Действие настоящей Политики не распространяется на действия и интернет-ресурсы третьих лиц.
        </p>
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
      font-family: "Montserrat", sans-serif;
    }
  
    .textbig {
      display: none;
    }
  
    .content-container {
      margin-top: 30px;
    }
  
    .content-section {
      margin-bottom: 30px;
      text-align: left;
    }
  
    .section-title {
      font-size: 20px;
      font-weight: 600;
      color: black;
      margin-bottom: 15px;
    }
  
    .text {
      color: black;
      font-size: 16px;
      font-weight: 300;
      word-wrap: break-word;
      line-height: 1.5;
      text-align: justify;
    }
  
    .important {
      font-weight: 400;
      color: #ff0000;
    }
  
    ul {
      padding-left: 20px;
    }
  
    @media only screen and (max-width: 1024px) {
      .section-title {
        font-size: 18px;
      }
      .text {
        font-size: 14px;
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
    }
  </style>