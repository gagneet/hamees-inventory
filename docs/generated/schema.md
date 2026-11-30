<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Data schema

The ER diagram shows only columns declared in scanned `CREATE TABLE`/`ALTER TABLE` DDL or a PostgreSQL Prisma schema, and relationships declared as foreign keys; MongoDB fields are not inferred. SQL files apply in path order, with `DROP TABLE`, `DROP COLUMN`, `RENAME` and `SET`/`DROP NOT NULL` applied; a dropped constraint is not, and `public.t` and `t` are separate tables.

```mermaid
erDiagram
  e0["AccessoryInventory"] {
    text id PK
    text sku
    text name
    text type
    text color
    int currentStock
    int reserved
    int minimumStockUnits
    double_precision pricePerUnit
    text supplier
    text supplierId FK
    boolean active
    timestamp_3 createdAt
    timestamp_3 updatedAt
    text colorCode
    text threadWeight
    text buttonSize
    int holePunchSize
    text material
    text finish
    text recommendedFor
    text styleCategory
    text productImage
    text closeUpImage
    int reorderQuantity
  }
  e1["AccessoryStockMovement"] {
    text id PK
    text accessoryInventoryId FK
    text orderId FK
    text userId FK
    stockmovementtype type
    int quantityUnits
    int balanceAfterUnits
    text notes
    timestamp_3 createdAt
  }
  e2["Alert"] {
    text id PK
    alerttype type
    alertseverity severity
    text title
    text message
    text relatedId
    text relatedType
    boolean isRead
    boolean isDismissed
    timestamp_3 dismissedUntil
    timestamp_3 createdAt
    timestamp_3 updatedAt
  }
  e3["AuditLog"] {
    text id PK
    text userId FK
    text action
    text entityType
    text entityId
    jsonb details
    timestamp_3 createdAt
  }
  e4["BusinessSettings"] {
    text id PK
    text businessName
    text gstin
    text state
    text address
    text city
    text pincode
    text phone
    text email
    double_precision fabricGstRate
    double_precision garmentGstRate
    int fyStartMonth
    text invoicePrefix
    int invoiceCounter
    timestamp_3 createdAt
    timestamp_3 updatedAt
    boolean autoReorderEnabled
    double_precision exchangeRate
    timestamp_3 exchangeRateUpdatedAt
    text phoneRegion
    text secondaryCurrencyCode
    boolean showSecondaryOnInvoice
  }
  e5["ClothInventory"] {
    text id PK
    text sku
    text name
    text brand
    text color
    text colorHex
    text pattern
    text quality
    text type
    double_precision pricePerMeter
    double_precision currentStock
    double_precision totalPurchased
    double_precision reserved
    double_precision minimumStockMeters
    text supplier
    text supplierId FK
    text location
    text notes
    boolean active
    timestamp_3 createdAt
    timestamp_3 updatedAt
    text fabricComposition
    double_precision gsm
    int threadCount
    text weaveType
    double_precision fabricWidth
    double_precision shrinkagePercent
    text colorFastness
    text seasonSuitability
    text occasionType
    text careInstructions
    text swatchImage
    text textureImage
    double_precision reorderQuantity
  }
  e6["Customer"] {
    text id PK
    text name
    text email
    text phone
    text address
    text city
    text state
    text pincode
    text notes
    boolean active
    timestamp_3 createdAt
    timestamp_3 updatedAt
    text gstin
    text customerType
  }
  e7["CustomerEnquiry"] {
    text id PK
    timestamp_3 createdAt
    timestamp_3 updatedAt
    text name
    text phone
    text email
    text city
    text garmentType
    text fabricNotes
    int quantity
    timestamp_3 preferredDate
    text notes
    enquirystatus status
    text staffNotes
    text customerId FK
    text orderId FK
    text handledById FK
    text sourceIpHash
    text userAgent
    enquirykind kind
  }
  e8["DesignUpload"] {
    text id PK
    text orderItemId FK
    text fileName
    text fileType
    text filePath
    int fileSize
    designfilecategory category
    text description
    text uploadedBy FK
    timestamp_3 uploadedAt
  }
  e9["Expense"] {
    text id PK
    expensecategory category
    text description
    double_precision amount
    double_precision gstAmount
    double_precision gstRate
    double_precision totalAmount
    timestamp_3 expenseDate
    text vendorName
    text vendorGstin
    text invoiceNumber
    paymentmode paymentMode
    text paidBy FK
    double_precision tdsAmount
    double_precision tdsRate
    boolean isRecurring
    text recurringPeriod
    text notes
    jsonb attachments
    boolean active
    timestamp_3 createdAt
    timestamp_3 updatedAt
  }
  e10["GarmentAccessory"] {
    text id PK
    text garmentPatternId FK
    text accessoryId FK
    int quantityPerGarment
  }
  e11["GarmentPattern"] {
    text id PK
    text name
    text description
    double_precision baseMeters
    double_precision slimAdjustment
    double_precision regularAdjustment
    double_precision largeAdjustment
    double_precision xlAdjustment
    double_precision basicStitchingCharge
    double_precision premiumStitchingCharge
    double_precision luxuryStitchingCharge
    boolean active
    timestamp_3 createdAt
    timestamp_3 updatedAt
  }
  e12["Measurement"] {
    text id PK
    text customerId FK
    text userId FK
    text garmentType
    bodytype bodyType
    double_precision neck
    double_precision chest
    double_precision waist
    double_precision hip
    double_precision shoulder
    double_precision sleeveLength
    double_precision shirtLength
    double_precision inseam
    double_precision outseam
    double_precision thigh
    double_precision knee
    double_precision bottomOpening
    double_precision jacketLength
    double_precision lapelWidth
    double_precision bicep
    double_precision cuff
    double_precision armCircumference
    double_precision crossChest
    double_precision backLength
    double_precision seat
    double_precision rise
    double_precision elbow
    jsonb additionalMeasurements
    text replacesId FK
    boolean isActive
    text notes
    timestamp_3 createdAt
    timestamp_3 updatedAt
  }
  e13["Order"] {
    text id PK
    text orderNumber
    text customerId FK
    text userId FK
    text measurementId FK
    orderstatus status
    orderpriority priority
    timestamp_3 deliveryDate
    timestamp_3 orderDate
    timestamp_3 completedDate
    double_precision totalAmount
    double_precision advancePaid
    double_precision discount
    text discountReason
    double_precision balanceAmount
    double_precision subTotal
    double_precision gstRate
    double_precision cgst
    double_precision sgst
    double_precision igst
    double_precision gstAmount
    double_precision taxableAmount
    text invoiceNumber
    timestamp_3 invoiceDate
    text placeOfSupply
    double_precision fabricCost
    double_precision fabricWastagePercent
    double_precision fabricWastageAmount
    double_precision accessoriesCost
    double_precision stitchingCost
    stitchingtier stitchingTier
    double_precision workmanshipPremiums
    double_precision designerConsultationFee
    boolean isHandStitched
    double_precision handStitchingCost
    boolean isFullCanvas
    double_precision fullCanvasCost
    boolean isRushOrder
    double_precision rushOrderCost
    boolean hasComplexDesign
    double_precision complexDesignCost
    int additionalFittings
    double_precision additionalFittingsCost
    boolean hasPremiumLining
    double_precision premiumLiningCost
    boolean isFabricCostOverridden
    double_precision fabricCostOverride
    text fabricCostOverrideReason
    boolean isStitchingCostOverridden
    double_precision stitchingCostOverride
    text stitchingCostOverrideReason
    boolean isAccessoriesCostOverridden
    double_precision accessoriesCostOverride
    text accessoriesCostOverrideReason
    text pricingNotes
    text notes
    text tailorNotes
    boolean active
    timestamp_3 createdAt
    timestamp_3 updatedAt
  }
  e14["OrderHistory"] {
    text id PK
    text orderId FK
    text userId FK
    text changeType
    text fieldName
    text oldValue
    text newValue
    text description
    timestamp_3 createdAt
    text orderItemId FK
  }
  e15["OrderItem"] {
    text id PK
    text orderId FK
    text garmentPatternId FK
    text clothInventoryId FK
    text measurementId FK
    text assignedTailorId FK
    int quantityOrdered
    bodytype bodyType
    double_precision estimatedMeters
    double_precision actualMetersUsed
    double_precision wastageMeters
    double_precision pricePerUnit
    double_precision totalPrice
    text notes
    timestamp_3 createdAt
    timestamp_3 updatedAt
    orderstatus status
    timestamp_3 statusUpdatedAt
  }
  e16["POItem"] {
    text id PK
    text purchaseOrderId FK
    text itemName
    text itemType
    double_precision orderedQuantity
    text unit
    double_precision pricePerUnit
    double_precision totalPrice
    double_precision receivedQuantity
    timestamp_3 createdAt
    text accessoryInventoryId FK
    text clothInventoryId FK
  }
  e17["PaymentInstallment"] {
    text id PK
    text orderId FK
    int installmentNumber
    double_precision installmentAmount
    timestamp_3 dueDate
    timestamp_3 paidDate
    double_precision paidAmount
    paymentmode paymentMode
    text transactionRef
    installmentstatus status
    text notes
    timestamp_3 createdAt
    timestamp_3 updatedAt
  }
  e18["PurchaseOrder"] {
    text id PK
    text poNumber
    text supplierId FK
    timestamp_3 orderDate
    timestamp_3 expectedDate
    timestamp_3 receivedDate
    double_precision totalAmount
    double_precision paidAmount
    double_precision balanceAmount
    double_precision subTotal
    double_precision gstRate
    double_precision cgst
    double_precision sgst
    double_precision igst
    double_precision gstAmount
    boolean isInputTaxCredit
    boolean itcClaimed
    text supplierInvoiceNumber
    timestamp_3 supplierInvoiceDate
    text status
    text notes
    boolean active
    timestamp_3 createdAt
    timestamp_3 updatedAt
    boolean autoGenerated
  }
  e19["Settings"] {
    text id PK
    text key
    text value
    text description
    timestamp_3 updatedAt
  }
  e20["StockMovement"] {
    text id PK
    text clothInventoryId FK
    text orderId FK
    text userId FK
    stockmovementtype type
    double_precision quantityMeters
    double_precision balanceAfterMeters
    text notes
    timestamp_3 createdAt
  }
  e21["Supplier"] {
    text id PK
    text name
    text contactPerson
    text email
    text phone
    text address
    text city
    text state
    text pincode
    text gstin
    double_precision rating
    text notes
    boolean active
    timestamp_3 createdAt
    timestamp_3 updatedAt
  }
  e22["SupplierPrice"] {
    text id PK
    text supplierId FK
    text clothInventoryId FK
    double_precision pricePerMeter
    timestamp_3 effectiveFrom
    timestamp_3 effectiveTo
    boolean active
    timestamp_3 createdAt
  }
  e23["UploadHistory"] {
    text id PK
    text userId FK
    text filename
    int totalRecords
    int successCount
    int failureCount
    int duplicateCount
    int skippedCount
    text status
    jsonb successDetails
    jsonb failureDetails
    jsonb duplicateDetails
    text summary
    timestamp_3 startedAt
    timestamp_3 completedAt
    timestamp_3 createdAt
    timestamp_3 updatedAt
  }
  e24["User"] {
    text id PK
    text email
    text password
    text name
    userrole role
    text phone
    boolean active
    timestamp_3 createdAt
    timestamp_3 updatedAt
  }
  e25["WhatsAppMessage"] {
    text id PK
    text recipient
    text customerId FK
    text orderId FK
    text messageType
    text templateName
    text content
    text status
    timestamp_3 sentAt
    timestamp_3 deliveredAt
    timestamp_3 readAt
    text failureReason
    jsonb metadata
    timestamp_3 createdAt
    timestamp_3 updatedAt
  }
  e26["WhatsAppTemplate"] {
    text id PK
    text name
    text category
    text language
    text content
    jsonb variables
    boolean active
    timestamp_3 createdAt
    timestamp_3 updatedAt
  }
  e10 }o--|| e0 : "foreign key"
  e10 }o--|| e11 : "foreign key"
  e25 }o--o| e6 : "foreign key"
  e25 }o--o| e13 : "foreign key"
  e22 }o--|| e21 : "foreign key"
  e22 }o--|| e5 : "foreign key"
  e12 }o--o| e12 : "foreign key"
  e12 }o--|| e6 : "foreign key"
  e12 }o--o| e24 : "foreign key"
  e20 }o--|| e5 : "foreign key"
  e20 }o--|| e24 : "foreign key"
  e20 }o--o| e13 : "foreign key"
  e3 }o--o| e24 : "foreign key"
  e0 }o--o| e21 : "foreign key"
  e14 }o--|| e24 : "foreign key"
  e14 }o--|| e13 : "foreign key"
  e14 }o--o| e15 : "foreign key"
  e5 }o--o| e21 : "foreign key"
  e16 }o--o| e0 : "foreign key"
  e16 }o--o| e5 : "foreign key"
  e16 }o--|| e18 : "foreign key"
  e23 }o--|| e24 : "foreign key"
  e8 }o--|| e24 : "foreign key"
  e8 }o--|| e15 : "foreign key"
  e17 }o--|| e13 : "foreign key"
  e18 }o--|| e21 : "foreign key"
  e7 }o--o| e6 : "foreign key"
  e7 }o--o| e24 : "foreign key"
  e7 }o--o| e13 : "foreign key"
  e1 }o--|| e0 : "foreign key"
  e1 }o--|| e24 : "foreign key"
  e1 }o--o| e13 : "foreign key"
  e13 }o--o| e12 : "foreign key"
  e13 }o--|| e6 : "foreign key"
  e13 }o--|| e24 : "foreign key"
  e9 }o--|| e24 : "foreign key"
  e15 }o--o| e12 : "foreign key"
  e15 }o--|| e11 : "foreign key"
  e15 }o--|| e5 : "foreign key"
  e15 }o--o| e24 : "foreign key"
  e15 }o--|| e13 : "foreign key"
%% produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter
```

| Store | Kind | Columns | Declared in | Drawn |
|---|---|---|---|---|
| `AccessoryInventory` | PostgreSQL table | 25 | prisma/migrations/0_init/migration.sql, prisma/migrations/20260911000000_release_hardening/migration.sql, prisma/migrations/20260912000000_money_minor_units/migration.sql, prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql | yes |
| `AccessoryStockMovement` | PostgreSQL table | 9 | prisma/migrations/0_init/migration.sql | yes |
| `Alert` | PostgreSQL table | 12 | prisma/migrations/0_init/migration.sql | yes |
| `AuditLog` | PostgreSQL table | 7 | prisma/migrations/20260911000000_release_hardening/migration.sql | yes |
| `BusinessSettings` | PostgreSQL table | 22 | prisma/migrations/0_init/migration.sql, prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql | yes |
| `ClothInventory` | PostgreSQL table | 34 | prisma/migrations/0_init/migration.sql, prisma/migrations/20260912000000_money_minor_units/migration.sql, prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql | yes |
| `Customer` | PostgreSQL table | 14 | prisma/migrations/0_init/migration.sql | yes |
| `CustomerEnquiry` | PostgreSQL table | 20 | prisma/migrations/20260912120000_customer_enquiry/migration.sql, prisma/migrations/20260912130000_enquiry_kind/migration.sql | yes |
| `DesignUpload` | PostgreSQL table | 10 | prisma/migrations/0_init/migration.sql | yes |
| `Expense` | PostgreSQL table | 22 | prisma/migrations/0_init/migration.sql | yes |
| `GarmentAccessory` | PostgreSQL table | 4 | prisma/migrations/0_init/migration.sql | yes |
| `GarmentPattern` | PostgreSQL table | 14 | prisma/migrations/0_init/migration.sql | yes |
| `Measurement` | PostgreSQL table | 33 | prisma/migrations/0_init/migration.sql | yes |
| `Order` | PostgreSQL table | 60 | prisma/migrations/0_init/migration.sql | yes |
| `OrderHistory` | PostgreSQL table | 10 | prisma/migrations/0_init/migration.sql, prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql | yes |
| `OrderItem` | PostgreSQL table | 18 | prisma/migrations/0_init/migration.sql, prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql | yes |
| `POItem` | PostgreSQL table | 12 | prisma/migrations/0_init/migration.sql, prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql | yes |
| `PaymentInstallment` | PostgreSQL table | 13 | prisma/migrations/0_init/migration.sql | yes |
| `PurchaseOrder` | PostgreSQL table | 25 | prisma/migrations/0_init/migration.sql, prisma/migrations/20260912000100_item_status_po_links_settings/migration.sql | yes |
| `Settings` | PostgreSQL table | 5 | prisma/migrations/0_init/migration.sql | yes |
| `StockMovement` | PostgreSQL table | 9 | prisma/migrations/0_init/migration.sql | yes |
| `Supplier` | PostgreSQL table | 15 | prisma/migrations/0_init/migration.sql | yes |
| `SupplierPrice` | PostgreSQL table | 8 | prisma/migrations/0_init/migration.sql, prisma/migrations/20260912000000_money_minor_units/migration.sql | yes |
| `UploadHistory` | PostgreSQL table | 17 | prisma/migrations/0_init/migration.sql | yes |
| `User` | PostgreSQL table | 9 | prisma/migrations/0_init/migration.sql | yes |
| `WhatsAppMessage` | PostgreSQL table | 15 | prisma/migrations/0_init/migration.sql | yes |
| `WhatsAppTemplate` | PostgreSQL table | 9 | prisma/migrations/0_init/migration.sql | yes |
