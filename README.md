# Microsoft OIDC Authentication Demo

A React + TypeScript + Vite demo application showcasing Microsoft OIDC (OpenID Connect) authentication using PKCE, suitable for single-page applications without a backend.

## Features

- 🔐 Microsoft OIDC authentication with PKCE
- 🛣️ React Router with public and private routes
- 🔒 Protected route component
- 👤 User profile display
- 🎨 Clean, modern UI
- 🔥 No client secret required (using "SPA" or "Public client" app registration)

## Prerequisites

- Node.js (v18 or higher)
- A Microsoft/Azure account
- An Azure Active Directory App Registration (for authentication)

## Setup Instructions

### 1. Azure Portal App Registration

1. Go to [Azure Portal](https://portal.azure.com/)
2. Navigate to **Azure Active Directory** > **App registrations**
3. Click **New registration**
4. Fill in:
   - **Name:** Anything you'd like
   - **Supported account types:** Choose according to your needs (e.g., "Accounts in this organizational directory only" for work/school, or "Accounts in any organizational directory and personal Microsoft accounts")
   - **Redirect URI:** Type "Single-page application (SPA)" and enter
     ```
     http://localhost:5173/callback
     ```
5. Click **Register**
6. On your app page, note the **Application (client) ID** (you'll use this below)
7. Go to **Authentication** (left menu)
   - Ensure your **Redirect URI** is set (http://localhost:5173/callback)
   - Enable **Public client / Mobile** → Check "Allow public client flows"
   - (Optional) Under "Implicit grant", you may leave grants unchecked for PKCE flows

### 2. Environment Configuration

Create a `.env` file in the root directory:

```env
VITE_MICROSOFT_CLIENT_ID=your_client_id_here
VITE_MICROSOFT_TENANT_ID=common
```

- Replace `your_client_id_here` with your app's **Application (client) ID**.
- You can use your directory's Tenant ID in place of `common` if you want to restrict to a single tenant.

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Application

```bash
npm run dev
```

The application will start at `http://localhost:5173`

## Project Structure

```
src/
├── components/
│   └── ProtectedRoute.tsx      # Route guard component
├── contexts/
│   └── AuthContext.tsx         # Authentication context wrapper
├── pages/
│   ├── CallbackPage.tsx        # OAuth callback handler
│   ├── PrivatePage.tsx         # Protected page
│   └── PublicPage.tsx          # Public page
├── App.tsx                     # Main app component
└── main.tsx                    # Entry point with AuthProvider
```

## How It Works

### OAuth2 Flow with PKCE

1. **Authorization Request**: User clicks "Sign in with Microsoft"
2. **Code Generation**: App generates PKCE code verifier and challenge
3. **Redirect to Microsoft**: User is redirected to Microsoft's login/consent screen
4. **User Consent**: User authenticates and grants permission
5. **Callback**: Microsoft redirects back with authorization code
6. **Token Exchange**: App exchanges code for access and ID tokens
7. **User Info**: App decodes ID token or fetches user profile information
8. **Session Management**: Tokens are stored in localStorage

### Routes

- `/` - Home page with login/logout functionality
- `/public` - Publicly accessible page
- `/private` - Protected page (requires authentication)
- `/callback` - OAuth callback handler (auto-redirected)

## Technologies Used

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **react-oidc-context** - OIDC authentication library
- **oidc-client-ts** - OIDC client implementation
- **OAuth2/OIDC** - Authentication protocol
- **PKCE** - Proof Key for Code Exchange (handled automatically)

## Security Notes

This is a demo application. For production use:

- Consider using secure cookie storage instead of localStorage
- Implement token refresh logic
- Add proper error handling and logging
- Use HTTPS in production
- Consider using a library like `@azure/msal-react` or similar for production apps

## License

MIT
