---
title: Tone errors in compressed Vietnamese speech recognition
meta: Personal research project, 2026, preliminary results
summary: When a Vietnamese speech model is compressed, do tone errors grow faster than consonant and vowel errors? I compressed three sizes of PhoWhisper to 8 and 4 bits and sorted their mistakes on 1,839 recordings from 63 provinces by which part of the syllable was wrong.
bullets:
  - At 8 bits, word error rate changed by at most 0.2 points. At 4 bits, it rose from 24.9% to 34.3% for the smallest model, but only from 15.4% to 16.1% for the largest.
  - At 4 bits, tone errors grew 1.04 times as fast as consonant and vowel errors (95% interval 1.00 to 1.08), so I can't yet say that compression hurts tones more.
  - These numbers come from the validation split. The next step is to repeat them on the test split.
links:
  - { label: Report, href: /files/tone-compression-report.pdf }
  - { label: Code, href: https://github.com/itsjusthair/vi-tone-asr-compression/tree/develop }
image:
  src: ../../assets/projects/tone-compression.png
  alt: "Two charts. Top: errors barely change at 8 bits; at 4 bits, tone errors rise by 23%, 20% and 15% for the tiny, base and small models, and onset or rime errors by 21%, 15% and 8%. Bottom: relative tone growth averages 0.99 at 8 bits and 1.04 at 4 bits, and every 95% interval includes 1."
  caption: "Top: growth in errors since 16-bit, where only the tone is wrong, or only the onset (first consonant) or rime (vowel and ending). Bottom: growth of tone errors divided by growth of onset and rime errors, with 95% intervals. The dashed line means equal growth."
section: projects
pages: [research]
order: 1
---
