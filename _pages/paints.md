---
layout: archive
permalink: /paints/
title: "🎨 Paintings"
author_profile: false
---

<!-- # 🎨 Paintings & Sketches -->
<style>
    /* navigation panel */
  .y-top-nav {
    display: flex;
    gap: 1.5rem;
    align-items: center;
    padding: 0.75rem 0;
    border-bottom: 1px solid #eee;
    margin-bottom: 1.25rem;
    background: #fff;
  }
  .y-top-nav a {
    text-decoration: none;
    color: #444;
    font-weight: 400;
  }
  .y-top-nav .brand {
    font-weight: 700;
  }
  .y-top-nav a.active {
    position: relative;
    font-weight: 500;
  }
  .y-top-nav a.active::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: -0.6rem;
    width: 100%;
    height: 3px;
    background: #ddd;
  }

  /* Scope so theme can't fight it */
  .y-gallery .gallery-grid{
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 20px !important;
    align-items: start;
  }
  .y-gallery .gallery-grid > *{ min-width: 0; }

  .y-gallery .photo-item{
    background:#fff;
    border-radius:12px;
    box-shadow:0 2px 8px rgba(0,0,0,.08);
    text-align:center;
    padding-bottom:8px;
    overflow: hidden;
  }

  /* square tile */
  .y-gallery .photo-frame{
    width:100%;
    aspect-ratio: 1 / 1;
    overflow:hidden;
    border-radius:8px;
    position:relative;
    background:#000;
  }

  /* default: square crop */
  .y-gallery .photo-thumbnail{
    width:100%;
    height:100%;
    object-fit: cover;
    transition: transform .25s ease, object-fit .25s ease;
    border-radius:8px;
    display:block;
  }

  /* hover: show original proportions, slightly bigger */
  .y-gallery .photo-item:hover .photo-thumbnail{
    object-fit: contain;
    transform: scale(1.05);
  }

  .y-gallery .photo-item p{
    margin:8px 0 0;
    font-style:italic;
    font-size:.95em;
  }
</style>

{% include base_path %}

<section class="y-gallery">
  <div class="gallery-grid">

    <div class="photo-item">
      <div class="photo-frame">
        <a href="/images/paints/mountain.png">
          <img src="/images/paints/mountain.png" alt="Mountain 1" class="photo-thumbnail">
        </a>
      </div>
      <p><i>Mountain 1</i></p>
    </div>

    <div class="photo-item">
      <div class="photo-frame">
        <a href="/images/paints/Orange.png">
          <img src="/images/paints/Orange.png" alt="Orange" class="photo-thumbnail">
        </a>
      </div>
      <p><i>Orange</i></p>
    </div>

    <div class="photo-item">
      <div class="photo-frame">
        <a href="/images/paints/Peony.png">
          <img src="/images/paints/Peony.png" alt="Peony" class="photo-thumbnail">
        </a>
      </div>
      <p><i>Peony</i></p>
    </div>

    <div class="photo-item">
      <div class="photo-frame">
        <a href="/images/paints/Connan.png">
          <img src="/images/paints/Connan.png" alt="Gosho Aoyama 黒鉄の魚影" class="photo-thumbnail">
        </a>
      </div>
      <p><i>Gosho Aoyama 黒鉄の 魚影</i></p>
    </div>

    <div class="photo-item">
      <div class="photo-frame">
        <a href="/images/paints/walkway.png">
          <img src="/images/paints/walkway.png" alt="Cyberpunk Walkway" class="photo-thumbnail">
        </a>
      </div>
      <p><i>Cyberpunk Walkway</i></p>
    </div>

    <div class="photo-item">
      <div class="photo-frame">
        <a href="/images/paints/Patrick.png">
          <img src="/images/paints/Patrick.png" alt="Patrick" class="photo-thumbnail">
        </a>
      </div>
      <p><i>Patrick</i></p>
    </div>

    <div class="photo-item">
      <div class="photo-frame">
        <a href="/images/paints/Heartstopper.png">
          <img src="/images/paints/Heartstopper.png" alt="Heartstopper" class="photo-thumbnail">
        </a>
      </div>
      <p><i>Heartstopper</i></p>
    </div>

    <div class="photo-item">
      <div class="photo-frame">
        <a href="/images/paints/Coffee.png">
          <img src="/images/paints/Coffee.png" alt="Coffee" class="photo-thumbnail">
        </a>
      </div>
      <p><i>Coffee</i></p>
    </div>

    <div class="photo-item">
      <div class="photo-frame">
        <a href="/images/paints/mountain_2.png">
          <img src="/images/paints/mountain_2.png" alt="Mountain 2" class="photo-thumbnail">
        </a>
      </div>
      <p><i>Mountain 2</i></p>
    </div>

    <div class="photo-item">
      <div class="photo-frame">
        <a href="/images/paints/lotus.png">
          <img src="/images/paints/lotus.png" alt="Lotus" class="photo-thumbnail">
        </a>
      </div>
      <p><i>Lotus</i></p>
    </div>

    <div class="photo-item">
      <div class="photo-frame">
        <a href="/images/paints/Dolphin.png">
          <img src="/images/paints/Dolphin.png" alt="Dolphin" class="photo-thumbnail">
        </a>
      </div>
      <p><i>Dolphin</i></p>
    </div>

    <div class="photo-item">
      <div class="photo-frame">
        <a href="/images/paints/Bulbman.png">
          <img src="/images/paints/Bulbman.png" alt="Bulbman" class="photo-thumbnail">
        </a>
      </div>
      <p><i>Bulbman</i></p>
    </div>

  </div>
</section>