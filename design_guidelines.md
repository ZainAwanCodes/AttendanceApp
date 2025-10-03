# Attendance Management System - Design Guidelines

## Design Approach: Material Design (Modern Educational)
**Justification**: Utility-focused educational tool requiring clear information hierarchy, data visualization, and consistent patterns. Material Design provides excellent data-dense layouts with visual clarity.

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Primary: 220 85% 55% (Deep Blue - trust, academic)
- Primary Variant: 220 85% 45% (Darker blue for depth)
- Background: 0 0% 98% (Soft white)
- Surface: 0 0% 100% (Pure white cards)
- Text Primary: 220 20% 15% (Near black)
- Text Secondary: 220 15% 45% (Medium gray)
- Success (Present): 145 65% 45% (Green)
- Error (Absent): 0 75% 55% (Red)
- Warning: 35 95% 50% (Amber for statistics)

**Dark Mode:**
- Primary: 220 85% 65% (Lighter blue for contrast)
- Primary Variant: 220 85% 75%
- Background: 220 20% 8% (Deep dark blue-gray)
- Surface: 220 18% 12% (Elevated dark cards)
- Text Primary: 0 0% 95% (Near white)
- Text Secondary: 220 10% 70% (Light gray)
- Success: 145 60% 55%
- Error: 0 70% 60%
- Warning: 35 90% 60%

### B. Typography
- **Primary Font**: Inter (via Google Fonts) - clean, modern, excellent readability
- **Headings**: 600-700 weight, tracking tight
- **Body**: 400-500 weight, 1.5 line height
- **Data/Numbers**: 500-600 weight (attendance stats)
- **Sizes**: text-sm (12px), text-base (16px), text-lg (18px), text-xl (20px), text-2xl (24px), text-3xl (30px)

### C. Layout System
**Spacing Units**: Tailwind units of 2, 4, 6, 8, 12, 16, 20 (p-2, m-4, gap-6, etc.)
- Consistent card padding: p-6
- Section spacing: mb-8 or mb-12
- Grid gaps: gap-4 or gap-6
- Button padding: px-6 py-3

### D. Component Library

**Navigation:**
- Bottom Navigation Bar: Fixed position, 3 tabs (Home, History, Settings)
- Icons: Use Heroicons (outline for inactive, solid for active)
- Active indicator: Bold text + primary color icon + subtle bottom border

**Cards:**
- Rounded corners: rounded-xl (12px)
- Shadow: shadow-md in light mode, subtle border in dark mode
- Hover state: Slight scale (scale-105) + increased shadow
- Subject cards: Full width with subject name, last attendance date, statistics preview

**Data Display:**
- Student List: Card-based layout with avatar placeholder (circle with initials), name, roll number
- Attendance Status: Chips/badges (rounded-full, px-3 py-1) - Green for present, Red for absent, Gray for not marked
- Statistics Section: 3-column grid showing Total/Present/Absent counts with large numbers
- Pie Chart: fl_chart equivalent (Chart.js or Recharts), primary/success/error colors, centered with legend

**Forms & Inputs:**
- Search Bar: Full-width, rounded-lg, with search icon (Heroicon), placeholder text, sticky on scroll
- Subject Selector: Dropdown or chip group with active state indication
- Date Picker: Calendar icon trigger, modern date selector overlay
- Checkboxes: Material-style with smooth transitions for attendance marking

**Buttons:**
- Primary CTA: Solid background, white text, rounded-lg, shadow-sm
- Floating Save Button: Fixed bottom-right (bottom-20 right-6), circular or pill-shaped, primary color, shadow-lg
- Secondary: Outline variant with primary color border
- Icon Buttons: Square/circular, subtle hover background

**Student Profile Modal:**
- Overlay: Backdrop blur + dark overlay (bg-black/50)
- Modal Card: Centered, max-w-md, rounded-2xl, p-8
- Header: Large avatar with initials, name in text-2xl
- Info Grid: 2-column layout showing Roll No, Registration No
- Attendance Visualization: Progress bar or circular percentage indicator per subject
- Close Button: Top-right icon button

**Splash Screen:**
- Full viewport height (h-screen)
- Centered logo/app name with fade-in animation
- "Developed by Syntax Squad" text below
- Scrollable credits section (overflow-y-auto) with group leader highlighted
- Gradient background: Primary to primary-variant diagonal

**Theme Toggle:**
- Switch component in Settings page
- Moon/Sun icon (Heroicons)
- Smooth transition for theme change (transition-colors duration-300)

### E. Data Visualization
- **Pie Chart**: Chart.js with doughnut variant, 70% cutout, present (green) vs absent (red) segments
- **Statistics Cards**: Large numbers (text-4xl) with labels (text-sm), icon indicators
- **Attendance Grid**: Table-like layout with alternating row backgrounds, sticky header

### F. Animations (Minimal)
- Splash Screen: Fade-in only (opacity transition)
- Page Transitions: None (instant navigation)
- Hover States: Subtle scale/shadow changes
- Modal: Fade + slide-up entrance
- Save Button: Pulse animation when attendance data changes

### G. Responsive Behavior
- Mobile: Single column, full-width cards, bottom nav sticky
- Tablet: 2-column grids where appropriate
- Desktop: Max-width container (max-w-6xl), 3-column statistics

## Critical Implementation Notes
- All inputs maintain consistent dark mode styling (dark surface backgrounds, light text)
- Bottom navigation must have proper safe area padding for mobile devices
- Student roll numbers display with "245" prefix (e.g., "245280")
- Persistent theme preference stored immediately on toggle
- Search filter updates in real-time (no submit button)
- Attendance data saved per subject per date (no duplicates)
- Profile modal accessible from student list items (tap/click anywhere on card)