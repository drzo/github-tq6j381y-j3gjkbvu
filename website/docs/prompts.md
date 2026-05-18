---
title: Managing Prompts
sidebar_position: 3
---

# Managing Prompts in Noi

Prompts are pre-defined messages that you can quickly send to AI services. Noi provides robust tools for managing and organizing your prompts.

## Accessing Prompts

You can access your prompts through:
1. **Settings → Prompts**: For managing all prompts
2. **Prompt Panel**: Quick access while chatting (accessible via keyboard shortcut or the prompt icon)

## Adding Prompts

To add a new prompt:

1. Go to **Settings → Prompts → User Prompts**
2. Click the "+" button
3. Fill in the following fields:
   - **Act**: A brief title or action description
   - **Prompt**: The actual content of your prompt
   - **Tags**: Optional tags for organization (can be added later)
4. Click "Save"

## Using Prompts

There are several ways to use your prompts:

1. **From Settings**:
   - Navigate to **Settings → Prompts → User Prompts**
   - Find your prompt and click "Use"
   
2. **From Prompt Panel**:
   - Open the prompt panel while on an AI website
   - Select the prompt you want to use
   - Click "Use" to insert it into the chat

3. **With Noi Ask**:
   - Open Noi Ask
   - Select a prompt from your saved prompts
   - Choose which AI services to send it to
   - Click "Send"

## Organizing Prompts

### Tags

Tags help you categorize and filter your prompts:

1. Go to **Settings → Prompts → Prompt Tags** to manage your tags
2. Create new tags with custom colors
3. Assign tags to prompts by:
   - Editing individual prompts
   - Using batch operations to tag multiple prompts at once

### Favorites

Mark prompts as favorites for quick access:

1. Click the star icon next to any prompt
2. Access favorites from the "Prompts Favorite" section

### Prompt Log

Noi keeps a history of your used prompts:

1. Access via **Prompts Log** section
2. Reuse previous prompts directly from the log
3. Add frequently used prompts from the log to your favorites

## Batch Operations

For managing multiple prompts at once:

1. Select prompts using the checkboxes
2. Use the batch actions menu to:
   - Enable/disable multiple prompts
   - Delete multiple prompts
   - Add tags to multiple prompts
   - Use multiple prompts (with Noi Ask)

## Importing and Exporting

### Custom Sync

Set up custom sync to import prompts:

1. Go to **Settings → Prompts → Custom Sync**
2. Click "Sync"
3. Enter a name and URL (JSON format)
4. Click "OK" to import

### Export

Export your prompts for backup or sharing:

1. Go to **Settings → Prompts → User Prompts**
2. Click "Export" 
3. Select the destination for your export file

## Prompt Structure

A typical prompt in JSON format looks like:

```json
{
  "act": "Write a poem",
  "prompt": "I want you to write a short poem about [topic]. Use vivid imagery and metaphors.",
  "tags": ["creative", "writing"]
}
```

- **act**: A brief title describing what the prompt does
- **prompt**: The actual text of your prompt
- **tags**: Optional array of tag names for categorization