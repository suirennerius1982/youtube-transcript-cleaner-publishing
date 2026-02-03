# Telegraph Hello World App 🌍

A simple Node.js application that demonstrates how to use the Telegraph API to create and publish articles programmatically.

## What it does

This app:
1. **Creates a Telegraph account** with your specified details
2. **Publishes a "Hello World" article** with rich formatting
3. **Returns the public URL** where your article is live

## Features

- ✅ Simple Telegraph API integration
- ✅ Rich content formatting (headings, paragraphs, links, quotes)
- ✅ Clean, readable code structure
- ✅ Error handling and user-friendly output
- ✅ Reusable TelegraphClient class

## Prerequisites

- Node.js (version 14 or higher)
- npm (Node Package Manager)

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the app:**
   ```bash
   npm start
   ```

3. **View your published article!**
   The app will output a URL where you can see your "Hello World" article live on Telegraph.

## How it works

The app uses the [Telegraph API](https://telegra.ph/api) to:

### 1. Create Account
```javascript
await telegraph.createAccount('HelloWorldApp', 'Node.js Developer', 'https://nodejs.org');
```

### 2. Create Rich Content
The content is structured using Telegraph's DOM-based format:
```javascript
const content = [
    { tag: 'h3', children: ['Hello, World! 🌍'] },
    { tag: 'p', children: ['This is my first Telegraph article...'] },
    // ... more content nodes
];
```

### 3. Publish Page
```javascript
const page = await telegraph.createPage('Hello World from Node.js', content);
```

## API Structure

The `TelegraphClient` class provides these methods:
- `createAccount(shortName, authorName, authorUrl)` - Creates a new Telegraph account
- `createPage(title, content, authorName, authorUrl)` - Publishes a new article
- `getPage(path, returnContent)` - Retrieves an existing article

## Content Format

Telegraph uses a DOM-based format where content is an array of nodes. Each node can be:
- **Text node**: A simple string
- **Element node**: An object with `tag`, optional `attrs`, and optional `children`

### Supported HTML tags:
- `h3`, `h4` - Headings
- `p` - Paragraphs  
- `strong`, `em`, `b`, `i` - Text formatting
- `a` - Links (with `href` attribute)
- `blockquote` - Quotes
- `ul`, `ol`, `li` - Lists
- `br`, `hr` - Line breaks and horizontal rules
- `code`, `pre` - Code formatting

## API Documentation

For complete Telegraph API documentation, visit: **[https://telegra.ph/api](https://telegra.ph/api)**

The Telegraph API provides:
- RESTful endpoints for account and page management
- Support for both GET and POST HTTP methods
- JSON response format with `ok` status field
- Rich DOM-based content structure
- No authentication required for reading public pages
- Access token-based authentication for content creation

## Example Output

```
🚀 Starting Telegraph Hello World App...

📋 Step 1: Creating Telegraph account...
✅ Account created successfully!
📝 Account: HelloWorldApp
🔑 Access Token: d3b25feccb89e508a9114afb82aa421fe2a9712b963b387cc5ad71e58722

📝 Step 2: Creating Hello World page...
✅ Page created successfully!
📄 Title: Hello World from Node.js
🔗 URL: https://telegra.ph/Hello-World-from-Node-js-02-03
📊 Views: 1

🎉 Success! Your Hello World article has been published!

🌐 You can view it at: https://telegra.ph/Hello-World-from-Node-js-02-03
```

## Customization

You can easily modify the app to:
- Change the article content in the `content` array
- Update account details (name, author info)
- Add more sophisticated content formatting
- Create multiple articles
- Add image support
- Implement content management features

## Next Steps

- Explore other Telegraph API methods (edit pages, get statistics, etc.)
- Read the full [Telegraph API documentation](https://telegra.ph/api) for advanced features
- Add environment variables for configuration
- Create a CLI interface for easy content publishing
- Build a web interface for content creation
- Add support for images and media

## Useful Links

- 📖 **Telegraph API Documentation**: [https://telegra.ph/api](https://telegra.ph/api)
- 🌐 **Telegraph Platform**: [https://telegra.ph](https://telegra.ph)
- 📚 **Node.js Documentation**: [https://nodejs.org/docs](https://nodejs.org/docs)

## License

MIT License - feel free to use and modify as needed!
