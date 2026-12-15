/* Registry of all sections, grouped by exam. A section becomes playable once its
   data file (data/<id>.js) is loaded in index.html. */
window.M201 = window.M201 || { sections: {} };
window.M201.exams = [
  {
    id: 'final',
    title: 'Final Exam · new material',
    note: 'Sections taught after Major 2 · multiple choice',
    groups: [
      {
        chapter: 13,
        title: 'Tangent Planes, Extrema and Lagrange Multipliers',
        sections: [
          { id: '13.7', title: 'Tangent Planes and Normal Lines', count: 15 },
          { id: '13.8', title: 'Extrema of Functions of Two Variables', count: 14 },
          { id: '13.9', title: 'Applications of Extrema', count: 7 },
          { id: '13.10', title: 'Lagrange Multipliers', count: 12 },
        ],
      },
      {
        chapter: 14,
        title: 'Double Integrals',
        sections: [
          { id: '14.1', title: 'Iterated Integrals and Area in the Plane', count: 19 },
          { id: '14.2', title: 'Double Integrals and Volume', count: 18 },
          { id: '14.3', title: 'Change of Variables: Polar Coordinates', count: 17 },
        ],
      },
      {
        chapter: 14,
        label: 'Chapters 14 & 11',
        title: 'Triple Integrals and Other Coordinates',
        sections: [
          { id: '14.6', title: 'Triple Integrals and Applications', count: 17 },
          { id: '11.7', title: 'Cylindrical and Spherical Coordinates', count: 20 },
          { id: '14.7', title: 'Triple Integrals in Other Coordinates', count: 11 },
        ],
      },
    ],
  },
  {
    id: 'major2',
    title: 'Major Exam 2',
    note: 'Sections 11.5 – 13.6 · multiple choice',
    groups: [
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
    ],
  },
];
/* Flat list of every section, in display order. */
window.M201.allSections = window.M201.exams.flatMap((e) => e.groups.flatMap((g) => g.sections));
