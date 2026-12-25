# PayrollOS — Next.js frontend starter

A responsive payroll management UI prototype based on the supplied Payroll Web Application BRD.

## Included
- Dashboard with payroll KPIs, processing progress, statutory readiness, cost trend and employee exceptions.
- Employee directory with search, status filter, sample employee data and import/add actions.
- Payroll run page with the eight-stage payroll workflow and run history.
- Inputs, Masters, Approvals, Payments, Compliance and Administration section entry points.
- Report catalog for the eight BRD report specifications.
- Company and pay-period selectors, notification panel, mobile navigation and toast feedback.

## Run locally

Requirements: Node.js 20.9+.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Important implementation notes
- This is a frontend prototype using illustrative/mock data. It does not connect to a database, calculate statutory payroll, authenticate users, generate real exports, or execute payments.
- Replace mock data and toast handlers with API calls and role-aware server actions.
- Keep statutory rates and calculation rules configurable and effective-dated; do not hard-code them.
- Implement server-side RBAC, tenant/company isolation, field-level masking, immutable audit events, maker-checker segregation and secure file handling before production.
- The sample figures are illustrative and are not statutory calculation advice.

## Suggested next implementation slices
1. Add authentication and company-scoped RBAC.
2. Build employee detail and effective-dated salary revision forms.
3. Implement input batch upload, mapping, validation and approval.
4. Connect payroll run APIs and calculation trace drilldowns.
5. Add payment, statutory liability, journal reconciliation and secure report exports.
