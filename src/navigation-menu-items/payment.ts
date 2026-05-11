import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';
import {
  PAYMENT_NAV_ITEM_UNIVERSAL_IDENTIFIER,
  PAYMENT_OBJECT_UNIVERSAL_IDENTIFIER,
} from 'src/constants';

export default defineNavigationMenuItem({
  universalIdentifier: PAYMENT_NAV_ITEM_UNIVERSAL_IDENTIFIER,
  name: 'payment',
  icon: 'IconList',
  position: 0,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: PAYMENT_OBJECT_UNIVERSAL_IDENTIFIER,
});
