<script>
  import footerdesk from "../images/footerdesk.svg";

  if (typeof window !== "undefined") {
    window.onscroll = function () {
      const button = document.querySelector(".scroll-to-top");
      if (
        window.pageYOffset >
        document.body.offsetHeight - window.outerHeight - 100
      ) {
        button.style.display = "flex";
      } else {
        button.style.display = "none";
      }
    };
  }

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }
</script>

<footer class="info">
  <div class="left-footer">
    <div class="footerdesk-container">
      <img src={footerdesk} alt="footerdesk" class="footerdesk" />
    </div>
    <div class="footer-text-container">
      <div>
        <h2 class="textbold">8 800 770-00-59</h2>
        <p class="textgray">Бесплатно для звонков по РФ</p>
        <br />
        <h2 class="textbold">info@oookst.com</h2>
      </div>
      <br />
      <div>
        <h3 class="textwhite">
          443056 г. Самара, ул. Подшипниковая, д. 8, стр. 2, оф. 215
          <br /> <br />
        </h3>
      </div>
      <p class="textlinkgray">Пользовательское соглашение</p>
      <div class="logo-bottom">
        <div>
          <p class="textgray">
            Обращаем ваше внимание на то, что данный интернет-сайт носит
            исключительно информационный характер и ни при каких условиях
            не является публичной офертой, определяемой положениями Статьи
            437 Гражданского кодекса Российской Федерации.
          </p>
          <br />
          <h2 class="textbold">© 2024 ООО «КСТ» <br /></h2>
        </div>
      </div>
    </div>
  </div>
  <div class="right-footer">
    <h1 class="textbig">ОБРАТНАЯ СВЯЗЬ</h1>
    <br />
    <p class="textwhite">
      Если вы хотите запросить коммерческое предложение, сервисное обслуживание
      или просто сказать привет, напишите нам!
    </p>
    <br />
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
        <label for="myCheckbox" class="textgray"
          >    Нажимая кнопку "Отправить", я соглашаюсь на обработку моих
          персональных данных в соответствии с Федеральным законом №152-ФЗ от
          27.07.2006 и условиями, указанными в Согласии на обработку
          персональных данных.</label
        >

        <br /><br />
        <button type="submit" class="submit-button">Отправить</button>
        <br />
      </div>
    </form>
  </div>
  <button class="scroll-to-top" on:click={scrollToTop}>↑</button>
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

  .left-footer {
    flex: 6;
    display: flex;
    flex-direction: column;
    gap: 10%;
    padding: 2% 6%;
  }

  .right-footer {
    flex: 4;
    padding: 2% 6% 0% 0%;
  }

  .footerdesk-container {
    flex: 4;
  }

  .footerdesk {
    max-height: 90%;
  }

  .footer-text-container {
    flex: 6;
  }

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
    font-size: 22px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
    line-height: 1;
    margin: 0;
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

  .textlinkgray {
    color: gray;
    font-size: 12px;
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

  .scroll-to-top {
    display: none;
    position: fixed;
    bottom: 20px;
    right: 20px;
    background-color: black;
    color: red;
    border: none;
    border-radius: 50%;
    width: 40px;
    height: 40px;
    font-size: 24px;
    cursor: pointer;
    align-items: center;
    justify-content: center;
  }

  @media only screen and (max-width: 800px) {
    .info {
      flex-direction: column;
      height: auto;
    }

    .left-footer {
      order: 2;
      padding: 0 6% 6% 6%;
      text-align: center;
    }

    .right-footer {
      order: 1;
      padding: 10% 6%;
      text-align: center;
    }

    .footerdesk-container {
      display: none;
      text-align: center;
    }
  }
</style>
