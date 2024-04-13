<script>
  import Nav from "../../lib/nav.svelte";
  import Footer from "../../lib/footer.svelte";
</script>

<Nav />
<div class="main-container">
  <div><p class="textlink"><a href="/">Главная</a> - Корзина</p></div>
</div>
<Footer />

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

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
  
</style>
