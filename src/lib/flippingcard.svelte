<script>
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
    { title: "Magazijn", text: "Een ruime keuze aan originele en vervangende onderdelen voor uw machines.", icon: ico1, image: fon1 },
    { title: "Levering", text: "Wij bezorgen zelf of via een transportbedrijf. Afhalen kan ook.", icon: ico2, image: fon2 },
    { title: "Service", text: "Onze monteurs plaatsen of vervangen elk onderdeel dat u bij ons koopt.", icon: ico3, image: fon3 },
    { title: "Deskundig advies", text: "Hulp bij onderhoud, reparatie en het kiezen van het juiste onderdeel.", icon: ico4, image: fon4 },
    { title: "Garantie op alle onderdelen", text: "Op elk onderdeel geldt de garantie van de fabrikant.", icon: ico5, image: fon5 },
    { title: "Korting", text: "Koopt u onderdelen bij ons, dan krijgt u korting op onderhoud en reparatie. Vaste klanten krijgen ook korting.", icon: ico6, image: fon6 },
  ];

  let flipped = cards.map(() => false);
</script>

<ul>
  {#each cards as { title, text, icon, image }, index}
    <li>
      <button type="button" class:flipped={flipped[index]} aria-expanded={flipped[index]} on:click={() => (flipped[index] = !flipped[index])}>
        <span class="inner">
          <span class="face front" style="background-image: url({image})">
            <img src={icon} alt="" height="52" />
            <span class="title">{title}</span>
            <svg class="hint" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </span>
          <span class="face back" aria-hidden={!flipped[index]}>
            <span class="back-title">{title}</span>
            <span>{text}</span>
          </span>
        </span>
      </button>
    </li>
  {/each}
</ul>

<style>
  ul {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1.25rem;
    padding: 0;
    list-style: none;
  }

  button {
    display: block;
    width: 100%;
    height: clamp(13rem, 18vw, 16rem);
    padding: 0;
    border: 0;
    border-radius: var(--radius-kaart);
    background: none;
    color: #fff;
    perspective: 1200px;
    cursor: pointer;
  }

  .inner {
    position: relative;
    display: block;
    height: 100%;
    transform-style: preserve-3d;
    transition: transform 0.6s;
  }

  .flipped .inner {
    transform: rotateY(180deg);
  }

  .face {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    padding: 1.5rem;
    border-radius: var(--radius-kaart);
    overflow: hidden;
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
  }

  .front {
    background: #000 center / cover;
  }

  /* Donkere laag, zodat de titel ook op de felrode foto's leesbaar is. */
  .front::before {
    content: "";
    position: absolute;
    inset: 0;
    background: rgb(0 0 0 / 0.2);
    transition: background-color 0.2s;
  }

  button:hover .front::before {
    background: rgb(0 0 0 / 0);
  }

  .front > * {
    position: relative;
  }

  .title {
    font-size: 1.125rem;
    font-weight: 700;
    line-height: 1.3;
    text-transform: uppercase;
  }

  .front .hint {
    position: absolute;
    right: 1.125rem;
    bottom: 1.125rem;
  }

  .back {
    gap: 0.5rem;
    background: #000;
    line-height: 1.5;
    transform: rotateY(180deg);
  }

  .back > span {
    max-width: 34ch;
  }

  .back-title {
    font-weight: 700;
  }

  @media (max-width: 64rem) {
    ul {
      grid-template-columns: 1fr 1fr;
    }
  }

  @media (max-width: 40rem) {
    ul {
      grid-template-columns: 1fr;
      gap: 1rem;
    }

    button {
      height: 11.5rem;
    }
  }
</style>
