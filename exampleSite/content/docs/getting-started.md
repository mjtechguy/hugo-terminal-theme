---
title: "Getting Started"
date: 2024-01-01
weight: 1
toc: true
description: "Quick start guide for Terminal Co. products"
---

## Welcome to Terminal Co.

This guide will help you get started with our products and services.

### Installation

#### Terminal IDE Pro

**macOS/Linux:**
```bash
curl -fsSL https://get.terminalco.dev | sh
```

**Windows:**
```powershell
iwr -useb https://get.terminalco.dev/install.ps1 | iex
```

#### Verify Installation

{{< terminal-box >}}
$ terminal-ide --version
Terminal IDE Pro v2.0.0
{{< /terminal-box >}}

### First Steps

#### 1. Launch the IDE

```bash
terminal-ide
```

#### 2. Configure Your Preferences

Press `Ctrl+,` to open settings, or:

```bash
terminal-ide --config
```

#### 3. Install Plugins

Browse the plugin marketplace:

```bash
terminal-ide plugins
```

### Basic Usage

#### Opening Files

```bash
# Open a file
terminal-ide file.js

# Open a directory
terminal-ide /path/to/project

# Open with specific theme
terminal-ide --theme vt100 file.js
```

#### Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Ctrl+S` | Save file |
| `Ctrl+O` | Open file |
| `Ctrl+F` | Find |
| `Ctrl+/` | Toggle comment |
| `Ctrl+\` | Toggle sidebar |

### Configuration

Edit your config file:

```bash
~/.config/terminal-ide/config.toml
```

Example configuration:

```toml
[editor]
theme = "vt100"
font_size = 14
tab_size = 2
show_line_numbers = true

[ui]
show_statusbar = true
show_minimap = false

[plugins]
enabled = ["git", "lsp", "formatter"]
```

### Next Steps

- [Configuration Guide](/docs/configuration/)
- [Plugin Development](/docs/plugins/)
- [Themes](/docs/themes/)
- [Troubleshooting](/docs/troubleshooting/)

### Need Help?

- Check our [FAQ](/docs/faq/)
- Join our [Community Forum](https://forum.terminalco.dev)
- Email: support@terminalco.dev
