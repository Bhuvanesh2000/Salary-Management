# Salary Management Tool - Design, Execution & Lessons Learned

## 1. Project Goal & Requirements
The objective was to build a robust, scalable Salary Management System for an HR Manager persona, capable of handling 10,000+ employee records with high performance.

### Key Delivered Features:
- **Full CRUD Suite**: Add, View, Edit, and Soft-Delete employees.
- **Advanced Dashboard**: Real-time analytics (Min, Max, Avg) grouped by Country and filterable by Job Title.
- **Audit & History**: Full record versioning (Paper_Trail) and soft-deletion (acts_as_paranoid).
- **Modern UI**: Dark-themed, responsive interface with custom aesthetics and high usability.

---

## 2. Technical Stack & Architecture
- **Backend**: Ruby on Rails 8.1 (API Mode) + PostgreSQL.
- **Frontend**: React (Vite) + Tailwind CSS + Material UI DataGrid.
- **Communication**: RESTful JSON API with server-side pagination.
- **Testing**: Minitest (Model & Controller unit tests).

---

## 3. Data Strategy & Management

### Metadata Architecture
- **The Challenge**: Avoiding hard-coded strings in the frontend while ensuring consistency across 10,000 records.
- **Execution**: Metadata (Countries, Job Titles, Departments) is stored in `.txt` files on the backend. A central `/metadata` endpoint serves this data to the frontend, ensuring a "Single Source of Truth."
- **Seeding**: Optimized Rails seed script to handle bulk insertion of 10,000 rows.

### Multi-Currency Logic
- **Decision**: To avoid the volatility and complexity of external FX APIs for an MVP, salaries are stored and calculated in their native currency.
- **Implementation**: The system automatically maps `Country -> Currency`. Analytics are strictly grouped by `Country/Currency` to ensure mathematical integrity (no mixing USD with INR).

---

## 4. Execution Details & Design Decisions

### Audit Trail (Versioning)
- **Tool**: `paper_trail` gem.
- **Rationale**: Required for HR compliance to track salary changes over time. Every `update` creates a version snapshot, allowing for a historical audit of compensation adjustments.

### Resilience (Soft Deletes)
- **Tool**: `acts_as_paranoid` gem.
- **Decision**: Hard deleting employee data is risky for financial records. 
- **Trade-off**: Data remains in the DB with a `deleted_at` timestamp. Queries are automatically filtered, but historical data is preserved for audit.

### Dynamic Interaction (UX)
- **Real-time Defaults**: Selecting a country in the "Add/Edit" modal automatically populates the correct currency.
- **Read-only Constraints**: The `Email` field is immutable during the Edit flow to prevent identity fragmentation (enforced both in UI and Rails Strong Params).

---

## 5. Trade-offs & Alternatives Considered

### Alternative: External Exchange Rate API
- **Thought**: We considered converting all salaries to a base currency (e.g., USD) for global averages.
- **Trade-off**: Rejected for the MVP due to API dependency risk and the fact that most HR managers care about local compensation bands rather than global real-time fluctuations.

### Alternative: TanStack Table vs. MUI DataGrid
- **Thought**: TanStack offers more flexibility.
- **Trade-off**: Selected **MUI DataGrid** for its out-of-the-box performance with virtualization, which is critical for smooth scrolling through thousands of rows.

### Alternative: Custom Versioning vs. PaperTrail
- **Thought**: Building a custom `history` table.
- **Trade-off**: Selected **PaperTrail** for its reliability, battle-tested diffing logic, and seamless integration with ActiveRecord.

---

## 6. UI Modernization & Aesthetics
- **Color Palette**: Sophisticated Dark Mode using Slate and Indigo accents.
- **Aesthetic Refinements**: 
  - Backdrop blurs on modals.
  - Hover-active modern scrollbars.
  - Responsive grids for analytics cards.
- **Performance**: Virtualized list rendering and backend-level aggregations (`MIN/MAX/AVG`) ensure a "lag-free" feel despite the data volume.
