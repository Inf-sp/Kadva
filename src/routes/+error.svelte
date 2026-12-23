<script>
  import { base } from "$app/paths";
  import { page } from "$app/stores";
  import PageHead from "$lib/pagehead.svelte";
</script>

<svelte:head>
  <title>{$page.status === 404 ? "Pagina niet gevonden" : "Er ging iets mis"} | Kadva</title>
</svelte:head>

{#if $page.status === 404}
  <PageHead title="Deze pagina bestaat niet">
    <p>Het adres klopt niet of de pagina is verplaatst. Zoek verder in de catalogus of ga naar de startpagina.</p>
  </PageHead>
{:else}
  <PageHead title="De pagina kan niet worden geladen">
    <p>Vernieuw de pagina of probeer het over een paar minuten opnieuw.</p>
  </PageHead>
{/if}

<div class="wrap actions">
  <a class="button" href="{base}/shop">Bekijk de catalogus</a>
  <a href="{base}/">Naar de startpagina</a>
</div>

<style>
  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 1rem 2rem;
    padding-block: 3rem;
  }
</style>
