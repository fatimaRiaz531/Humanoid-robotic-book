import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/Humanoid-robotic-book/docs',
    component: ComponentCreator('/Humanoid-robotic-book/docs', '73d'),
    routes: [
      {
        path: '/Humanoid-robotic-book/docs',
        component: ComponentCreator('/Humanoid-robotic-book/docs', '6fe'),
        routes: [
          {
            path: '/Humanoid-robotic-book/docs',
            component: ComponentCreator('/Humanoid-robotic-book/docs', 'bb8'),
            routes: [
              {
                path: '/Humanoid-robotic-book/docs/chapter-01-intro-ai',
                component: ComponentCreator('/Humanoid-robotic-book/docs/chapter-01-intro-ai', '803'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-robotic-book/docs/chapter-02-neural-nets',
                component: ComponentCreator('/Humanoid-robotic-book/docs/chapter-02-neural-nets', 'f91'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-robotic-book/docs/chapter-03-transformers',
                component: ComponentCreator('/Humanoid-robotic-book/docs/chapter-03-transformers', 'd28'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-robotic-book/docs/chapter-04-finetuning',
                component: ComponentCreator('/Humanoid-robotic-book/docs/chapter-04-finetuning', '52e'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-robotic-book/docs/chapter-05-prompts',
                component: ComponentCreator('/Humanoid-robotic-book/docs/chapter-05-prompts', '3e1'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-robotic-book/docs/chapter-06-frameworks',
                component: ComponentCreator('/Humanoid-robotic-book/docs/chapter-06-frameworks', '30d'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-robotic-book/docs/chapter-07-ethics',
                component: ComponentCreator('/Humanoid-robotic-book/docs/chapter-07-ethics', '348'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-robotic-book/docs/chapter-08-production',
                component: ComponentCreator('/Humanoid-robotic-book/docs/chapter-08-production', '6dc'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-robotic-book/docs/intro',
                component: ComponentCreator('/Humanoid-robotic-book/docs/intro', 'a6a'),
                exact: true,
                sidebar: "tutorialSidebar"
              },
              {
                path: '/Humanoid-robotic-book/docs/references',
                component: ComponentCreator('/Humanoid-robotic-book/docs/references', '2c0'),
                exact: true,
                sidebar: "tutorialSidebar"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
