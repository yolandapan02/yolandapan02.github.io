---
layout: archive
permalink: /research/
title: "My Research"
author_profile: false
---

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
    <img src="/files/icdm25-poster.png" alt="ICDM poster preview">
  </a>
</div>

<div class="research-content">
  <h2><strong>LLM-Based Scoring of Narrative Memory Reveals Emotion’s Selective Effects</strong></h2>

  <p class="meta">
    <strong>Pan, X.</strong>, Park, J., &amp; Leong, Y. C. (Accepted). LLM-based scoring of narrative memories reveals that emotional arousal enhances central information at the expense of peripheral information. In <i>Proceedings of the IEEE International Conference on Data Mining Workshops (ICDMW).</i>
  </p>

  <p>
    This project introduces an LLM-based, scalable framework to score <em>central</em> vs. <em>peripheral</em> recall
    from naturalistic narrative datasets (Sherlock and Filmfest). We show that higher emotional arousal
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

<div class="research-card">
  <div class="research-poster">
    <img src="/images/data-processing-thumbnail.png" alt="Data pipeline overview">
  </div>

  <div class="research-content">
    <h2><strong>Working with Data Across Modalities</strong></h2>
    <p class="meta">Physiological, textual, and behavioral data pipelines</p>
    <p>
      My research experience spans multiple forms of human data — from eye-tracking signals and narrative recall to 
      large-scale social media text. Across these projects, I’ve built pipelines that combine psychological insight 
      with computational methods to study emotion, cognition, and communication.
    </p>
    <div class="project-list">
      <div class="project-item">
        <p>
          <strong>Pupil Data Processing:</strong> Preprocessed timestamped eye-tracking data with blink-aware 
          interpolation and filtering to examine how arousal dynamics predict memory fidelity.
        </p>
        <div class="research-buttons left">
          <a href="https://github.com/xpan4869/storyfest-pupil-memory">💻 Code</a>
        </div>
      </div>
      <div class="project-item">
        <p>
          <strong>AI Narratives and Cultural Perception (2025):</strong> Analyzed 640K Reddit posts discussing ChatGPT and DeepSeek using 
          emotion labeling (RoBERTa), topic modeling (BERTopic), and clustering to reveal cross-cultural narratives of AI innovation.
        </p>
        <div class="research-buttons left">
          <a href="https://github.com/xpan4869/western_views_on_LLM_models">💻 Code</a>
        </div>
      </div>
      <div class="project-item">
        <p>
          <strong>Public Sentiment and the United Healthcare CEO Shooting:</strong> Applied machine learning models 
          (TF-IDF + logistic regression) to 20K Reddit posts, finding increased negative sentiment toward health insurance after the incident.
        </p>
        <div class="research-buttons left">
          <a href="https://github.com/xpan4869/UHC_public_opinion_sentiment_analysis">💻 Code</a>
        </div>
      </div>
    </div>
    <p>
      Collectively, these projects reflect my interest in combining computational modeling with psychological theory 
      to understand how emotion and cognition manifest in both physcial and social environments.
    </p>
  </div>
</div>

</div>
