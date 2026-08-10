# Swatchy

Swatchy is a small color-palette generator for creating a Tailwind-style
primary color scale from a single HEX value.

Enter the color you want to use as `primary-500`, generate the full `50` to
`950` scale, preview every swatch, and copy the generated CSS variables for use
in your own project.

## Features

- Generate an 11-step primary palette from one HEX color
- Preview shades from `50` through `950`
- Copy individual color values from the swatches
- Copy the generated CSS custom properties as a block
- Live-update the app theme after generating a new palette
- HEX validation before palette generation

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- chroma-js
- lucide-react

## Getting Started

Install dependencies:

```bash
pnpm install
```

Start the development server:

```bash
pnpm dev
```

Build for production:

```bash
pnpm build
```

Preview the production build:

```bash
pnpm preview
```

Run linting:

```bash
pnpm lint
```

## Project Structure

```text
src/
  components/
    CodeBlock.tsx
    ColorInput.tsx
    ColorPalette.tsx
  utils/
    generateCssVariables.ts
    generatePalette.ts
  App.tsx
  index.css
  main.tsx
```

## How It Works

`generatePalette` uses `chroma-js` in LCH color space to derive lighter and
darker shades from the provided base color. The entered value maps to
`primary-500`; lighter shades move toward high lightness, while darker shades
move toward lower lightness with adjusted chroma.

The generated palette is also converted into CSS variables:

```css
--color-primary-50: #f8fafa;
--color-primary-100: #f1f4f4;
--color-primary-200: #e5eaea;
--color-primary-300: #d5dddd;
--color-primary-400: #a7b6b8;
--color-primary-500: #738b8e;
--color-primary-600: #5a7073;
--color-primary-700: #4b5e61;
--color-primary-800: #344447;
--color-primary-900: #293638;
--color-primary-950: #192123;
```

## License

This project currently does not specify a license.
