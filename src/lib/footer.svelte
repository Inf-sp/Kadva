<script>
  import { onMount } from 'svelte';
  import arrow from "../images/arrow.svg"

  let formData = {
    name: '',
    email: '',
    phone: '',
    message: ''
  };
  
  let isSubmitting = false;
  let isSuccess = false;
  let isError = false;
  
  onMount(() => {
    // Initialize any client-side functionality here
  });
  
  async function handleSubmit(event) {
    event.preventDefault();
    isSubmitting = true;
    isSuccess = false;
    isError = false;
  
    try {
      const response = await fetch('/form.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'form-name': 'contact',
          ...formData
        }).toString()
      });
  
      if (response.ok) {
        isSuccess = true;
        formData = { name: '', email: '', phone: '', message: '' }; // Reset form
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      isError = true;
    } finally {
      isSubmitting = false;
    }
  }
  </script>
  
  <footer class="info">
    <div class="feedback">
      <h1 class="textbig">ОБРАТНАЯ СВЯЗЬ</h1>
      <div class="footerdesk">
        <img src="/images/arrow.svg" alt="arrow" class="arrow" />
        <h2 class="textbold">8 800 770-00-59</h2>
        <p class="textgray">Бесплатно для звонков по РФ</p>
        <h2 class="textbold">info@oookst.com</h2>
      </div>
    </div>
  
    <div class="right-footer">
      <p class="text">
        Для запроса коммерческого предложения или сервисного обслуживания напишите нам!
      </p>
      <form on:submit={handleSubmit} name="contact" method="POST">
        <input type="hidden" name="form-name" value="contact" />
        <div class="form">
          <label for="name">Представьтесь <span class="star">*</span></label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Как Ваше имя?"
            required
            bind:value={formData.name}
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
            bind:value={formData.email}
          />
        </div>
        <div>
          <label for="phone">Телефон</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            placeholder="+7 904 222 40 40"
            bind:value={formData.phone}
          />
        </div>
        <div>
          <label for="message">Сообщение <span class="star">*</span></label>
          <textarea id="message" name="message" required bind:value={formData.message}></textarea>
        </div>
        <div>
          <input type="checkbox" id="myCheckbox" name="myCheckbox" required />
          <label for="myCheckbox" class="textgray">
            Нажимая "Отправить", я соглашаюсь на обработку моих <a href="/pd" class="textgray" on:click={(e) => { if (!confirm('Вы собираетесь покинуть эту страницу. Продолжить?')) e.preventDefault(); }}><b>ПД</b></a> в соответствии
            с ФЗ №152 от 27.07.2006
          </label>
          <button type="submit" class="submit-button" disabled={isSubmitting}>
            {isSubmitting ? 'Отправка...' : 'Отправить'}
          </button>
        </div>
      </form>
      {#if isSuccess}
        <p class="success">Форма успешно отправлена!</p>
      {/if}
      {#if isError}
        <p class="error">Произошла ошибка при отправке формы. Пожалуйста, попробуйте еще раз.</p>
      {/if}
    </div>
  
    <p class="textregels">Все материалы являются объектом авторского права <b>ООО «КАДВА СПЕЦТЕХ»</b> © 2024</p>
  </footer>


<style>
  @import url("https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap");

  .success {
    color: green;
    font-weight: bold;
  }
  .error {
    color: red;
    font-weight: bold;
  }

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
    padding: 8% 0% 0% 4%;
  }
  .footerdesk {
    flex: 1;
  }

  .arrow {
    height: 250px;
    padding-bottom: 24%;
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
    text-decoration: none;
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
    background: red;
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
    margin-top: 15%;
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
