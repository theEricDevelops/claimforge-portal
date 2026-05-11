import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';
import {
  CLAIM_NAV_ITEM_UNIVERSAL_IDENTIFIER,
  CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineNavigationMenuItem({
  universalIdentifier: CLAIM_NAV_ITEM_UNIVERSAL_IDENTIFIER,
  name: 'claim',
  icon: 'IconList',
  position: 0,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: CLAIM_OBJECT_UNIVERSAL_IDENTIFIER,
});
