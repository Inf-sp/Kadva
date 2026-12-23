<script>
  import "../app.css";
  import { afterNavigate } from "$app/navigation";
  import Nav from "$lib/nav.svelte";
  import Footer from "$lib/footer.svelte";

  // De teller registreert de eerste weergave zelf; navigatie binnen de site melden we hier.
  afterNavigate(({ type, to }) => {
    if (type !== "enter" && window.ym) window.ym(98829607, "hit", to?.url.href);
  });
</script>

<svelte:head>
  <!-- Yandex.Metrika counter -->
  <script type="text/javascript">
    (function (m, e, t, r, i, k, a) {
      m[i] = m[i] || function () { (m[i].a = m[i].a || []).push(arguments); };
      m[i].l = 1 * new Date();
      for (var j = 0; j < document.scripts.length; j++) { if (document.scripts[j].src === r) { return; } }
      k = e.createElement(t), a = e.getElementsByTagName(t)[0], k.async = 1, k.src = r, a.parentNode.insertBefore(k, a);
    })(window, document, "script", "https://mc.yandex.ru/metrika/tag.js", "ym");

    ym(98829607, "init", { clickmap: true, trackLinks: true, accurateTrackBounce: true });
  </script>
  <!-- /Yandex.Metrika counter -->
</svelte:head>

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
