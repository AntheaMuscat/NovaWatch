# NovaWatch

NovaWatch helps you discover new films and TV shows, keep a personal watch list, and manage the catalogue. It's built with Vue 3 and Firebase.

**Live site:** https://client-side-scripting-f0ca7.web.app

## Features

- Browse films and TV shows, and open any title for its details
- Sign up and log in with email and password (Firebase Authentication)
- Save titles to **My List**, and edit or remove them
- Admins can add, edit and delete titles in the catalogue; other users can browse and keep their own list
- Form validation with Vuelidate
- Loading shimmers, toasts, confirmation dialogs and page transitions

## Tech

Vue 3 (`<script setup>`), Vue Router, Pinia, Firebase (Auth, Firestore, Hosting), Tailwind CSS, Vuelidate, Vite.

## Run it locally

```bash
npm install
npm run dev
```

## Deploy

```bash
npm run build
firebase deploy
```
