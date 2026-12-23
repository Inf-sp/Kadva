<script>
  const files = import.meta.glob("../images/brands/*.svg", { eager: true, import: "default" });

  // ratio = breedte / hoogte van het beeldmerk, scale = optische correctie voor zware of lichte logo's.
  const brands = [
    { id: 1, name: "Caterpillar", ratio: 5.2 },
    { id: 5, name: "Komatsu", ratio: 5.2 },
    { id: 3, name: "John Deere", ratio: 5.2, scale: 1.08 },
    { id: 8, name: "Hitachi", ratio: 4.74, scale: 0.95 },
    { id: 11, name: "Case IH", ratio: 3.52 },
    { id: 12, name: "New Holland", ratio: 8.33, scale: 1.2 },
    { id: 9, name: "Hyundai", ratio: 5.2, scale: 0.95 },
    { id: 6, name: "Doosan", ratio: 2.57, scale: 0.92 },
    { id: 7, name: "JCB", ratio: 2.56, scale: 0.8 },
    { id: 4, name: "XCMG", ratio: 4.45, scale: 0.95 },
    { id: 2, name: "SDLG", ratio: 5.2 },
    { id: 10, name: "Shacman", ratio: 5.2, scale: 1.05 },
    { id: 13, name: "SEM", ratio: 2.88, scale: 0.9 },
  ].map((brand) => ({
    ...brand,
    src: files[`../images/brands/${brand.id}.svg`],
    // Gelijk oppervlak in plaats van gelijke hoogte, zodat elk logo even zwaar oogt.
    width: Math.round(70 * Math.sqrt(brand.ratio) * (brand.scale ?? 1)),
  }));
</script>

<div class="marquee">
  <div class="track">
    {#each [false, true] as copy}
      <ul aria-hidden={copy}>
        {#each brands as { name, src, width, ratio }}
          <li><img {src} alt={copy ? "" : name} {width} height={Math.round(width / ratio)} /></li>
        {/each}
      </ul>
    {/each}
  </div>
</div>

<style>
  .marquee {
    overflow: hidden;
    mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
  }

  .track {
    display: flex;
    width: max-content;
    animation: scroll 45s linear infinite;
  }

  .marquee:hover .track {
    animation-play-state: paused;
  }

  ul {
    display: flex;
    align-items: center;
    padding: 0;
    list-style: none;
  }

  li {
    flex: none;
    padding-inline: clamp(1.25rem, 2.2vw, 2.25rem);
  }

  img {
    max-width: none;
    height: auto;
  }

  @keyframes scroll {
    to {
      transform: translateX(-50%);
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .track,
    ul {
      flex-wrap: wrap;
      justify-content: center;
      width: auto;
      row-gap: 2rem;
    }

    ul[aria-hidden="true"] {
      display: none;
    }
  }
</style>
