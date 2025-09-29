# Simple Todo App

A modern, responsive todo application built with React and designed to be hosted on Nautilus NRP AI.

## Features

- ✅ Add new todos
- ✅ Mark todos as complete/incomplete
- ✅ Delete todos
- ✅ Filter todos (All, Active, Completed)
- ✅ Clear completed todos
- ✅ Local storage persistence
- ✅ Responsive design
- ✅ Modern, clean UI

## Tech Stack

- **React 18** - Frontend framework
- **Webpack 5** - Module bundler
- **Babel** - JavaScript compiler
- **CSS3** - Styling with modern features
- **Local Storage** - Data persistence

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd simple-todo-app
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

This will create a `dist` folder with the production build.

## Hosting on Nautilus NRP AI

This app is configured for easy deployment on Nautilus NRP AI:

1. **nautilus.json** - Contains the Nautilus configuration
2. **Dockerfile** - Docker configuration for containerized deployment
3. **.dockerignore** - Files to exclude from Docker build

### Deployment Steps

1. Push your code to a Git repository
2. Connect your repository to Nautilus NRP AI
3. The platform will automatically detect the configuration and deploy your app
4. Your todo app will be available at the provided Nautilus URL

## Project Structure

```
simple-todo-app/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/
│   │   └── TodoApp.js      # Main React component
│   ├── styles/
│   │   └── App.css         # Styling
│   └── index.js            # Entry point
├── package.json            # Dependencies and scripts
├── webpack.config.js       # Webpack configuration
├── nautilus.json          # Nautilus NRP AI configuration
├── Dockerfile             # Docker configuration
└── README.md              # This file
```

## Usage

1. **Adding Todos**: Type in the input field and click "Add Todo" or press Enter
2. **Completing Todos**: Click the checkbox next to any todo
3. **Deleting Todos**: Click the "×" button on any todo
4. **Filtering**: Use the filter buttons to view All, Active, or Completed todos
5. **Clearing**: Click "Clear Completed" to remove all completed todos

## Features in Detail

### Local Storage
Your todos are automatically saved to your browser's local storage, so they persist between sessions.

### Responsive Design
The app works seamlessly on desktop, tablet, and mobile devices.

### Modern UI
- Clean, minimalist design
- Smooth animations and transitions
- Intuitive user interface
- Beautiful gradient backgrounds

## Customization

You can easily customize the app by modifying:

- **Colors**: Update the CSS variables in `src/styles/App.css`
- **Styling**: Modify the CSS classes and styles
- **Functionality**: Add new features in `src/components/TodoApp.js`

## License

MIT License - feel free to use this project for your own purposes.

## Support

If you encounter any issues or have questions about deploying to Nautilus NRP AI, please check the Nautilus documentation or create an issue in this repository.
