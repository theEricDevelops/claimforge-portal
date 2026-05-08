import { definePageLayout, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: '425967b4-7764-408b-ac8e-81bf5db5402c',
  name: 'Default POL Layout',
  type: 'RECORD_PAGE',
  objectUniversalIdentifier: '9e3a6e19-0c8c-4fc7-b8ed-c42acaa68498',
  tabs: [
    {
      universalIdentifier: '0fa47a24-9ee5-4985-9cc2-bd891319036e',
      title: 'Home',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'f63e0c7c-dfcf-468c-ba19-8f0d91431236',
          title: 'Fields',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: '1143d2e6-3248-4d9e-8cc5-c40c2eb4abe6',
          },
        },
      ],
    },
    {
      universalIdentifier: '86d5ac89-4f81-4f84-9c5b-e64d1925eaf8',
      title: 'Timeline',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.CANVAS,
      widgets: [
        {
          universalIdentifier: '154115fc-1c3f-4af7-9401-e377aa9e5c41',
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
