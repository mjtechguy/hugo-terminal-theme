# Terminal - Hugo Theme

A retro green screen terminal-inspired Hugo theme with light/dark modes, perfect for company websites, blogs, portfolios, and documentation.

![License](https://img.shields.io/badge/license-MIT-green)
![Hugo Version](https://img.shields.io/badge/hugo-0.80%2B-blue)

## Table of Contents

- [Features](#features)
- [Quick Start](#quick-start)
- [Configuration](#configuration)
- [Content Types](#content-types)
- [Shortcodes](#shortcodes)
- [Menus & Navigation](#menus)
- [Development](#development)
- [Advanced Customization](#advanced-customization)
- [Performance](#performance)
- [PWA Support](#progressive-web-app-pwa)
- [Security](#security)
- [Getting Your Site Running](#getting-your-site-running)
- [Troubleshooting](#troubleshooting)
- [Support](#support--community)

## Features

### Design & User Experience
- **Retro Terminal Aesthetic**: Classic monochrome green on black with authentic terminal styling
- **Light/Dark Mode**: Toggle between green terminal (dark) and amber terminal (light) modes
- **Fully Responsive**: Mobile-first design that works on all devices
- **Modern Typography**: JetBrains Mono and Fira Code monospace fonts
- **Accessibility**: WCAG AAA compliant with skip links, focus styles, and screen reader support

### Content & Layouts
- **Card-Based Blog**: Modern card grid layout with configurable columns (2, 3, or 4 wide)
- **Customizable Blog Design**: Control image size, card width, excerpts, and pagination
- **Complete Company Site**: Landing page, product pages, about, contact, blog
- **Documentation Layout**: Sidebar navigation, table of contents, prev/next links
- **Custom Shortcodes**: Terminal-styled content elements

### Performance & SEO
- **Hugo Pipes Integration**: Minified, fingerprinted assets with Subresource Integrity (SRI)
- **Responsive Images**: Automatic srcset generation with lazy loading
- **SEO Optimized**: Meta tags, Open Graph, Twitter Cards
- **Structured Data**: Complete JSON-LD schemas for Organization, Article, Product, BreadcrumbList
- **PWA Support**: Progressive Web App with offline support and installable manifest

### Developer Experience
- **Modern Config Structure**: Organized `/config/_default/` with environment-specific overrides
- **Utility Partials**: Reusable functions with return values
- **Render Hooks**: Custom image and heading processing
- **Multi-language Ready**: i18n support built-in
- **Highly Customizable**: Extensive configuration options

## Quick Start

### Prerequisites

You need Hugo Extended v0.80.0 or higher. Install it:

```bash
# macOS
brew install hugo

# Linux (snap)
snap install hugo --channel=extended

# Windows (chocolatey)
choco install hugo-extended

# Verify installation (should show "extended" in version)
hugo version
```

### Installation

**Method 1: As a Hugo Module (recommended)**

```bash
# Initialize your site as a Hugo module (if not already done)
cd your-hugo-site
hugo mod init github.com/yourusername/your-site

# Add theme to config
echo '[module]
  [[module.imports]]
    path = "github.com/yourusername/hugo-terminal-theme"' >> hugo.toml

# Get the module
hugo mod get
```

**Method 2: As a Git Submodule**

```bash
cd your-hugo-site
git submodule add https://github.com/yourusername/hugo-terminal-theme.git themes/terminal
echo 'theme = "terminal"' >> hugo.toml
```

**Method 3: Manual Installation**

```bash
cd your-hugo-site
git clone https://github.com/yourusername/hugo-terminal-theme.git themes/terminal
echo 'theme = "terminal"' >> hugo.toml
```

### Testing the Theme

The theme includes an example site you can use to test:

```bash
# Clone the theme repository
git clone https://github.com/yourusername/hugo-terminal-theme.git
cd hugo-terminal-theme/exampleSite

# Run the development server
hugo server -D

# Open http://localhost:1313 in your browser
```

The example site includes sample content for:
- Homepage with hero section and features
- Blog posts with card layouts
- Product pages with pricing and specs
- Documentation with sidebar navigation
- About and contact pages

## Configuration

The theme uses Hugo's modern config directory structure. Copy the example configuration from `exampleSite/config/` to get started.

### Configuration Files

Create a `/config/_default/` directory in your site with these files:

**`hugo.toml`** - Site settings:
```toml
baseURL = "https://example.com/"
languageCode = "en-us"
title = "Your Site Name"
theme = "terminal"

[pagination]
  pagerSize = 10

[markup]
  [markup.highlight]
    style = "monokai"
    lineNos = false
  [markup.goldmark.renderer]
    unsafe = false  # Set to true only if you need raw HTML in markdown
```

**`params.toml`** - Theme parameters (see sections below)

**`menus.toml`** - Navigation menus (see Menus section)

### Theme Colors

Customize the color scheme for dark and light modes:

```toml
# params.toml
[colors]
  # Dark mode (default)
  dark_bg = "#000000"      # Background
  dark_fg = "#00FF00"      # Foreground text
  dark_accent = "#00CC00"  # Accent color

  # Light mode
  light_bg = "#FFF8DC"     # Background (cornsilk)
  light_fg = "#1A1A1A"     # Foreground text
  light_accent = "#CC8800" # Accent color (amber)
```

### Blog Layout

Configure the blog card layout:

```toml
# params.toml
[blog]
  cardWidth = 3              # Cards per row: 2, 3, or 4
  imageAspectRatio = "16x9"  # Options: 1x1, 3x2, 4x3, 16x9, 21x9, 2x3, 3x4
  showImage = true           # Show featured images in cards
  showExcerpt = true         # Show post descriptions
  showDate = true            # Show post dates
  showAuthor = true          # Show author names
  showReadingTime = true     # Show reading time estimate
```

**Card Width Options:**
- `2` - Large cards, 2 per row (best for image-heavy blogs)
- `3` - Medium cards, 3 per row (default, balanced)
- `4` - Compact cards, 4 per row (best for text-focused blogs)

**Image Aspect Ratios:**
- `1x1` - Square (Instagram-style)
- `4x3` - Classic (good for photos)
- `16x9` - Widescreen (cinematic)
- `3x2` - Standard photo ratio
- `21x9` - Ultrawide

### Homepage Settings

Configure the homepage hero section:

```toml
# params.toml
[hero]
  enable = true
  title = "> Welcome to Terminal Co._"
  subtitle = "Building the future with retro aesthetics"
  buttonText = "Get Started"
  buttonLink = "/products/"

[features]
  enable = true
  title = "Our Features"

[recentPosts]
  enable = true
  title = "Latest Updates"
  count = 3  # Number of recent posts to show
```

### Site Information

```toml
# params.toml
description = "A retro terminal-styled company website"
author = "Your Name"

[contact]
  email = "hello@example.com"
  phone = "+1 (555) 123-4567"
  address = "123 Terminal Street, Tech City, TC 12345"

[social]
  github = "https://github.com/yourusername"
  twitter = "https://twitter.com/yourusername"
  linkedin = "https://linkedin.com/company/yourcompany"
  email = "mailto:hello@example.com"

[footer]
  copyright = "© 2024 Your Company. All rights reserved."
  poweredBy = true  # Show "Powered by Hugo" text
```

### SEO & Analytics

```toml
# params.toml
[seo]
  ogImage = "/images/og-image.png"
  twitterCard = "summary_large_image"
  twitterSite = "@yourusername"

# Optional: Google Analytics
# googleAnalytics = "UA-XXXXXXXXX-X"

# Optional: Disqus comments
# disqusShortname = "yourshortname"
```

### Fonts

```toml
# params.toml
[fonts]
  primary = "JetBrains Mono, Fira Code, Consolas, Monaco, monospace"
  fallback = "monospace"
```

## Content Types

### Blog Posts

Create blog posts in `content/blog/`:

```markdown
---
title: "My First Post"
date: 2024-01-15
author: "John Doe"
categories: ["Technology"]
tags: ["hugo", "terminal"]
featured_image: "/images/post-image.jpg"
description: "A brief description of the post"
draft: false
---

Your content here...
```

### Products

Create products in `content/products/`:

```markdown
---
title: "Product Name"
date: 2024-01-15
price: "$99"
featured_image: "/images/product.jpg"
description: "Product description"
features:
  - "Feature 1"
  - "Feature 2"
  - "Feature 3"
specs:
  - name: "Spec 1"
    value: "Value 1"
  - name: "Spec 2"
    value: "Value 2"
draft: false
---

Detailed product description...
```

### Documentation

Create docs in `content/docs/`:

```markdown
---
title: "Getting Started"
weight: 1
section: "Introduction"
toc: true
---

Documentation content...
```

## Shortcodes

### Terminal Box

```markdown
{{< terminal-box >}}
$ command --option
Output from command
{{< /terminal-box >}}
```

### Button

```markdown
{{< button text="Click Me" link="/products/" >}}
```

### Feature Grid

```markdown
{{< feature-grid >}}
```

### Product Card

```markdown
{{< product-card title="Product" price="$99" link="/products/item/" >}}
```

### Menus

Define navigation menus in `menus.toml`:

```toml
# Main navigation
[[main]]
  name = "Home"
  url = "/"
  weight = 1

[[main]]
  name = "Blog"
  url = "/blog/"
  weight = 2

[[main]]
  name = "Products"
  url = "/products/"
  weight = 3

[[main]]
  name = "Docs"
  url = "/docs/"
  weight = 4

[[main]]
  name = "About"
  url = "/about/"
  weight = 5

[[main]]
  name = "Contact"
  url = "/contact/"
  weight = 6

# Footer navigation
[[footer]]
  name = "Privacy Policy"
  url = "/privacy/"
  weight = 1

[[footer]]
  name = "Terms of Service"
  url = "/terms/"
  weight = 2
```

### PWA Configuration

Enable Progressive Web App features:

```toml
# params.toml
[pwa]
  enable = true
  name = "Your App Name"
  shortName = "App"
  themeColor = "#00FF00"
  backgroundColor = "#000000"
```

The theme includes:
- Web app manifest (`/static/manifest.json`)
- Service worker for offline support (`/static/sw.js`)
- Installable on desktop and mobile devices

### Theme Toggle

Users can switch between dark mode (green terminal) and light mode (amber terminal) using the toggle button in the header. The preference is automatically saved in localStorage and persists across sessions.

## Development

### Requirements

- Hugo 0.80.0 or higher (Extended version required)
- Hugo Extended version is required for Hugo Pipes (SCSS/SASS processing)

### Local Development

```bash
# Clone the repository
git clone https://github.com/yourusername/hugo-terminal-theme.git
cd hugo-terminal-theme

# Test with the example site
cd exampleSite
hugo server -D

# Or run from theme root
hugo server -s exampleSite -D

# Production build
HUGO_ENV=production hugo --minify
```

### Project Structure

```
hugo-terminal-theme/
├── archetypes/          # Content templates
├── assets/              # Source assets (processed by Hugo Pipes)
│   ├── css/            # CSS (minified in production)
│   └── js/             # JavaScript (minified in production)
├── exampleSite/        # Demo site for testing
│   ├── config/         # Example configuration
│   │   ├── _default/  # Base config (hugo.toml, params.toml, menus.toml)
│   │   ├── development/ # Dev-specific overrides
│   │   └── production/  # Prod-specific overrides
│   └── content/        # Example content
├── layouts/            # Template files
│   ├── _default/      # Base templates & render hooks
│   ├── partials/      # Reusable components
│   │   ├── functions/ # Utility partials with return values
│   │   └── schema/    # JSON-LD structured data
│   ├── blog/          # Blog templates
│   ├── docs/          # Documentation templates
│   └── shortcodes/    # Custom shortcodes
├── static/            # Static files (copied as-is)
│   ├── images/        # Static images
│   ├── manifest.json  # PWA manifest
│   └── sw.js          # Service worker
└── i18n/              # Translations
```

### Asset Pipeline

The theme uses Hugo Pipes for modern asset processing:

- **Development Mode**:
  - Assets served unminified for easier debugging
  - Source maps available
  - Drafts enabled

- **Production Mode**:
  - CSS minified (26KB, ~8KB gzipped)
  - JavaScript minified (5.7KB, ~2KB gzipped)
  - SHA-512 fingerprinting for cache busting
  - Subresource Integrity (SRI) hashes
  - Responsive image processing with srcset

**Asset Locations:**
- `/assets/css/style.css` - Main stylesheet (processed by Hugo Pipes)
- `/assets/js/theme.js` - Theme JavaScript (processed by Hugo Pipes)
- `/static/` - Static files (images, fonts, manifests)
- `/layouts/_default/_markup/` - Render hooks for images and headings

### Configuration Structure

The theme uses Hugo's modern config directory structure:

```
config/
├── _default/           # Base configuration
│   ├── hugo.toml      # Site settings, build options
│   ├── params.toml    # Theme parameters
│   └── menus.toml     # Navigation menus
├── development/        # Development overrides
│   └── hugo.toml      # Dev-specific settings
└── production/         # Production overrides
    └── hugo.toml      # Prod-specific settings
```

See `exampleSite/config/` for complete configuration examples.

### Build Commands

```bash
# Development server with drafts
hugo server -D

# Development server (specific environment)
hugo server --environment development

# Production build
HUGO_ENV=production hugo --minify

# Build with specific environment
hugo --environment production --minify
```

### Utility Partials

The theme includes reusable utility partials with return values:

```go
{{/* Get featured image resource */}}
{{ $img := partial "functions/get-featured-image.html" . }}

{{/* Calculate reading time */}}
{{ $time := partial "functions/get-reading-time.html" . }}

{{/* Format date consistently */}}
{{ $date := partial "functions/format-date.html" .Date }}

{{/* Check if TOC should be shown */}}
{{ if partial "functions/should-show-toc.html" . }}
  {{ .TableOfContents }}
{{ end }}
```

## Advanced Customization

### Creating Custom Layouts

You can override any theme template by creating the same file path in your site's `/layouts/` directory:

```
your-site/
├── layouts/
│   ├── index.html           # Override homepage
│   ├── blog/
│   │   └── single.html     # Override blog post layout
│   └── partials/
│       └── header.html      # Override header
```

### Using Utility Partials

The theme provides reusable utility partials with return values:

```go
{{/* Get featured image resource */}}
{{ $img := partial "functions/get-featured-image.html" . }}
{{ if $img }}
  <img src="{{ $img.RelPermalink }}" alt="{{ .Title }}">
{{ end }}

{{/* Calculate reading time */}}
{{ $time := partial "functions/get-reading-time.html" . }}
<span>{{ $time }} min read</span>

{{/* Format date consistently */}}
{{ $date := partial "functions/format-date.html" .Date }}
<time>{{ $date }}</time>

{{/* Check if TOC should be shown */}}
{{ if partial "functions/should-show-toc.html" . }}
  {{ .TableOfContents }}
{{ end }}
```

### Adding Custom Shortcodes

Create custom shortcodes in your site's `/layouts/shortcodes/` directory:

```go
{{/* layouts/shortcodes/custom-box.html */}}
<div class="custom-box">
  {{ .Inner }}
</div>
```

Use in content:
```markdown
{{< custom-box >}}
Your content here
{{< /custom-box >}}
```

### Multilingual Support

The theme supports Hugo's multilingual features. Add languages in your config:

```toml
# hugo.toml
defaultContentLanguage = "en"

[languages]
  [languages.en]
    languageName = "English"
    weight = 1
  [languages.es]
    languageName = "Español"
    weight = 2
```

Create translation files in `/i18n/`:
- `en.toml`
- `es.toml`

## Performance

The theme is optimized for performance:

- **Build Time**: ~50-60ms (production build)
- **CSS Size**: 26KB minified (~8KB gzipped)
- **JS Size**: 5.7KB minified (~2KB gzipped)
- **First Paint**: <1s
- **Time to Interactive**: <2s
- **Lighthouse Score**: 95+ (Performance, Accessibility, SEO)

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Progressive Web App (PWA)

The theme includes PWA support out of the box:

- Installable on desktop and mobile devices
- Offline support via service worker
- Web app manifest included
- Configurable app icons and colors

Configure in `config/_default/params.toml`:

```toml
[params.pwa]
  enable = true
  name = "Your App Name"
  shortName = "App"
  themeColor = "#00FF00"
  backgroundColor = "#000000"
```

## Security

The theme follows security best practices:

- Subresource Integrity (SRI) for all assets
- No inline scripts (use Hugo Pipes)
- Secure external link handling (`rel="noopener noreferrer"`)
- Content Security Policy ready

**Note**: For production, set `markup.goldmark.renderer.unsafe = false` in your config for enhanced security.

## License

MIT License - see [LICENSE](LICENSE) file for details

## Credits

- **Fonts**: JetBrains Mono, Fira Code
- **Inspiration**: Classic terminal interfaces and vintage computing
- **Built with**: Hugo Static Site Generator

## Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## Getting Your Site Running

### 1. Create Your Site

```bash
# Create a new Hugo site
hugo new site my-terminal-site
cd my-terminal-site

# Install the theme
git submodule add https://github.com/yourusername/hugo-terminal-theme.git themes/terminal
```

### 2. Copy Example Config

```bash
# Copy the example config structure
cp -r themes/terminal/exampleSite/config .

# Edit the config files to customize for your site
# config/_default/hugo.toml   - Base settings
# config/_default/params.toml - Theme options
# config/_default/menus.toml  - Navigation
```

### 3. Create Content

```bash
# Create your first blog post
hugo new blog/my-first-post.md

# Create an about page
hugo new about.md

# Create a product
hugo new products/product-name.md
```

### 4. Customize

Edit the content files created above with your information. All content uses front matter to configure:

```yaml
---
title: "My First Post"
date: 2024-01-15
featured_image: "/images/my-image.jpg"
description: "A great post about terminals"
---

Your markdown content here...
```

### 5. Run and Deploy

```bash
# Development server
hugo server -D

# Production build
HUGO_ENV=production hugo --minify

# Deploy the /public/ folder to your hosting provider
```

## Troubleshooting

### Build Fails with "TOCSS: failed to transform"

**Cause**: Hugo Extended is not installed
**Solution**: Install Hugo Extended (see Prerequisites section)

### Assets Not Loading

**Cause**: Incorrect base URL or environment
**Solution**: Check `baseURL` in config and ensure you're using the right environment

### Images Not Showing

**Cause**: Images in wrong directory
**Solution**: Place images in `/static/images/` directory

### Theme Not Applied

**Cause**: Theme not properly installed or configured
**Solution**: Verify `theme = "terminal"` in your config and theme is in `/themes/` directory

## Support & Community

### Getting Help

For issues, questions, and feature requests:

- **Issues**: [GitHub Issues](https://github.com/yourusername/hugo-terminal-theme/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/hugo-terminal-theme/discussions)
- **Hugo Help**: [Hugo Documentation](https://gohugo.io/documentation/)
- **Hugo Forum**: [Hugo Discourse](https://discourse.gohugo.io/)

When reporting issues, please include:
- Hugo version (`hugo version`)
- Operating system
- Steps to reproduce
- Expected vs actual behavior

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for version history and changes.
