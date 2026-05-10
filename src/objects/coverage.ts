import { defineObject, FieldType } from "twenty-sdk/define"
import { 
    COVERAGE_OBJECT_UNIVERSAL_IDENTIFIER,
    COVERAGE_ID_FIELD_UNIVERSAL_IDENTIFIER,
    COVERAGE_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
    COVERAGE_OTHER_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
    COVERAGE_DOLLAR_LIMIT_FIELD_UNIVERSAL_IDENTIFIER,
    COVERAGE_TIME_LIMIT_FIELD_UNIVERSAL_IDENTIFIER,
    COVERAGE_AS_INCURRED_FIELD_UNIVERSAL_IDENTIFIER,
    COVERAGE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
} from "src/constants"
import { randomUUID } from "crypto"

export default defineObject({
    universalIdentifier: COVERAGE_OBJECT_UNIVERSAL_IDENTIFIER,
    nameSingular: "coverage",
    namePlural: "coverages",
    labelSingular: "Coverage",
    labelPlural: "Coverages",
    icon: "IconBox",
    labelIdentifierFieldMetadataUniversalIdentifier: COVERAGE_ID_FIELD_UNIVERSAL_IDENTIFIER,
    fields: [
        {
            universalIdentifier: COVERAGE_ID_FIELD_UNIVERSAL_IDENTIFIER,
            name: "name",
            label: "Coverage ID",
            type: FieldType.TEXT,
            isNullable: false,
            defaultValue: randomUUID()
        },
        {
            universalIdentifier: COVERAGE_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
            name: "coverageType",
            label: "Coverage Type",
            type: FieldType.SELECT,
            isNullable: false,
            options: [
                { label: "Coverage A - Dwelling", value: "COVERAGE_A", position: 0, color: "blue" },
                { label: "Coverage B - Other Structures", value: "COVERAGE_B", position: 1, color: "green" },
                { label: "Coverage C - Personal Property", value: "COVERAGE_C", position: 2, color: "yellow" },
                { label: "Coverage D - Loss of Use", value: "COVERAGE_D", position: 3, color: "orange" },
                { label: "Business Interruption", value: "BUSINESS_INTEERRUPTION", position: 4, color: "purple" },
                { label: "Other", value: "OTHER", position: 5, color: "gray" },
            ]
        },
        {
            universalIdentifier: COVERAGE_OTHER_TYPE_FIELD_UNIVERSAL_IDENTIFIER,
            name: "coverageOtherType",
            label: "Other Coverage Type",
            type: FieldType.TEXT,
            isNullable: true,
        },
        {
            universalIdentifier: COVERAGE_DOLLAR_LIMIT_FIELD_UNIVERSAL_IDENTIFIER,
            name: "dollarLimit",
            label: "Dollar Limit",
            type: FieldType.CURRENCY,
            isNullable: true,
        },
        {
            universalIdentifier: COVERAGE_TIME_LIMIT_FIELD_UNIVERSAL_IDENTIFIER,
            name: "timeLimit",
            label: "Time Limit (months)",
            type: FieldType.NUMBER,
            isNullable: true,
        },
        {
            universalIdentifier: COVERAGE_AS_INCURRED_FIELD_UNIVERSAL_IDENTIFIER,
            name: "asIncurred",
            label: "As Incurred",
            type: FieldType.BOOLEAN,
            isNullable: true,
        },
        {
            universalIdentifier: COVERAGE_DESCRIPTION_FIELD_UNIVERSAL_IDENTIFIER,
            name: "description",
            label: "Description",
            type: FieldType.TEXT,
            isNullable: true,
        }
    ],
})