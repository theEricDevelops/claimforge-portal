import { definePageLayout, PageLayoutTabLayoutMode } from 'twenty-sdk/define';
import {
  POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
  POLICY_RECORD_PAGE_FIELDS_VIEW,
} from 'src/constants';
import {
  POLICY_RECORD_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  POLICY_RECORD_PAGE_LAYOUT_HOME_TAB_UNIVERSAL_IDENTIFIER,
  POLICY_RECORD_PAGE_LAYOUT_HOME_FIELDS_WIDGET_UNIVERSAL_IDENTIFIER,
  POLICY_RECORD_PAGE_LAYOUT_TIMELINE_TAB_UNIVERSAL_IDENTIFIER,
  POLICY_RECORD_PAGE_LAYOUT_TIMELINE_WIDGET_UNIVERSAL_IDENTIFIER,
} from 'src/constants/page-layouts';

export default definePageLayout({
  universalIdentifier: POLICY_RECORD_PAGE_LAYOUT_UNIVERSAL_IDENTIFIER,
  name: 'Default Policy Layout',
  type: 'RECORD_PAGE',
  objectUniversalIdentifier: POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
  tabs: [
    {
      universalIdentifier: POLICY_RECORD_PAGE_LAYOUT_HOME_TAB_UNIVERSAL_IDENTIFIER,
      title: 'Home',
      position: 10,
      icon: 'IconHome',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: POLICY_RECORD_PAGE_LAYOUT_HOME_FIELDS_WIDGET_UNIVERSAL_IDENTIFIER,
          title: 'Fields',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
            viewUniversalIdentifier: POLICY_RECORD_PAGE_FIELDS_VIEW,
          },
        },
      ],
    },
    {
      universalIdentifier: POLICY_RECORD_PAGE_LAYOUT_TIMELINE_TAB_UNIVERSAL_IDENTIFIER,
      title: 'Timeline',
      position: 20,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.CANVAS,
      widgets: [
        {
          universalIdentifier: POLICY_RECORD_PAGE_LAYOUT_TIMELINE_WIDGET_UNIVERSAL_IDENTIFIER,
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
