import { definePageLayout, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: '8d7c0a92-1ede-49a1-8582-9a738e6daf00',
  name: 'Default Estimate Layout',
  type: 'RECORD_PAGE',
  objectUniversalIdentifier: 'e84b8087-ff64-4234-a963-663a68e6f356',
  tabs: [
    {
      universalIdentifier: '00acca1a-1f63-4a47-bf0b-3d11e7717837',
      title: 'Home',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'e707e289-ddb0-4081-a807-45c420cdadf0',
          title: 'Fields',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: '64705572-190e-4385-9a28-8f500717c8d1',
          },
        },
      ],
    },
    {
      universalIdentifier: '3761ea4c-56d1-40a4-9aa0-41900befd02c',
      title: 'Timeline',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.CANVAS,
      widgets: [
        {
          universalIdentifier: 'cd33770c-0aab-4279-b431-d11fe0f9d666',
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
