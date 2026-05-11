import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';
import {
  ESTIMATE_NAV_ITEM_UNIVERSAL_IDENTIFIER,
  ESTIMATE_OBJECT_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineNavigationMenuItem({
  universalIdentifier: ESTIMATE_NAV_ITEM_UNIVERSAL_IDENTIFIER,
  name: 'estimate',
  icon: 'IconList',
  position: 0,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: ESTIMATE_OBJECT_UNIVERSAL_IDENTIFIER,
});
