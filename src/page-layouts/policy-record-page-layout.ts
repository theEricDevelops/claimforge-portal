import { definePageLayout, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: 'c0dd6327-92bc-4041-b49a-2f0417bcaab2',
  name: 'Default Policy Layout',
  type: 'RECORD_PAGE',
  objectUniversalIdentifier: 'fee66fdc-7c77-4318-a0ba-be08109677c3',
  tabs: [
    {
      universalIdentifier: '9f66fa3b-b6f1-47fa-89e0-e4eb2af94c8f',
      title: 'Home',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'ef5f1d57-af6c-43c0-8397-9fcb4c16a54f',
          title: 'Fields',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: 'd8ae5c10-17f9-409f-983d-c2487feb0850',
          },
        },
      ],
    },
    {
      universalIdentifier: '79e8dc92-b6d2-4c20-96c7-3f9c54f5f639',
      title: 'Timeline',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.CANVAS,
      widgets: [
        {
          universalIdentifier: '647d8906-44fb-4367-b572-6749d0393f18',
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
