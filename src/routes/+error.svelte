<script>
    import Nav from "$lib/nav.svelte";
    import Footer from "$lib/footer.svelte";
    import ScrollToTop from "$lib/scrolltotop.svelte";
   </script>
   
   <svelte:head>
    <title>Страница не найдена - ООО «КАДВА СПЕЦТЕХ»</title>
    <meta name="theme-color" content="#000000">
   </svelte:head>
   
   <Nav />
   
   <div class="main">
    <h1 class="error-title">404</h1>
    <p class="error-text">Упс! Страница не найдена</p>
    <p class="text">Извините, но страница, которую вы ищете, не существует или была перемещена.</p>
    <a href="/" class="button">Вернуться на главную</a>
   </div>
   
   <Footer />
   <ScrollToTop />
   
   <style>
    @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");
   
    .main {
      padding: 8% 2%;
      text-align: center;
      min-height: 60vh;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
    }
   
    .error-title {
      font-size: 120px;
      font-weight: 700;
      font-family: "Montserrat", sans-serif;

      color: #000;
      margin-bottom: 0;
    }
   
    .error-text {
      font-size: 24px;
      font-weight: 600;
      color: #000;
      font-family: "Montserrat", sans-serif;

      margin-top: 0;
    }
   
    .text {
      color: black;
      font-size: 16px;
      font-family: "Montserrat", sans-serif;
      font-weight: 300;
      line-height: 1.5;
      max-width: 600px;
      margin: 20px 0;
    }
   
    .button {
      display: inline-block;
      padding: 10px 20px;
      background-color: #000;
      color: #fff;
      text-decoration: none;
      font-family: "Montserrat", sans-serif;
      font-weight: 500;
      border-radius: 5px;
      transition: background-color 0.3s ease;
    }
   
    .button:hover {
      background-color: #333;
    }
   
    @media only screen and (max-width: 1024px) {
      .error-title {
        font-size: 80px;
      }

      .main {
      padding: 25% 5%;
          }
   
      .error-text {
        font-size: 20px;
      }
   
      .text {
        font-size: 14px;
      }
    }
   </style>