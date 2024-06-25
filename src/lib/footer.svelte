<script>
  if (typeof window !== "undefined") {
    window.onscroll = function () {
      const button = document.querySelector(".scrollToTopBtn");
      if (
        window.pageYOffset >
        document.body.offsetHeight - window.outerHeight - 100
      ) {
        button.style.display = "block";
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
  <div class="feedback">
    <h1 class="textbig">ОБРАТНАЯ СВЯЗЬ</h1>
    <div class="footerdesk">
      <h2 class="textbold">8 800 770-00-59</h2>
      <p class="textgray">Бесплатно для звонков по РФ</p>
      <h2 class="textbold">info@oookst.com</h2>
    </div>
  </div>

  <div class="right-footer">
    <p class="text">
      Если вы хотите запросить коммерческое предложение, сервисное обслуживание
      или просто сказать привет, напишите нам!
    </p>
    <form>
      <div class="form">
        <label for="name">Представьтесь <span class="star">*</span></label>
        <input
          type="text"
          id="name"
          name="name"
          placeholder="Как вас зовут?"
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
          placeholder="+7 800 770 00 59"
        />
      </div>
      <div>
        <label for="message">Сообщение <span class="star">*</span></label>
        <input type="text" id="message" name="message" required />
      </div>
      <div>
        <input type="checkbox" id="myCheckbox" name="myCheckbox" required />
        <label for="myCheckbox" class="textgray">
          Нажимая "Отправить", я соглашаюсь на обработку моих ПД в соответствии
          с ФЗ №152 от 27.07.2006
        </label>
        <button type="submit" class="submit-button">Отправить</button>
      </div>
    </form>
  </div>

  <p class="textregels">
    Все материалы являются объектом авторского права <b>ООО «КСТ»</b> © 2024
  </p>

  <button class="scrollToTopBtn" on:click={scrollToTop}>⬆</button>
</footer>

<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .info {
    background: black;
    height: 100vh;
    display: flex;
    position: relative;
    margin: 0;
  }

  .form {
    padding-top: 5%;
  }
  .right-footer {
    flex: 2;
    padding: 8% 4%;
  }
  .feedback {
    padding: 8% 4%;
  }
  .footerdesk {
    flex: 1;
    padding: 35% 0%;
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
    font-size: 20px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    letter-spacing: 2px;
    margin-top: 0%;
  }

  .text {
    color: white;
    font-size: 16px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    margin: 0%;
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
    margin-top: 0%;

  }

  .textbold {
    color: white;
    font-size: 16px;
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
    height: 25px;
    border-radius: 8px;
    border: 0;
    margin: 10px 0;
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
    margin-top: 10px;
  }

  .textregels {
    color: gray;
    font-size: 12px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    position: absolute;
    bottom: 0;
    width: 100%;
    text-align: center;
    box-sizing: border-box;
    padding: 1% 10%;
  }

  .scrollToTopBtn {
    position: fixed;
    display: none;
    bottom: 30px;
    left: 50%;
    transform: translateX(-50%);
    width: 50px;
    height: 50px;
    background-color: red;
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 24px;
    cursor: pointer;
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    transition: background-color 0.3s;
    z-index: 1000;
  }

  .scrollToTopBtn:hover {
    background-color: darkred;
  }

  @media only screen and (max-width: 800px) {
    .info {
      flex-direction: column;
      height: 100vh;
      margin: 0;
    }

    .footerdesk {
      display: none;
    }

    .right-footer {
      order: 2;
      padding: 0% 5%;
      text-align: center;
    }

    .feedback {
      text-align: center;
      margin: 0%;
      padding: 0%;
    }

    .textbig {
    color: white;
    font-size: 18px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    letter-spacing: 2px;
    margin-top: 10%;
  }

  .text {
    color: white;
    font-size: 14px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    margin: 0%;
  }

  }
</style>
