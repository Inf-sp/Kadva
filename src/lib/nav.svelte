<script>
  import { page } from "$app/stores";
  import { afterNavigate } from "$app/navigation";
  import logo from "../images/logo.svg";

  const links = [
    { href: "/shop", label: "Onderdelen" },
    { href: "/service", label: "Service" },
    { href: "/contact", label: "Contact" },
  ];

  let open = false;
  let toggle;

  afterNavigate(() => (open = false));

  function onKeydown(event) {
    if (event.key === "Escape" && open) {
      open = false;
      toggle.focus();
    }
  }
</script>

<svelte:window on:keydown={onKeydown} />

<header>
  <div class="wrap bar">
    <a class="brand" href="/">
      <img src={logo} alt="" width="44" height="43" />
      <span>Kadva Spechtech</span>
    </a>

    <button
      class="toggle"
      type="button"
      bind:this={toggle}
      aria-expanded={open}
      aria-controls="menu"
      on:click={() => (open = !open)}
    >
      {open ? "Sluiten" : "Menu"}
    </button>

    <nav id="menu" class:open aria-label="Hoofdmenu">
      {#each links as { href, label }}
        <a {href} aria-current={$page.url.pathname === href ? "page" : undefined}>{label}</a>
      {/each}
      <a class="tel" href="tel:+78000000000">8 800 000-00-00</a>
      <a class="button" href="#offerte" on:click={() => (open = false)}>Offerte aanvragen</a>
    </nav>
  </div>
</header>

<style>
  header {
    position: sticky;
    top: 0;
    z-index: 20;
    background: #fff;
    border-bottom: 1px solid var(--lijn);
  }

  .bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: var(--kop);
  }

  .brand {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-size: 1.125rem;
    font-stretch: 118%;
    font-weight: 750;
    letter-spacing: -0.01em;
    text-decoration: none;
  }

  nav {
    display: flex;
    align-items: center;
    gap: clamp(1.25rem, 2.4vw, 2.5rem);
  }

  nav a:not(.button) {
    padding-block: 0.5rem;
    font-weight: 550;
    text-decoration: none;
    box-shadow: inset 0 0 0 var(--rood);
    transition: box-shadow 0.15s;
  }

  nav a:not(.button):hover,
  nav a[aria-current] {
    box-shadow: inset 0 -3px 0 var(--rood);
  }

  .tel {
    white-space: nowrap;
  }

  .toggle {
    display: none;
    min-height: 2.75rem;
    padding: 0 1rem;
    border: 2px solid var(--tekst);
    background: none;
    font-weight: 650;
    cursor: pointer;
  }

  @media (max-width: 60rem) {
    .toggle {
      display: block;
    }

    nav {
      position: absolute;
      inset: 100% 0 auto;
      display: none;
      flex-direction: column;
      align-items: stretch;
      gap: 0;
      height: calc(100dvh - var(--kop));
      padding: 1rem var(--rand) 2rem;
      background: #fff;
      overflow-y: auto;
    }

    nav.open {
      display: flex;
    }

    nav a:not(.button) {
      padding-block: 1.125rem;
      border-bottom: 1px solid var(--lijn);
      font-size: 1.5rem;
    }

    nav .button {
      margin-top: 2rem;
    }
  }
</style>
