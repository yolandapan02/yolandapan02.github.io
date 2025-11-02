---
layout: single
permalink: /research/
title: "My Research"
author_profile: true
---

# My Research

I am generally interested in how social interactions, whether in person or mediated by technology, engage emotion, perception, and memory to shape impressions, decisions, and the connections that sustain relationships. My work combines experimental and computational methods to investigate these dynamics across diverse social contexts.

<style>
.research-grid {
  display: flex;
  flex-direction: column;
  gap: 2rem;
  margin-top: 1.5rem;
}
.research-card {
  display: flex;
  gap: 1.5rem;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 2px 10px rgba(0,0,0,.05);
  padding: 1.5rem 1.5rem;
}
.research-poster {
  flex: 0 0 190px;
}
.research-poster img,
.research-poster .poster-placeholder {
  width: 100%;
  border-radius: 10px;
  box-shadow: 0 2px 12px rgba(0,0,0,.15);
}
.research-poster .poster-placeholder {
  aspect-ratio: 3 / 4;
  background: #eef3f8;
  border: 1px dashed #c4d0dd;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  font-size: .8rem;
  color: #4d5b6b;
  padding: .5rem;
}
.research-content {
  flex: 1 1 auto;
}
.research-content h2 {
  font-size: 1.1rem;
  margin-bottom: .4rem;
  line-height: 1.5;
}
.research-content .meta {
  font-size: .9rem;
  color: #555;
  margin-bottom: .6rem;
}
.research-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: .6rem;
}
.research-buttons a {
  background: #0066cc;
  color: #fff;
  text-decoration: none;
  padding: .45rem 1rem;
  border-radius: 6px;
  font-size: .85rem;
  font-weight: 500;
  transition: .2s ease;
}
.research-buttons a:hover {
  background: #004f99;
  transform: translateY(-2px);
  box-shadow: 0 2px 6px rgba(0,0,0,.12);
}
@media (max-width: 750px) {
  .research-card { flex-direction: column; }
  .research-poster { max-width: 240px; }
}
</style>

<div class="research-grid">

<div class="research-card">
<div class="research-poster">
  <a href="/files/icdm-poster.pdf">
    <!-- when you export a real thumbnail, replace the div below with an <img> -->
    <div class="poster-placeholder">📄 Poster (click to open)</div>
  </a>
</div>

<div class="research-content">
  <h2><strong>LLM-based scoring of narrative memories reveals that emotional arousal enhances central information at the expense of peripheral information</strong></h2>

  <p class="meta">
    <strong>Pan, X.</strong>, Park, J., &amp; Leong, Y. C. (Accepted). In
    <i>Proceedings of the IEEE International Conference on Data Mining Workshops (ICDMW).</i>
  </p>

  <p>
    This project introduces an LLM-based, scalable framework to score <em>central</em> vs. <em>peripheral</em> recall
    from naturalistic narrative datasets (Sherlock, Paranoia, Filmfest). We show that higher emotional arousal
    selectively improves memory for central information while reducing recall of peripheral details.
  </p>

  <div class="research-buttons">
    <a href="/files/icdm-poster.pdf">📜 Poster (PDF)</a>
    <a href="/files/icdm-llmMemoryScoring.pdf">🧾 Manuscript</a>
    <a href="/files/icdm25-talk.pdf">🎞️ Presentation</a>
    <a href="https://github.com/xpan4869/llm-memory-scoring">💻 Code</a>
  </div>
</div>
</div>

</div>
