<script>import Logo from '../images/Logo.svg'
import SearchLogo from '../images/search.svg'
import Photoblock1 from '../images/photoblock1.png'
import Photoblock2 from '../images/photoblock2.png'
import Photoblock3 from '../images/photoblock3.png'

let menuOpen = false;
</script>

<nav class="menu-container">
  <img src={Logo} alt="Logo">
  <img src={SearchLogo} alt="SearchLogo">
  <div class="menu-icon" on:click={() => menuOpen = !menuOpen}>
    <!-- Hamburger Icon -->
    <svg class="{menuOpen ? 'hidden' : 'block'}" viewBox="0 0 100 80" width="40" height="40">
      <rect width="100" height="20"></rect>
      <rect y="30" width="100" height="20"></rect>
      <rect y="60" width="100" height="20"></rect>
    </svg>
    <!-- Close Icon -->
    <svg class="{menuOpen ? 'block' : 'hidden'}" viewBox="0 0 40 40" width="40" height="40">
      <path d="M 10,10 L 30,30 M 30,10 L 10,30" stroke="black" stroke-width="5"></path>
    </svg>
  </div>
  <ul class="menu-items {menuOpen ? 'block' : 'hidden'}">
    <!-- Add your navigation links here -->
    <li><a href="#">Магазин</a></li>
    <li><a href="#">Сервис</a></li>
    <li><a href="#">Контакты</a></li>
  </ul>
  </nav>

<div class="photoblock">
<img src={Photoblock1} alt="Photoblock1">
<img src={Photoblock2} alt="Photoblock2">
<img src={Photoblock3} alt="Photoblock3">
</div>

<style>
  .menu-container {
    display: flex;
    
    background: linear-gradient(90deg, #E62A33 0%, #E41616 58%, #C12127 85%, #AA2022 100%);
  }
  .menu-items {
    display: none;
  }
  .menu-items.block {
    display: block;
  }
  .hidden {
    display: none;
  }

  .photoblock {
        display: flex;
        justify-content: space-between;
        align-items: center;
    }

</style>

