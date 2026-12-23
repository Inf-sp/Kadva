<script>
  import "../app.css";
  import { onNavigate } from "$app/navigation";
  import Nav from "$lib/nav.svelte";
  import Footer from "$lib/footer.svelte";
  import ScrollToTop from "$lib/scrolltotop.svelte";

  // Zachte overgang tussen pagina's, in browsers die dat ondersteunen.
  onNavigate((navigation) => {
    if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (navigation.from?.url.pathname === navigation.to?.url.pathname) return;
    return new Promise((resolve) => {
      document.startViewTransition(async () => {
        resolve();
        await navigation.complete;
      });
    });
  });
</script>

<a class="skip" href="#inhoud">Naar de inhoud</a>
<Nav />
<main id="inhoud">
  <slot />
</main>
<Footer />
<ScrollToTop />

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
