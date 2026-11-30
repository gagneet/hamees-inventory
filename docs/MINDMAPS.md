# Hamees Attire — System Mindmaps

> All diagrams use [Mermaid](https://mermaid.js.org/) syntax.
> View in: GitHub, VS Code (Mermaid extension), Obsidian, Notion, or at https://mermaid.live
>
> **Generated maps come first.** The linkage below (which page calls which route, which handler
> touches which table) is now generated from the source by [Repository Lens](https://github.com/gagneet/repository-lens)
> and checked in CI (`.github/workflows/repolens.yml`):
>
> | What | Where |
> |---|---|
> | Per-feature flowchart, mindmap, tour and JSON graph from the `@featuretrace:` markers | [`docs/featuretrace/`](featuretrace/FEATURETRACE_INDEX.md) |
> | OpenAPI 3.1 for every `app/api` route, with callers and tables | [`docs/generated/openapi.json`](generated/openapi.json) |
> | ER diagram from `prisma/schema.prisma` | [`docs/generated/schema.md`](generated/schema.md) |
> | Architecture flowchart and per-route-area evidence pages | [`docs/generated/architecture.md`](generated/architecture.md), [`docs/generated/features/`](generated/features/) |
> | Function index (stable `@functionlens:` ids) | `.repolens/function_lens_digest.json` — `repolens lens --lookup <id or name>` |
>
> Where this hand-written page and a generated file disagree, the generated file is right and this
> page is stale. This page keeps what static analysis cannot see: business rules, intent and the
> narrative call chains. How to regenerate: CLAUDE.md, "Repository Lens".

---

## 1. Application Feature Map

```mermaid
mindmap
  root((Hamees Attire))
    Orders
      List Orders
        Status Tab Bar with Counts
        Compact Table View Toggle
        Filter by Status
        Filter by Date
        Search by Customer
        View Arrears
      Production Board
        Tailor Kanban
          5 Status Columns
          Optimistic UI
          Delivery Urgency Badges
          Advance Order Status
        Route slash orders slash production
      New Order
        Step 1 - Customer
          Select Existing
          Create Inline
          Repeat Last Order
        Step 2 - Items
          Garment Type
          Fabric Selection
          Accessories
          Body Type
        Step 3 - Pricing
          Stitching Tier
          Workmanship Premiums
          Manual Overrides
          GST Calculation
      Order Detail
        Status Pipeline
        Update Status
        Record Payment
        Payment Installments
        Tailor Notes
        Split Order
        Print Invoice
        Send WhatsApp
        Assign Tailor
        Measurements Inline Panel
          22 Fields Grouped
          Collapsible
          Edit Dialog
    Customers
      List Customers
      Add Customer
        Name / Phone / City
        WhatsApp Number
        GST Details
      Customer Detail
        Order History
        Measurements
          Per Garment Type
          Visual Body Diagram
          Version History
        Start New Order CTA
        Repeat Last Order
    Inventory
      Cloth Fabrics
        Stock Levels
        Colour Swatches
        Stock History
        Adjust Stock
        Low Stock Alerts
      Accessories
        Buttons / Thread / Zippers
        Linked to Garment Patterns
        Stock Levels
    Purchase Orders
      Create PO
      Receive Stock
        Updates Inventory
        Logs StockMovement
      Track Payment
    Expenses
      Record Expense
      Categories
      GST on Expenses
      Monthly Reports
    Reports
      Financial Report
        Revenue Trend
        Profit / Loss
      Expenses Report
        By Category
        By Month
      Customer Report
        Top Customers
        Retention Rate
    Alerts
      Low Stock
      Critical Stock
      Overdue Orders
      Outstanding Payments
    Admin
      User Management
      Business Settings
      Bulk Upload
        Excel Import
        Preview Mode
        Upload History
    Excel VBA Integration
      Submit Order from Excel
        API Key Authentication
        Customer Upsert by Phone
        Garment Pattern Lookup
        Cloth Inventory Lookup
        22 Measurement Fields
        Stock Reservation
      Health Check Endpoint
        Garment Pattern Dropdown
        Cloth Inventory Dropdown
      docs slash excel-vba-module.bas
    Garment Types
      Pattern Templates
        Base Meters
        Body Type Adjustments
        Stitching Charges
      Default Accessories
    WhatsApp
      Send Messages
      Message Templates
      Send History
```

---

## 2. Database Schema — Entity Relationship Diagram

Generated from `prisma/schema.prisma`: [`docs/generated/schema.md`](generated/schema.md). The hand-drawn copy that was here had drifted from the schema and was removed.

---

## 3. Database Models — Mindmap

Use [`docs/generated/schema.md`](generated/schema.md) for models and relations, and the per-feature mindmaps in [`docs/featuretrace/`](featuretrace/FEATURETRACE_INDEX.md) (`<tag>_mindmap.md`) for which files touch each table.

---

## 4. API Routes — Mindmap

Generated: every `app/api` route with its callers and tables is in [`docs/generated/openapi.json`](generated/openapi.json), and each route area has a mindmap in [`docs/generated/features/<area>.md`](generated/features/). The hand-drawn mindmap that was here listed routes that no longer exist and missed newer ones.

---

## 5. RBAC Permission Matrix — Mindmap

```mermaid
mindmap
  root((RBAC System))
    Permissions 39 total
      Dashboard
        view_dashboard
      Inventory
        view_inventory
        manage_inventory
        add_inventory
        delete_inventory
      Orders
        view_orders
        create_order
        update_order
        delete_order
        update_order_status
      Customers
        view_customers
        manage_customers
        delete_customer
        manage_measurements
        delete_measurement
      Suppliers
        view_suppliers
        manage_suppliers
      Purchase Orders
        view_purchase_orders
        manage_purchase_orders
        delete_purchase_order
      Expenses
        view_expenses
        manage_expenses
        delete_expenses
      Garment Types
        view_garment_types
        manage_garment_types
        delete_garment_type
      Reports
        view_reports
        view_inventory_reports
        view_sales_reports
        view_customer_reports
        view_expense_reports
        view_financial_reports
      System
        manage_users
        manage_settings
        view_alerts
        manage_alerts
        bulk_upload
        bulk_delete
    Roles
      OWNER
        All except delete and manage_users manage_settings bulk
        Full view create update
        Cannot delete any data
      ADMIN
        Full access everything
        manage_users manage_settings
        All delete permissions
        bulk_upload bulk_delete
      INVENTORY_MANAGER
        view_dashboard
        Inventory full CRUD
        Purchase Orders full
        Garment Types manage
        Suppliers manage
        view_reports view_inventory_reports
        view_alerts
      SALES_MANAGER
        view_dashboard
        Orders full except delete
        Customers manage
        Measurements manage
        Garment Types view manage
        view_reports view_sales_reports
        view_customer_reports
        view_alerts
      TAILOR
        view_dashboard
        view_inventory view_orders
        create_order update_order_status
        view_customers manage_measurements
        view_purchase_orders manage_purchase_orders
        view_garment_types view_alerts
      VIEWER
        view_dashboard
        view_inventory
        view_orders
        view_customers
        view_alerts
```

---

## 6. New Order — Data Flow Diagram

```mermaid
flowchart TD
    A([User clicks New Order]) --> B{has permission\ncreate_order?}
    B -- No --> C([Redirect / Hidden])
    B -- Yes --> D[Navigate to /orders/new]

    D --> E[Load initial data in parallel]
    E --> F[GET /api/customers]
    E --> G[GET /api/garment-patterns\nwith default accessories]
    E --> H[GET /api/inventory/cloth]
    E --> I[GET /api/inventory/accessories]

    F & G & H & I --> J[Step 1: Select Customer]

    J --> K{Customer\nexists?}
    K -- No --> L[Create Inline\nname + phone]
    K -- Yes --> M[Show customer card\nwith last order info]
    L --> N[Step 2: Add Items]
    M --> N

    N --> O[Select Garment Pattern]
    O --> P[Auto-load default accessories\nfrom GarmentAccessory table]
    P --> Q[Select Fabric\nshow available stock]
    Q --> R[Select Body Type\nSLIM/REGULAR/LARGE/XL]
    R --> S{More items?}
    S -- Yes --> O
    S -- No --> T[calculateEstimate runs\non every state change]

    T --> U[Step 3: Pricing & Details]
    U --> V[Set Delivery Date]
    V --> W[Set Advance Payment]
    W --> X[Set Stitching Tier\nBASIC / PREMIUM / LUXURY]
    X --> Y[Add Workmanship Premiums\noptional]
    Y --> Z[Review Order Summary\nlive total shown]

    Z --> AA[POST /api/orders]

    AA --> AB[Server: requirePermission\ncreate_order]
    AB --> AC[Server: Validate customer exists\nprisma.customer.findUnique]
    AC --> AD[Server: Check stock availability\ncurrentStock - reserved ge estimatedMeters]
    AD --> AE{Stock\navailable?}
    AE -- No --> AF([Return 400\nInsufficient stock])
    AE -- Yes --> AG[Server: Recalculate pricing\nlib/gst-utils.ts]

    AG --> AH[prisma.$transaction START]
    AH --> AI[Create Order record\nstatus: NEW]
    AI --> AJ[Create OrderItem records\nestimatedMeters calculated]
    AJ --> AK[ClothInventory.reserved += estimatedMeters\nPER ITEM]
    AK --> AL[StockMovement.create\ntype: ORDER_RESERVED]
    AL --> AM[AccessoryInventory.reserved += quantity\nPER ACCESSORY]
    AM --> AN[AccessoryStockMovement.create\ntype: ORDER_RESERVED]
    AN --> AO[OrderHistory.create\nORDER_CREATED]
    AO --> AP[prisma.$transaction COMMIT]

    AP --> AQ[Return order.id to client]
    AQ --> AR[Router.push /orders/orderId]

    AP --> AS[async: after response sent\nnext/server after]
    AS --> AT[lib/generate-alerts.ts\nCheck low stock\nCreate Alert if needed]

    style AH fill:#f0f9ff,stroke:#0ea5e9
    style AP fill:#f0fdf4,stroke:#22c55e
    style AF fill:#fff1f2,stroke:#f43f5e
```

---

## 7. Order Status Lifecycle — State Machine

```mermaid
stateDiagram-v2
    [*] --> NEW : Order Created\nStock RESERVED\nStockMovement: ORDER_RESERVED

    NEW --> MATERIAL_SELECTED : Staff selects fabric\nfor cutting
    NEW --> CANCELLED : Order cancelled\nStock RELEASED\nStockMovement: ORDER_CANCELLED

    MATERIAL_SELECTED --> CUTTING : Fabric cut\nTailor assigned
    MATERIAL_SELECTED --> CANCELLED : Cancelled\nStock RELEASED

    CUTTING --> STITCHING : Cutting complete\nStitching starts
    CUTTING --> CANCELLED : Cancelled\nStock RELEASED

    STITCHING --> FINISHING : Stitching complete\nButtons / finishing
    STITCHING --> CUTTING : Returned for re-cut

    FINISHING --> READY : Garment ready\nWhatsApp notification prompt
    FINISHING --> STITCHING : Returned for alterations

    READY --> DELIVERED : Customer collected\nStock CONSUMED\nStockMovement: ORDER_USED\ncurrentStock -= actualMeters\nbalanceAmount collected

    DELIVERED --> [*]
    CANCELLED --> [*]

    note right of NEW
        DB: Order.status = 'NEW'
        DB: ClothInventory.reserved += estimatedMeters
        DB: StockMovement type = ORDER_RESERVED
    end note

    note right of DELIVERED
        DB: Order.status = 'DELIVERED'
        DB: ClothInventory.currentStock -= actualMeters
        DB: ClothInventory.reserved -= estimatedMeters
        DB: StockMovement type = ORDER_USED
        DB: Order.completedDate = now()
    end note

    note right of CANCELLED
        DB: Order.status = 'CANCELLED'
        DB: ClothInventory.reserved -= estimatedMeters
        DB: StockMovement type = ORDER_CANCELLED
    end note
```

---

## 8. Stock Movement Data Flow

```mermaid
flowchart LR
    subgraph SOURCES["Stock Increases ↑"]
        PO[Purchase Order\nReceived]
        ADJ_POS[Manual Adjustment\nPositive]
    end

    subgraph REDUCTIONS["Stock Decreases ↓"]
        RESERVE[Order Created\nReserved]
        USE[Order Delivered\nConsumed]
        ADJ_NEG[Manual Adjustment\nNegative]
        WASTE[Wastage\nRecorded]
        RETURN[Return\nDamaged goods]
    end

    subgraph RELEASE["Reservation Released"]
        CANCEL[Order Cancelled]
    end

    subgraph DB["ClothInventory"]
        CS[currentStock\nPhysical stock]
        RES[reserved\nLocked for orders]
        AVAIL["available\n= currentStock - reserved\n(computed)"]
    end

    PO -->|PURCHASE\ncurrentStock += received| CS
    ADJ_POS -->|ADJUSTMENT\ncurrentStock += delta| CS

    RESERVE -->|ORDER_RESERVED\nreserved += estimated| RES
    CANCEL -->|ORDER_CANCELLED\nreserved -= estimated| RES

    USE -->|ORDER_USED\ncurrentStock -= actual\nreserved -= estimated| CS
    USE --> RES
    ADJ_NEG -->|ADJUSTMENT\ncurrentStock -= delta| CS
    WASTE -->|WASTAGE\ncurrentStock -= wastage| CS
    RETURN -->|RETURN\ncurrentStock += returned| CS

    CS --> AVAIL
    RES --> AVAIL

    subgraph AUDIT["StockMovement Log"]
        LOG[Every change\nlogs a StockMovement:\ntype / quantityMeters\nbalanceAfterMeters\norderId / userId / timestamp]
    end

    PO & RESERVE & USE & CANCEL & ADJ_POS & ADJ_NEG & WASTE & RETURN --> LOG

    style CS fill:#dbeafe,stroke:#3b82f6
    style RES fill:#fef9c3,stroke:#eab308
    style AVAIL fill:#dcfce7,stroke:#22c55e
    style LOG fill:#f5f3ff,stroke:#8b5cf6
```

---

## 9. Dashboard — Role-Based Data Flow

```mermaid
flowchart TD
    A[/dashboard page\nServer Component] --> B[auth\nGet session + role]

    B --> C{User Role?}

    C -->|OWNER / ADMIN| D[GET /api/dashboard/enhanced-stats]
    C -->|TAILOR| E[GET /api/dashboard/stats\nfiltered for tailor]
    C -->|SALES_MANAGER| F[GET /api/dashboard/stats\nfiltered for sales]
    C -->|INVENTORY_MANAGER| G[GET /api/dashboard/stats\nfiltered for inventory]
    C -->|VIEWER| H[GET /api/dashboard/stats\nread-only view]

    D --> D1[lib/dashboard-data.ts\ngetEnhancedStats]
    D1 --> D2[(Order aggregate\nrevenue trends)]
    D1 --> D3[(Expense aggregate\nmonthly costs)]
    D1 --> D4[(Customer aggregate\nretention rate)]
    D1 --> D5[(ClothInventory\nstock health)]
    D1 --> D6[(StockMovement\nefficiency metrics)]

    D --> O[owner-dashboard.tsx]
    O --> O1[FinancialTrendChart\nRecharts LineChart]
    O --> O2[GaugeChart\nSVG stock turnover]
    O --> O3[CustomerRetentionChart\nRecharts PieChart]
    O --> O4[OrdersStatusChart\nRecharts BarChart]
    O --> O5[InventorySummary\nTable]
    O --> O6[TopCustomersChart\nRecharts BarChart]
    O --> O7[GarmentTypeRevenueChart\nRecharts BarChart]

    E --> T[tailor-dashboard.tsx]
    T --> T1[In Progress count\ncurrent production]
    T --> T2[Due Today count\nurgent deliveries]
    T --> T3[Overdue count\nlate orders]
    T --> T4[WorkloadChart\nRecharts BarChart]
    T --> T5[DeadlineList\nupcoming orders]

    F --> S[sales-manager-dashboard.tsx]
    S --> S1[Revenue this week]
    S --> S2[Orders pipeline\nProductionPipelineChart]
    S --> S3[Outstanding payments]
    S --> S4[TopFabricsChart]

    G --> I[inventory-manager-dashboard.tsx]
    I --> I1[StockComparisonChart\nfabric levels]
    I --> I2[PendingPOsDialog\npurchase orders]
    I --> I3[Low stock alerts]

    style D fill:#fef3c7,stroke:#d97706
    style E fill:#dbeafe,stroke:#3b82f6
    style F fill:#dcfce7,stroke:#16a34a
    style G fill:#fce7f3,stroke:#db2777
```

---

## 10. Authentication & Permission Flow

```mermaid
sequenceDiagram
    actor User
    participant Browser
    participant Middleware
    participant NextAuth
    participant DB as PostgreSQL

    User->>Browser: Visit /dashboard
    Browser->>Middleware: Request /(dashboard)/dashboard
    Middleware->>NextAuth: auth() - check JWT token
    NextAuth-->>Middleware: token present? { id, role }

    alt No valid token
        Middleware-->>Browser: Redirect to / (login)
        User->>Browser: Submit login form
        Browser->>NextAuth: POST /api/auth/signin\n{ email, password }
        NextAuth->>DB: SELECT * FROM User WHERE email = ?
        DB-->>NextAuth: User row with hashed password
        NextAuth->>NextAuth: bcrypt.compare(password, hash)
        alt Password matches
            NextAuth-->>Browser: Set JWT cookie\n{ id, email, name, role }
            Browser->>Middleware: Retry /dashboard with token
        else Wrong password
            NextAuth-->>Browser: 401 Credentials error
        end
    end

    Middleware-->>Browser: Allow - render page

    User->>Browser: Click "New Order" button
    Browser->>Browser: PermissionGuard checks\nhasPermission(role, 'create_order')

    alt Has permission
        Browser->>Browser: Show button / render link
    else No permission
        Browser->>Browser: Render nothing
    end

    User->>Browser: Navigate to /orders/new
    Browser->>+DB_API: POST /api/orders
    DB_API->>NextAuth: requirePermission('create_order')
    NextAuth->>NextAuth: auth() → session
    NextAuth->>NextAuth: hasPermission(session.user.role, 'create_order')

    alt Permission granted
        DB_API->>DB: Begin transaction
        DB_API->>DB: INSERT Order, UPDATE ClothInventory
        DB-->>DB_API: Success
        DB_API-->>Browser: 201 { order }
    else Permission denied
        DB_API-->>Browser: 403 Forbidden
    end
```

---

## 11. Customer Measurement Lifecycle

```mermaid
flowchart TD
    A([Customer visits shop]) --> B[Staff opens Customer Detail\n/customers/:id]
    B --> C{Measurements\nexist?}

    C -- No --> D[Add Measurement\n/customers/:id/measurements/new\nor visual-measurements page]
    C -- Yes --> E[View existing measurements\ngrouped by garment type]

    D --> F[POST /api/customers/:id/measurements]
    F --> G[(Measurement record created\ncustomerId + garmentType + fields\nisActive = true)]

    E --> H[Staff starts New Order\nfor this customer]
    H --> I[Order creation\nStep 1: customer selected]
    I --> J[Step 2: garment type selected\ne.g. Sherwani]
    J --> K[System looks up\nactive measurement for\ncustomerId + garmentType]
    K --> L{Measurement\nfound?}
    L -- No --> M[Show warning badge\nMeasurements Missing\non the order item]
    L -- Yes --> N[Auto-attach measurement\nto OrderItem.measurementId]

    N --> O[POST /api/orders\nOrderItem.measurementId = measurement.id]
    O --> P[(OrderItem stored with\nmeasurementId reference)]

    P --> Q[Tailor opens order\n/orders/:id]
    Q --> R[OrderItem shows\nmeasurement values inline]

    subgraph Update Flow
        E --> S[Staff edits measurement\ne.g. customer gained weight]
        S --> T[MeasurementEditDialog\nPATCH /api/customers/:id/measurements/:mId]
        T --> U[Old measurement\nisActive = false]
        T --> V[(New Measurement created\nreplacesId = old.id\nisActive = true)]
        V --> W[MeasurementHistoryDialog\nGET .../history\nFollows replacesId chain]
    end

    style G fill:#dbeafe,stroke:#3b82f6
    style P fill:#dcfce7,stroke:#22c55e
    style V fill:#fef9c3,stroke:#eab308
    style M fill:#fff1f2,stroke:#f43f5e
```

---

## 12. Alert System Flow

```mermaid
flowchart TD
    subgraph TRIGGERS["Alert Triggers"]
        T1[Order status changes\nPATCH /api/orders/:id/status]
        T2[Manual generate\nPOST /api/alerts/generate]
        T3[Scheduled job\nexternal trigger]
    end

    T1 -->|async via\nnext/server after| G
    T2 --> G
    T3 --> G

    G[lib/generate-alerts.ts\ngenerateAlerts]

    G --> C1[Query all active ClothInventory]
    C1 --> C2{calculateStockStatus\ncurrentStock - reserved vs minimum}
    C2 -->|CRITICAL\navailable lt minimum x 0.5| C3[Alert CRITICAL_STOCK\nHIGH severity]
    C2 -->|LOW\navailable lt minimum| C4[Alert LOW_STOCK\nMEDIUM severity]
    C2 -->|HEALTHY| C5[No alert]

    G --> O1[Query orders where\ndeliveryDate lt today\nstatus NOT DELIVERED or CANCELLED]
    O1 --> O2[Alert ORDER_DELAYED\nHIGH severity]

    C3 & C4 & O2 --> U[prisma.alert.upsert\nunique: relatedId + relatedType + type + isDismissed]
    U --> A[(Alert table\nno duplicates)]

    A --> V[/alerts page\nGET /api/alerts]
    V --> V1[Filter: isDismissed=false\nand dismissedUntil null or past]

    V --> ACT{User action}
    ACT -->|Mark Read| R[PATCH /api/alerts/:id/read\nisRead = true]
    ACT -->|Dismiss| D[PATCH /api/alerts/:id/dismiss\nisDismissed = true\ndismissedUntil = snooze date]
    ACT -->|Mark All Read| MR[POST /api/alerts/mark-all-read]

    ACT -->|Take Action| LINK[Direct links\nLow stock → /inventory\nOverdue → /orders?status=overdue]

    style C3 fill:#fff1f2,stroke:#f43f5e
    style C4 fill:#fef9c3,stroke:#eab308
    style C5 fill:#dcfce7,stroke:#22c55e
    style A fill:#f5f3ff,stroke:#8b5cf6
```

---

## 13. WhatsApp Integration Flow

```mermaid
sequenceDiagram
    participant Staff
    participant UI as Order Detail Page
    participant API as /api/whatsapp/send
    participant WA as lib/whatsapp-service.ts
    participant ExtAPI as WhatsApp Business API
    participant DB as PostgreSQL

    Staff->>UI: Click "Send WhatsApp"
    UI->>API: GET /api/whatsapp/templates
    API->>DB: SELECT * FROM WhatsAppTemplate WHERE active=true
    DB-->>API: templates[]
    API-->>UI: templates[]

    UI->>Staff: Show template selector\nwith variable preview
    Staff->>UI: Select template\ne.g. ORDER_READY
    UI->>UI: Substitute variables\n{customer_name} → "Rajinder Singh"\n{order_number} → "ORD-0042"\n{delivery_date} → "15 Jun 2026"

    Staff->>UI: Confirm & Send
    UI->>API: POST /api/whatsapp/send\n{ recipient, customerId, orderId,\n  templateName, content, variables }

    API->>API: requirePermission('update_order')
    API->>WA: WhatsAppService.sendMessage(recipient, content)
    WA->>ExtAPI: HTTP POST to Meta API\n/messages endpoint
    ExtAPI-->>WA: { messageId, status }

    WA-->>API: { success, messageId }
    API->>DB: INSERT WhatsAppMessage\n{ recipient, customerId, orderId,\n  status: 'SENT', sentAt: now() }
    API-->>UI: { success: true }

    UI->>Staff: Toast: "WhatsApp sent to +91-XXXXXXXXXX"

    Note over DB: Message log available at\nGET /api/whatsapp/history?customerId=X\nShown on customer detail page
```

---

## 14. Purchase Order → Stock Receipt Flow

```mermaid
flowchart TD
    A([Inventory Manager\nidentifies low stock]) --> B[Create Purchase Order\nPOST /api/purchase-orders]
    B --> C[(PurchaseOrder: PENDING\nPOItem: orderedQuantity)]

    C --> D[Contact supplier\nplace physical order]
    D --> E[Stock arrives at shop]

    E --> F[Open PO in system\n/purchase-orders/:id]
    F --> G[Click Receive Stock]
    G --> H[Enter received quantities\nper POItem]

    H --> I[POST /api/purchase-orders/:id/receive]

    I --> J[prisma.$transaction BEGIN]
    J --> K[Update POItem.receivedQuantity]
    K --> L{All items\nfully received?}

    L -- Yes --> M[PurchaseOrder.status = RECEIVED\nPurchaseOrder.receivedDate = now]
    L -- Partial --> N[PurchaseOrder.status = PARTIAL]

    M & N --> O{Is it\na ClothInventory item?}

    O -- Yes Fabric --> P[ClothInventory.currentStock += receivedMeters\nfor each cloth POItem]
    P --> Q[StockMovement.create\ntype: PURCHASE\nquantityMeters: received\nbalanceAfterMeters: new total]

    O -- No Accessory --> R[AccessoryInventory.currentStock += receivedUnits]
    R --> S[AccessoryStockMovement.create\ntype: PURCHASE]

    Q & S --> T[prisma.$transaction COMMIT]

    T --> U[Available stock increases\ncurrentStock - reserved grows]
    U --> V[Alert system\nmay auto-resolve\nLOW_STOCK alerts if stock now OK]

    T --> W[PO marked with\nsupplierInvoiceNumber\nfor GST Input Tax Credit]

    style J fill:#f0f9ff,stroke:#0ea5e9
    style T fill:#f0fdf4,stroke:#22c55e
    style V fill:#dcfce7,stroke:#22c55e
```

---

## 15. Bulk Upload Flow

```mermaid
flowchart TD
    A([Admin uploads Excel file]) --> B[/bulk-upload page\nrequirePermission: bulk_upload]

    B --> C[GET /api/bulk-upload/download-template\nDownload blank Excel template]

    A --> D[Select Excel file]
    D --> E[POST /api/bulk-upload/preview\nfile uploaded as FormData]

    E --> F[lib/excel-processor.ts\nparseExcel buffer]
    F --> G[Parse each row\nvalidate column headers]
    G --> H{Valid\nformat?}

    H -- No --> I([Return 400\nFormat error])
    H -- Yes --> J[Return preview:\n rows / errors / duplicates]

    J --> K[Show preview table\nGreen valid / Red errors / Yellow duplicates]
    K --> L{User\nconfirms?}

    L -- No --> D
    L -- Yes --> M[POST /api/bulk-upload/process]

    M --> N[lib/excel-processor.ts\nprocessRows - safe-fail loop]

    N --> O{For each row\ntry-catch}

    O --> P{Row type?}

    P -- Customer --> Q[prisma.customer.upsert\nfind by phone number]
    P -- Cloth Fabric --> R[prisma.clothInventory.upsert\nfind by SKU]
    P -- Accessory --> S[prisma.accessoryInventory.upsert\nfind by SKU]

    Q & R & S --> T{Error?}
    T -- Yes --> U[failures.push\nrow number + message\nContinue to next row]
    T -- No --> V[successCount++]

    U & V --> W{More rows?}
    W -- Yes --> O
    W -- No --> X[prisma.uploadHistory.create\nuserId filename counts summary]

    X --> Y([Return result:\nsuccess / failure / duplicate counts])
    Y --> Z[Show result modal\nGreen/Red breakdown]

    style N fill:#f5f3ff,stroke:#8b5cf6
    style U fill:#fef9c3,stroke:#eab308
    style X fill:#dcfce7,stroke:#22c55e
```

---

## 16. Pricing Calculation Flow (New Order)

```mermaid
flowchart TD
    A[User configures order items\nand pricing options] --> B[calculateEstimate\nruns on every state change]

    B --> C[For each OrderItem]
    C --> D[Lookup GarmentPattern\nby garmentPatternId]
    D --> E[Lookup ClothInventory\nby clothInventoryId]

    E --> F[Calculate fabric meters needed]
    F --> G["baseMeters + adjustment\nSLIM: slimAdjustment\nREGULAR: regularAdjustment\nLARGE: largeAdjustment\nXL: xlAdjustment"]
    G --> H[fabricCost += meters × pricePerMeter]

    E --> I[Calculate accessory cost]
    I --> J[For each accessory:\nquantity × pricePerUnit]
    J --> K[accessoriesCost += sum]

    E --> L[Calculate stitching cost]
    L --> M{stitchingTier}
    M -->|BASIC| N[basicStitchingCharge]
    M -->|PREMIUM| O[premiumStitchingCharge]
    M -->|LUXURY| P[luxuryStitchingCharge]
    N & O & P --> Q[stitchingCost += tierCharge]

    H & K & Q --> R{Manual\nOverrides?}

    R -->|fabricCostOverridden| S[finalFabricCost = fabricCostOverride]
    R -->|stitchingOverridden| T[finalStitchingCost = stitchingCostOverride]
    R -->|accessoriesOverridden| U[finalAccessoriesCost = accessoriesCostOverride]
    R -->|No overrides| V[Use calculated values]

    S & T & U & V --> W[Apply fabric wastage\nfabricWastageAmount = finalFabricCost × wastagePercent / 100]

    W --> X[Calculate workmanship premiums]
    X --> X1{isHandStitched?}
    X1 -- Yes --> X2[+40% of stitchingCost]
    X --> X3{isFullCanvas?}
    X3 -- Yes --> X4[+₹5,000 fixed]
    X --> X5{isRushOrder?}
    X5 -- Yes --> X6[+50% of stitchingCost]
    X --> X7{hasComplexDesign?}
    X7 -- Yes --> X8[+30% of stitchingCost]
    X --> X9{additionalFittings > 0?}
    X9 -- Yes --> X10[+₹1,500 per fitting]
    X --> X11{hasPremiumLining?}
    X11 -- Yes --> X12[+₹5,000 fixed]

    X2 & X4 & X6 & X8 & X10 & X12 --> Y[workmanshipPremiums = sum]

    Y --> Z[subTotal = fabricCost + wastage + accessories\n+ stitching + premiums + designerFee]

    Z --> AA[GST Calculation\nlib/gst-utils.ts]
    AA --> AB[gstRate = 12%\ncgst = subTotal × 6%\nsgst = subTotal × 6%\nigst = 0 for intra-state]
    AB --> AC[total = subTotal + gstAmount]
    AC --> AD[balanceAmount = total - advancePaid]

    AD --> AE[Display in UI:\nSticky order summary bar\nOrder Summary card]

    style Z fill:#dbeafe,stroke:#3b82f6
    style AC fill:#dcfce7,stroke:#22c55e
    style AD fill:#fef9c3,stroke:#eab308
```

---

## 17. Shared Library Dependency Map

```mermaid
graph LR
    subgraph DB_LAYER["Database Layer"]
        PRISMA[("PostgreSQL\ntailor_inventory")]
        DB[lib/db.ts\nPrisma singleton\nPrismaPg adapter]
        DB --> PRISMA
    end

    subgraph AUTH_LAYER["Auth Layer"]
        AUTH[lib/auth.ts\nNextAuth v5\nJWT strategy\nReact.cache wrapped]
        PERM[lib/permissions.ts\nrolePermissions matrix\nhasPermission\nhasAnyPermission]
        APIPERM[lib/api-permissions.ts\nrequirePermission\nrequireAnyPermission\nrequireAuth]
        AUTH --> DB
        APIPERM --> AUTH
        APIPERM --> PERM
    end

    subgraph UTILS_LAYER["Utilities"]
        UTILS[lib/utils.ts\nformatCurrency\ngenerateOrderNumber\ngenerateSKU\ncalculateStockStatus]
        GST[lib/gst-utils.ts\ncalculateGST\ncgst sgst igst]
        DASHDATA[lib/dashboard-data.ts\ngetDashboardStats\ngetEnhancedStats]
        ALERTS[lib/generate-alerts.ts\ngenerateAlerts\ncreates Alert records]
        EXCEL[lib/excel-processor.ts\nparseExcel\nprocessRows safe-fail]
        WA[lib/whatsapp/\nwhatsapp-service.ts\nWhatsAppService class]
        DASHDATA --> DB
        ALERTS --> DB
        ALERTS --> UTILS
        EXCEL --> DB
        WA --> DB
    end

    subgraph API_ROUTES["API Routes (examples)"]
        ORDERS[/api/orders]
        INVENTORY[/api/inventory/cloth]
        CUSTOMERS[/api/customers]
        REPORTS[/api/reports/financial]
    end

    subgraph PAGES["Pages (examples)"]
        NEW_ORDER[orders/new/page.tsx]
        DASHBOARD[dashboard/page.tsx]
        CUSTOMER_DETAIL[customers/:id/page.tsx]
    end

    %% Pages call APIs
    NEW_ORDER -->|fetch| ORDERS
    NEW_ORDER -->|fetch| INVENTORY
    NEW_ORDER -->|fetch| CUSTOMERS
    DASHBOARD -->|fetch| REPORTS

    %% APIs use lib layer
    ORDERS --> APIPERM
    ORDERS --> UTILS
    ORDERS --> GST
    ORDERS --> DB
    INVENTORY --> APIPERM
    INVENTORY --> UTILS
    INVENTORY --> DB
    REPORTS --> APIPERM
    REPORTS --> DASHDATA

    %% Customer detail server-side
    CUSTOMER_DETAIL --> AUTH
    CUSTOMER_DETAIL --> DB

    style DB_LAYER fill:#eff6ff,stroke:#3b82f6
    style AUTH_LAYER fill:#fdf4ff,stroke:#c026d3
    style UTILS_LAYER fill:#f0fdf4,stroke:#16a34a
    style API_ROUTES fill:#fff7ed,stroke:#ea580c
    style PAGES fill:#fafaf9,stroke:#78716c
```

---

## 18. Component Tree — Order Detail Page

```mermaid
graph TD
    ROOT["/orders/:id/page.tsx\nServer Component"] -->|prisma.order.findUnique| DATA[(Order + all relations\nfetched server-side)]

    ROOT --> LAYOUT[DashboardLayout.tsx\nSidebar + Header]
    ROOT --> BREADCRUMB[Breadcrumb\nHome → Orders → #ORD-XXXX]
    ROOT --> HEADER[Page Header\nOrder number + Status + Customer link]

    ROOT --> C1[OrderActions.tsx\nStatus update buttons]
    ROOT --> C2[OrderHistory.tsx\nAudit trail list]
    ROOT --> C3[PaymentInstallments.tsx\nPayment schedule]
    ROOT --> C4[OrderItemEdit.tsx\nEdit garment/fabric per item]
    ROOT --> C5[SplitOrderDialog.tsx\nSplit into 2 orders]
    ROOT --> C6[RecordPaymentDialog.tsx\nRecord cash/UPI payment]
    ROOT --> C7[PrintInvoiceButton.tsx\nGenerate PDF invoice]
    ROOT --> C8[EditMeasurementDialog.tsx\nUpdate customer measurements]
    ROOT --> C9[OrderItemDetailDialog.tsx\nFull item detail view]
    ROOT --> C10[AssignTailorDialog.tsx\nAssign tailor to item]
    ROOT --> C11[SendWhatsAppButton.tsx\nSend status message]

    C1 -->|PATCH| API1[/api/orders/:id/status]
    C3 -->|GET POST| API2[/api/orders/:id/installments]
    C3 -->|PATCH| API3[/api/installments/:id]
    C4 -->|GET| API4[/api/inventory/cloth]
    C4 -->|PATCH| API5[/api/orders/:id/items/:itemId]
    C5 -->|POST| API6[/api/orders/:id/split]
    C6 -->|POST| API7[/api/orders/:id/payments]
    C8 -->|PATCH| API8[/api/measurements/:id]
    C10 -->|GET| API9[/api/admin/users]
    C10 -->|PATCH| API5
    C11 -->|GET| API10[/api/whatsapp/templates]
    C11 -->|POST| API11[/api/whatsapp/send]

    API1 -->|atomic| DB1[(Order + ClothInventory\n+ StockMovement\n+ OrderHistory)]
    API6 -->|atomic| DB2[(Order×2 + OrderItem\n+ StockMovement + OrderHistory)]
    API7 -->|atomic| DB3[(PaymentInstallment\n+ Order.balanceAmount)]
    API11 --> DB4[(WhatsAppMessage log)]

    style ROOT fill:#dbeafe,stroke:#3b82f6
    style DATA fill:#f5f3ff,stroke:#8b5cf6
    style DB1 fill:#dcfce7,stroke:#22c55e
    style DB2 fill:#dcfce7,stroke:#22c55e
    style DB3 fill:#dcfce7,stroke:#22c55e
```

---

*Render these diagrams at https://mermaid.live by pasting any code block.*
*Or install the Mermaid extension for VS Code: `Markdown Preview Mermaid Support`.*
*All diagrams reflect codebase state as of May 2026 (Phase 2: Excel VBA, Production Board, 22-field measurements, status tab bar).*
