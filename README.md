# TACO - APQP Manufacturing Platform

A comprehensive web-based platform for managing Advanced Product Quality Planning (APQP) processes in automotive manufacturing. Built with React, TypeScript, and Tailwind CSS.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Usage](#usage)
- [APQP Section 1: Plan & Define](#apqp-section-1-plan--define)
- [Key Screens](#key-screens)
- [Development](#development)
- [Future Enhancements](#future-enhancements)

## Overview

TACO is a modern web application designed to streamline the APQP (Advanced Product Quality Planning) process for automotive manufacturers. The platform provides a structured approach to product development, from initial planning through production approval.

### What is APQP?

APQP is a framework of procedures and techniques used to develop products in the automotive industry, particularly for production part approval. It consists of five phases:

1. **Plan & Define** - Understand customer requirements and define program scope
2. **Product Design & Development** - Design and validate the product
3. **Process Design & Development** - Design and validate the manufacturing process
4. **Product & Process Validation** - Validate that the product meets requirements
5. **Launch, Feedback & Corrective Action** - Monitor production and improve

This application currently focuses on **Section 1: Plan & Define**.

## Features

### Core Functionality

- **Voice of Customer (VOC) Management**
  - Multi-tab interface for VOC items and QFD integration tracking
  - Advanced filtering by customer type, integration status, and collection method
  - Process flow visualization
  - Detailed item tracking with priority ratings
  - Integration status tracking

- **QFD (Quality Function Deployment)**
  - Interactive House of Quality matrix
  - Click-to-edit relationship cells (weak/moderate/strong)
  - Auto-calculated relative importance scores
  - Technical correlations (roof) display
  - Competitor comparison analysis
  - Top priority characteristics ranking
  - Toggleable help sections and legends

- **Comprehensive Section 1 Coverage**
  - Business & Marketing Plan
  - Benchmarking
  - Assumptions & Constraints
  - Reliability Studies
  - Design Goals
  - Reliability & Quality Goals
  - Preliminary BOM
  - Preliminary Process Flow
  - Preliminary Special Characteristics
  - Product Assurance Plan
  - Gate 1 Review & Approvals

### UI/UX Features

- **Collapsible Sidebar Navigation**
  - Hierarchical menu structure
  - Input/Output subsections
  - One-click expand from collapsed state
  - Active route highlighting

- **Responsive Design**
  - Desktop-optimized layout
  - Flexible grid systems
  - Smooth transitions and animations

- **Modern Component Library**
  - Reusable Card components
  - Custom Button variants
  - DataTable with row click handlers
  - PageHeader with action buttons

## Tech Stack

### Frontend Framework
- **React 18** - UI library with functional components and hooks
- **TypeScript** - Type-safe JavaScript
- **Vite 7.3.1** - Fast build tool and dev server

### Styling
- **Tailwind CSS v4** - Utility-first CSS framework
- **@tailwindcss/postcss** - PostCSS plugin
- **clsx** - Conditional class name utility

### Routing & Icons
- **React Router DOM 7** - Client-side routing
- **Lucide React** - Modern icon library

### Development Tools
- **ESLint** - Code linting
- **TypeScript ESLint** - TypeScript-specific linting
- **PostCSS** - CSS processing

## Project Structure

```
TACO/
├── src/
│   ├── components/           # Reusable UI components
│   │   ├── Button.tsx        # Button component with variants
│   │   ├── Card.tsx          # Card container component
│   │   ├── DataTable.tsx     # Table component with sorting
│   │   ├── PageHeader.tsx    # Page header with badges/actions
│   │   └── Sidebar.tsx       # Collapsible navigation sidebar
│   │
│   ├── pages/
│   │   └── section1/         # Section 1: Plan & Define screens
│   │       ├── S1Overview.tsx
│   │       ├── S1VOC.tsx                    # Voice of Customer
│   │       ├── S1QFD.tsx                    # QFD House of Quality
│   │       ├── S1BusinessPlan.tsx
│   │       ├── S1Benchmarking.tsx
│   │       ├── S1Assumptions.tsx
│   │       ├── S1ReliabilityStudies.tsx
│   │       ├── S1DesignGoals.tsx
│   │       ├── S1QualityGoals.tsx
│   │       ├── S1PreliminaryBOM.tsx
│   │       ├── S1ProcessFlow.tsx
│   │       ├── S1SpecialCharacteristics.tsx
│   │       ├── S1AssurancePlan.tsx
│   │       └── S1Gate1Review.tsx
│   │
│   ├── data/
│   │   └── mockData.ts       # Mock data for all screens
│   │
│   ├── App.tsx               # Main app component with routing
│   ├── index.css             # Global styles and Tailwind imports
│   └── main.tsx              # Application entry point
│
├── public/                   # Static assets
├── index.html                # HTML entry point
├── package.json              # Dependencies and scripts
├── tsconfig.json             # TypeScript configuration
├── tailwind.config.ts        # Tailwind CSS configuration
├── postcss.config.cjs        # PostCSS configuration
└── vite.config.ts            # Vite configuration
```

## Installation

### Prerequisites

- Node.js 18+
- npm or yarn

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd TACO
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Available Scripts

- `npm run dev` - Start development server with HMR
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Usage

### Navigation

1. **Home** - Dashboard with overview
2. **Plan & Define** - Click to view Section 1 overview
   - Expand the section to see Input and Output subsections
   - Click any screen to navigate

### Sidebar Controls

- **Collapse/Expand** - Click the arrow button next to the user profile
- **When Collapsed** - Click any icon to expand sidebar and navigate
- **Subsections** - Use chevron icons to expand/collapse Input and Output groups

### Working with VOC

1. Navigate to **S1-01 Voice of Customer (VOC)**
2. View VOC items in the main table
3. Use filters to narrow down items by:
   - Customer Type (Internal/External)
   - Integration Status (Pending/In QFD/Addressed)
   - Collection Method
4. Click on any row to view detailed information
5. Switch to **VOC → QFD Integration Tracking** tab to see linked items

### Working with QFD

1. Navigate to **S1-06 QFD (House of Quality)**
2. View program information at the top
3. Click toggle buttons to show/hide:
   - **💡 How to use** - Usage instructions
   - **🏠 Roof Correlations** - Technical correlations
4. **Interactive Matrix**:
   - Click any cell to cycle through relationship strengths:
     - Empty → △ Weak → ○ Moderate → ● Strong → Empty
   - Relative importance scores auto-calculate as you edit
5. Switch to **Top Priority Characteristics** tab to see ranked characteristics

## APQP Section 1: Plan & Define

Section 1 focuses on understanding customer requirements and defining the program scope. It consists of:

### Input Elements (S1-01 to S1-06)

1. **Voice of Customer (VOC)** - Customer requirements and needs
2. **Business & Marketing Plan** - Strategic objectives and market analysis
3. **Benchmarking** - Competitive analysis
4. **Assumptions & Constraints** - Project boundaries and limitations
5. **Reliability Studies** - Historical reliability data
6. **QFD (House of Quality)** - Translation of customer needs to engineering specs

### Output Elements (S1-07 to S1-13)

7. **Design Goals** - Target specifications
8. **Reliability & Quality Goals** - Quality targets
9. **Preliminary BOM** - Initial bill of materials
10. **Preliminary Process Flow** - High-level manufacturing process
11. **Preliminary Special Characteristics** - Critical-to-quality features
12. **Product Assurance Plan** - Quality strategy and risk mitigation
13. **Gate 1 Review & Approvals** - Deliverables checklist and approval routing

## Key Screens

### S1-01: Voice of Customer (VOC)

**Purpose**: Capture and manage customer requirements from internal and external sources.

**Features**:
- VOC Process Flow visualization (5 steps)
- Summary statistics cards
- Advanced filtering system
- Two-tab interface:
  - VOC Items & Filters
  - VOC → QFD Integration Tracking
- Detailed item view panel
- Export/Import functionality (UI ready)

**Data Fields**:
- VOC ID, Statement, Customer Type
- Importance Rating (1-5)
- Collection Method, Source, Date
- Integration Status
- Linked QFD "Hows"

### S1-06: QFD (House of Quality)

**Purpose**: Translate customer requirements into engineering characteristics using the QFD methodology.

**Features**:
- Interactive House of Quality matrix
- Click-to-edit relationship cells
- Auto-calculated relative importance
- Two-tab interface:
  - House of Quality Matrix
  - Top Priority Characteristics
- Toggleable sections:
  - How to use guide
  - Roof correlations (technical interactions)
- Always-visible legends for symbols

**QFD Components**:
- **Whats** (Customer Needs) - From VOC
- **Hows** (Technical Characteristics) - Engineering specs
- **Relationship Matrix** - Strength of impact (Strong ●, Moderate ○, Weak △)
- **Roof** - Technical correlations (++, +, -, --)
- **Importance Weights** - Customer priorities (1-5)
- **Competitive Analysis** - Benchmark comparison
- **Target Values** - Engineering targets
- **Relative Importance** - Calculated priority scores

**Calculation**:
```
Relative Importance = Σ(Customer Importance × Relationship Strength)
where:
  Strong = 9
  Moderate = 3
  Weak = 1
```

### S1-13: Gate 1 Review & Approvals

**Purpose**: Track completion of all Section 1 deliverables and manage approval workflow.

**Features**:
- Deliverables checklist with completion tracking
- Overall completion percentage
- Gate decision display (Approve/Conditional/Reject)
- Conditions to close tracking
- Approval routing with status tracking
- Generate Gate 1 pack (PDF)

## Development

### Component Architecture

**Reusable Components**:
- `Button` - Variants: primary, outline, ghost, danger
- `Card` - Container with optional title
- `DataTable` - Sortable table with row click handlers
- `PageHeader` - Consistent header with badges and actions
- `Sidebar` - Navigation with collapsible sections

### State Management

Currently using React hooks:
- `useState` - Component state
- `useMemo` - Computed values (QFD importance calculations)
- React Router - Navigation state

### Styling Approach

**Tailwind CSS v4** with custom theme:
```css
@theme {
  --color-sidebar-bg: #f9fafb;
  --color-sidebar-text: #111827;
  --color-sidebar-text-secondary: #6b7280;
  --color-sidebar-hover: #f3f4f6;
  --color-sidebar-active: #e5e7eb;
}
```

### Adding New Screens

1. Create component in `src/pages/section1/`
2. Import and add route in `App.tsx`
3. Add navigation item to `Sidebar.tsx`
4. Create mock data in `src/data/mockData.ts`

Example:
```tsx
// App.tsx
<Route path="/section1/new-screen" element={<S1NewScreen />} />

// Sidebar.tsx
{ id: 's1-14', label: 'S1-14 New Screen', path: '/section1/new-screen' }
```

## Future Enhancements

### Planned Features

**Backend Integration**:
- REST API integration
- Database persistence
- User authentication and authorization
- Real-time collaboration

**QFD Enhancements**:
- Import VOC items directly from VOC screen
- Export matrix to Excel/PDF
- Save multiple QFD versions
- Visual roof diagram (diamond-shaped correlation matrix)
- Drag-and-drop row/column reordering

**VOC Improvements**:
- Bulk import from CSV/Excel
- VOC item approval workflow
- Customer segmentation
- Voice-to-text capture

**General Improvements**:
- Dark mode support
- Multi-language support
- Advanced search across all sections
- Dashboard with analytics
- Gantt chart for timeline tracking
- Document attachment management
- Email notifications
- Audit trail and version history

**Additional APQP Sections**:
- Section 2: Product Design & Development
- Section 3: Process Design & Development
- Section 4: Product & Process Validation
- Section 5: Launch, Feedback & Corrective Action

### Technical Debt

- Add comprehensive unit tests (Jest, React Testing Library)
- Add E2E tests (Playwright/Cypress)
- Implement error boundaries
- Add loading states and skeleton screens
- Implement proper form validation
- Add accessibility improvements (ARIA labels, keyboard navigation)
- Optimize bundle size with code splitting

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is proprietary software. All rights reserved.

## Support

For questions or support, please contact the development team.

---

**Built with ❤️ for automotive manufacturing excellence**
