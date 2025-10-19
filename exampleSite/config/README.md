# Configuration Directory

This directory contains organized Hugo configuration files following best practices.

## Directory Structure

```
config/
├── _default/          # Default configuration (used by all environments)
│   ├── hugo.toml      # Base Hugo settings (baseURL, theme, markup, etc.)
│   ├── params.toml    # Theme parameters (colors, features, blog settings)
│   └── menus.toml     # Navigation menus (main menu, footer menu)
├── development/       # Development-specific overrides
│   └── hugo.toml      # Development settings (drafts enabled, no minify)
└── production/        # Production-specific overrides
    └── hugo.toml      # Production settings (minification, optimizations)
```

## How It Works

Hugo merges configuration files in this order:

1. `_default/` - Base configuration applied to all environments
2. `{environment}/` - Environment-specific overrides (development or production)

## Usage

### Development Server

```bash
# Uses config/_default/ + config/development/
hugo server -D

# Explicitly specify development environment
hugo server --environment development
```

### Production Build

```bash
# Uses config/_default/ + config/production/
HUGO_ENV=production hugo --minify

# Explicitly specify production environment
hugo --environment production --minify
```

## Configuration Files Explained

### `_default/hugo.toml`

Base Hugo configuration:
- Site metadata (baseURL, title, languageCode)
- Pagination settings
- Markup and syntax highlighting
- Taxonomies (categories, tags, series)

### `_default/params.toml`

Theme-specific parameters:
- Colors and typography
- Homepage settings (hero, features)
- Blog configuration (card width, aspect ratios)
- Contact information
- Social media links
- SEO settings

### `_default/menus.toml`

Navigation menus:
- Main navigation menu
- Footer menu
- Easy to add/remove/reorder menu items

### `development/hugo.toml`

Development overrides:
- localhost baseURL
- Drafts and future content enabled
- Minification disabled for debugging

### `production/hugo.toml`

Production optimizations:
- Drafts and future content disabled
- Full minification enabled
- Performance optimizations

## Benefits

✅ **Better Organization** - Related settings grouped together
✅ **Easier Maintenance** - Find settings quickly
✅ **Environment-Specific** - Different configs for dev/prod
✅ **Modular** - Easy to enable/disable features
✅ **Version Control** - Smaller, focused files
✅ **Team Collaboration** - Clear separation of concerns

## Migrating from Single config.toml

The old `config.toml` has been backed up to `config.toml.backup`. The new structure contains all the same settings, just better organized.

## Adding New Settings

### Add a theme parameter:
Edit `config/_default/params.toml`

### Add a menu item:
Edit `config/_default/menus.toml`

### Change Hugo settings:
Edit `config/_default/hugo.toml`

### Add environment-specific setting:
Edit `config/development/hugo.toml` or `config/production/hugo.toml`

## References

- [Hugo Configuration Directory](https://gohugo.io/getting-started/configuration/#configuration-directory)
- [Hugo Environments](https://gohugo.io/getting-started/usage/#environment)
