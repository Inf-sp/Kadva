<script>
  import logo from "../images/logo.svg";
  import footerdesk from "../images/footerdesk.svg";
</script>

<footer class="info">
  <div class="left-footer">
    <img src={logo} alt="logo" class="logo" />
    <img src={footerdesk} alt="footerdesk" class="footerdesk" />
    <div class="footer-text-container">
      <div>
        <h2 class="textphonebold">info@oookst.com</h2>
        <br />
        <h2 class="textphonebold">8 800 770-00-59</h2>
        <p class="textphonegray">Бесплатно для звонков по РФ</p>
      </div>
    </div>
    <div>
      <h3 class="textwhite">
        <br />
        Центральный офис: <br />
        443056 г. Самара, ул. Подшипниковая, д. 8, стр. 2, оф. 215
        <br /><br /><br />
      </h3>
    </div>
    <p class="textlinkgray">
      Политика конфиденциальности <br />
      Пользовательское соглашение
    </p>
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
    </div>
  </div>
  <div class="right-footer">
    <h1 class="feedback-main">ОБРАТНАЯ СВЯЗЬ</h1>
    <br />
    <p class="feedback-paragraph">
      Если вы хотите запросить коммерческое предложение, сервисное обслуживание
      или просто сказать привет, напишите нам!
    </p>
    <form>
      <div>
        <label for="name">Представьтесь <span class="star">*</span></label><br
        />
        <input
          type="text"
          class="name"
          name="name"
          placeholder="Как вас зовут?"
          required
        /><br />
      </div>
      <div>
        <label for="email">Электронная почта <span class="star">*</span></label
        ><br />
        <input
          type="email"
          class="email"
          name="email"
          placeholder="info@mail.ru"
          required
        /><br />
      </div>
      <div>
        <label for="phone">Телефон</label><br />
        <input
          type="tel"
          class="phone"
          name="phone"
          placeholder="+7 800 770 00 59"
        /><br />
      </div>
      <div>
        <label for="message">Сообщение <span class="star">*</span></label><br />
        <input type="text" class="message" name="message" required /><br />
      </div>
      <br />
      <div>
      <input type="checkbox" class="myCheckbox" name="myCheckbox" required />
      <label for="myCheckbox">Я согласен с Политикой конфиденциальности</label
      ><br /><br />
      <button type="submit" class="submit-button">Отправить</button>
    </div>
    </form>
  </div>
</footer>

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .info {
    background: black;
    padding: 3% 5%;
    min-height: 70vh;
    display: flex;
    gap: 5%;
  }

  .left-footer {
    flex: 7;
  }

  .right-footer {
    flex: 3;
    padding: 0 calc(6% + 10px);
  }

  .footer-text-container {
    padding-top: 15%;
  }

  .logo {
    display: none;
  }

  .textphonebold {
    color: white;
    font-size: 16px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
    line-height: 1;
    margin: 0%;
  }

  .textphonegray, input::placeholder {
    color: gray;
    font-size: 10px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    line-height: 1;
  }

  .feedback-main {
    color: white;
    font-size: 32px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
    line-height: 1;
    margin: 0%;
  }

  .feedback-paragraph {
    color: white;
    font-size: 16px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    line-height: 1;
    margin-bottom: 5%;
  }

  .textwhite {
    color: white;
    font-size: 10px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    line-height: 1;
  }

  label {
    color: white;
    font-size: 10px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    line-height: 1;
    margin: 10px;
  }

  .star {
    color: red;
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

  .name, .email, .phone {
    width: 95%;
    height: 35px;
    border-radius: 11px;
    border: 0;
    padding: 0 10px;
  }

  .message {
    width: 95%;
    height: 135px;
    border-radius: 11px;
    border: 0;
    padding: 0 10px;
  }

  .submit-button {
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
    margin-top: auto;
  }
</style>
