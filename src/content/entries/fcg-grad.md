---
title: Functionally Consistent Gated Gradient Attribution for Language Models
meta: Undergraduate thesis, 2026
advisor: { name: Dr. Nguyen Duc Anh, href: "https://scholar.google.com/citations?user=0WnxVvEAAAAJ&hl=en" }
summary: Attribution methods score how much each word drove a prediction, but gradient-based ones also pick up noise from steps where the prediction never moved. FCG-Grad gives credit only when it does.
bullets:
  - Best Log-Odds in every setting against six baselines on BERT, DistilBERT and RoBERTa.
  - Over 400 times faster than DIG, at a cost comparable to Integrated Gradients.
links:
  - { label: Thesis, href: /files/fcg-grad-thesis.pdf }
  - { label: Code, href: https://github.com/king17pvp/fcg-grad }
demo: attribution
section: thesis
pages: [research]
order: 1
---
