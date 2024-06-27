<script>
  import { onMount } from "svelte";
  import ico1 from "../images/ico1.svg";
  import ico2 from "../images/ico2.svg";
  import ico3 from "../images/ico3.svg";
  import ico4 from "../images/ico4.svg";
  import ico5 from "../images/ico5.svg";
  import ico6 from "../images/ico6.svg";
  import fon1 from "../images/photo/fon1.jpg";
  import fon2 from "../images/photo/fon2.jpg";
  import fon3 from "../images/photo/fon3.jpg";
  import fon4 from "../images/photo/fon4.jpg";
  import fon5 from "../images/photo/fon5.jpg";
  import fon6 from "../images/photo/fon6.jpg";

  const cards = [
    {
      frontText: "СКЛАД",
      backText:
        "Широкий выбор оригинальных и аналоговых деталей для вашей техники.",
      logoSrc: ico1,
      backgroundImageSrc: fon1,
    },
    {
      frontText: "ДОСТАВКА",
      backText: "Доставляем сами, транспортными компаниями или самовывоз.",
      logoSrc: ico2,
      backgroundImageSrc: fon2,
    },
    {
      frontText: "СЕРВИС",
      backText:
        " Наши механики могут установить или заменить любые детали, купленные у нас.",
      logoSrc: ico3,
      backgroundImageSrc: fon3,
    },
    {
      frontText: "ЭКСПЕРТНЫЕ СОВЕТЫ",
      backText:
        "Профессиональные консультации по обслуживанию, ремонту и подбору запасных частей.",
      logoSrc: ico4,
      backgroundImageSrc: fon4,
    },
    {
      frontText: "ГАРАНТИЯ НА ВСЕ ЗАПЧАСТИ",
      backText: "На все запасные части действует гарантия завода-производителя.",
      logoSrc: ico5,
      backgroundImageSrc: fon5,
    },
    {
      frontText: "СКИДКИ",
      backText:
        "Вы получаете скидку на обслуживание и ремонт, при покупке запчастей у нас. Скидка постоянным Заказчикам.",
      logoSrc: ico6,
      backgroundImageSrc: fon6,
    },
  ];

  let flippedStates = Array(cards.length).fill(false);

  function flip(index) {
    flippedStates[index] = !flippedStates[index];
    flippedStates = [...flippedStates]; // trigger reactivity
  }
</script>

<div class="card-grid">
  {#each cards as card, index}
    <div
      class="card"
      class:flipped={flippedStates[index]}
      on:click={() => flip(index)}
    >
      <div class="card-inner">
        <div
          class="card-front"
          style="background-image: url({card.backgroundImageSrc})"
        >
          <img src={card.logoSrc} alt="Logo" class="logo" />
          <p>{card.frontText}</p>
        </div>
        <div class="card-back">
          <p>{card.backText}</p>
        </div>
      </div>
    </div>
  {/each}
</div>


<style>
  .card-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    margin: 0 auto;
  }

  .card {
    height: 150px;
    perspective: 1000px;
    cursor: pointer;
    width: 100%;
  }

  .card-inner {
    position: relative;
    width: 100%;
    height: 100%;
    text-align: center;
    transition: transform 0.6s;
    transform-style: preserve-3d;
  }

  .flipped .card-inner {
    transform: rotateY(180deg);
  }

  .card-front,
  .card-back {
    position: absolute;
    width: 100%;
    height: 100%;
    backface-visibility: hidden;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    border-radius: 20px;
    box-shadow: 0px 0px 10px rgba(0, 0, 0, 0.5);
    }

  .card-front {
    background-size: cover;
    background-position: center;
    color: white;
    background-repeat: no-repeat;
  }

  .card-front p {
    color: white;
    font-size: 16px;
    font-family: "Montserrat", sans-serif;
    font-weight: 600;
    word-wrap: break-word;
  }

  .card-back {
    background-color: black;
    color: white;
    transform: rotateY(180deg);
  }

  .card-back p {
    color: white;
    font-size: 14px;
    font-family: "Montserrat", sans-serif;
    font-weight: 300;
    word-wrap: break-word;
    margin: 0%;
    padding: 3%;
  }

  .logo {
    width: 50px;
    height: 50px;
    margin-bottom: 10px;
  }

@media only screen and (max-width: 1024px) {
  .card-grid {
    grid-template-columns: none;
  }
} 

</style>
