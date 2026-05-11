# ClaimForge — Complete Data Model Plan

## Standard Objects (Extended)

---

### People

| Field | Type | Notes |
|-------|------|-------|
| `name` | FULL_NAME *(existing)* | Main display |
| `emails` | EMAILS *(existing)* | |
| `phones` | PHONES *(existing)* | |
| `jobTitle` | TEXT *(existing)* | |
| `company` | RELATION → Companies *(existing)* | |
| `contactType` | SELECT | `Individual`, `Business Contact` |
| `licenseNumber` | TEXT | For contractors/estimators/attorneys |
| `roles` | MULTI_SELECT | `Public Adjuster`, `Carrier Adjuster`, `Carrier Supervisor`, `Estimator`, `Mortgage Contact`, `Contractor`, `Appraiser - Insured`, `Appraiser - Carrier`, `Umpire`, etc. |

**Morph relations:** `NoteTarget`, `TaskTarget`, `Attachment`, `TimelineActivity` *(all built-in)*

---

### Companies

| Field | Type | Notes |
|-------|------|-------|
| `name` | TEXT *(existing)* | Main display |
| `domainName` | DOMAIN *(existing)* | |
| `address` | ADDRESS *(existing)* | |
| `employees` | NUMBER *(existing)* | |
| `companyType` | SELECT | `Insurance Carrier`, `TPA`, `Contractor`, `Law Firm`, `Property Owner`, `Mortgage Company`, `Other` |

**Morph relations:** `NoteTarget`, `TaskTarget`, `Attachment`, `TimelineActivity` *(all built-in)*

---

### Opportunities *(Leads)*

| Field | Type | Notes |
|-------|------|-------|
| `name` | TEXT *(existing)* | Main display |
| `amount` | CURRENCY *(existing)* | |
| `closeDate` | DATE_TIME *(existing)* | |
| `stage` | SELECT *(existing)* | `new`, `screening`, `meeting`, `proposal`, `customer` |
| `company` | RELATION → Companies *(existing)* | |
| `owner` | RELATION → WorkspaceMember *(existing)* | |
| `pointOfContact` | RELATION → People *(existing)* | |
| `leadType` | SELECT | `Public Adjusting`, `Estimate`, `Appraisal`, `Umpire`, `Other` |
| `utmSource` | TEXT | |
| `utmMedium` | TEXT | |
| `utmCampaign` | TEXT | |
| `utmTerm` | TEXT | |
| `utmContent` | TEXT | |

**Morph relations:** `NoteTarget`, `TaskTarget`, `Attachment`, `TimelineActivity` *(all built-in)*

---

### Tasks

| Field | Type | Notes |
|-------|------|-------|
| `title` | TEXT *(existing)* | Main display |
| `bodyV2` | RICH_TEXT_V2 *(existing)* | |
| `dueAt` | DATE_TIME *(existing)* | |
| `status` | SELECT *(existing)* | |
| `assignee` | RELATION → WorkspaceMember *(existing)* | Who the task is assigned to |
| `priority` | SELECT | `Urgent`, `High`, `Normal`, `Low` |
| `assignedBy` | RELATION → WorkspaceMember | Who assigned/reassigned the task |

**Morph relations:** `TaskTarget` *(built-in)*, `Attachment` *(built-in)*

---

### Notes

| Field | Type | Notes |
|-------|------|-------|
| `title` | TEXT *(existing)* | Main display |
| `bodyV2` | RICH_TEXT_V2 *(existing)* | |

**No custom fields needed.** Linked to any object via standard `NoteTarget` morph relation.

---

### Message / Emails

| Field | Type | Notes |
|-------|------|-------|
| *(all existing fields)* | | `direction`, `subject`, `textBody`, `htmlBody`, etc. |
| `claim` | RELATION → Claims | Direct link to associate email with a specific claim |

**Built-in:** `messageParticipants` morph relation links to People/Companies

---

## Custom Objects (New)

---

### Claim

| Field | Type | Notes |
|-------|------|-------|
| `claimNumber` | TEXT, unique | Main display |
| `name` | TEXT | Descriptive name - should follow the format `[Last Name or Company Name] \| [Insurance Carrier Name] \| [Claim Number]` |
| `lossDate` | DATE_TIME | Date of loss |
| `reportedDate` | DATE_TIME | Date claim was reported to insurance carrier |
| `causeOfLoss` | SELECT | `Fire`, `Water`, `Wind/Hail`, `Theft`, `Vandalism`, `Accidental or Sudden Overflow of Steam/Water`, `Auto`, `Other` |
| `claimStatus` | SELECT | `New`, `Investigating`, `Estimating`, `Negotiating`, `Settled`, `Closed`, `Rejected` |
| `propertyAddress` | ADDRESS | Loss location (should match the policy's `propertyAddress`) |
| `description` | RICH_TEXT_V2 | |
| `policy` | RELATION → Policies | One policy → many claims; insured inherited via PolicyInsureds |

**Junction relations:** `ClaimPeople`, `ClaimMortgageCompanies`, `ClaimAdjusters`
**Standard morphs:** `NoteTarget`, `TaskTarget`, `Attachment`, `TimelineActivity`

---

### Policy

| Field | Type | Notes |
|-------|------|-------|
| `policyNumber` | TEXT | Main display |
| `policyType` | SELECT | `Homeowners`, `Commercial Property`, `Business Owners Policy`, `Other` |
| `propertyAddress` | RELATION → Property, one-to-many | Address of the insured property |
| `effectiveDate` | DATE_TIME | |
| `expirationDate` | DATE_TIME | |
| `premium` | CURRENCY | |
| `windHailDeductible` | CURRENCY | |
| `otherPerilsDeductible` | CURRENCY | |
| `allPerilsDeductible` | CURRENCY | |
| `carrier` | RELATION → Companies | Insurance carrier |
| `agentContact` | RELATION → People | Writing agent |
| `claims` | RELATION → Claims, one-to-many | All claims made under this policy |
| `coverages` | RELATION → Coverages, one-to-many | All coverages included in this policy |
| `insureds` | RELATION → People/Companies, many-to-many via `PolicyInsureds` | All insured parties on the policy |

---

### Property

| Field | Type | Notes |
| ------- | ------ | ------- |
| `name` | TEXT | label of `PropertyID` |
| `type` | SELECT | `Residential`, `Commercial`, `Multi-family`, etc. - DEFAULT `Residential` |
| `propertyAddress` | ADDRESS | Default country of `United States` |
| `yearBuilt` | NUMBER | Limit 4 digits |
| `squareFeet` | NUMBER | Limit 7 digits |
| `roofReplaced` | NUMBER | Limit 4 digits |
| `roofType` | TEXT | |
| `constructionType` | TEXT | |
| `policy` | RELATION → Policy, many-to-one | |

---

### Coverage

| Field | Type | Notes |
|-------|------|-------|
| `name` | TEXT | Main display |
| `coverageType` | SELECT | `Property`, `Liability`, `ALE`, `Business Interruption`, `Other` |
| `dollarLimit` | CURRENCY | |
| `timeLimit` | NUMBER | In months |
| `asIncurred` | BOOLEAN | |
| `description` | TEXT | |
| `policy` | RELATION → Policy, many-to-one | |
| `claim` | RELATION → Claim many-to-one | |

---

### Estimate

| Field | Type | Notes |
|-------|------|-------|
| `estimateNumber` | TEXT | Main display |
| `assignedDate` | DATE_TIME | |
| `inProgressDate` | DATE_TIME | |
| `completedDate` | DATE_TIME | |
| `totalAmount` | CURRENCY | |
| `acv` | CURRENCY | Actual Cash Value |
| `rcv` | CURRENCY | Replacement Cost Value |
| `carrierEstimate` | BOOLEAN | |
| `status` | SELECT | `Draft`, `Assigned`, `In Progress`, `Completed`, `Submitted`, `Disputed` |
| `notes` | RICH_TEXT_V2 | |
| `claim` | RELATION → Claims, nullable | Null for standalone estimates |
| `writtenBy` | RELATION → People | Adjuster/estimator who wrote it |

---

### Payments

| Field | Type | Notes |
|-------|------|-------|
| `paymentNumber` | TEXT | Main display |
| `paymentDate` | DATE_TIME | |
| `amount` | CURRENCY | |
| `paymentType` | SELECT | `Advance`, `Partial Settlement`, `Final Settlement`, `Recovery`, `Expense Reimbursement` |
| `payee` | RELATION → People, nullable | Who received the payment |
| `payerCompany` | RELATION → Companies | Typically the carrier |
| `status` | SELECT | `Pending`, `Issued`, `Received`, `Cleared`, `Returned` |
| `method` | SELECT | `Check`, `Wire`, `ACH`, `Other` |
| `referenceNumber` | TEXT | |
| `feeExempt` | BOOLEAN | If exempt from adjuster fee |
| `feeAdjustment` | CURRENCY | Positive/negative adjustment to fee on this specific payment |
| `claim` | RELATION → Claims | |

---

### LOR *(Letter of Representation)*

| Field | Type | Notes |
|-------|------|-------|
| `createdDate` | DATE_TIME | |
| `signedDate` | DATE_TIME, nullable | |
| `releasedDate` | DATE_TIME, nullable | |
| `status` | SELECT | `Draft`, `Sent`, `Signed`, `Released`, `Expired` |
| `feeType` | SELECT | `Percentage`, `Flat Fee`, `Hourly`, `Statutory` |
| `feeAmount` | CURRENCY | |
| `claim` | RELATION → Claims | One LOR → one claim |

---

### POL *(Proof of Loss)*

| Field | Type | Notes |
|-------|------|-------|
| `submittedDate` | DATE_TIME, nullable | |
| `amountClaimed` | CURRENCY | |
| `status` | SELECT | `Draft`, `Approved`, `Received`, `Submitted` |
| `version` | NUMBER | Incrementing version number |
| `notes` | RICH_TEXT_V2 | |
| `claim` | RELATION → Claims | One claim → many POLs |

---

## Junction Objects (Many-to-Many)

---

### PolicyInsureds

| Field | Type | Notes |
|-------|------|-------|
| `policy` | RELATION → Policies | |
| `person` | RELATION → People, nullable | |
| `company` | RELATION → Companies, nullable | |
| `insuredType` | SELECT | `Named Insured`, `Additional Insured`, `Mortgagee`, `Loss Payee` |

---

### ClaimPeople

| Field | Type | Notes |
|-------|------|-------|
| `claim` | RELATION → Claims | |
| `person` | RELATION → People | |
| `role` | SELECT | `Policyholder`, `Claimant`, `Witness`, `Contractor`, `Attorney`, `Adjuster`, `Estimator`, `Other` |
| `notes` | TEXT | |

---

### ClaimMortgageCompanies

| Field | Type | Notes |
|-------|------|-------|
| `claim` | RELATION → Claims | |
| `company` | RELATION → Companies | Must be a Mortgage Company type |
| `contactPerson` | RELATION → People | Specific contact at the mortgage company |
| `notes` | TEXT | |

---

### ClaimAdjusters

| Field | Type | Notes |
|-------|------|-------|
| `claim` | RELATION → Claims | |
| `adjuster` | RELATION → People | Carrier adjuster |
| `assignedDate` | DATE_TIME | |
| `unassignedDate` | DATE_TIME, nullable | |
| `isCurrent` | BOOLEAN | True for the active adjuster |

---

## Built-In (No Custom Work Required)

| Feature | Purpose |
|---------|---------|
| `TimelineActivity` | Auto-tracks all record changes and activity history |
| `NoteTarget` | Morph relation — links Notes to any object (Claims, Policies, Estimates, etc.) |
| `TaskTarget` | Morph relation — links Tasks to any object |
| `Attachment` | Morph relation — all document types (policy PDFs, photos, estimate PDFs, signed LORs, POLs) |

---

## Entity Relationship Summary

```
People ─────< ClaimPeople >──── Claims ────> Policy ────< PolicyInsureds >────┬─── People
     │           │                      │         │                          │
     │           │                      │         │                          └─── Companies
     │           │                      │         │
     │           │                      │         └─── Coverages (many)
     │           │                      │
     │           │                      ├───> LOR
     │           │                      ├───> POL (many)
     │           │                      ├───> Estimates (many)
     │           │                      └───> Payments (many)
     │           │
     │           └───< ClaimMortgageCompanies >──── Companies (Mortgage)
     │                          │
     │                          └─── contactPerson → People
     │
     └───< ClaimAdjusters >──── Claims
           │
           └─── assignedDate, unassignedDate, isCurrent

Companies ────> Policies (as carrier)
     │
     └───> Payments (as payer)

Opportunities (Leads) — standalone, tracks UTM fields and leadType

Tasks ← assignedBy → WorkspaceMember
     ← assignee → WorkspaceMember
     ← linked via TaskTarget → any object

Notes ← linked via NoteTarget → any object

Emails ← claim relation → Claims
       ← participants → People/Companies
```
