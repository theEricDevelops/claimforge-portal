import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';
import {
  POLICY_NAV_ITEM_UNIVERSAL_IDENTIFIER,
  POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineNavigationMenuItem({
  universalIdentifier: POLICY_NAV_ITEM_UNIVERSAL_IDENTIFIER,
  name: 'policy',
  icon: 'IconList',
  position: 0,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: POLICY_OBJECT_UNIVERSAL_IDENTIFIER,
});
