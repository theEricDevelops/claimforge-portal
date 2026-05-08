import { definePageLayout, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: 'c801ed86-7509-4b41-b523-de6bab730943',
  name: 'Default Payment Layout',
  type: 'RECORD_PAGE',
  objectUniversalIdentifier: 'd7f3da43-3cae-43e0-aeab-c55a1dfd56f1',
  tabs: [
    {
      universalIdentifier: '0bf3f0fe-79a3-46a4-999c-87df01c98269',
      title: 'Home',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '8f76e525-21a7-44ec-858d-131e1869772d',
          title: 'Fields',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: '6c065981-825f-414b-9a04-a0c6818cc238',
          },
        },
      ],
    },
    {
      universalIdentifier: '025c6a16-f81d-4cdb-8232-54ef6aa96e39',
      title: 'Timeline',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.CANVAS,
      widgets: [
        {
          universalIdentifier: '68e76848-35c1-4384-a862-1eadebd51bb9',
          title: 'Timeline',
          type: 'TIMELINE',
          configuration: {
            configurationType: 'TIMELINE',
          },
        },
      ],
    },
  ],
});
