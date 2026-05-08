import { definePageLayout, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: 'fb8012ac-6726-4ad8-ace9-2c8a04286ff2',
  name: 'Default LOR Layout',
  type: 'RECORD_PAGE',
  objectUniversalIdentifier: 'ff25824b-f665-4bfd-8d29-1f24f632da72',
  tabs: [
    {
      universalIdentifier: '9af6350d-30a8-401b-98a0-7c8de85dc110',
      title: 'Home',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'c2aeb072-4fbb-4d34-a0d8-cd66110da5ba',
          title: 'Fields',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: 'f89c35b2-3575-4573-8db9-f016ed1b9b7a',
          },
        },
      ],
    },
    {
      universalIdentifier: 'd5fe9d2f-c2e6-4cd0-a971-870d6d860ee2',
      title: 'Timeline',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.CANVAS,
      widgets: [
        {
          universalIdentifier: 'aedbf61e-f0b5-4e6b-bb72-36ae82a1332c',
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
