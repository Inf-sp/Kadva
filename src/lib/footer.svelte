<script>
  import logo from "../images/logo.svg";
  import footer from "../images/footer.svg";
</script>

<footer class="info">
  <div class="logo-bottom">
    <!-- <img src={logo} alt="logo" />
      <img src={footer} alt="footer" /> -->

    <div class="phone">
      <h1 class="textphonebold">ОБРАТНАЯ СВЯЗЬ</h1>
      <h1 class="textphonebold">8 800 770-00-59</h1>
      <h2 class="textphonegray">Бесплатно для звонков по РФ</h2>
    </div>
  </div>
  <h3 class="textlinkgray">
    Политика конфиденциальности <br />
    Пользовательское соглашение
  </h3>
  <div class="logo-bottom">
    <div>
      <p class="textgray">
        Обращаем Ваше внимание на то, что данный сайт носит исключительно
        информационный характер <br />и ни при каких условиях не является
        публичной офертой, определяемой положениями <br />Статьи 437
        Гражданского кодекса Российской Федерации.
      </p>
      <h2 class="textbold">© 2024 ООО «КСТ»</h2>
    </div>
    <div class="adress">
      <h2 class="textwhite">
        <br />
        Центральный офис: <br />
        443056 г. Самара, ул. Подшипниковая, д. 8, стр. 2, оф. 215
        <br /><br /><br />
      </h2>
      <h1 class="textphonebold">info@oookst.com<br /></h1>
    </div>
  </div>
</footer>

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .info {
    background: black;
    padding: 0% 5%;
    min-height: 100vh;
  }

  .textphonebold {
    color: white;
    font-size: 16px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
    text-align: right;
    line-height: 1;
    margin: 0%;
  }

  .textphonegray {
    color: gray;
    font-size: 10px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    text-align: right;
    line-height: 1;
    margin-top: 2%;
  }

  .textgray {
    color: gray;
    font-size: 10px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
  }

  .textlinkgray {
    color: gray;
    font-size: 10px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    text-decoration: underline;
  }

  .textbold {
    color: white;
    font-size: 14px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
  }

</style>
