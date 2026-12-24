// Scores from Figure 5.1 of the thesis: DistilBERT on SST-2, predicted label "negative".
export const sentence = 'the film’s center will not hold.';
export const words = ['the', 'film', '’', 's', 'center', 'will', 'not', 'hold', '.'];
export const methods = [
  {
    name: 'Integrated Gradients (standard method)',
    scores: [0.2027, 0.2193, 0.2298, 0.2764, 0.346, 1.3775, -0.0897, 0.8482, -0.0294],
    says: '“not” scores slightly against the negative reading, and “will” gets the most credit.',
  },
  {
    name: 'FCG-Grad (my method)',
    scores: [0.25, 0.492, 0.1916, 0.1284, 0.0704, 0.6513, 1.3521, -0.0417, 0.344],
    says: '“not” gets the most credit. It is the word that makes the sentence negative.',
  },
];
