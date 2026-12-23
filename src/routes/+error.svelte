<script>
  import { base } from "$app/paths";
  import { page } from "$app/stores";
</script>

<svelte:head>
  <title>{$page.status === 404 ? "Pagina niet gevonden" : "Er ging iets mis"} | Kadva Spechtech</title>
</svelte:head>

<div class="wrap page-head">
  {#if $page.status === 404}
    <h1>Deze pagina bestaat niet</h1>
    <p>Het adres klopt niet of de pagina is verplaatst. Zoek verder in de catalogus of ga naar de startpagina.</p>
  {:else}
    <h1>De pagina kan niet worden geladen</h1>
    <p>Vernieuw de pagina of probeer het over een paar minuten opnieuw.</p>
  {/if}
  <div class="actions">
    <a class="button" href="{base}/shop">Bekijk de catalogus</a>
    <a href="{base}/">Naar de startpagina</a>
  </div>
</div>

<style>
  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem 2rem;
  }
</style>
