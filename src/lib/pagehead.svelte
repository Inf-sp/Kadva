<script>
  export let title;
  export let image = null;
</script>

<div class="head on-dark" class:with-image={image}>
  {#if image}
    <img src={image} alt="" width="1600" height="900" />
  {/if}
  <div class="wrap">
    <h1>{title}</h1>
    <slot />
  </div>
</div>

<style>
  .head {
    position: relative;
    display: grid;
    align-items: end;
    padding-block: calc(var(--kop) + 3rem) clamp(2rem, 4vw, 3.5rem);
    background: #000;
    color: #fff;
    overflow: hidden;
  }

  .with-image {
    min-height: clamp(24rem, 56vh, 36rem);
  }

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .with-image::after {
    content: "";
    position: absolute;
    inset: 0;
    background: linear-gradient(to top, rgb(0 0 0 / 0.88), rgb(0 0 0 / 0.25) 75%, rgb(0 0 0 / 0.5));
  }

  .wrap {
    position: relative;
    z-index: 1;
    display: grid;
    justify-items: start;
    gap: 1.25rem;
  }

  h1 {
    font-size: clamp(2.5rem, 8vw, 7rem);
    line-height: 0.98;
  }

  .wrap :global(p) {
    max-width: 56ch;
    font-size: 1.125rem;
  }
</style>
