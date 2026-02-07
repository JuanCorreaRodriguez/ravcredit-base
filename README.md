# Ravcredit Workspace / Ravcredit Lib

An Angular-focused utility library designed to standardize and reuse common frontend behavior across applications. It provides a shared set of utilities, helpers, and base objects so teams can work with consistent “Angular-ready” patterns throughout their frontend development (services, utilities, shared constants, and common integrations).

This library is intended to be imported into Angular projects to reduce duplication, centralize shared logic, and keep implementations consistent across multiple apps and teams.

## What this library provides

- **Reusable utilities** for common frontend tasks (e.g., time/date helpers, HTTP/client helpers, notifications, payments-related helpers, etc.).
- **Shared constants and messages** to keep UI copy and configuration consistent.
- **Optional local persistence helpers** (e.g., IndexedDB utilities when needed).
- **A foundation layer based on `ravcredit-core`** (base objects / core abstractions).

## Why use it?

- Avoid re-implementing the same logic across projects
- Enforce consistent patterns and behavior in Angular apps
- Faster feature delivery with shared, versioned building blocks

## Requirements

- Angular (as a peer dependency)
- Node.js + npm

## Install

Publish/install workflow depends on your registry setup. Typical usage:
