# Color & Typography Documentation

## 🎨 Brand Color Palette

### Primary Colors (Dark Blue)
| Token Name | HEX Code | Usage Description | Notes |
|------------|----------|-------------------|-------|
| `brand-dark-blue-900` | `#0A1425` | Darkest shade for depth | Derived shade |
| `brand-dark-blue` | `#0F203A` | Main dark blue - Cards, Statistics Bar, Navbar, Hero gradient top | Base color |
| `brand-dark-blue-700` | `#1A2F52` | Lighter shade for hover states | Derived shade |

### Secondary Colors (Light Purple/Lavender)
| Token Name | HEX Code | Usage Description | Notes |
|------------|----------|-------------------|-------|
| `brand-purple` | `#BFA4F6` | Main purple - Primary buttons, Healthcare Jobs Card, Hero gradient bottom | Base color |
| `brand-purple-600` | `#AB8BE3` | Darker purple for hover states | Derived shade |

### Accent Colors (Sky Blue)
| Token Name | HEX Code | Usage Description | Notes |
|------------|----------|-------------------|-------|
| `brand-sky-blue` | `#78B9F5` | Study Abroad Card background | Base color |

### Neutral Colors
| Token Name | HEX Code | Usage Description | Notes |
|------------|----------|-------------------|-------|
| `brand-white` | `#FFFFFF` | Main text color, white sections, Career Launchpad white section | Base color |

## 🎯 Semantic Design Tokens

### Component Usage
| Component | Background Color | Text Color | Token |
|-----------|-----------------|------------|-------|
| **Hero Section** | Gradient `#0F203A` → `#BFA4F6` | `#FFFFFF` | `.gradient-hero` |
| **Primary Buttons** | `#BFA4F6` | `#FFFFFF` | `bg-primary text-primary-foreground` |
| **Dark Blue Cards** | `#0F203A` | `#FFFFFF` | `bg-secondary text-secondary-foreground` |
| **Sky Blue Card** | `#78B9F5` | `#FFFFFF` | `bg-accent text-accent-foreground` |
| **Purple Card** | `#BFA4F6` | `#FFFFFF` | `bg-primary text-primary-foreground` |
| **White Section** | `#FFFFFF` | `#0F203A` | `bg-card text-card-foreground` |
| **Statistics Bar** | `#0F203A` | `#FFFFFF` | `bg-secondary text-secondary-foreground` |
| **Navbar** | `#0F203A` | `#FFFFFF` | `bg-secondary text-secondary-foreground` |

## 📝 Typography System

### Font Families
| Type | Font Family | Weight | Usage |
|------|-------------|--------|-------|
| Primary Font | Geist | 400, 500, 600, 700 | All text content |
| Monospace Font | Geist Mono | 400, 500 | Code snippets |

### Font Sizes & Usage
| Text Type | Font Size | Font Weight | Line Height | Usage | Tailwind Class |
|-----------|-----------|-------------|-------------|-------|----------------|
| H1 | 48px | Bold (700) | 120% | Hero headings | `text-5xl font-bold leading-tight` |
| H2 | 36px | Semi-Bold (600) | 120% | Section headings | `text-4xl font-semibold leading-tight` |
| H3 | 28px | Medium (500) | 130% | Sub-headings | `text-3xl font-medium leading-snug` |
| Body | 16px | Regular (400) | 150% | Paragraph text | `text-base font-normal leading-relaxed` |
| Button | 14px | Medium (500) | 100% | Buttons / CTAs | `text-sm font-medium` |
| Caption | 12px | Regular (400) | 140% | Labels / hints | `text-xs leading-normal` |

## 🛠️ Implementation Rules

### ✅ Allowed
- Use semantic tokens: `bg-primary`, `bg-secondary`, `bg-accent`
- Use brand tokens: `bg-brand-dark-blue`, `bg-brand-purple`, `bg-brand-sky-blue`
- Use gradient utility: `gradient-hero`
- Tailwind theme colors via `theme.extend.colors`
- CSS variables from `:root`

### ❌ Not Allowed
- Inline styles with hardcoded HEX values
- Random colors outside the palette
- Third-party component default colors
- Mixing multiple font families

## 📋 Usage Examples

### Buttons
\`\`\`tsx
// Primary Button (Purple)
<Button className="bg-primary text-primary-foreground hover:bg-primary/90">
  Start Your Journey
</Button>

// Secondary Button (Dark Blue)
<Button className="bg-secondary text-secondary-foreground hover:bg-secondary/90">
  Learn More
</Button>
\`\`\`

### Cards
\`\`\`tsx
// Dark Blue Card
<Card className="bg-secondary text-secondary-foreground">
  <CardContent>Career Launchpad Content</CardContent>
</Card>

// Sky Blue Card
<Card className="bg-accent text-accent-foreground">
  <CardContent>Study Abroad Content</CardContent>
</Card>

// Purple Card
<Card className="bg-primary text-primary-foreground">
  <CardContent>Healthcare Jobs Abroad</CardContent>
</Card>
\`\`\`

### Hero Section with Gradient
\`\`\`tsx
<section className="gradient-hero min-h-screen">
  <h1 className="text-5xl font-bold text-white">Welcome</h1>
</section>
\`\`\`

## 🔒 Strict Compliance
All colors and fonts MUST follow this documentation. No exceptions without explicit approval.
