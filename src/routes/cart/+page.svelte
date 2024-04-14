<script>
  import Nav from "../../lib/nav.svelte";
  import Footer from "../../lib/footer.svelte";
  import cartfon from "../../images/cartfon.svg";
  import cartmobile from "../../images/cartmobile.svg";


</script>

<Nav />
<div class="main-container">
  <div><p class="textlink"><a href="/">Главная</a> - Корзина</p></div>

  <div class="Repair">
    <img src={cartfon} alt="cartfon" class="cartfon" />
    <img src={cartmobile} alt="cartmobile" class="cartmobile" />

  </div>

</div>
<Footer />

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  img {
    max-width: 100%; /* Максимальная ширина изображения */
    height: auto; /* Автоматический расчет высоты */
    display: block; /* Чтобы применить margin: auto; */
    margin: 0 auto; /* Центрирование изображения по горизонтали */
}

.cartmobile {
    display: none;
    max-width: 100%;
  }

  .cartfon {
    max-width: 100%;
  }

  .Repair {
    display: center;
    padding: 1% 6%;
    text-align: center; /* Центрирование по горизонтали */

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
    .cartfon {
      display: none;
    }
    .cartmobile {
      display: block;
    }
  }
</style>
