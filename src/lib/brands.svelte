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
    width: Math.round(66 * Math.sqrt(brand.ratio) * (brand.scale ?? 1)),
  }));
</script>

<ul>
  {#each brands as { name, src, width, ratio }}
    <li><img {src} alt={name} {width} height={Math.round(width / ratio)} loading="lazy" /></li>
  {/each}
  <li class="more"><a href="/shop">Zoek in alle merken</a></li>
</ul>

<style>
  ul {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    padding: 0;
    list-style: none;
  }

  li {
    display: grid;
    place-items: center;
    height: clamp(5.5rem, 9vw, 8rem);
    padding-inline: 0.75rem;
  }

  img {
    height: auto;
    max-width: 82%;
  }

  .more {
    grid-column: span 2;
    font-weight: 650;
  }

  @media (max-width: 60rem) {
    ul {
      grid-template-columns: repeat(3, 1fr);
    }
  }

  @media (max-width: 36rem) {
    ul {
      grid-template-columns: repeat(2, 1fr);
    }

    .more {
      grid-column: auto;
      text-align: center;
    }
  }
</style>
