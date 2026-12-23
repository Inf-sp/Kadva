<script>
  import "../app.css";
  import Nav from "$lib/nav.svelte";
  import Footer from "$lib/footer.svelte";
</script>

<a class="skip" href="#inhoud">Naar de inhoud</a>
<Nav />
<main id="inhoud">
  <slot />
</main>
<Footer />

<style>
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
