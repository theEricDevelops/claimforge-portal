import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';
import {
  LOR_NAV_ITEM_UNIVERSAL_IDENTIFIER,
  LOR_OBJECT_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineNavigationMenuItem({
  universalIdentifier: LOR_NAV_ITEM_UNIVERSAL_IDENTIFIER,
  name: 'lor',
  icon: 'IconList',
  position: 0,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: LOR_OBJECT_UNIVERSAL_IDENTIFIER,
});
