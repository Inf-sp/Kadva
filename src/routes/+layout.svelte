<script>
  import { base } from "$app/paths";
  import "../app.css";
  import { page } from "$app/stores";
  import Nav from "$lib/nav.svelte";
  import Footer from "$lib/footer.svelte";
  import ScrollToTop from "$lib/scrolltotop.svelte";

  $: home = $page.url.pathname === `${base}/`;
</script>

<a class="skip" href="#inhoud">Naar de inhoud</a>
<Nav transparent={home} />
<main id="inhoud" class:home>
  <slot />
</main>
<Footer />
<ScrollToTop />

<style>
  main:not(.home) {
    padding-top: var(--kop);
  }

  .skip {
    position: fixed;
    top: 0.75rem;
    left: 0.75rem;
    z-index: 30;
    padding: 0.75rem 1rem;
    background: #fff;
    transform: translateY(-200%);
  }

  .skip:focus {
    transform: none;
  }
</style>
