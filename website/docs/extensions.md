---
title: Noi Extensions
sidebar_position: 2
---

# Noi Extensions

Noi supports extensions that enhance its functionality. These extensions can modify websites, add new features, or integrate with existing services.

## Built-in Extensions

Noi comes with several built-in extensions:

### @noi/ask

The best assistant for batch asking and quick typing of prompts. This extension allows you to send the same message to multiple AI services simultaneously.

**Key Features:**
- Send batch messages to AI chats
- Store messages locally for future reference
- Support for multiple AI services including ChatGPT, Claude, Gemini, and more

### @noi/export-chatgpt

ChatGPT chat history export, supporting PDF, Image, and Markdown formats.

**Key Features:**
- Select specific parts of conversations for export
- Export in multiple formats
- Preserve formatting and structure

### @noi/reset

Resets certain website styles to enhance compatibility with Noi.

**Key Features:**
- Improves scrolling behavior
- Fixes issues with website navigation
- Enhances overall user experience

### Thinking Claude

Makes Claude's thinking process expandable and collapsible.

**Key Features:**
- View Claude AI's reasoning process
- Collapse/expand thinking sections for better readability
- Copy code and text from thinking sections

## Installing Extensions

To install new extensions:

1. Navigate to **Help → Noi UserData → Extensions** from the menu
2. Download the extension folder from a source (like GitHub)
3. Place the folder in the Extensions directory
4. Restart Noi or enable the extension from Settings

## Creating Your Own Extensions

Extensions are based on a subset of Chrome extension APIs. To create an extension:

1. Create a new directory with a meaningful name
2. Create a `manifest.json` file with extension metadata
3. Add your JavaScript code in a `main.js` file
4. Optionally add CSS in a `style.css` file
5. Place in the Extensions directory

Example `manifest.json`:

```json
{
  "manifest_version": 3,
  "name": "My Extension",
  "version": "0.1.0",
  "description": "Description of my extension",
  "content_scripts": [
    {
      "matches": ["https://example.com/*"],
      "js": ["main.js"],
      "css": ["style.css"],
      "run_at": "document_end"
    }
  ]
}
```

## Managing Extensions

Access extension management through **Settings → Extensions** where you can:

- Enable/disable extensions
- View extension details
- Remove extensions

## Troubleshooting

If an extension is not working:

1. Check if it's enabled in Settings
2. Make sure the `manifest.json` file is valid
3. Check if the website URL matches the patterns in the extension
4. Try restarting Noi
5. Look for errors in the developer console (Menu → Developer Tools)