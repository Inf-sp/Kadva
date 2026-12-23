<script>
  import { base } from "$app/paths";
  import PageHead from "$lib/pagehead.svelte";
</script>

<svelte:head>
  <title>Privacyverklaring | Kadva</title>
</svelte:head>

<PageHead title="Privacy">
  <p>Deze portfoliosite verzamelt zelf geen persoonsgegevens. Hieronder leest u wat er wel gebeurt als u de site bezoekt.</p>
</PageHead>

<div class="wrap prose">
  <h2>Het formulier</h2>
  <p>Het formulier is een demo. Wat u invult, blijft in uw browser en wordt niet verstuurd of opgeslagen.</p>

  <h2>Cookies en statistieken</h2>
  <p>
    De site plaatst geen cookies en meet geen bezoek. Uw browser onthoudt alleen waar u op een pagina was, zodat de
    knop Terug goed werkt. Dat verdwijnt als u het tabblad sluit.
  </p>

  <h2>Hosting door GitHub</h2>
  <p>
    De site staat op GitHub Pages. GitHub legt het IP-adres van bezoekers vast voor de beveiliging. Dat staat in de
    <a href="https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages">uitleg over GitHub Pages</a>.
    Hoe GitHub met die gegevens omgaat, leest u in de
    <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement">privacyverklaring van GitHub</a>.
    De maker van deze site kan die IP-adressen niet inzien.
  </p>

  <h2>Uw rechten</h2>
  <p>
    Volgens de Algemene verordening gegevensbescherming (AVG) mag u gegevens over uzelf inzien, verbeteren en laten
    verwijderen. Deze site bewaart geen gegevens over u. Gaat uw vraag over het IP-adres, neem dan contact op met
    GitHub. U kunt ook een klacht indienen bij de
    <a href="https://www.autoriteitpersoonsgegevens.nl">Autoriteit Persoonsgegevens</a>.
  </p>

  <h2>Vragen</h2>
  <p>
    Stel uw vraag via de <a href="https://github.com/Inf-sp/Kadva/issues">projectpagina op GitHub</a>. Let op: berichten
    daar zijn openbaar. Meer over dit project staat in het <a href="{base}/colofon">colofon</a>.
  </p>
</div>
