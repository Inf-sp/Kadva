<script>
  import { onMount } from "svelte";
  import logo from "../images/logo.svg";
  import envelope from "../images/envelope.svg";
  import phone from "../images/phone.svg";
  import buter from "../images/buter.svg";
  import close from "../images/close.svg";

  let isBurgerMenuOpen = false;
  let header;
  let currentPath = "";


  function toggleBurgerMenu() {
    isBurgerMenuOpen = !isBurgerMenuOpen;
    updateHeaderBackground();

    const phoneSection = document.querySelector(".phone");
    if (phoneSection) {
      if (isBurgerMenuOpen) {
        phoneSection.style.display = "none"; // Hide .phone section
      } else {
        phoneSection.style.display = "flex"; // Show .phone section
      }
    }
    const logoSection = document.querySelector(".logo");
    if (phoneSection) {
      if (isBurgerMenuOpen) {
       logoSection.style.display = "none"; // Hide .logo section
      } else {
        logoSection.style.display = "flex"; // Show .logo section
      }
    }
  }

  function scrollToBottom() {
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  }

  function updateHeaderBackground() {
    if (header) {
      const scrollPosition = window.pageYOffset;
      if (scrollPosition > 80 || isBurgerMenuOpen) {
        header.style.background = "black";
        header.style.boxShadow = "0px 0px 10px rgba(0, 0, 0, 0.5)";
      } else {
        header.style.background = "black";
      }
    }
  }

  onMount(() => {
    header = document.querySelector(".header");
    let prevScrollpos = window.pageYOffset;

    window.onscroll = function () {
      const currentScrollPos = window.pageYOffset;
      if (!isBurgerMenuOpen) {
        updateHeaderBackground();

        if (currentScrollPos > 80) {
          header.classList.add("nottop"); // Добавить класс 'nottop' если скроллили вниз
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
      }
      prevScrollpos = currentScrollPos;
    };

    updateHeaderBackground();

    currentPath = window.location.pathname;


    return () => {
      window.onscroll = null;
    };
  });
</script>

<div class="main-desktop">
  <div class="header" bind:this={header}>
    <button on:click={toggleBurgerMenu} class="burger-menu-button">
      <img
        src={isBurgerMenuOpen ? close : buter}
        alt={isBurgerMenuOpen ? "close" : "buter"}
        class="menu-icon"
      />
    </button>
    <div class="logo">
      <a href="/">
        <img src={logo} alt="logo" class="logo" />
      </a>
    </div>

    <nav>
      <ul class="menufull">
        <li><a href="/shop" class="{currentPath === '/shop' ? 'active' : ''}">КАТАЛОГ</a></li>
        <li><a href="/service" class="{currentPath === '/service' ? 'active' : ''}">СЕРВИС</a></li>
        <li><a href="/contact" class="{currentPath === '/contact' ? 'active' : ''}">КОНТАКТЫ</a></li>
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
    </div>
    
  </div>

  <nav class="burger-menu" class:open={isBurgerMenuOpen}>
    <ul>
      <li><a href="/shop">КАТАЛОГ</a></li>
      <li><a href="/service">СЕРВИС</a></li>
      <li><a href="/contact">КОНТАКТЫ</a></li>
    </ul>
  </nav>
</div>

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .header {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    display: flex;
    padding: 0% 4%;
    justify-content: space-between;
    z-index: 10000;
    /* align-items: center; */
    transition:
      top 0.6s,
      background-color 0.3s;
    box-sizing: border-box;
    color: white;
  }

  .header ul li a {
    position: relative;
    margin: 0 15px;
    text-decoration: none;
    color: white;
    letter-spacing: 2px;
    font-weight: 500;
    transition: 0.6s;
  
  }

  .menufull {
    gap: 30px;
    list-style: none;
    padding-top: 15px;
    margin: 0;
    display: flex;
    justify-content: center;
  }

  .menufull a:hover {
    color: red;
  }

  .menufull a {
    text-decoration: none;
    color: inherit;
    color: white;
    font-size: 18px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
    text-align: center;
  }

  .menufull a.active {
    color: red;
  }

  .logo {
    width: 45px;
    height: auto;
    padding: 2px 0px;
  }

  .envelope,
  .phone {
    padding-left: 15px;
    height: 20px;
    padding-top: 9px;
  }

  .menu-icon {
    height: 25px;
  }

  .burger-menu-button {
    display: none;
    background-color: transparent;
    border: 0;
    padding: 0;
    color: white;
    font-weight: 600;
  }

  .burger-menu {
    display: none;
    position: fixed;
    left: 0;
    width: 100%;
    background-color: black;
     z-index: 9999;
    transition: transform 0.3s ease;
    transform: translateX(-100%);
  }

  .burger-menu.open {
    transform: translateX(0);
  }

  .burger-menu ul {
    list-style-type: none;
    padding: 0;
    margin: 0;
  }

  .burger-menu li {
    padding: 20% 0% 0% 5%;
  }

  .burger-menu li:last-child {
    padding-bottom: 80vh;
  }

  .burger-menu a {
    text-decoration: none;
    color: white;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    font-size: 20px;
  }

  @media only screen and (max-width: 1024px) {
    .header {
      min-height: 64px;
    }

    .menufull {
      display: none;
    }

    .logo {
      position: absolute;
      left: 50%;
      transform: translateX(-50%);
    }

    .burger-menu,
    .burger-menu-button {
      display: block;
    }
  }
</style>
