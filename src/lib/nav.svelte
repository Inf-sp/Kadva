<script>
  import logo from "../images/logo.svg";
  import envelope from "../images/envelope.svg";
  import phone from "../images/phone.svg";
  import buter from "../images/buter.svg";
  import close from "../images/close.svg";

  import { onMount } from "svelte";

  let isBurgerMenuOpen = false;

  function toggleBurgerMenu() {
    isBurgerMenuOpen = !isBurgerMenuOpen;
    const header = document.querySelector(".header");
    if (header) {
      if (isBurgerMenuOpen) {
        header.style.background = "black";
      } else {
        header.style.background = "";
      }
    }
  }

  function scrollToAbout() {
    const aboutMain = document.querySelector(".aboutmain");
    if (aboutMain) {
      aboutMain.scrollIntoView({ behavior: "smooth" });
    }
  }

  let header;

  onMount(() => {
    header = document.querySelector(".header");

    let prevScrollpos = window.pageYOffset;

    window.onscroll = function () {
      const currentScrollPos = window.pageYOffset;

      if (currentScrollPos > 80) {
        header.classList.add("nottop"); // Добавить класс 'nottop' если скроллили вниз
        header.style.background = "black";
        header.style.boxShadow = "0px 0px 10px rgba(0, 0, 0, 0.5)";
      } else {
        header.classList.remove("nottop"); // Удалить класс 'nottop' если находимся в начале страницы
      }

      if (prevScrollpos > currentScrollPos) {
        header.style.top = "0";
        header.classList.add("up"); // Добавить класс 'up' при прокрутке вверх
      } else {
        header.style.top = "-80px";
        header.classList.remove("up"); // Удалить класс 'up' при прокрутке вниз
      }
      prevScrollpos = currentScrollPos;
    };

    return () => {
      window.onscroll = null;
    };
  });

  // Функция для прокрутки страницы до низа
  function scrollToBottom() {
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  }
</script>

<div class="main-desktop">
  <div class="header" bind:this={header}>
 <button on:click={toggleBurgerMenu} class="burger-menu-button">
        {#if isBurgerMenuOpen}
          <img src={close} alt="close" class="close" />
        {:else}
          <img src={buter} alt="buter" class="buter" />
        {/if}
      </button>
      <div class="logo">
      <a href="/">
        <img src={logo} alt="logo" class="logo" />
      </a>
      </div>
    <nav class="menu">
      <ul class="menuin">
        <li><a href="/shop">КАТАЛОГ</a></li>
        <li><a href="/service">СЕРВИС</a></li>
        <li><a href="/contact">КОНТАКТЫ</a></li>
      </ul>
    </nav>

    <div class="phone">
      <a href="tel:+78007700059">
        <img src={phone} alt="phone" class="phone" />
      </a>
      <img
        src={envelope}
        alt="envelope"
        class="envelope"
        on:click={scrollToBottom}
      />

      <!-- <button on:click={toggleBurgerMenu} class="burger-menu-button">
        {#if isBurgerMenuOpen}
          <img src={close} alt="close" class="close" />
        {:else}
          <img src={buter} alt="buter" class="buter" />
        {/if}
      </button> -->
    </div>
  </div>

  <!-- Burger menu  -->
  <nav class="burger-menu">
    <ul style="display: {isBurgerMenuOpen ? 'block' : 'none'};">
      <li><a href="/shop">Каталог</a></li>
      <li><a href="/service">Сервис</a></li>
      <li><a href="/contact">Контакты</a></li>
    </ul>
  </nav>
</div>

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .burger-menu-button {
    display: none;
    background-color: transparent;
    border: 0;
    padding: 0;
    color: white;
    font-weight: 600;
  }

  .burger-menu {
    background-color: transparent;
    border: 0;
    padding: 0;
    color: white;
    font-weight: 600;
    position: fixed;
    z-index: 1000;
    width: 100%;
    height: 100%;
    transition: transform 0.3s ease;
    
  }

  .header {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    display: flex;
    padding: 1% 5%;
    justify-content: space-between;
    z-index: 10000;
    align-items: center;
    transition:
      top 0.6s,
      background-color 0.3s;
    background: transparent; 
    box-sizing: border-box;
    
  }



  .header ul li a {
    position: relative;
    margin: 0 15px;
    text-decoration: none;
    color: #fff;
    letter-spacing: 2px;
    font-weight: 500;
    transition: 0.6s;
  }

  .menuin {
    gap: 30px;
    list-style: none; /* Убираем маркеры списка */
    padding-top: 9px;
    margin: 0;
    display: flex; /* Делаем меню горизонтальным */
    justify-content: center; /* Выравниваем меню по центру (опционально) */
  }

  .menuin a {
    text-decoration: none;
    color: white;
    font-size: 18px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    transition: color 0.6s;
  }

  .menuin a:hover {
    color: red;
  }


   .logo {
    width: 50px;
    height: auto;
  }

  .envelope,
  .phone {
    padding-left: 15px;
    height: 25px;
    display: flex;

  }

  .close, .buter {
  height: 25px;
  }

  .burger-menu-button {
    background-color: transparent;
    border: 0;
    padding: 0;
    color: white;
    font-weight: 600;
  }

  .burger-menu ul {
    list-style-type: none;
    padding: 0;
    margin: 0;
  }

  .burger-menu li {
    padding: 15% 0% 0% 5%;
    background-color: black;
    color: white;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    font-size: 28px;
  }

  .burger-menu ul :last-child {
    padding-bottom: 80vh;
  }

  .burger-menu a {
    text-decoration: none;
    color: inherit;
  }

  .burger-menu a:hover {
    color: red;
  }

  @media only screen and (max-width: 1024px) {
    /* .logo {
      display: none;
    } */

    .menuin {
      display: none;
    }

    .logo {
      padding: 1% 0% 1% 20%;
justify-content: center;
    }

    .burger-menu-button {
      display: block;
    }


  }
</style>
