# Design Guidelines: AI Career Guidance Platform

## Design Approach
**Selected System:** Material Design with Linear-inspired minimalism
**Justification:** This productivity-focused application requires clarity, trust, and seamless workflow progression. Material Design provides excellent patterns for multi-step interfaces while Linear's aesthetic adds modern sophistication.

## Core Design Elements

### Color Palette
**Light Mode:**
- Primary: 250 85% 60% (vibrant purple-blue for trust and innovation)
- Surface: 0 0% 100% (pure white)
- Surface Variant: 240 20% 97% (subtle gray backgrounds)
- Text Primary: 240 10% 15% (near-black)
- Text Secondary: 240 8% 45% (medium gray)
- Border: 240 10% 90% (light borders)
- Success: 145 65% 50% (skill completion states)
- Accent: 280 60% 55% (AI interaction highlights)

**Dark Mode:**
- Primary: 250 70% 65% (slightly desaturated purple-blue)
- Surface: 240 8% 12% (deep charcoal)
- Surface Variant: 240 7% 16% (elevated surfaces)
- Text Primary: 0 0% 95% (off-white)
- Text Secondary: 240 5% 65% (light gray)
- Border: 240 8% 25% (subtle borders)

### Typography
- **Primary Font:** Inter (Google Fonts) - excellent readability for forms and data
- **Display Font:** Inter (600-700 weights for headers)
- **Scale:** 
  - Display: text-4xl to text-5xl (step headers)
  - Heading: text-2xl to text-3xl (section titles)
  - Body: text-base (primary content)
  - Caption: text-sm (helper text, metadata)
- **Line Height:** Generous 1.6-1.7 for body text, 1.2 for headings

### Layout System
**Spacing Primitives:** Tailwind units of 3, 4, 6, 8, 12, 16, 20
- Component spacing: p-6 to p-8
- Section spacing: py-12 to py-16
- Gap between elements: gap-4 to gap-6
- Max-width containers: max-w-6xl for content, max-w-4xl for forms

### Component Library

**Progress Stepper:**
- Horizontal stepper showing all 3 steps at top of interface
- Active step: Primary color with bold text and filled circle
- Completed steps: Success color with checkmark icon
- Upcoming steps: Border-only circles with secondary text
- Connecting lines between steps show progress visually

**Step Cards:**
- Each step occupies full viewport with centered content card
- Card design: Surface color, rounded-2xl, shadow-lg
- Max-width: max-w-3xl for optimal reading and form interaction
- Padding: p-8 to p-12 depending on viewport

**AI Interaction Zones:**
- Chat-like interface for "Find My Interest" questionnaire
- AI messages: Left-aligned with subtle background (Surface Variant)
- User responses: Right-aligned with Primary color background
- Typing indicators: Animated dots in Accent color
- AI avatar: Gradient circle with sparkle icon (top-left of messages)

**Form Elements:**
- Input fields: Large touch targets (h-12), rounded-lg, border with focus ring
- Textareas: Minimum h-32 for thoughtful responses
- Radio/checkbox groups: Generous spacing (gap-4), clear labels
- Primary buttons: bg-primary, text-white, rounded-lg, px-8 py-3, shadow-md
- Secondary buttons: border-2, rounded-lg, px-8 py-3, hover state with subtle bg

**Content Cards (Steps 2 & 3):**
- Learning resource cards: Grid layout (grid-cols-1 md:grid-cols-2)
- Job position cards: Stacked list with hover elevation
- Each card: p-6, rounded-xl, border, hover:shadow-md transition
- Include icons (from Heroicons) for categorization
- Tags/badges: Pill-shaped, text-xs, px-3 py-1, rounded-full

**Navigation:**
- Bottom action bar: Sticky positioning, shadow-lg, p-4
- Back/Next buttons with clear labeling
- Progress percentage indicator (subtle, top-right of stepper)

### Animations
**Minimal, Purposeful Motion:**
- Step transitions: Gentle slide + fade (300ms ease-in-out)
- Card hover states: Scale 1.01 + shadow increase (200ms)
- AI message appearance: Slide-up fade-in (400ms with stagger)
- Button interactions: Built-in hover/active states only
- Progress updates: Smooth width transitions on stepper (500ms)

## Page Structure

### Landing/Welcome Screen
- Hero section (70vh): Centered content with compelling headline
- Background: Subtle gradient from Primary (10% opacity) to transparent
- Headline: "Discover Your Path Forward" (text-5xl, font-bold)
- Subheadline: Brief explanation of 3-step process (text-xl, text-secondary)
- Primary CTA: "Start Your Journey" button (prominent, Primary color)
- Three preview cards below hero showing each step with icon + brief description
- Footer: Minimal with privacy/terms links

### Step 1: Find My Interest
- Conversational interface taking 60% viewport height
- Question appears with subtle animation
- Multiple choice, rating scales, or open-ended text inputs
- 5-7 questions total with progress indicator
- AI-generated follow-up questions based on responses

### Step 2: Acquire Skills
- Results summary card at top: "Based on your interests, we recommend..."
- Categorized learning roadmap (Beginner → Intermediate → Advanced)
- Resource cards in 2-column grid: Course name, platform, duration, difficulty badge
- Each resource has "Add to Plan" button
- Sidebar showing selected resources count
- "Continue to Positions" sticky button

### Step 3: Find Positions
- Job/position listings in card format
- Each card: Company/org, role title, key requirements (3-4 bullets), match percentage
- Filter controls: Experience level, location type, industry
- "Save Position" heart icon on each card
- "View Saved Positions" floating action button
- Final CTA: "Export Your Career Plan" or "Schedule Consultation"

## Images

**Hero Image:**
- Placement: Background of landing hero section
- Style: Abstract illustration of career pathway/journey (minimalist, geometric)
- Treatment: Subtle blur, low opacity (20-30%), layered behind content
- Fallback: Linear gradient if image unavailable

**Step Icons/Illustrations:**
- Step 1: Magnifying glass over lightbulb (discovery theme)
- Step 2: Stack of books with upward arrow (growth theme)
- Step 3: Target with checkmark (achievement theme)
- Style: Line-art, single color (Primary), medium weight strokes

**AI Avatar:**
- Small gradient circle (40x40px) with sparkle/star icon
- Colors: Gradient from Primary to Accent
- Placement: Next to AI-generated messages

No photographic images required - focus on clean iconography and purposeful illustrations that enhance usability without distraction.

## Key Principles
- **Clarity First:** Every element serves the user's progress through the 3-step journey
- **Trust Building:** Professional aesthetic with AI transparency (show when AI is processing)
- **Mobile-First Responsive:** All interactions optimized for touch (minimum 44px touch targets)
- **Accessibility:** WCAG AA contrast ratios, semantic HTML, keyboard navigation support
- **Performance:** Lazy-load step content, optimize transitions, minimal animation overhead