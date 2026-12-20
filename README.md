# Study Buddy

A study companion for students who cram the night before.

## Problem

Students lack a simple way to turn notes into flashcards and stay focused while revising.

## Features

- Create and share flashcard decks
- Timed study sessions with a Pomodoro timer
- Progress tracking per deck
- Sign in with email or GitHub

## Tech stack

- Frontend: React, Vite
- Backend: Node.js, Express
- Auth: Supabase Auth
- Database: Supabase Postgres

## Architecture

React frontend calling an Express REST API. Supabase handles authentication and stores decks, cards and study sessions.
