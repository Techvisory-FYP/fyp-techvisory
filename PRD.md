# FYP.Techvisory Landing Page - Product Requirements Document

A comprehensive consultation platform landing page for university students seeking expert guidance on Final Year Projects across IoT, Electronics, Web Applications, and Data Dashboard domains.

**Experience Qualities**: 
1. **Professional Trust** - Clean, academic-friendly design that instills confidence in technical expertise
2. **Accessible Clarity** - Information hierarchy that makes complex technical services easily understandable
3. **Conversion-Focused** - Strategic placement of CTAs and social proof to drive WhatsApp consultations

**Complexity Level**: Content Showcase (information-focused)
  - Primary focus on presenting services, pricing, and building trust through testimonials and portfolio examples while incorporating lead capture forms

## Essential Features

### Hero Section with Dual CTAs
- **Functionality**: Split-layout hero with compelling headline, service bullets, and two primary conversion paths
- **Purpose**: Immediately communicate value proposition and provide instant contact options
- **Trigger**: Page load, prominent above-the-fold placement
- **Progression**: View headline → Read service bullets → Choose WhatsApp chat or book free call → Convert
- **Success criteria**: Clear understanding of services offered and easy access to consultation booking

### Services Grid with Technical Details
- **Functionality**: Four-card grid showcasing IoT, Electronics, Web Apps, and Dashboard specializations with tech stack details
- **Purpose**: Demonstrate technical depth and help students identify relevant service categories
- **Trigger**: Scroll engagement below hero section
- **Progression**: Scan service cards → Read technical specs → Identify relevant service → Proceed to contact
- **Success criteria**: Students can match their project needs to available services

### Pricing Packages with Feature Comparison
- **Functionality**: Three-tier pricing table (Starter/Builder/Capstone) with feature checkmarks and plan selection
- **Purpose**: Transparent pricing builds trust and helps students choose appropriate service level
- **Trigger**: User scrolling to pricing section or clicking pricing links
- **Progression**: Compare packages → Select appropriate tier → Open contact form with plan prefilled → Submit lead
- **Success criteria**: Clear understanding of value at each price point and easy plan selection

### Portfolio Showcase with Project Modals
- **Functionality**: Carousel of sample projects with detailed modal overlays showing tech stacks and outcomes
- **Purpose**: Build credibility through concrete examples of successful FYP completions
- **Trigger**: User exploring portfolio section, clicking project tiles
- **Progression**: Browse project thumbnails → Click for details → Review tech stack → Gain confidence → Contact for consultation
- **Success criteria**: Visitors can envision successful project outcomes and technical approaches

### Lead Capture Form with Intelligent Routing
- **Functionality**: Comprehensive form capturing student details, project requirements, and timeline with backend submission
- **Purpose**: Qualify leads and provide structured information for consultation preparation
- **Trigger**: CTA clicks, pricing plan selection, contact page visits
- **Progression**: Fill personal details → Describe project → Set timeline → Submit → Receive confirmation → Await contact
- **Success criteria**: High-quality lead information captured for effective follow-up

## Edge Case Handling

- **Form validation errors**: Inline validation with constructive messaging for incomplete or invalid inputs
- **Network connectivity issues**: Graceful loading states and offline fallback messaging for form submissions
- **Mobile viewport constraints**: Responsive design adaptation with collapsible navigation and touch-optimized CTAs
- **WhatsApp deep linking failures**: Fallback to direct phone number display if WhatsApp app unavailable
- **Image loading failures**: SVG placeholders and optimized alt text for all portfolio and service images

## Design Direction

The interface should convey academic professionalism with tech startup energy - trustworthy enough for university stakeholders while modern enough to appeal to engineering students, balancing detailed technical information with clean visual hierarchy.

## Color Selection

Complementary (orange primary with teal accent)
The warm orange communicates energy and innovation while the cool teal provides professional balance, creating visual interest without overwhelming the technical content.

- **Primary Color**: Vibrant Orange `oklch(0.76 0.15 55)` - Conveys innovation, energy, and approachability for tech consultation
- **Secondary Colors**: 
  - Dark Navy `oklch(0.13 0.02 250)` for professional text and headers
  - Light Cream `oklch(0.97 0.02 55)` for warm, approachable background sections
- **Accent Color**: Emerald Green `oklch(0.70 0.13 160)` for success states, testimonials, and positive CTAs
- **Foreground/Background Pairings**: 
  - Primary Orange: White text `oklch(1 0 0)` - Ratio 4.6:1 ✓
  - Dark Navy: Light Cream text `oklch(0.97 0.02 55)` - Ratio 12.8:1 ✓
  - Accent Emerald: White text `oklch(1 0 0)` - Ratio 4.9:1 ✓
  - Light Cream: Dark Navy text `oklch(0.13 0.02 250)` - Ratio 12.8:1 ✓

## Font Selection

Inter provides excellent readability for technical content while Poppins adds friendly approachability to headings, creating a balance between academic professionalism and startup energy.

- **Typographic Hierarchy**: 
  - H1 (Hero Title): Poppins Bold/48px/tight letter spacing
  - H2 (Section Headers): Poppins SemiBold/32px/normal spacing  
  - H3 (Card Titles): Poppins Medium/24px/normal spacing
  - Body Text: Inter Regular/16px/relaxed line height
  - Technical Lists: Inter Medium/14px/compact spacing
  - CTAs: Inter SemiBold/16px/wide letter spacing

## Animations

Subtle scroll-triggered animations enhance the professional feel without distracting from technical content consumption, with purposeful motion that guides attention to key conversion points.

- **Purposeful Meaning**: Gentle fade-ins for service cards build anticipation, while CTA button micro-interactions encourage engagement
- **Hierarchy of Movement**: Hero elements animate first to establish hierarchy, followed by services grid, then pricing cards to guide logical progression

## Component Selection

- **Components**: 
  - Cards for services and pricing with hover elevation effects
  - Accordion for FAQ section with smooth expand/collapse
  - Dialog modals for portfolio project details and consultation booking
  - Carousel for testimonials and portfolio showcase
  - Form components with validation states for lead capture
- **Customizations**: 
  - Custom WhatsApp floating button with brand orange styling
  - Sticky header with transparent background blur effect
  - Portfolio modal with tech stack chip components
- **States**: 
  - Button hover with subtle scale and shadow increase
  - Form inputs with focus rings in brand orange
  - Loading states for form submission with spinner
- **Icon Selection**: 
  - Phosphor icons for technical services (CircuitryIcon, CodeIcon, ChartBarIcon)
  - WhatsApp logo for contact CTAs
  - Check icons for feature comparisons in pricing
- **Spacing**: 
  - Section padding: py-16 (desktop) py-12 (mobile)
  - Card spacing: gap-6 for grid layouts
  - Content max-width: max-w-6xl for optimal reading
- **Mobile**: 
  - Single-column service cards stack on mobile
  - Sticky bottom CTA bar appears on mobile screens
  - Hamburger navigation menu for mobile header
  - Touch-optimized button sizes (min 44px)