# Video on Demand Frontend Constitution

## Purpose
This constitution defines the scope, technical standards, UX principles, and code quality guardrails for the Video on Demand frontend project. It is intended to keep development aligned with a clean, frontend-only browsing experience using Vue 3.

---

## 1. Scope Constraints

### In Scope
- Browsing and discovery of movies and TV shows only
- Viewing details, categories, and search results
- Data consumption from an external API such as TMDB
- Responsive UI for mobile and desktop
- Client-side routing and navigation

### Out of Scope
- Video playback or streaming features
- Authentication, login, registration, or user accounts
- Payment processing, subscriptions, or purchase flows
- Backend implementation or server-side business logic
- Local data persistence beyond browser state/cache

---

## 2. Technical Standards

### Framework
- Use Vue 3 for all application development
- Prefer Composition API for component logic and composables
- Keep component templates declarative and readable

### Project Structure
- Use a clean, scalable folder structure such as:
  - `src/components/`
  - `src/views/`
  - `src/composables/`
  - `src/stores/`
  - `src/services/`
  - `src/router/`
  - `src/assets/`
- Organize code by feature and responsibility rather than by file type alone

### Components and Reusability
- Build reusable components for cards, lists, navigation, loaders, and layout
- Extract shared logic into composables (`use*`) and services
- Avoid duplicating presentation or fetching logic across pages

### API Integration
- Use Axios or Fetch for API calls
- Encapsulate remote data access in a dedicated `services/api` or `services/tmdb` layer
- Keep network logic separate from UI and state management

### State Management
- Use Pinia for application state
- Use Vuex only if Pinia cannot meet a specific architectural need
- Keep stores focused on domain data, caching, and UI state like filters or loading status

---

## 3. UX Principles

### Browsing Experience
- Prioritize fast discovery and exploration of content
- Present clear entry points for trending, popular, now playing, and search
- Make page transitions smooth and intuitive

### Loading Experience
- Use skeleton loaders or placeholders for lists and details
- Avoid blank screens while data loads
- Show progress state clearly without disrupting browsing

### Responsive Design
- Ensure layouts adapt gracefully from small mobile screens to desktop
- Use mobile-first design principles and breakpoints for responsive grids
- Keep navigation accessible on all device sizes

### Navigation
- Provide clear navigation between home, category, search, and details pages
- Use descriptive labels, breadcrumbs, or page structure so users know where they are
- Keep route names and paths meaningful and consistent

---

## 4. Code Quality

### Architecture
- Maintain a modular architecture with clear separation of concerns
- Keep UI, data access, and state independent wherever possible
- Prefer composition over monolithic components

### Coupling and Cohesion
- Avoid tight coupling between components, stores, and services
- Use composables and props/events for component communication
- Keep each module responsible for a single area of behavior

### Readability and Maintainability
- Use clear naming conventions and consistent style
- Document component contracts and composables where needed
- Keep logic small, testable, and easy to reason about

### Scalability
- Design components that can grow with new browsing features
- Keep the codebase extendable for future categories, filters, or API enhancements
- Avoid one-off hacks that make future changes harder

---

## DOs
- Do build only the browsing experience and discovery flows
- Do keep all data fetching client-side from an external API
- Do use Vue 3 Composition API and Pinia for state
- Do design reusable UI components and composables
- Do use skeleton loaders and mobile-first responsive layouts
- Do separate API services, store logic, and presentation
- Do keep navigation clear and consistent
- Do document architectural decisions and folder conventions

## DON'Ts
- Don’t implement video playback or streaming features
- Don’t add authentication, user accounts, or payment integrations
- Don’t introduce backend or server-side business logic in this app
- Don’t tightly couple UI components to API or store internals
- Don’t allow blank or jarring loading states for content
- Don’t hardcode API responses or duplicate remote data logic
- Don’t neglect responsive behavior on small screens
- Don’t sacrifice readability for short-term convenience

---

## Architectural Guardrails for Future Tasks

- Feature work must respect the browsing-only constraint and avoid scope creep into playback, accounts, or payments.
- New pages should use the shared component system and follow the existing folder structure.
- Add new API endpoints through the dedicated service layer only.
- Keep Pinia stores modular; avoid creating a single store for unrelated concerns.
- Use route-based code splitting for performance when adding new pages.
- Introduce new UI patterns through composables and shared components, not repeated code.
- Validate that any UX additions preserve smooth browsing and responsive behavior.
- Review each new task against the constitution before implementation.
