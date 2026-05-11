import { definePageLayout, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: '2e6a628d-3fac-4767-b5d1-60e7c0173d00',
  name: 'Default Claim Contact Layout',
  type: 'RECORD_PAGE',
  objectUniversalIdentifier: '45e3a15e-7792-49c0-b511-adeaa9ecf120',
  tabs: [
    {
      universalIdentifier: '841b318b-5513-47f5-8ad5-64d30c70497e',
      title: 'Home',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'a6643dd2-379d-4ba5-a889-50566e221c54',
          title: 'Fields',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: '5ca2ddf1-15bd-4687-9f73-1767db02d650',
          },
        },
      ],
    },
    {
      universalIdentifier: 'd52d73f2-219a-493a-ae89-0b927eaa79ef',
      title: 'Timeline',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.CANVAS,
      widgets: [
        {
          universalIdentifier: '792c20be-6708-498f-a954-81a4276a7445',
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
