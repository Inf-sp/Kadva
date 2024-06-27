<script>
  import { onMount } from "svelte";
  import { fade } from "svelte/transition";

  let showButton = false;

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleScroll() {
    const scrollY = window.scrollY;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    // Показывать кнопку, когда пользователь находится в нижней трети страницы
    showButton = scrollY > (documentHeight - windowHeight) / 1.1;
  }

  onMount(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  });
</script>

{#if showButton}
  <button
    class="scroll-to-top"
    on:click={scrollToTop}
    transition:fade
    aria-label="Прокрутить вверх"
  >
    ↑
  </button>
{/if}

<style>
  .scroll-to-top {
    position: fixed;
    bottom: 60px;
    left: 50%;
    transform: translateX(-50%);

    background: linear-gradient(
      90deg,
      #e62a33 0%,
      #e41616 58%,
      #c12127 85%,
      #aa2022 100%
    );
    color: white;
    border: none;
    border-radius: 50%;
    width: 50px;
    height: 50px;
    font-size: 24px;
    cursor: pointer;
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
  }
</style>
