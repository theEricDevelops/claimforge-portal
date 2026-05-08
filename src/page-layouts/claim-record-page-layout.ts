import { definePageLayout, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: '1799ab7f-b3d4-4615-9d7b-eda995c1dd3d',
  name: 'Default Claim Layout',
  type: 'RECORD_PAGE',
  objectUniversalIdentifier: 'fd4aacf6-b812-42b3-8ec3-4f0813e626e1',
  tabs: [
    {
      universalIdentifier: '43452510-b682-4ede-b9b9-22a41e102122',
      title: 'Home',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '52938734-c2ab-471f-871c-2018da28ea84',
          title: 'Fields',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: '66c1e43b-27e2-4f84-bf00-a9096fe6e1de',
          },
        },
      ],
    },
    {
      universalIdentifier: '5f7716ed-d150-4005-b679-24581535ec46',
      title: 'Timeline',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.CANVAS,
      widgets: [
        {
          universalIdentifier: 'f87966bf-08ac-466f-9596-c4c623739548',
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
