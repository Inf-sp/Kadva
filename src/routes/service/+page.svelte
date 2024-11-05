<script>
  import Nav from "../../lib/nav.svelte";
  import Footer from "../../lib/footer.svelte";
  import ScrollToTop from "../../lib/scrolltotop.svelte";
  import { onMount } from "svelte";

  onMount(() => {
    const accordions = document.querySelectorAll(".accordion");

    accordions.forEach((accordion) => {
      const head = accordion.querySelector(".accordion__head");
      const content = accordion.querySelector(".accordion__content");
      const icon = accordion.querySelector(".accordion__icon");

      const openAccordion = () => {
        accordion.classList.add("active");
        icon.textContent = "−";
        content.style.maxHeight = content.scrollHeight + "px";
      };

      const closeAccordion = () => {
        accordion.classList.remove("active");
        icon.textContent = "+";
        content.style.maxHeight = null;
      };

      openAccordion();

      head.addEventListener("click", () => {
        if (accordion.classList.contains("active")) {
          closeAccordion();
        } else {
          openAccordion();
        }
      });
    });
  });
</script>

<svelte:head>
  <title>Сервис - ООО «КАДВА СПЕЦТЕХ»</title>
  <meta name="theme-color" content="#000000" />
  <!-- Yandex.Metrika counter -->
<script type="text/javascript" >
  (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
  m[i].l=1*new Date();
  for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
  k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)})
  (window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

  ym(98829607, "init", {
       clickmap:true,
       trackLinks:true,
       accurateTrackBounce:true
  });
</script>
<noscript><div><img src="https://mc.yandex.ru/watch/98829607" style="position:absolute; left:-9999px;" alt="" /></div></noscript>
<!-- /Yandex.Metrika counter -->
</svelte:head>

<Nav />

<div class="main">
  <h1 class="textbig">СЕРВИС</h1>
  <p class="text">
    Добро пожаловать в наш сервисный центр. Мы постоянно обновляем ассортимент и
    всегда имеем в наличии основные расходные детали и фильтры. Наша команда
    осуществляет техническое обслуживание и ремонт топливной аппаратуры,
    гидравлических систем, а так же крупных узлов и агрегатов. Опыт наших
    специалистов и современное оснащение гарантируют высокое качество
    выполняемых работ по ремонту и обслуживанию Вашей спецтехники.
  </p>

  <div class="accordion-container">
    <div class="accordion">
      <div class="accordion__head">
        <span class="accordion__icon">+</span>
        <h3 class="accordion__title">
          Ремонт ТНВД и форсунок дизельных двигателей
        </h3>
      </div>
      <div class="accordion__content">
        <p class="text">
          Топливная аппаратура является «сердцем двигателя». От её работы
          зависят мощность, скорость и экономичность автомобиля, трактора или
          комбайна. Поэтому ООО «КАДВА СПЕЦТЕХ» специализируется на ремонте ТНВД
          и дизельных форсунок. Наши специалисты обладают многолетним опытом в
          обслуживании топливной системы.
        </p>
        <div class="image-container">
          <div class="accordion__image repair1"></div>
          <div class="accordion__image repair5"></div>
          <div class="accordion__image repair6"></div>
        </div>
      </div>
    </div>

    <div class="accordion">
      <div class="accordion__head">
        <span class="accordion__icon">+</span>
        <h3 class="accordion__title">
          Комплексное техническое обслуживание и ремонт
        </h3>
      </div>
      <div class="accordion__content">
        <p class="text">
          Мы предлагаем профессиональное техническое обслуживание и ремонт
          вашего оборудования. Наши квалифицированные специалисты с богатым
          опытом готовы решить любые проблемы с вашей техникой. Они ежегодно
          проходят аттестацию в учебных центрах, что гарантирует высокий уровень
          сервиса. При проведении технического обслуживания мы используем как
          оригинальные расходные материалы, так и качественные аналоги по вашему
          выбору.
        </p>
        <div class="image-container">
          <div class="accordion__image repair2"></div>
          <div class="accordion__image repair3"></div>
          <div class="accordion__image repair4"></div>
        </div>
      </div>
    </div>

    <div class="accordion">
      <div class="accordion__head">
        <span class="accordion__icon">+</span>
        <h3 class="accordion__title">
          Запасные части: от болтов и гаек до крупных узлов и агрегатов
        </h3>
      </div>
      <div class="accordion__content">
        <p class="text">
          ООО «КАДВА СПЕЦТЕХ» является современным и динамично развивающимся
          поставщиком сменных деталей для всех типов дорожно-строительной,
          грузоподъёмной и землеройной техники. Мы предлагаем более 90 тысяч
          наименований продукции, специально предназначенной для спецтехники
          таких марок, как Caterpillar, Komatsu, CASE, Hitachi, New Holland,
          Hyundai, Doosan и других.
        </p>
        <div class="image-container">
          <div class="accordion__image repair10"></div>
          <div class="accordion__image repair11"></div>
          <div class="accordion__image repair12"></div>
        </div>
      </div>
    </div>

    <div class="accordion">
      <div class="accordion__head">
        <span class="accordion__icon">+</span>
        <h3 class="accordion__title">Навесное оборудование</h3>
      </div>
      <div class="accordion__content">
        <p class="text">
          Навесное оборудование предназначено для удовлетворения специфических
          требований <b>Заказчика</b>. Оно значительно повышает
          производительность машины, обеспечивая все необходимое для выполнения
          широкого спектра задач и условий работы. Мы предлагаем полные
          системные решения для любых видов работ, что позволяет эффективно
          использовать технику в различных областях применения.
        </p>
        <div class="image-container">
          <div class="accordion__image repair7"></div>
          <div class="accordion__image repair8"></div>
          <div class="accordion__image repair9"></div>
        </div>
      </div>
    </div>
    <p class="text">
      Доверьте обслуживание Вашей спецтехники профессионалам. Мы ценим каждого <b>Заказчика</b> 
      и гарантируем индивидуальный подход к решению любых задач. Свяжитесь с нами
      прямо сейчас, чтобы получить консультацию или записаться на обслуживание. Ваша
      техника заслуживает лучшего ухода!
    </p>
  </div>
</div>

<Footer />
<ScrollToTop />

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .main {
    padding: 1% 4%;
    text-align: center;
    padding-top: 95px;
    font-family: "Montserrat", sans-serif;
  }

  .textbig {
    display: none;
  }

  .accordion:last-child {
    border-bottom: none;
    padding-bottom: 20px;
  }

  .accordion:hover .accordion__title {
    color: red;
  }

  .accordion__head {
    display: flex;
    align-items: center;
    transition: padding 0.25s cubic-bezier(0.445, 0.05, 0.55, 0.95);
    cursor: pointer;
  }

  .accordion__icon {
    color: red;
    font-size: 24px;
    font-weight: bold;
    margin-right: 10px;
    transition:
      transform 0.3s ease,
      color 0.3s ease;
  }

  .accordion__title {
    font-weight: 600;
    transition: color 0.25s cubic-bezier(0.445, 0.05, 0.55, 0.95);
    margin-right: 20px;
    text-align: left;
  }

  .accordion__content {
    font-size: 16px;
    line-height: 25px;
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease-out;
  }

  .image-container {
    display: flex;
    justify-content: space-between;
    margin-top: 20px;
  }

  .accordion__image {
    width: 50%;
    height: 200px;
    background-repeat: no-repeat;
    background-position: center;
    background-size: cover;
    /* border-radius: 20px; */
    margin-bottom: 10px;
  }

  .repair1 {
    background-image: url("../../images/photo/serv1.jpg");
  }

  .repair2 {
    background-image: url("../../images/photo/serv2.jpg");
  }

  .repair3 {
    background-image: url("../../images/photo/serv3.jpg");
  }

  .repair4 {
    background-image: url("../../images/photo/serv4.jpg");
  }

  .repair5 {
    background-image: url("../../images/photo/serv5.jpg");
  }

  .repair6 {
    background-image: url("../../images/photo/serv6.jpg");
  }

  .repair7 {
    background-image: url("../../images/photo/serv7.jpg");
  }

  .repair8 {
    background-image: url("../../images/photo/serv8.jpg");
  }

  .repair9 {
    background-image: url("../../images/photo/serv9.jpg");
  }

  .repair10 {
    background-image: url("../../images/photo/serv10.jpg");
  }

  .repair11 {
    background-image: url("../../images/photo/serv11.jpg");
  }

  .repair12 {
    background-image: url("../../images/photo/serv12.jpg");
  }

  .text {
    color: black;
    font-size: 16px;
    font-weight: 300;
    word-wrap: break-word;
    line-height: 1.5;
    text-align: justify;
  }

  @media only screen and (max-width: 1024px) {
    .accordion__head {
      padding: 0;
    }
    .accordion__title {
      font-size: 17px;
      line-height: 23px;
    }
    .accordion__icon {
      font-size: 20px;
    }
    .accordion__content {
      font-size: 16px;
      line-height: 23px;
    }
    .text {
      font-size: 14px;
    }
    .image-container {
      flex-direction: column;
    }
    .accordion__image {
      width: 100%;
      margin-bottom: 10px;
    }
    .textbig {
      margin-top: 0%;
      font-size: 26px;
      color: black;
      font-family: "Montserrat", sans-serif;
      font-weight: 600;
      text-align: left;
      display: block;
    }
  }
</style>
