# Contributing to Terminal Theme

Thank you for your interest in contributing to Terminal Theme! We welcome contributions from the community.

## How to Contribute

### Reporting Bugs

If you find a bug, please open an issue with:
- A clear, descriptive title
- Steps to reproduce the issue
- Expected behavior
- Actual behavior
- Screenshots (if applicable)
- Your Hugo version and operating system

### Suggesting Enhancements

We welcome feature requests! Please open an issue with:
- A clear description of the enhancement
- Why this would be useful
- Examples of how it would work

### Pull Requests

1. **Fork the repository** on GitHub
2. **Clone your fork:**
```bash
git clone https://github.com/YOUR-USERNAME/hugo-terminal-theme.git
cd hugo-terminal-theme
```
3. **Create a new branch:**
```bash
git checkout -b feature/amazing-feature
# or for bug fixes:
git checkout -b fix/bug-description
```
4. **Make your changes** (see Development Workflow below)
5. **Test thoroughly** (see Testing Checklist below)
6. **Commit your changes:**
```bash
git add .
git commit -m 'Add amazing feature'

# Use descriptive commit messages:
# - "Add: new feature description"
# - "Fix: bug description"
# - "Update: what was updated"
# - "Refactor: what was refactored"
```
7. **Push to your fork:**
```bash
git push origin feature/amazing-feature
```
8. **Open a Pull Request** on GitHub with:
   - Clear title describing the change
   - Description of what changed and why
   - Screenshots for visual changes
   - Reference to related issues (if any)

### Types of Contributions

**Bug Fixes:**
- Fix rendering issues
- Correct accessibility problems
- Resolve configuration issues
- Fix broken links or assets

**Features:**
- New layouts or templates
- Additional configuration options
- New shortcodes
- Enhanced functionality

**Performance:**
- CSS/JS optimizations
- Build time improvements
- Asset optimization
- Caching improvements

**Documentation:**
- README improvements
- Code comments
- Configuration examples
- Tutorial content

**Translations:**
- Add new language files in `/i18n/`
- Follow existing translation structure
- Include all necessary keys

### Development Setup

1. **Clone the repository:**
```bash
git clone https://github.com/yourusername/hugo-terminal-theme.git
cd hugo-terminal-theme
```

2. **Install Hugo Extended:**
```bash
# macOS
brew install hugo

# Linux (snap)
snap install hugo --channel=extended

# Windows (chocolatey)
choco install hugo-extended

# Verify installation
hugo version  # Should show "extended" in the version
```

3. **Test with the example site:**

**Option 1: From exampleSite directory**
```bash
cd exampleSite
hugo server -D
```

**Option 2: From theme root**
```bash
hugo server -s exampleSite -D
```

4. **View the site:**
   - Open `http://localhost:1313` in your browser
   - The site will auto-reload when you make changes

### Project Structure

Understanding the project structure will help you contribute effectively:

```
hugo-terminal-theme/
├── archetypes/          # Content archetypes (templates for new content)
├── assets/              # Source assets (processed by Hugo Pipes)
│   ├── css/style.css   # Main stylesheet (minified in production)
│   └── js/theme.js     # Main JavaScript (minified in production)
├── exampleSite/        # Example/demo site for testing
│   ├── config/         # Configuration examples
│   │   ├── _default/  # Base config (hugo.toml, params.toml, menus.toml)
│   │   ├── development/ # Dev environment overrides
│   │   └── production/  # Production environment overrides
│   ├── content/        # Example content (blog, products, docs)
│   └── static/         # Example static files
├── layouts/            # Hugo template files
│   ├── _default/      # Default templates & render hooks
│   ├── partials/      # Reusable components
│   │   ├── functions/ # Utility partials (return values)
│   │   ├── schema/    # JSON-LD structured data
│   │   └── *.html     # Other partials
│   ├── blog/          # Blog-specific templates
│   ├── docs/          # Documentation templates
│   ├── products/      # Product page templates
│   ├── shortcodes/    # Custom shortcodes
│   └── page/          # Page-specific templates
├── static/            # Static files (served as-is)
│   ├── images/        # Theme images
│   ├── manifest.json  # PWA manifest
│   └── sw.js          # Service worker
└── i18n/              # Translations for multi-language support
```

### Code Style

**HTML/Templates:**
- Use 2 spaces for indentation
- Follow Hugo best practices and naming conventions
- Use semantic HTML5 elements
- Comment complex template logic
- Use utility partials in `layouts/partials/functions/` for reusable code
- Prefer partial return values over setting variables in partials

**CSS:**
- Use 2 spaces for indentation
- Organize by section (base, layout, components, utilities)
- Use CSS custom properties (variables) for theme values
- Follow BEM-like naming conventions
- Keep selectors as simple as possible
- Test responsive design at multiple breakpoints (mobile, tablet, desktop)

**JavaScript:**
- Use vanilla JavaScript (no dependencies)
- Use ES6+ features where supported
- Comment complex logic
- Follow consistent naming conventions
- Avoid inline scripts (use Hugo Pipes)

**Configuration:**
- Use TOML format for config files
- Place configs in `/config/_default/` for base settings
- Use environment-specific overrides in `/config/development/` or `/config/production/`
- Document all new configuration options

### Development Workflow

1. **Create a feature branch:**
```bash
git checkout -b feature/your-feature-name
```

2. **Make your changes:**
   - Edit templates in `/layouts/`
   - Edit styles in `/assets/css/style.css`
   - Edit scripts in `/assets/js/theme.js`
   - Add/update content in `/exampleSite/content/` for testing

3. **Test your changes:**
```bash
# Run development server
cd exampleSite
hugo server -D

# Test production build
HUGO_ENV=production hugo --minify
```

4. **Test both environments:**
```bash
# Test development environment
hugo server --environment development

# Test production environment (assets minified)
hugo server --environment production
```

5. **Check for errors:**
   - No build warnings/errors
   - No browser console errors
   - No broken links or images
   - Proper rendering in both light and dark modes

### Working with Assets

**CSS Changes:**
- Edit `/assets/css/style.css`
- Changes auto-reload in development
- Production builds minify and fingerprint automatically

**JavaScript Changes:**
- Edit `/assets/js/theme.js`
- Use vanilla JavaScript only
- Test theme toggle, navigation, and any interactive features
- Ensure service worker registration works correctly

**Images:**
- Use responsive images via render hooks
- Place example images in `/exampleSite/static/images/`
- Optimize images before committing (use tools like ImageOptim)

### Testing Checklist

Before submitting a PR, please verify:

- [ ] Changes work with Hugo v0.80.0+ Extended
- [ ] Theme displays correctly in both light and dark modes
- [ ] Responsive design works on mobile, tablet, and desktop (test at 375px, 768px, 1024px, 1920px)
- [ ] No console errors in browser
- [ ] Development build works (`hugo server -D`)
- [ ] Production build works (`HUGO_ENV=production hugo --minify`)
- [ ] All links work correctly
- [ ] Images load properly with lazy loading
- [ ] Accessibility features work (keyboard navigation, screen readers)
- [ ] Example site builds without errors or warnings
- [ ] Documentation is updated if needed
- [ ] Configuration examples updated if adding new features
- [ ] No new security vulnerabilities introduced

### Accessibility Guidelines

When contributing, ensure your changes maintain accessibility:

- Use semantic HTML elements
- Include proper ARIA labels where needed
- Maintain WCAG AAA color contrast ratios
- Support keyboard navigation
- Test with screen readers if possible
- Ensure focus states are visible
- Provide alt text for images

### Performance Considerations

Keep performance in mind:

- Minimize CSS/JS additions
- Use Hugo Pipes for asset processing
- Implement lazy loading for images
- Avoid large dependencies
- Test build times remain fast (<100ms)
- Optimize images before adding them

### Adding New Features

When adding new features:

1. **Configuration:** Add settings to appropriate config file in `/exampleSite/config/_default/`
2. **Templates:** Create or modify templates in `/layouts/`
3. **Partials:** Use `/layouts/partials/functions/` for utility functions
4. **Documentation:** Update README.md and create detailed docs if needed
5. **Examples:** Add examples to exampleSite content
6. **Tests:** Verify with both development and production builds

## Common Issues and Solutions

### Hugo Extended Not Installed
**Problem:** Build fails with "TOCSS: failed to transform"
**Solution:** Install Hugo Extended version (not the standard version)

### Assets Not Updating
**Problem:** CSS/JS changes don't appear
**Solution:** Hard reload browser (Cmd+Shift+R / Ctrl+Shift+F5) or clear Hugo cache

### Build Errors
**Problem:** "template: ... executing ... at <partial>: error calling partial"
**Solution:** Check that all required parameters are passed to partials

### Config Not Loading
**Problem:** Configuration changes not taking effect
**Solution:** Restart Hugo server after config changes

## Resources

- **Hugo Documentation:** https://gohugo.io/documentation/
- **Hugo Discourse:** https://discourse.gohugo.io/
- **Hugo Pipes:** https://gohugo.io/hugo-pipes/
- **Accessibility:** https://www.w3.org/WAI/WCAG21/quickref/
- **PWA Guide:** https://web.dev/progressive-web-apps/

## Getting Help

Before asking for help:
1. Check existing documentation
2. Search closed issues for similar problems
3. Read the Hugo documentation
4. Test with a clean Hugo installation

When asking for help, include:
- Hugo version (`hugo version`)
- Operating system
- Steps to reproduce
- Expected vs actual behavior
- Relevant code snippets
- Error messages (if any)

## Code of Conduct

Be respectful and constructive:
- Use welcoming and inclusive language
- Respect differing viewpoints
- Accept constructive criticism gracefully
- Focus on what's best for the community

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

## Thank You!

Thank you for contributing to the Terminal Theme! Your efforts help make this theme better for everyone.
