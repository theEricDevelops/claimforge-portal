import { defineNavigationMenuItem, NavigationMenuItemType } from 'twenty-sdk/define';
import { 
  CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
  CLAIM_CONTACT_NAV_ITEM_UNIVERSAL_IDENTIFIER
 } from 'src/constants';

export default defineNavigationMenuItem({
  universalIdentifier: CLAIM_CONTACT_NAV_ITEM_UNIVERSAL_IDENTIFIER,
  name: 'claim-contact',
  icon: 'IconList',
  position: 0,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier: CLAIM_CONTACT_OBJECT_UNIVERSAL_IDENTIFIER,
});
