<script>
  import Nav from "../../lib/nav.svelte";
  import Footer from "../../lib/footer.svelte";
  import table from "../../images/table.svg";
  import shopmobile from "../../images/shopmobile.svg";
</script>

<Nav />
<div><p class="textlink"><a href="/">Главная</a> - Магазин</p></div>

<div class="Repair">
  <img src={table} alt="table" class="table" />
  <img src={shopmobile} alt="shopmobile" class="shopmobile" />
</div>

<Footer />

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .shopmobile {
    display: none;
    max-width: 100%;
  }

  img {
    max-width: 100%; 
    height: auto; 
    display: block; 
    margin: 0 auto; 
  }

  .table {
    max-width: 100%;
    height: auto;
  }

  .Repair {
    display: center;
    padding: 0 6% 6% 6%;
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
    .table {
      display: none;
    }
    .shopmobile {
      display: block;
    }
  }
</style>
