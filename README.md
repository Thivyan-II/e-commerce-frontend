# E-commerce Mobile App

A cross-platform e-commerce app built with Expo and React Native. It includes product discovery, account flows, a shopping cart, checkout, and a profile area.

## Features

- Browse products by category and view featured, trending, and discounted items
- View product details and add products to the cart
- Sign up and log in, with a password-reset screen
- Review the cart and submit an order with shipping details
- View profile and order information
- Switch between light and dark themes
- Persist authentication and theme preferences locally

## Tech stack

- Expo SDK 58
- React Native 0.88
- React Navigation (native stack and bottom tabs)
- Axios for API requests
- AsyncStorage for local persistence

## Requirements

- Node.js and npm
- Expo Go on a device, or an Android/iOS development environment
- A running backend that implements the API endpoints used by the app

## Getting started

1. Install the dependencies:

   ```sh
   npm install
   ```

2. Configure the backend URL in [`services/api.js`](./services/api.js). The current URL is a local-network address and must be reachable from the device or emulator running the app.

3. Start Expo:

   ```sh
   npm start
   ```

4. Open the project in Expo Go, or run one of the platform scripts:

   ```sh
   npm run android
   npm run ios
   npm run web
   ```

## Backend API

The app expects a backend with endpoints for authentication, products, cart operations, and orders. Requests use the base URL configured in `services/api.js`; when a token is saved after login, the app sends it as a bearer token.

The client currently calls these routes:

| Method | Route | Purpose |
| --- | --- | --- |
| `POST` | `/login` | Log in |
| `POST` | `/register` | Create an account |
| `GET` | `/products` | Load products |
| `GET` | `/products/:id` | Load product details |
| `GET` | `/cart` | Load the cart |
| `POST` | `/cart` | Add or update a cart item |
| `DELETE` | `/cart/:productId` | Remove a cart item |
| `POST` | `/order` | Place an order |
| `GET` | `/order` | Load order history |

The password-reset screen currently shows a local confirmation and does not send a request to the backend. Confirm the route names and request/response formats above with your backend implementation.

## Project structure

```text
components/   Reusable UI components
context/      Authentication, cart, and theme state
hooks/        Reusable React hooks
navigation/   React Navigation stacks and tabs
screens/      App screens
services/     API client configuration
src/          App entry implementation
utils/        Shared utilities and theme values
assets/       App icons and images
```
