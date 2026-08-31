# Sanabel Allocation

Interactive allocation interface built with React, TypeScript, Vite, Tailwind CSS, and Motion for React.

## Overview

The app visualizes allocation as wheat bundles. Each bundle contains 100 selectable grains, where each grain represents 1% of the bundle allocation.

The overview includes:

- Three contributor bundles under `المساهمين`
- A larger main fund bundle labeled `الرئيسي`
- Three founder bundles under `المؤسسين`

Selecting a bundle opens the editing view, where grains can be assigned to participants by choosing an active brush and clicking individual grains.

## Requirements

- Node.js
- pnpm

## Setup

```bash
pnpm install
```

## Development

```bash
pnpm run dev
```

The local development server runs on the Vite default port unless another port is assigned.

## Build

```bash
pnpm run build
```

## Lint

```bash
pnpm run lint
```

## Project Structure

```text
src/
  App.tsx
  main.tsx
  index.css
  assets/
    Sanabel.svg
  components/
    AddPersonDialog.tsx
    AllocationPanel.tsx
    BackButton.tsx
    BundleOverview.tsx
    ColorPicker.tsx
    WheatBundle.tsx
  data/
    colorPalette.ts
    defaultBundles.ts
  utils/
    allocation.ts
    format.ts
```

## SVG Notes

`src/assets/Sanabel.svg` is loaded as raw SVG and parsed by `WheatBundle.tsx`.

The wheat grain paths should remain inside `<g id="grains">`. Each grain path is mapped by DOM order to a 1% allocation slot. The stalks should remain inside `<g id="stalks">` and are decorative.
