// sidebar.js
module.exports = {
  tutorialSidebar: [
    'intro',
    {
      label: 'Core Concepts',
      items: [
        'chapter-01-intro-ai',
        'chapter-02-neural-nets',
        'chapter-03-transformers',
      ],
    },
    {
      label: 'Practical Applications',
      items: [
        'chapter-04-finetuning',
        'chapter-05-prompts',
        'chapter-06-frameworks',
      ],
    },
    {
      label: 'Advanced Topics',
      items: ['chapter-07-ethics', 'chapter-08-production'],
    },
    'references',
  ],
};
