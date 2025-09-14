---
layout: gallery
permalink: /life/paints/
title: "Pantings"
author_profile: true
---
# Pantings

<style>
  .gallery-grid{
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr)); /* 4 per row */
    gap: 20px;
    align-items: start;
  }

  /* Responsive fallbacks */
  @media (max-width: 1200px){
    .gallery-grid{ grid-template-columns: repeat(3, minmax(0, 1fr)); }
  }
  @media (max-width: 900px){
    .gallery-grid{ grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }
  @media (max-width: 560px){
    .gallery-grid{ grid-template-columns: 1fr; }
  }

  .photo-item{
    background:#fff;
    border-radius:12px;
    padding:12px;
    box-shadow:0 2px 8px rgba(0,0,0,.06);
  }
  .photo-item a{ display:block; }

  /* Big, uniform thumbnails */
  .photo-thumbnail{
    width:100%;
    aspect-ratio: 1 / 1;     /* perfect square */
    object-fit: cover;        /* crop nicely */
    border-radius:8px;
    display:block;
  }

  .photo-item p{
    margin:8px 0 0;
    text-align:center;
    font-style:italic;
  }
</style>

<div class="gallery-grid">
  <div class="photo-item">
    <a href="/images/paints/mountain.png">
      <img src="/images/paints/mountain.png" alt="Mountain 1." class="photo-thumbnail">
    </a>
    <p><i>Mountain 1</i></p>
  </div>

  <div class="photo-item">
    <a href="/images/paints/Orange.png">
      <img src="/images/paints/Orange.png" alt="Orange." class="photo-thumbnail">
    </a>
    <p><i>Orange</i></p>
  </div>

  <div class="photo-item">
    <a href="/images/paints/Peony.png">
      <img src="/images/paints/Peony.png" alt="Peony." class="photo-thumbnail">
    </a>
    <p><i>Peony</i></p>
  </div>

  <div class="photo-item">
    <a href="/images/paints/Connan.png">
      <img src="/images/paints/Connan.png" alt="Gosho Aoyama 黒鉄の魚影." class="photo-thumbnail">
    </a>
    <p><i>Gosho Aoyama 黒鉄の 魚影</i></p>
  </div>

  <div class="photo-item">
    <a href="/images/paints/walkway.png">
      <img src="/images/paints/walkway.png" alt="Cyberpunk Walkway." class="photo-thumbnail">
    </a>
    <p><i>Cyberpunk Walkway</i></p>
  </div>

  <div class="photo-item">
    <a href="/images/paints/Patrick.png">
      <img src="/images/paints/Patrick.png" alt="Patrick." class="photo-thumbnail">
    </a>
    <p><i>Patrick</i></p>
  </div>

  <div class="photo-item">
    <a href="/images/paints/Heartstopper.png">
      <img src="/images/paints/Heartstopper.png" alt="Heartstopper." class="photo-thumbnail">
    </a>
    <p><i>Heartstopper</i></p>
  </div>

  <div class="photo-item">
    <a href="/images/paints/Coffee.png">
      <img src="/images/paints/Coffee.png" alt="Coffee." class="photo-thumbnail">
    </a>
    <p><i>Coffee</i></p>
  </div>

  <div class="photo-item">
    <a href="/images/paints/mountain_2.png">
      <img src="/images/paints/mountain_2.png" alt="Mountain 2." class="photo-thumbnail">
    </a>
    <p><i>Mountain 2</i></p>
  </div>

  <div class="photo-item">
    <a href="/images/paints/lotus.png">
      <img src="/images/paints/lotus.png" alt="Lotus." class="photo-thumbnail">
    </a>
    <p><i>Lotus</i></p>
  </div>

  <div class="photo-item">
    <a href="/images/paints/Dolphin.png">
      <img src="/images/paints/Dolphin.png" alt="Dolphin." class="photo-thumbnail">
    </a>
    <p><i>Dolphin</i></p>
  </div>

  <div class="photo-item">
    <a href="/images/paints/Bulbman.png">
      <img src="/images/paints/Bulbman.png" alt="Bulbman." class="photo-thumbnail">
    </a>
    <p><i>Bulbman</i></p>
  </div>
</div>
