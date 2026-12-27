---
title: Functionally Consistent Gated Gradient Attribution for Language Models
meta: Undergraduate thesis, 2026
advisor: { name: Dr. Nguyen Duc Anh, href: "https://scholar.google.com/citations?user=0WnxVvEAAAAJ&hl=en" }
summary: Attribution methods score how much each word drove a prediction, but gradient-based ones also pick up noise from steps where the prediction never moved. FCG-Grad gives credit only when it does.
bullets:
  - Best faithfulness score (Log-Odds) in every setting against six baselines, on average 39% better than the strongest one on sentiment tasks.
  - Over 400 times faster than Discretized Integrated Gradients, at a cost comparable to standard Integrated Gradients.
links:
  - { label: Read the thesis (PDF), href: /files/fcg-grad-thesis.pdf }
  - { label: Code, href: https://github.com/itsjusthair/fcg-grad }
demo: attribution
section: thesis
pages: [research]
order: 1
---
