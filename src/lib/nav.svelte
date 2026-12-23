<script>
  import { base } from "$app/paths";
  import { page } from "$app/stores";
  import { afterNavigate } from "$app/navigation";
  import logo from "../images/logo.svg";
  import envelope from "../images/envelope.svg";
  import burger from "../images/buter.svg";
  import close from "../images/close.svg";

  const links = [
    { href: `${base}/shop`, label: "Catalogus" },
    { href: `${base}/service`, label: "Service" },
    { href: `${base}/contact`, label: "Contact" },
  ];

  let open = false;
  let toggle;
  let y = 0;
  let previous = 0;
  let hidden = false;

  $: onScroll(y);

  // Naar beneden scrollen verbergt de kop, naar boven scrollen toont hem weer.
  function onScroll(current) {
    if (Math.abs(current - previous) < 6) return;
    hidden = current > 80 && current > previous;
    previous = current;
  }

  afterNavigate(() => (open = false));

  function onKeydown(event) {
    if (event.key === "Escape" && open) {
      open = false;
      toggle.focus();
    }
  }
</script>

<svelte:head>
  {#if open}
    <!-- Voorkomt dat de pagina achter het mobiele menu meescrolt. -->
    <style>
      @media (max-width: 64rem) {
        html {
          overflow: hidden;
        }
      }
    </style>
  {/if}
</svelte:head>

<svelte:window bind:scrollY={y} on:keydown={onKeydown} />

<header class="on-dark" class:solid={y > 80 || open} class:hidden={hidden && !open}>
  <div class="wrap bar">
    <button
      class="toggle"
      type="button"
      bind:this={toggle}
      aria-expanded={open}
      aria-controls="menu"
      aria-label={open ? "Menu sluiten" : "Menu openen"}
      on:click={() => (open = !open)}
    >
      <img src={open ? close : burger} alt="" height="25" />
    </button>

    <a class="logo" href="{base}/" aria-label="Kadva, startpagina">
      <img src={logo} alt="" width="52" height="51" />
      <span>Kadva</span>
    </a>

    <nav id="menu" class:open aria-label="Hoofdmenu">
      {#each links as { href, label }}
        <a {href} aria-current={$page.url.pathname === href ? "page" : undefined}>{label}</a>
      {/each}
    </nav>

    <div class="contact">
      <a class="button offer" href="#offerte">Vraag een offerte aan</a>
      <a class="icon" href="#offerte" aria-label="Vraag een offerte aan" on:click={() => (open = false)}>
        <img src={envelope} alt="" height="22" />
      </a>
    </div>
  </div>
</header>

<style>
  header {
    position: fixed;
    inset: 0 0 auto;
    z-index: 20;
    color: #fff;
    transition:
      transform 0.4s,
      background-color 0.3s;
  }

  header.solid {
    background: #000;
  }

  header.hidden:not(:focus-within) {
    transform: translateY(-100%);
  }

  .bar {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    align-items: center;
    height: var(--kop);
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    justify-self: start;
    font-size: 1.375rem;
    font-weight: 800;
    letter-spacing: -0.03em;
    text-decoration: none;
  }

  .toggle {
    display: none;
  }

  nav {
    display: flex;
    gap: clamp(1.5rem, 4vw, 3.75rem);
  }

  nav a {
    padding-block: 0.5rem;
    font-size: 1.0625rem;
    font-weight: 600;
    text-decoration: none;
    border-bottom: 2px solid transparent;
    transition: border-color 0.2s;
  }

  nav a:hover,
  nav a[aria-current] {
    border-color: var(--rood);
  }

  .contact {
    display: flex;
    align-items: center;
    justify-self: end;
    gap: 1rem;
  }

  .icon {
    display: none;
    place-items: center;
    width: 2.75rem;
    height: 2.75rem;
  }

  @media (max-width: 64rem) {
    .toggle {
      display: grid;
      place-items: center start;
      justify-self: start;
      width: 2.75rem;
      height: 2.75rem;
      padding: 0;
      border: 0;
      background: none;
      cursor: pointer;
    }

    .logo {
      justify-self: center;
    }

    .contact {
      gap: 0.25rem;
      margin-right: -0.625rem;
    }

    .offer {
      display: none;
    }

    .icon {
      display: grid;
    }

    nav {
      position: absolute;
      inset: 100% 0 auto;
      display: none;
      flex-direction: column;
      gap: 0;
      height: calc(100dvh - var(--kop));
      padding: 2rem var(--rand);
      background: #000;
      overflow-y: auto;
    }

    nav.open {
      display: flex;
    }

    nav a {
      padding-block: 1.25rem;
      border-bottom: 1px solid #333;
      font-size: 1.5rem;
    }

    nav a[aria-current] {
      border-color: var(--rood);
    }
  }
</style>
