<script>
  import fon from "../video/fon.mp4";
  import poster from "../video/poster.jpg";
  import logo from "../images/logo.svg";
  import envelope from "../images/envelope.svg";
  import phone from "../images/phone.svg";
  import ico1 from "../images/ico1.svg";
  import ico2 from "../images/ico2.svg";
  import ico3 from "../images/ico3.svg";
  import ico4 from "../images/ico4.svg";
  import ico5 from "../images/ico5.svg";
  import ico6 from "../images/ico6.svg";
  import ico7 from "../images/ico7.svg";
  import ico8 from "../images/ico8.svg";
  import ico9 from "../images/ico9.svg";
  import buter from "../images/buter.svg";
  import close from "../images/close.svg";
  import Footer from "../lib/footer.svelte";
  import brand1 from "../images/brands/1.svg";
  import brand2 from "../images/brands/2.svg";
  import brand3 from "../images/brands/3.svg";
  import brand4 from "../images/brands/4.svg";
  import brand5 from "../images/brands/5.svg";
  import brand6 from "../images/brands/6.svg";
  import brand7 from "../images/brands/7.svg";
  import brand8 from "../images/brands/8.svg";
  import brand9 from "../images/brands/9.svg";
  import brand10 from "../images/brands/10.svg";
  import brand11 from "../images/brands/11.svg";

  import { onMount } from "svelte";

  let isBurgerMenuOpen = false;
  let header;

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
  }

  function scrollToAbout() {
    const aboutMain = document.querySelector(".aboutmain");
    if (aboutMain) {
      aboutMain.scrollIntoView({ behavior: "smooth" });
    }
  }

  function updateHeaderBackground() {
    if (header) {
      const scrollPosition = window.pageYOffset;
      if (scrollPosition > 80 || isBurgerMenuOpen) {
        header.style.background = "black";
        header.style.boxShadow = "0px 0px 10px rgba(0, 0, 0, 0.5)";
      } else {
        header.style.background = "transparent";
        header.style.boxShadow = "none";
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
          header.style.background = "transparent";
          header.style.boxShadow = "none";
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

    return () => {
      window.onscroll = null;
    };
  });

  // Функция для прокрутки страницы до низа
  function scrollToBottom() {
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  }

  let isPaused = false;

  const handleMouseEnter = () => {
    isPaused = true;
  };

  const handleMouseLeave = () => {
    isPaused = false;
  };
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
    </div>
  </div>

  <!-- Burger menu  -->
  <nav class="burger-menu" class:open={isBurgerMenuOpen}>
    <ul>
      <li><a href="/shop">Каталог</a></li>
      <li><a href="/service">Сервис</a></li>
      <li><a href="/contact">Контакты</a></li>
    </ul>
  </nav>

  <video autoplay muted loop playsinline {poster} id="background-video">
    <source src={fon} type="video/mp4" />
  </video>
  <h1 class="textsmall">Сила в партнерстве</h1>

  <!-- <h1 class="textbig">СИЛА В ПАРТНЕРСТВЕ</h1> -->

  <div class="container" role="button" tabindex="0" on:click={scrollToAbout}>
    <div class="chevron"></div>
    <div class="chevron"></div>
    <div class="chevron"></div>
  </div>
</div>

<div class="aboutmain">
  <h1 class="textred"><strong>УВАЖАЕМЫЕ ГОСПОДА!</strong></h1>
  <p class="textabout">
    ООО «КАДВА СПЕЦТЕХ» - это гарантия надёжности и долгой службы вашей
    спецтехники. Наша компания предоставляет заказчикам возможность легко
    и удобно приобрести необходимые запчасти. Мы предлагаем конкурентоспособные
    цены и оперативную доставку по всей России. Наша команда экспертов всегда
    готова помочь вам с выбором подходящих деталей.
  </p>

  <div class="parent-container">
    <div class="RepairBlock4">
      <img src={ico4} alt="ico4" class="ico" />
      <p class="whitetext1">СКЛАД</p>
      <p class="whitetext2">
        Широкий выбор оригинальных и неоригинальных деталей для вашей техники
      </p>
      <br />
      <!-- <button class="repairbutton"> ЗАКАЗАТЬ </button> -->
    </div>

    <div class="RepairBlock5">
      <img src={ico7} alt="ico7" class="ico" />
      <p class="whitetext1">ДОСТАВКА</p>
      <p class="whitetext2">
        Доставляем сами, транспортными компаниями или самовывоз
      </p>
      <br />
      <!-- <button class="repairbutton"> ЗАКАЗАТЬ </button> -->
    </div>

    <div class="RepairBlock6">
      <img src={ico8} alt="ico8" class="ico" />
      <p class="whitetext1">СЕРВИС</p>
      <p class="whitetext2">
        Наши механики могут установить или заменить любые детали, купленные у
        нас
      </p>
      <br />

      <!-- <button class="repairbutton"> ЗАКАЗАТЬ </button> -->
    </div>
  </div>

  <div class="parent-container">
    <div class="RepairBlock7">
      <img src={ico9} alt="ico9" class="ico" />
      <p class="whitetext1">ЭКСПЕРТНЫЕ СОВЕТЫ</p>
      <p class="whitetext2">
        Профессиональные консультации по обслуживанию, ремонту и подбору
        запасных частей
      </p>
      <br />
      <!-- <button class="repairbutton"> ЗАКАЗАТЬ </button> -->
    </div>

    <div class="RepairBlock9">
      <img src={ico5} alt="ico5" class="ico" />
      <p class="whitetext1">ГАРАНТИЯ НА ВСЕ ЗАПЧАСТИ</p>
      <p class="whitetext2">
        На все запасные части действует гарантия завода-производителя
      </p>
      <br />
      <!-- <button class="repairbutton"> ЗАКАЗАТЬ </button> -->
    </div>

    <div class="RepairBlock8">
      <img src={ico6} alt="ico6" class="ico" />
      <p class="whitetext1">СКИДКИ</p>
      <p class="whitetext2">
        Вы получаете скидку на обслуживание и ремонт, при покупке запчастей у
        нас. <b>Скидка постоянным заказчикам.</b>
      </p>
      <br />

      <!-- <button class="repairbutton"> ЗАКАЗАТЬ </button> -->
    </div>
  </div>

  <br />
  <p class="textabout">
    Мы понимаем, что надёжность и производительность вашей спецтехники играют
    важную роль в вашем бизнесе. Поэтому мы стремимся предоставить нашим
    заказчикам только лучшие запчасти и высокий уровень обслуживания. Наша
    компания — это не просто место покупки, это партнёрство, направленное на
    взаимовыгодный успех. С нами вы можете быть уверены, что ваша техника всегда
    будет в отличной рабочей форме. Надёжность, качество и удовлетворённость
    заказчиков наши приоритеты.
  </p>
</div>

<div class="brands">
  <h1 class="title">Мы поставщики запчастей, фильтров и масел</h1>
  <div
    class="brands-container"
    on:mouseenter={handleMouseEnter}
    on:mouseleave={handleMouseLeave}
  >
    <div class="marquee" class:paused={isPaused}>
      <img src={brand1} alt="Brand 1" />
      <img src={brand2} alt="Brand 2" />
      <img src={brand3} alt="Brand 3" />
      <img src={brand4} alt="Brand 4" />
      <img src={brand5} alt="Brand 5" />
      <img src={brand6} alt="Brand 6" />
      <img src={brand7} alt="Brand 7" />
      <img src={brand8} alt="Brand 8" />
      <img src={brand9} alt="Brand 9" />
      <img src={brand10} alt="Brand 10" />
      <img src={brand11} alt="Brand 11" />
      <!-- Duplicate images to create seamless loop -->
      <img src={brand1} alt="Brand 1" />
      <img src={brand2} alt="Brand 2" />
      <img src={brand3} alt="Brand 3" />
      <img src={brand4} alt="Brand 4" />
      <img src={brand5} alt="Brand 5" />
      <img src={brand6} alt="Brand 6" />
      <img src={brand7} alt="Brand 7" />
      <img src={brand8} alt="Brand 8" />
      <img src={brand9} alt="Brand 9" />
      <img src={brand10} alt="Brand 10" />
      <img src={brand11} alt="Brand 11" />
    </div>
  </div>
  <p class="textabout">
    Широкий выбор <b>оригинальных</b> и <b>аналоговых</b> запасных запчастей, консультация
    и помощь в подборе, гарантия качества на всю продаваемую продукцию
  </p>
</div>

<div class="aboutmain">
  <h1 class="title">Сервис</h1>
  <p class="textabout">
    Добро пожаловать в наш сервисный центр. Мы постоянно обновляем ассортимент
    и всегда имеем в наличии основные расходные детали и фильтры. Наша команда
    осуществляет ремонт и техническое обслуживание топливной аппаратуры,
    гидравлических систем, а так же крупных узлов и агрегатов. Опыт наших
    специалистов и современное оснащение гарантируют высокое качество
    выполняемых работ по ремонту и обслуживанию Вашей спецтехники.
  </p>

  <div class="parent-container">
    <div class="RepairBlock1">
      <img src={ico1} alt="ico1" class="ico" />
      <p class="whitetext1">ОСМОТР</p>
      <p class="whitetext2">
        Бесплатный осмотр спецтехники на предмет скрытых дефектов
      </p>
      <br />
      <button class="repairbutton" on:click={scrollToBottom}> ЗАКАЗАТЬ </button>
    </div>

    <div class="RepairBlock2">
      <img src={ico2} alt="ico2" class="ico" />
      <p class="whitetext1">ДИАГНОСТИКА</p>
      <p class="whitetext2">
        Услуга поможет узнать состояние всех узлов и агрегатов
      </p>
      <br />
      <button class="repairbutton" on:click={scrollToBottom}> ЗАКАЗАТЬ </button>
    </div>

    <div class="RepairBlock3">
      <img src={ico3} alt="ico3" class="ico" />
      <p class="whitetext1">ОБНОВЛЕНИЕ</p>
      <p class="whitetext2">
        Данная услуга поможет модернизировать Вашу технику
      </p>
      <br />

      <button class="repairbutton" on:click={scrollToBottom}> ЗАКАЗАТЬ </button>
    </div>
  </div>
  <p class="textabout">
    Опыт наших специалистов и современное оснащение гарантируют высокое качество
    ремонта по доступным ценам. Широкий выбор оригинальных запасных частей на
    складе, позволяют нам выполнять работы в кратчайшие сроки.
  </p>
</div>

<Footer />

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");


  .main-desktop {
    /* position: relative; */
    min-height: 100vh;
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
    /* align-items: flex-start; */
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
    padding: 15% 0% 0% 5%;
  }

  .burger-menu li:last-child {
    padding-bottom: 80vh;
  }

  .burger-menu a {
    text-decoration: none;
    color: white;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    font-size: 28px;
  }

  .burger-menu a:hover {
    color: red;
  }

  #background-video {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: -1;
  }

  /* .textbig {
    color: white;
    font-size: 40px;
    font-family: "Montserrat", sans-serif;
    font-weight: 900;
    word-wrap: break-word;
    text-align: center;
    padding: 19% 5%;
    letter-spacing: 4px;
  } */

  .container {
    /* width: 24px; */
    height: 24px;
    text-align: center;
    padding: 35% 0% 0% 0%;
    display: flex;
    flex-direction: column;
    align-items: center;
  }

  .container:hover {
    cursor: pointer;
  }

  .chevron {
    position: absolute;
    width: 28px;
    height: 8px;
    opacity: 0;
    transform: scale3d(0.5, 0.5, 0.5);
    animation: move 3s ease-out infinite;
  }

  .chevron:first-child {
    animation: move 3s ease-out 1s infinite;
  }

  .chevron:nth-child(2) {
    animation: move 3s ease-out 2s infinite;
  }

  .chevron:before,
  .chevron:after {
    content: " ";
    position: absolute;
    top: 0;
    height: 100%;
    width: 51%;
    background: #fff;
  }

  .repairbutton {
    width: 100%;
    height: 35px;
    background: linear-gradient(
      90deg,
      #e62a33 0%,
      #e41616 58%,
      #c12127 85%,
      #aa2022 100%
    );
    border: none;
    border-radius: 11px;
    color: white;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    font-size: 14px;
    text-transform: uppercase;
    cursor: pointer;
  }

  .chevron:before {
    left: 0;
    transform: skew(0deg, 30deg);
  }

  .chevron:after {
    right: 0;
    width: 50%;
    transform: skew(0deg, -30deg);
  }

  @keyframes move {
    25% {
      opacity: 1;
    }
    33% {
      opacity: 1;
      transform: translateY(30px);
    }
    67% {
      opacity: 1;
      transform: translateY(40px);
    }
    100% {
      opacity: 0;
      transform: translateY(55px) scale3d(0.5, 0.5, 0.5);
    }
  }

  @keyframes pulse {
    to {
      opacity: 1;
    }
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
    padding-top: 6px;

  }

  .close,
  .buter {
    height: 25px;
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

  .menuin {
    gap: 30px;
    list-style: none; /* Убираем маркеры списка */
    padding-top: 9px;
    margin: 0;
    display: flex; /* Делаем меню горизонтальным */
    justify-content: center; /* Выравниваем меню по центру (опционально) */
  }

  .menuin a:hover {
    color: red;
    /* Цвет фона при наведении */
  }

  .menuin a {
    text-decoration: none;
    color: inherit;
    color: white;
    font-size: 18px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
    text-align: center;
  }

  .textabout {
    color: black;
    font-size: 18px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    line-height: 1.5;
    text-align: justify;
    padding: 0% 3%;
  }

  .whitetext1 {
    color: white;
    font-size: 18px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
    margin-bottom: 1%;
  }

  .whitetext2 {
    color: white;
    font-size: 14px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    margin: 0%;
  }

  .aboutmain,
  .brands {
    padding: 1% 4%;
    text-align: center;
  }

  .title {
    color: black;
    font-size: 22px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    text-align: center;
  }

  .textred {
    color: rgb(255, 0, 0);
    font-size: 22px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
    line-height: 1;
    min-width: 30%;
    padding: 1% 3%;
    text-align: center;
  }

  .textsmall {
    color: white;
    font-size: 18px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    margin: 0;
    padding: 5% 0% 0% 5%;
  }

  .brands-container {
    display: flex;
    flex-wrap: nowrap; /* Изменено на nowrap, чтобы содержимое оставалось в одной строке */
    justify-content: center;
    gap: 3%;
    white-space: nowrap;
    overflow: hidden; /* Добавлено для скрытия содержимого, выходящего за пределы контейнера */
    width: 100%; /* Устанавливаем ширину контейнера на 100% */
    box-sizing: border-box; /* Убедитесь, что padding и border не увеличивают ширину контейнера */
  }

  .brands-container img {
    max-height: 35px;
    margin: 15px;
  }

  .marquee {
    display: flex;
    align-items: center;
    justify-content: space-around;
    width: 200%;
    animation: scroll-left 10s linear infinite;
    animation-play-state: var(--animation-state);
  }

  .marquee.paused {
    animation-play-state: paused;
  }

  @keyframes scroll-left {
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(-50%);
    }
  }

  .ico {
    max-height: 45px;
    padding: 3%;
  }

  .parent-container {
    display: flex;
    justify-content: center;
    gap: 6%;
    padding: 0% 1%;
  }

  .RepairBlock1 {
    background-image: url("../images/fonblock1.jpg");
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
    width: 90%;
  }

  .RepairBlock2 {
    background-image: url("../images/fonblock2.jpg");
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
    width: 90%;
  }

  .RepairBlock3 {
    background-image: url("../images/fonblock3.jpg");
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
    width: 90%;
  }

  .RepairBlock4 {
    background-image: url("../images/fonblock4.jpg");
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
    width: 90%;
  }

  .RepairBlock5 {
    background-image: url("../images/fonblock5.jpg");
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
    width: 90%;
  }

  .RepairBlock6 {
    background-image: url("../images/fonblock6.jpg");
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
    width: 90%;
  }

  .RepairBlock7 {
    background-image: url("../images/fonblock7.jpg");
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
    width: 90%;
  }

  .RepairBlock8 {
    background-image: url("../images/fonblock8.jpg");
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
    width: 90%;
  }

  .RepairBlock9 {
    background-image: url("../images/fonblock9.jpg");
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
    width: 90%;
  }

  @media only screen and (max-width: 1024px) {
    .menuin {
      display: none;
    }

    .main-desktop {
      top: 0;
  left: 0;
  width: 100%;
  }

    .header {
      min-height: 64px;
    }

    .burger-menu,
    .burger-menu-button {
      display: block;
    }

    .logo {
      position: absolute;
      left: 50%;
      transform: translateX(-50%);
    }

    .textsmall {
      padding: 20% 0% 0% 0%;
      display: flex;
      flex-direction: column;
      align-items: center;
    }
    /* 
    .textbig {
    color: white;
    font-size: 35px;
    font-family: "Montserrat", sans-serif;
    font-weight: 800;
    word-wrap: break-word;
    text-align: center;
    padding: 45% 5%;
    letter-spacing: 3px;
  } */

    .container {
      padding: 55% 0% 0% 0%;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .title {
      font-size: 18px;
    }

    .textabout {
      padding: 0% 0%;
      font-size: 14px;
    }

    .aboutmain {
      padding: 2% 3%;
    }

    .parent-container {
      /* flex-wrap: wrap; */
      flex-direction: column;
    }

    .RepairBlock3,
    .RepairBlock2,
    .RepairBlock1 {
      max-width: none;
    }
  }
</style>
