<!-- produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter -->
# Architecture

Feature groups are route areas named by their first path segment, not business features, and the edges are static evidence, not observed traffic.

```mermaid
flowchart LR
  subgraph frontend["Pages and clients"]
    f0["admin: 1 page, 2 files"]
    f1["alerts: 2 pages, 4 files"]
    f2["auth: 0 pages, 1 file"]
    f4["bulk-upload: 1 page, 1 file"]
    f5["customers: 5 pages, 14 files"]
    f6["dashboard: 1 page, 2 files"]
    f7["design-uploads: 0 pages, 1 file"]
    f8["enquiries: 1 page, 1 file"]
    f10["expenses: 1 page, 1 file"]
    f11["garment-patterns: 0 pages, 1 file"]
    f12["garment-types: 4 pages, 4 files"]
    f14["home: 1 page, 1 file"]
    f15["installments: 0 pages, 1 file"]
    f16["inventory: 3 pages, 12 files"]
    f17["login: 1 page, 1 file"]
    f18["measurements: 0 pages, 1 file"]
    f19["order: 1 page, 1 file"]
    f20["orders: 4 pages, 15 files"]
    f21["production: 2 pages, 3 files"]
    f22["public: 0 pages, 1 file"]
    f23["purchase-orders: 3 pages, 5 files"]
    f24["reports: 5 pages, 6 files"]
    f25["settings: 0 pages, 1 file"]
    f26["suppliers: 0 pages, 1 file"]
    f27["track: 1 page, 1 file"]
    f28["users: 0 pages, 1 file"]
    f29["whatsapp: 0 pages, 1 file"]
  end
  subgraph api["API"]
    a0["admin: 4 endpoints"]
    a1["alerts: 7 endpoints"]
    a2["auth: 2 endpoints"]
    a3["barcode: 3 endpoints"]
    a4["bulk-upload: 4 endpoints"]
    a5["customers: 12 endpoints"]
    a6["dashboard: 1 endpoint"]
    a7["design-uploads: 4 endpoints"]
    a8["enquiries: 3 endpoints"]
    a9["excel: 2 endpoints"]
    a10["expenses: 5 endpoints"]
    a11["garment-patterns: 6 endpoints"]
    a13["health: 1 endpoint"]
    a15["installments: 3 endpoints"]
    a16["inventory: 16 endpoints"]
    a18["measurements: 4 endpoints"]
    a20["orders: 13 endpoints"]
    a21["production: 2 endpoints"]
    a22["public: 2 endpoints"]
    a23["purchase-orders: 7 endpoints"]
    a24["reports: 4 endpoints"]
    a25["settings: 2 endpoints"]
    a26["suppliers: 1 endpoint"]
    a28["users: 1 endpoint"]
    a29["whatsapp: 4 endpoints"]
  end
  subgraph code["Code"]
    c0["admin: 8 files"]
    c1["alerts: 17 files"]
    c2["auth: 1 file"]
    c3["barcode: 9 files"]
    c4["bulk-upload: 15 files"]
    c5["customers: 14 files"]
    c6["dashboard: 14 files"]
    c7["design-uploads: 7 files"]
    c8["enquiries: 12 files"]
    c9["excel: 10 files"]
    c10["expenses: 9 files"]
    c11["garment-patterns: 8 files"]
    c13["health: 1 file"]
    c15["installments: 10 files"]
    c16["inventory: 21 files"]
    c17["login: 5 files"]
    c18["measurements: 5 files"]
    c19["order: 7 files"]
    c20["orders: 25 files"]
    c21["production: 11 files"]
    c22["public: 11 files"]
    c23["purchase-orders: 16 files"]
    c24["reports: 12 files"]
    c25["settings: 9 files"]
    c26["suppliers: 4 files"]
    c27["track: 7 files"]
    c28["users: 4 files"]
    c29["whatsapp: 9 files"]
  end
  subgraph stores["Stores"]
    s0["BusinessSettings (PostgreSQL table)"]
    s1["Order (PostgreSQL table)"]
    s2["ClothInventory (PostgreSQL table)"]
    s3["User (PostgreSQL table)"]
    s4["AccessoryInventory (PostgreSQL table)"]
    s5["AuditLog (PostgreSQL table)"]
    s6["Customer (PostgreSQL table)"]
    s7["OrderItem (PostgreSQL table)"]
    s8["PurchaseOrder (PostgreSQL table)"]
    s9["StockMovement (PostgreSQL table)"]
    s10["Alert (PostgreSQL table)"]
    s11["GarmentPattern (PostgreSQL table)"]
    s12["POItem (PostgreSQL table)"]
    s13["Expense (PostgreSQL table)"]
    s14["Measurement (PostgreSQL table)"]
    s15["OrderHistory (PostgreSQL table)"]
    s16["PaymentInstallment (PostgreSQL table)"]
    s17["SupplierPrice (PostgreSQL table)"]
    s18["AccessoryStockMovement (PostgreSQL table)"]
    s19["CustomerEnquiry (PostgreSQL table)"]
    s20["Supplier (PostgreSQL table)"]
    s21["DesignUpload (PostgreSQL table)"]
    s22["GarmentAccessory (PostgreSQL table)"]
    s23["UploadHistory (PostgreSQL table)"]
    s24["WhatsAppMessage (PostgreSQL table)"]
    s25["WhatsAppTemplate (PostgreSQL table)"]
  end
  a0 --> c0
  a1 --> c1
  a10 --> c10
  a11 --> c11
  a13 --> c13
  a15 --> c15
  a16 --> c16
  a18 --> c18
  a2 --> c2
  a20 --> c20
  a21 --> c21
  a22 --> c22
  a23 --> c23
  a24 --> c24
  a25 --> c25
  a26 --> c26
  a28 --> c28
  a29 --> c29
  a3 --> c3
  a4 --> c4
  a5 --> c5
  a6 --> c6
  a7 --> c7
  a8 --> c8
  a9 --> c9
  f0 --> a0
  f0 --> a20
  f0 --> a25
  f0 --> a5
  f1 --> a1
  f1 --> a20
  f1 --> a5
  f10 --> a10
  f10 --> a20
  f10 --> a5
  f11 --> a11
  f11 --> a20
  f11 --> a7
  f12 --> a11
  f12 --> a16
  f12 --> a20
  f12 --> a5
  f15 --> a15
  f15 --> a20
  f16 --> a16
  f16 --> a20
  f16 --> a5
  f18 --> a18
  f19 --> a22
  f2 --> a2
  f20 --> a11
  f20 --> a15
  f20 --> a16
  f20 --> a20
  f20 --> a21
  f20 --> a28
  f20 --> a29
  f20 --> a5
  f20 --> a7
  f21 --> a20
  f21 --> a21
  f21 --> a5
  f22 --> a22
  f23 --> a16
  f23 --> a20
  f23 --> a23
  f23 --> a26
  f23 --> a5
  f24 --> a24
  f25 --> a25
  f26 --> a23
  f26 --> a26
  f28 --> a28
  f29 --> a29
  f4 --> a20
  f4 --> a4
  f4 --> a5
  f5 --> a20
  f5 --> a5
  f6 --> a20
  f6 --> a5
  f6 --> a6
  f7 --> a11
  f7 --> a20
  f7 --> a7
  f8 --> a8
  c0 --> s3
  c0 --> s5
  c1 --> s0
  c1 --> s1
  c1 --> s10
  c1 --> s12
  c1 --> s17
  c1 --> s2
  c1 --> s4
  c1 --> s5
  c1 --> s8
  c10 --> s0
  c10 --> s1
  c10 --> s13
  c10 --> s9
  c11 --> s11
  c11 --> s22
  c11 --> s7
  c15 --> s0
  c15 --> s1
  c15 --> s16
  c16 --> s0
  c16 --> s1
  c16 --> s10
  c16 --> s12
  c16 --> s17
  c16 --> s18
  c16 --> s2
  c16 --> s3
  c16 --> s4
  c16 --> s5
  c16 --> s8
  c16 --> s9
  c17 --> s0
  c18 --> s14
  c19 --> s0
  c19 --> s11
  c20 --> s0
  c20 --> s1
  c20 --> s10
  c20 --> s11
  c20 --> s12
  c20 --> s14
  c20 --> s15
  c20 --> s16
  c20 --> s18
  c20 --> s19
  c20 --> s2
  c20 --> s3
  c20 --> s4
  c20 --> s5
  c20 --> s6
  c20 --> s7
  c20 --> s8
  c20 --> s9
  c21 --> s0
  c21 --> s15
  c21 --> s3
  c21 --> s5
  c21 --> s7
  c22 --> s0
  c22 --> s1
  c22 --> s19
  c23 --> s0
  c23 --> s10
  c23 --> s12
  c23 --> s18
  c23 --> s2
  c23 --> s20
  c23 --> s4
  c23 --> s5
  c23 --> s8
  c23 --> s9
  c24 --> s0
  c24 --> s1
  c24 --> s13
  c24 --> s15
  c24 --> s16
  c24 --> s2
  c24 --> s3
  c24 --> s6
  c24 --> s7
  c25 --> s0
  c25 --> s1
  c25 --> s13
  c25 --> s2
  c25 --> s4
  c25 --> s5
  c25 --> s8
  c26 --> s20
  c27 --> s0
  c27 --> s1
  c28 --> s3
  c29 --> s1
  c29 --> s24
  c29 --> s25
  c29 --> s6
  c3 --> s0
  c3 --> s2
  c3 --> s4
  c4 --> s0
  c4 --> s1
  c4 --> s10
  c4 --> s11
  c4 --> s12
  c4 --> s13
  c4 --> s14
  c4 --> s15
  c4 --> s16
  c4 --> s17
  c4 --> s2
  c4 --> s20
  c4 --> s21
  c4 --> s22
  c4 --> s23
  c4 --> s3
  c4 --> s4
  c4 --> s6
  c4 --> s7
  c4 --> s8
  c4 --> s9
  c5 --> s0
  c5 --> s14
  c5 --> s6
  c6 --> s0
  c6 --> s1
  c6 --> s10
  c6 --> s11
  c6 --> s12
  c6 --> s13
  c6 --> s15
  c6 --> s16
  c6 --> s17
  c6 --> s2
  c6 --> s3
  c6 --> s4
  c6 --> s5
  c6 --> s6
  c6 --> s7
  c6 --> s8
  c6 --> s9
  c7 --> s21
  c7 --> s7
  c8 --> s0
  c8 --> s19
  c8 --> s6
  c9 --> s0
  c9 --> s1
  c9 --> s11
  c9 --> s14
  c9 --> s2
  c9 --> s3
  c9 --> s6
  c9 --> s9
%% produced by repolens 0.3.0 caa2bc821d20 source 8cf541b77cd0 extras fastapi,sqlglot,tree-sitter
```

