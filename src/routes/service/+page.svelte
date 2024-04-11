<script>
  import Nav from "../../lib/nav.svelte";
  import Footer from "../../lib/footer.svelte";
  import brand1 from "../../images/brands/1.svg";
  import brand2 from "../../images/brands/2.svg";
  import brand3 from "../../images/brands/3.svg";
  import brand4 from "../../images/brands/4.svg";
  import brand5 from "../../images/brands/5.svg";
  import brand6 from "../../images/brands/6.svg";
  import brand7 from "../../images/brands/7.svg";
  import brand8 from "../../images/brands/8.svg";
</script>

<Nav />
<div><p class="textlink"><a href="/">Главная</a> - Сервис</p></div>
<div class="brands">
  <h1 class="textbigblack">Мы поставщики запчастей, фильтров и масел</h1>
  <p class="textabout">
    У нас имеется широкий выбор оригинальных и неоригинальных запчастей, а также мы предоставляем консультации и помощь в подборе, гарантируя качество всех продаваемых деталей.
  </p>
  <div class="brands-container">
    <img src={brand1} alt="Brand 1" />
    <img src={brand2} alt="Brand 2" />
    <img src={brand3} alt="Brand 3" />
    <img src={brand4} alt="Brand 4" />
    <img src={brand5} alt="Brand 5" />
    <img src={brand6} alt="Brand 6" />
    <img src={brand7} alt="Brand 7" />
    <img src={brand8} alt="Brand 8" />
  </div>

  <p class="textabout">
    Компания ООО «КАДВА СПЕЦТЕХ» - ваш надёжный партнёр
    в поддержке специализированной автотехники.
    <br /> <br />
    🛠️ Широкий выбор оригинальных и неоригинальных деталей для вашей техники<br />
    🔍 Профессиональные консультации при подборе идеальных деталей<br />
    🚚 Доставка по всей России прямо к вам<br />
    🔒 Гарантия качества через строгий контроль<br />
    👨‍🔧 Квалифицированные специалисты всегда готовы помочь<br />
    💼 Оптовые цены и специальные предложения для бизнес-партнёров<br />
    💰 Удобные условия оплаты для вашего комфорта<br />
    <br /><br />
    Наш приоритет — гарантировать высокое качество запчастей и обслуживания, чтобы ваш бизнес процветал, основываясь на надёжности, качестве и вашем удовлетворении.
  </p>

  <br />
</div>

<Footer />

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .brands-container {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
  }

  .brands {
    padding: 1% 6%;
  }

  .brands-container img {
    max-height: 45px;
    margin: 20px;
  }

  .textabout {
    color: black;
    font-size: 18px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    line-height: 1.5;
    text-align: center;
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

  @media only screen and (max-width: 800px) {
    .textabout {
    font-size: 16px;
  }
  
  }
</style>
