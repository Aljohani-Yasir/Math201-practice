/* Registry of all exam sections. A section becomes playable once its data
   file (data/<id>.js) is loaded in index.html. */
window.M201 = window.M201 || { sections: {} };
window.M201.chapters = [
  {
    chapter: 11,
    title: 'Vectors and the Geometry of Space',
    sections: [
      { id: '11.5', title: 'Lines and Planes in Space', count: 31 },
      { id: '11.6', title: 'Surfaces in Space', count: 9 },
    ],
  },
  {
    chapter: 13,
    title: 'Functions of Several Variables',
    sections: [
      { id: '13.1', title: 'Introduction to Functions of Several Variables', count: 15 },
      { id: '13.2', title: 'Limits and Continuity', count: 23 },
      { id: '13.3', title: 'Partial Derivatives', count: 23 },
      { id: '13.4', title: 'Differentials', count: 12 },
      { id: '13.5', title: 'Chain Rules for Functions of Several Variables', count: 12 },
      { id: '13.6', title: 'Directional Derivatives and Gradients', count: 13 },
    ],
  },
];
