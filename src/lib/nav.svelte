<script>
  import logowhite from "../images/logowhite.svg";
  import searchlogo from "../images/search.svg";
  import cartlogo from "../images/cart.svg";

  let isBurgerMenuOpen = false;

  function toggleBurgerMenu() {
    isBurgerMenuOpen = !isBurgerMenuOpen;
    const logoTop = document.querySelector(".logo-top");
    if (isBurgerMenuOpen) {
      logoTop.style.background = "black";
    } else {
      logoTop.style.background = "";
    }
  }
</script>

<div class="main-desktop">
  <div class="logo-top">
    <a href="/">
      <img src={logowhite} alt="logowhite" class="logowhite" />
    </a>
    <div class="logo-searchcart">
      <h1 class="textmailphone">8 800 770-00-59</h1>
      <h1 class="textmailphone">info@oookst.com</h1>
    </div>
    <div class="logo-searchcart">
      <img src={searchlogo} alt="searchlogo" class="searchlogo" />
      <img src={cartlogo} alt="cartlogo" class="cartlogo" />
      <button on:click={toggleBurgerMenu} class="burger-menu-button">
        {#if isBurgerMenuOpen}
          ✕
        {:else}
          ☰
        {/if}
      </button>
    </div>
  </div>
  <!-- Burger menu  -->
  <nav class="burger-menu">
    <ul style="display: {isBurgerMenuOpen ? 'block' : 'none'};">
      <li><a href="/shop">Магазин</a></li>
      <li><a href="/service">Сервис</a></li>
      <li><a href="/contact">О компании</a></li>
    </ul>
  </nav>
</div>

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .main-desktop {
    background: linear-gradient(
      90deg,
      #e62a33 0%,
      #e41616 58%,
      #c12127 85%,
      #aa2022 100%
    );
  }

  .logowhite {
    width: 120px;
    height: 50px;
  }

  .burger-menu-button {
    background-color: transparent;
    border: 0;
    padding: 0;
    color: white;
    font-weight: 600;
    font-size: 48px;
    min-width: 45px;
    margin-top: -10px;
  }

  .burger-menu ul {
    list-style-type: none;
    padding: 0;
    margin: 0;
  }

  .burger-menu li {
    padding: 3% 6%;
    background-color: black;
    color: white;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    font-size: 28px;
  }

  .burger-menu ul :last-child {
    padding-bottom: 80vh;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  a:hover {
    color: red;
  }

  .logo-top {
    display: flex;
    padding: 1% 6%;
    justify-content: space-between;
  }

  .logo-searchcart {
    display: flex;
    justify-content: space-between;
    gap: 30px;
  }

  .searchlogo {
    display: flex;
    justify-content: space-between;
  }

  .textmailphone {
    color: white;
    font-size: 18px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    text-align: center;
  }

  @media only screen and (max-width: 800px) {
    .textmailphone {
      display: none;
    }
  }
</style>
