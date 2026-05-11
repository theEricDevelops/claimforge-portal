import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';
import {
  POL_NAV_ITEM_UNIVERSAL_IDENTIFIER,
  POL_OBJECT_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineNavigationMenuItem({
  universalIdentifier: POL_NAV_ITEM_UNIVERSAL_IDENTIFIER,
  name: 'pol',
  icon: 'IconList',
  position: 0,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: POL_OBJECT_UNIVERSAL_IDENTIFIER,
});
