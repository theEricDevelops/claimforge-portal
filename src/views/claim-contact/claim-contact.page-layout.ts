import { definePageLayout, PageLayoutTabLayoutMode } from 'twenty-sdk/define';
import {
  CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
  CLAIM_CONTACT_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  CLAIM_CONTACT_HOME_TAB_UNIVERSAL_IDENTIFIER,
  CLAIM_CONTACT_FIELDS_WIDGET_UNIVERSAL_IDENTIFIER,
  CLAIM_CONTACT_TIMELINE_TAB_UNIVERSAL_IDENTIFIER,
  CLAIM_CONTACT_TIMELINE_WIDGET_UNIVERSAL_IDENTIFIER,
  CLAIM_CONTACT_RECORD_PAGE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
} from 'src/constants';


export default definePageLayout({
  universalIdentifier: CLAIM_CONTACT_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  name: 'Default Claim Contact Layout',
  type: 'RECORD_PAGE',
  objectUniversalIdentifier: CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: CLAIM_CONTACT_HOME_TAB_UNIVERSAL_IDENTIFIER,
      title: 'Home',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: CLAIM_CONTACT_FIELDS_WIDGET_UNIVERSAL_IDENTIFIER,
          title: 'Fields',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: CLAIM_CONTACT_RECORD_PAGE_FIELDS_VIEW_UNIVERSAL_IDENTIFIER,
          },
        },
      ],
    },
    {
      universalIdentifier: CLAIM_CONTACT_TIMELINE_TAB_UNIVERSAL_IDENTIFIER,
      title: 'Timeline',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.CANVAS,
      widgets: [
        {
          universalIdentifier: CLAIM_CONTACT_TIMELINE_WIDGET_UNIVERSAL_IDENTIFIER,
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
