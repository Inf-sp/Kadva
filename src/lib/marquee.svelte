<script>
  import brand1 from "../images/brands/1.svg";
  import brand2 from "../images/brands/2.svg";
  import brand3 from "../images/brands/3.svg";
  import brand4 from "../images/brands/4.svg";
  import brand5 from "../images/brands/5.svg";
  import brand6 from "../images/brands/6.svg";
  import brand7 from "../images/brands/7.svg";
  import brand8 from "../images/brands/8.svg";
  import brand9 from "../images/brands/9.svg";
  import brand10 from "../images/brands/10.svg";
  import brand11 from "../images/brands/11.svg";
  import brand12 from "../images/brands/12.svg";
  import brand13 from "../images/brands/13.svg";


  const logos = [
    { src: brand1, alt: 'Brand 1' },
    { src: brand2, alt: 'Brand 2' },
    { src: brand3, alt: 'Brand 3' },
    { src: brand4, alt: 'Brand 4' },
    { src: brand5, alt: 'Brand 5' },
    { src: brand6, alt: 'Brand 6' },
    { src: brand7, alt: 'Brand 7' },
    { src: brand8, alt: 'Brand 8' },
    { src: brand9, alt: 'Brand 9' },
    { src: brand10, alt: 'Brand 10' },
    { src: brand11, alt: 'Brand 11' },
    { src: brand12, alt: 'Brand 12' },
    { src: brand13, alt: 'Brand 13' },

  ];
</script>

<div class="logo-scroll-wrapper">
<div class="logo-scroll-container">
  <div class="logo-scroll-content">
    {#each [...logos, ...logos] as logo}
      <div class="logo-item">
        <img src={logo.src} alt={logo.alt} />
      </div>
    {/each}
  </div>
</div></div>

<style>

.logo-scroll-wrapper {
    width: 100vw;
    margin-left: calc(-50vw + 50%);
    background: white;
    overflow: hidden;
  }

  .logo-scroll-container {
    width: 100%;
    overflow: hidden;
    background: white;
    position: relative;
    height: 40px;
    
  }

  .logo-scroll-content {
    display: flex;
    position: absolute;
    animation: scroll 20s linear infinite;
      }

  .logo-item {
    flex: 0 0 auto;
    margin: 0 20px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .logo-item img {
    height: 40px;
    width: auto;
  }

  @keyframes scroll {
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(-50%);
    }
  }

  @media (max-width: 768px) {
    .logo-scroll-container {
      height: 50px;
    }

    .logo-item img {
      height: 30px;
    }
  }
</style>