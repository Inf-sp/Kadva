<script>
  import { onMount } from "svelte";
  import fon from "../video/fon.mp4";
  import poster from "../video/poster.jpg";
  import logo from "../images/logo.svg";
  import envelope from "../images/envelope.svg";
  import phone from "../images/phone.svg";
  import buter from "../images/buter.svg";
  import close from "../images/close.svg";
  import Footer from "../lib/footer.svelte";
  import Marquee from "../lib/marquee.svelte";
  import FlippingCard from "../lib/flippingcard.svelte";
  import ScrollToTop from "../lib/scrolltotop.svelte";

  let isBurgerMenuOpen = false;
  let header;


  function toggleBurgerMenu() {
    isBurgerMenuOpen = !isBurgerMenuOpen;
    updateHeaderBackground();

    const contactSection = document.querySelector(".contact");
    if (contactSection) {
      if (isBurgerMenuOpen) {
        contactSection.style.display = "none"; // Hide .contact section
      } else {
        contactSection.style.display = "flex"; // Show .contact section
      }
    }
    const logoSection = document.querySelector(".logo");
    if (logoSection) {
      if (isBurgerMenuOpen) {
        logoSection.style.display = "none"; // Hide .logo section
      } else {
        logoSection.style.display = "flex"; // Show .logo section
      }
    }
  }

  function scrollToAbout() {
    const Main = document.querySelector(".main");
    if (Main) {
      Main.scrollIntoView({ behavior: "smooth" });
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
          header.classList.add("nottop");

          if (prevScrollpos > currentScrollPos) {
            header.style.top = "0";
            header.classList.add("up");
          } else {
            header.style.top = "-80px";
            header.classList.remove("up");
          }
        } else {
          header.classList.remove("nottop");
          header.style.top = "0"; // Всегда показывать header, когда мы в верхней части страницы
          header.style.background = "transparent";
          header.style.boxShadow = "none";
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
</script>

<svelte:head>
<title>ООО «КАДВА СПЕЦТЕХ»</title>
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="icon" type="image/png" href="/images/favicon.png">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon32.png">
<meta name="theme-color" content="#000000">

</svelte:head>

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
      <ul class="menufull">
        <li><a href="/shop">КАТАЛОГ</a></li>
        <li><a href="/service">СЕРВИС</a></li>
        <li><a href="/contact">КОНТАКТЫ</a></li>
      </ul>
    </nav>

    <div class="contact">
      <a class="phone" href="tel:+78007700059">
        <h2 class="textbold">8 800 770-00-59</h2>
        <p class="textgray">Бесплатно для звонков по РФ</p>
      </a>
      <a class="phoneico" href="tel:+78007700059">
        <img
          src={phone}
          alt="phoneico"
          href="tel:+78007700059"
          class="phoneico"
        />
      </a>
      <a on:click={scrollToBottom}>
        <img src={envelope} alt="envelope" class="envelope" /></a
      >
    </div>
  </div>

  <!-- Burger menu  -->
  <nav class="burger-menu" class:open={isBurgerMenuOpen}>
    <ul>
      <li><a href="/shop">КАТАЛОГ</a></li>
      <li><a href="/service">СЕРВИС</a></li>
      <li><a href="/contact">КОНТАКТЫ</a></li>
    </ul>
  </nav>

  <video autoplay muted loop playsinline {poster} id="background-video">
    <source src={fon} type="video/mp4" />
  </video>
  <h1 class="textsmall">Сила в партнерстве</h1>

  <div class="container" role="button" tabindex="0" on:click={scrollToAbout}>
    <div class="chevron"></div>
    <div class="chevron"></div>
    <div class="chevron"></div>
  </div>
</div>

<div class="main">
  <h1 class="textred"><strong>УВАЖАЕМЫЕ ГОСПОДА!</strong></h1>
  <p class="text">
    ООО «КАДВА СПЕЦТЕХ» - это гарантия надёжности и долгой службы вашей
    спецтехники. Наша компания предоставляет <b>Заказчикам</b> возможность легко
    и удобно приобрести необходимые запчасти. Мы предлагаем конкурентоспособные цены
    и оперативную доставку по всей России. Наша команда экспертов всегда готова помочь
    вам с выбором подходящих деталей.
  </p>

  <FlippingCard />

  <br />
  <p class="text">
    Мы понимаем, что надёжность и производительность вашей спецтехники играют
    важную роль в вашем бизнесе. Поэтому мы стремимся предоставить нашим
    <b>Заказчикам</b> только лучшие запчасти и высокий уровень обслуживания.
    Наша компания — это не просто место покупки, это партнёрство, направленное
    на взаимовыгодный успех. С нами вы можете быть уверены, что ваша техника
    всегда будет в отличной рабочей форме. Надёжность, качество
    и удовлетворённость
    <b>Заказчиков</b> наши приоритеты.
  </p>
  <br>

  <div class="brands">
    <h1 class="title">Мы являемся прямыми поставщиками запчастей, фильтров и масел</h1>
    <br>

    <Marquee />
    <p class="text">
      Широкий выбор <b>оригинальных</b> и <b>аналоговых</b> запасных запчастей, консультация
      и помощь в подборе, гарантия качества на всю продаваемую продукцию.
    </p>
  </div>
<br>
  <div class="brands">
    <h1 class="title">Качественные решения для безупречной работы вашей спецтехники
    </h1>
    <br>

    <p class="text">
      Наши решения подходят для различных сфер применения — от
      дорожно-строительных работ (<b>экскаваторы, бульдозеры, фронтальные
      погрузчики, асфальтоукладчики, катки, грейдеры</b>) до сельскохозяйственной
      деятельности (<b>тракторы, комбайны, косилки</b>). Независимо от масштаба ваших
      задач, мы готовы предоставить качественные запчасти, чтобы обеспечить
      бесперебойную работу вашей спецтехники.
    </p>
  </div>
</div>


<Footer />

<form name="contact" method="POST" netlify-honeypot="bot-field" data-netlify="true">
  <input type="hidden" name="form-name" value="contact" />
  <div class="form">
    <label for="name">Представьтесь <span class="star">*</span></label>
    <input
      type="text"
      id="name"
      name="name"
      placeholder="Как Ваше имя?"
      required
    />
  </div>
  <div>
    <label for="email">Электронная почта <span class="star">*</span></label>
    <input
      type="email"
      id="email"
      name="email"
      placeholder="info@mail.ru"
      required
    />
  </div>
  <div>
    <label for="phone">Телефон</label>
    <input
      type="tel"
      id="phone"
      name="phone"
      placeholder="+7 904 222 40 40"
    />
  </div>
  <div>
    <label for="message">Сообщение <span class="star">*</span></label>
    <textarea id="message" name="message" required></textarea>
  </div>
  <div>
    <input type="checkbox" id="myCheckbox" name="myCheckbox" required />
    <label for="myCheckbox" class="textgray">
      Нажимая "Отправить", я соглашаюсь на обработку моих <a href="/pd" class="textgray" onclick="return confirm('Вы собираетесь покинуть эту страницу. Продолжить?');"><b>ПД</b></a> в соответствии
      с ФЗ №152 от 27.07.2006
    </label>
    <button type="submit" class="submit-button">Отправить</button>
  </div>
</form>

<ScrollToTop />

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .main-desktop {
    /* position: relative; */
    min-height: 100vh;
  }

  .main {
    padding: 1% 4%;
    text-align: center;
    /* padding-top: 100px; */
  }

  .header {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    display: flex;
    padding: 0% 4%;
    justify-content: space-between;
    z-index: 10000;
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

  .burger-menu li:last-child {
    padding-bottom: 80vh;
  }

  .burger-menu a {
    text-decoration: none;
    color: white;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    font-size: 20px;
    text-decoration: none;
    color: inherit;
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

  .container {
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
    width: 45px;
    height: auto;
    padding: 2px 0px;
  }

  .envelope,
  .phoneico {
    padding-left: 15px;
    height: 25px;
  }

  .contact {
    display: flex;
    padding-top: 15px;
    text-align: right;
  }

  .phoneico {
    display: none;
  }

  .contact a {
    text-decoration: none;
  }

  .close,
  .buter {
    height: 25px;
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

  .text {
    color: black;
    font-size: 16px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    line-height: 1.5;
    text-align: justify;
  }

  .title {
    color: black;
    font-size: 24px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    text-align: center;
  }

  .textred {
    color: rgb(255, 0, 0);
    font-size: 24px;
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
    font-weight: 600;
    word-wrap: break-word;
    margin: 0;
    padding: 5% 0% 0% 4%;
  }

  .textgray {
    color: gray;
    font-size: 10px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    margin-top: 0%;
    text-decoration: none;
  }

  .textbold {
    color: white;
    font-size: 14px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
    line-height: 1;
    margin: 0;
    text-decoration: none;
  }

  @media only screen and (max-width: 1024px) {
    .text {
      font-size: 14px;
    }

    .phoneico {
      display: block;
    }

    .menufull {
      display: none;
    }

    .phone {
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

    .container {
      padding: 55% 0% 0% 0%;
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    .title {
      font-size: 20px;
    }

    .text {
      margin-top: 0%;
      font-size: 14px;
    }
  }
</style>
