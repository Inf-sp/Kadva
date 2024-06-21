<script>
  import logo from "../images/logo.svg";
</script>

<footer class="info">
  <div class="feedback">
    <br />
    <!-- <img src={logo} alt="logo" class="logo" /> -->

    <h1 class="textbig">ОБРАТНАЯ СВЯЗЬ</h1>
    <div class="footerdesk">
      <h2 class="textbold">8 800 770-00-59</h2>
      <p class="textgray">Бесплатно для звонков по РФ</p>
      <br />
      <h2 class="textbold">info@oookst.com</h2>
    </div>
    <div class="footerdesk">
      <p class="textregels">
        Все материалы являются объектом авторского права <b>ООО «КСТ»</b> ©        2024
      </p>
    </div>
  </div>

  <div class="right-footer">
    <p class="textwhite">
      Если вы хотите запросить коммерческое предложение, сервисное обслуживание
      или просто сказать привет, напишите нам!
    </p>
    <form>
      <div>
        <label for="name">Представьтесь <span class="star">*</span></label><br
        />
        <input
          type="text"
          id="name"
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
          id="email"
          name="email"
          placeholder="info@mail.ru"
          required
        /><br />
      </div>
      <div>
        <label for="phone">Телефон</label><br />
        <input
          type="tel"
          id="phone"
          name="phone"
          placeholder="+7 800 770 00 59"
        /><br />
      </div>
      <div>
        <label for="message">Сообщение <span class="star">*</span></label><br />
        <input type="text" id="message" name="message" required /><br />
      </div>
      <div>
        <input type="checkbox" id="myCheckbox" name="myCheckbox" required />
        <label for="myCheckbox" class="textgray">
          Нажимая кнопку "Отправить", я соглашаюсь на обработку моих
          персональных данных в соответствии с Федеральным законом №152-ФЗ от
          27.07.2006</label
        >

        <br /><br />
        <button type="submit" class="submit-button">Отправить</button>
        <br />
        <p class="textregelsmobile">
          Все материалы являются объектом авторского права<br /><b>ООО «КСТ»</b>
          © 2024
        </p>
      </div>
    </form>
    <div class="footermobile">
      <h2 class="textbold">8 800 770-00-59</h2>
      <p class="textgray">Бесплатно для звонков по РФ</p>
      <br />
      <h2 class="textbold">info@oookst.com</h2>
      <br />
      <p class="textgray">
        Все материалы являются объектом авторского права<br /><b>ООО «КСТ»</b> ©
        2024
      </p>
    </div>

    <br />
  </div>
  <!--
  Hi, I'm Dmitry M. - Web and UI/UX Designer, and a Svelte enthusiast. Crafting intuitive web applications with a blend of aesthetic brilliance and seamless user experience. Explore more at my GitHub https://github.com/Inf-sp
-->
</footer>

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .info {
    background: black;
    height: 100vh;
    display: flex;
  }

  .footermobile, .textregelsmobile {
    display: none;
  }

  .right-footer {
    flex: 4;
    padding: 10% 5%;
  }

  .feedback {
    padding: 9% 5%;
  }

  .footerdesk {
    flex: 1;
    padding: 35% 0%;
  }

  .textregels {
    color: gray;
    font-size: 12px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    position: fixed;
            bottom: 0;
            width: 90%;
            text-align: center;  }

  input::placeholder {
    color: gray;
    font-size: 14px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    line-height: 1;
    padding-left: 16px;
  }

  .textbig {
    color: white;
    font-size: 28px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    letter-spacing: 2px;
  }

  .textwhite {
    color: white;
    font-size: 14px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    line-height: 1;
  }

  label {
    color: white;
    font-size: 14px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    line-height: 1;
  }

  .star {
    color: red;
  }

  .textgray {
    color: gray;
    font-size: 12px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    margin: 0;
  }

  .textbold {
    color: white;
    font-size: 18px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
    line-height: 1;
    margin: 0;
  }

  #name,
  #email,
  #phone {
    width: 100%;
    height: 36px;
    border-radius: 11px;
    border: 0;
    margin: 15px 0;
  }

  #message {
    width: 100%;
    height: 70px;
    border-radius: 11px;
    border: 0;
    margin: 15px 0;
  }

  .submit-button {
    width: 100%;
    height: 36px;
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

  @media only screen and (max-width: 800px) {
    .info {
      flex-direction: column;
      height: 100vh;
    }

    /* .footermobile {
    display: block;
    padding-top: 8%;

  } */

    .footerdesk,
    .footermobile {
      display: none;
    }

    .textregelsmobile {
      display: block;
    }

    .right-footer {
      order: 2;
      padding: 0% 5%;
      text-align: center;
    }

    .feedback {
      padding: 0%;
      text-align: center;
    }

    .textbold {
      color: white;
      font-size: 12px;
      font-family: "Montserrat", sans-serif;
      font-weight: 300;
      word-wrap: break-word;
      line-height: 1;
      margin: 0;
    }

    .textbig {
      color: white;
      font-size: 24px;
      font-family: "Montserrat", sans-serif;
      font-weight: 600;
      letter-spacing: 2px;
    }

    .textwhite {
      color: white;
      font-size: 14px;
      font-family: "Montserrat", sans-serif;
      font-weight: 300;
      word-wrap: break-word;
      line-height: 1;
    }

    #name,
    #email,
    #phone {
      width: 100%;
      height: 30px;
      border-radius: 11px;
      border: 0;
      margin: 15px 0;
      font-size: 12px;
      text-align: center;
    }

    #message {
      width: 100%;
      height: 60px;
      border-radius: 11px;
      border: 0;
      margin: 15px 0;
    }

    .textregelsmobile {
      color: gray;
      font-size: 12px;
      font-family: "Montserrat", sans-serif;
      font-weight: 300;
      word-wrap: break-word;
      position: fixed;
      bottom: 0;
      width: 90%;
      text-align: center;
    }
  }
</style>
