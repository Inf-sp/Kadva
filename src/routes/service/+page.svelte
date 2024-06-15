<script>
  import Nav from "../../lib/nav.svelte";
  import Footer from "../../lib/footer.svelte";
</script>

<Nav />
<div class="main-container">
  <div><p class="textlink"><a href="/">Главная</a> - Сервис</p></div>
  <h1 class="textbigblack">От подбора до доставки</h1>

  <div class="servistable">
    <div class="block-container">
      <div class="block">
        <div class="blockico">🛠️</div>
        <div class="twotext">
          <p class="textFon1">Изобилие вариантов</p>
          <p class="textFon2">
            Широкий выбор оригинальных и неоригинальных деталей для вашей
            техники.
          </p>
        </div>
      </div>
      <div class="block">
        <div class="blockico">🔍</div>
        <div class="twotext">
          <p class="textFon1">Экспертные советы</p>
          <p class="textFon2">
            Профессиональные консультации при подборе идеальных деталей.
          </p>
        </div>
      </div>
    </div>


    <div class="block-container">
      <div class="block">
        <div class="blockico">🚚</div>
        <div class="twotext">
          <p class="textFon1">Прямо к вам</p>
          <p class="textFon2">Доставка по всей России прямо к вам.</p>
        </div>
      </div>
      <div class="block">
        <div class="blockico">🔒</div>
        <div class="twotext">
          <p class="textFon1">Надежная гарантия</p>
          <p class="textFon2">Гарантия качества через строгий контроль.</p>
        </div>
      </div>
    </div>


    <div class="block-container">
      <div class="block">
        <div class="blockico">👨‍🔧</div>
        <div class="twotext">
          <p class="textFon1">Всегда готовы</p>
          <p class="textFon2">
            Квалифицированные специалисты всегда готовы помочь.
          </p>
        </div>
      </div>
      <div class="block">
        <div class="blockico">💼</div>
        <div class="twotext">
          <p class="textFon1">Выгода</p>
          <p class="textFon2">
            Оптовые цены и специальные предложения для бизнес-партнёров.
          </p>
        </div>
      </div>
    </div>
  </div>
  <br />
    <div>
      <p class="textabout"><br />
      Наш приоритет — гарантировать высокое качество запчастей и обслуживания,
        чтобы ваш бизнес процветал, основываясь на надёжности, качестве и вашем удовлетворении.</p>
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

  .twotext {
    display: flex;
    flex-direction: column;
    padding: 0 6%;
    gap: 5%;
  }

  .servistable {
    display: flex;
    justify-content: center;
    gap: 5%;
    padding: 2% 0;
  }

  .block-container {
    max-width: 30%;
    display: flex;
    flex-direction: column;
    gap: 15%;
  }

  .block {
    display: flex;
    padding: 0 20px;
    min-height: 50%;
  }

  .blockico {
    display: flex;
    justify-content: center;
    gap: 20%;
    margin-top: 5%;
  }

  .textFon1 {
    color: black;
    font-size: 14px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
    text-align: center;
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
    .servistable {
      flex-direction: column;
    }

    .block-container {
      max-width: 100%;
    }


  .block {
    display: block;
    padding: 0%;
  }

    .textabout {
      font-size: 16px;
    }
  }
</style>
