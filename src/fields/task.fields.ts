import { defineField, FieldType, RelationType, OnDeleteAction } from 'twenty-sdk/define';
import { STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS } from 'twenty-sdk/define';
import { TASK_PRIORITY_FIELD_UNIVERSAL_IDENTIFIER, TASK_ASSIGNED_BY_FIELD_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';

export const tasksPriorityField = defineField({
  universalIdentifier: TASK_PRIORITY_FIELD_UNIVERSAL_IDENTIFIER,
  name: 'priority',
  type: FieldType.SELECT,
  label: 'Priority',
  icon: 'IconAlertCircle',
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.task.universalIdentifier,
  options: [
    { value: 'URGENT', label: 'Urgent', position: 0, color: 'red' },
    { value: 'HIGH', label: 'High', position: 1, color: 'orange' },
    { value: 'NORMAL', label: 'Normal', position: 2, color: 'blue' },
    { value: 'LOW', label: 'Low', position: 3, color: 'gray' },
  ],
});

export const tasksAssignedByField = defineField({
  universalIdentifier: TASK_ASSIGNED_BY_FIELD_UNIVERSAL_IDENTIFIER,
  name: 'assignedBy',
  type: FieldType.RELATION,
  label: 'Assigned By',
  icon: 'IconUser',
  objectUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.task.universalIdentifier,
  relationTargetObjectMetadataUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier: STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.workspaceMember.fields.id.universalIdentifier,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'assignedById',
  },
});

export default tasksPriorityField;
