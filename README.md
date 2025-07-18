# Server Management Panel

A modern, self-hostable control panel for managing Pterodactyl game servers and Proxmox VPS instances.

## Features

- 🎮 **Game Server Management** - Control Pterodactyl servers
- 🖥️ **VPS Management** - Manage Proxmox virtual machines
- 🔐 **Authentication** - Secure login system
- ⚙️ **API Integration** - Connect to your existing infrastructure
- 📱 **Responsive Design** - Works on desktop and mobile
- 🎨 **Modern UI** - Clean, professional interface

## Quick Start

### Prerequisites

- Node.js 18+ 
- npm, yarn, or bun

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd server-management-panel
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
bun install
```

3. Start the development server:
```bash
npm run dev
# or
yarn dev
# or
bun dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Configuration

### Default Login Credentials

For demonstration purposes, use these credentials:
- **Email:** admin@panel.com
- **Password:** admin123

### API Configuration

1. Navigate to Settings after logging in
2. Configure your Pterodactyl panel:
   - Panel URL: Your Pterodactyl installation URL
   - API Key: Your Pterodactyl client API key
3. Configure your Proxmox server:
   - Proxmox URL: Your Proxmox VE URL (usually port 8006)
   - Username: Proxmox user (e.g., root@pam)
   - Password/Token: Password or API token

## Deployment

### Build for Production

```bash
npm run build
# or
yarn build
# or
bun run build
```

### Self-Hosting Options

1. **Static Hosting** - Deploy the `dist` folder to any web server
2. **Docker** - Create a simple nginx container
3. **VPS Deployment** - Use nginx/apache as reverse proxy

### Example nginx Configuration

```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        root /path/to/your/dist;
        index index.html;
        try_files $uri $uri/ /index.html;
    }
}
```

## Development

### Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Base UI components (shadcn/ui)
│   ├── APIStatus.tsx   # API connection status
│   ├── Navigation.tsx  # Main navigation
│   └── ProtectedRoute.tsx # Route protection
├── pages/              # Application pages
│   ├── Index.tsx       # Landing page
│   ├── Login.tsx       # Authentication
│   ├── Panel.tsx       # Main control panel
│   ├── Settings.tsx    # Configuration
│   └── NotFound.tsx    # 404 page
├── hooks/              # Custom React hooks
├── lib/                # Utility functions
└── index.css           # Global styles
```

### Adding New Features

1. **New Pages** - Add to `src/pages/` and update routing in `App.tsx`
2. **API Integration** - Modify the API status components and add real API calls
3. **Authentication** - Replace localStorage with your preferred auth system
4. **Styling** - Use the existing design system in `index.css` and Tailwind config

## API Integration

### Pterodactyl Integration

The panel is designed to work with Pterodactyl's Client API. You'll need to:

1. Generate a Client API key from your Pterodactyl panel
2. Update the API calls in the components to use real endpoints
3. Handle authentication and CORS as needed

### Proxmox Integration

For Proxmox integration:

1. Enable the Proxmox VE API
2. Create API tokens or use username/password
3. Handle PVE ticket authentication
4. Update the API calls for real Proxmox endpoints

## Security Considerations

- ⚠️ **Demo Authentication** - Replace the demo login with real authentication
- 🔒 **API Keys** - Store sensitive data securely (not in localStorage for production)
- 🌐 **CORS** - Configure your APIs to allow requests from your domain
- 🔐 **SSL** - Always use HTTPS in production
- 🛡️ **Input Validation** - Validate all user inputs

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

- Check the issues page for known problems
- Create new issues for bugs or feature requests
- Refer to Pterodactyl and Proxmox documentation for API details

## Technology Stack

- **Frontend:** React 18, TypeScript, Vite
- **UI:** Tailwind CSS, shadcn/ui components
- **Icons:** Lucide React
- **Routing:** React Router
- **Build:** Vite
- **Deployment:** Static hosting ready