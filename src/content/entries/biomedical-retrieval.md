---
title: Biomedical retrieval with LLM-synthesized training data
meta: NLP course project, team of four, 2025
summary: We had DeepSeek write search queries from medical textbooks, then trained a retriever and reranker on them without any human labels. The pipeline averaged 0.477 nDCG@10 on five benchmarks, ahead of the 4.8B-parameter GTR-XXL (0.398) and below MedCPT (0.510).
role: I did the project planning, data generation and reranker training.
links:
  - { label: Report, href: /files/biomedical-retrieval-report.pdf }
  - { label: Code, href: https://github.com/itsjusthair/biomed-ir-synthesis }
image:
  src: ../../assets/projects/retrieval-pipeline.png
  alt: "Four-stage pipeline: generate queries, train the bi-encoder, train the cross-encoder, then retrieve and rerank"
  caption: Our pipeline, from writing queries to answering a search.
section: projects
pages: [research, engineering]
order: 2
---
