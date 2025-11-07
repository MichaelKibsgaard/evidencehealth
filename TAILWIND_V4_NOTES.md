# Tailwind CSS v4 Configuration

This project uses Tailwind CSS v4, which has a different configuration approach than v3.

## Key Changes from v3 to v4

### 1. PostCSS Plugin
- **Old (v3)**: `tailwindcss` plugin
- **New (v4)**: `@tailwindcss/postcss` plugin

The `postcss.config.mjs` now uses:
```javascript
{
  plugins: {
    '@tailwindcss/postcss': {},
    autoprefixer: {},
  },
}
```

### 2. CSS-Based Configuration
Tailwind v4 uses CSS-based configuration with the `@theme` directive instead of JavaScript config.

In `app/globals.css`:
```css
@import "tailwindcss";

@theme {
  --color-orange-500: #F26533;
  --color-orange-600: #E05A2D;
  /* ... more custom colors */
}
```

### 3. Custom Colors
All custom colors are defined in `globals.css` using CSS custom properties:
- `--color-{name}-{shade}` format
- Example: `--color-orange-500`, `--color-neutral-100`

### 4. Custom Font Sizes
Custom font sizes are also in CSS:
- `--font-size-2\.5xl: 1.75rem;`
- `--font-size-3\.5xl: 2rem;`

Note: The backslash escapes the dot in the class name.

## Using Custom Theme Values

You can use these values in your components with standard Tailwind classes:
- `bg-orange-500` → uses `--color-orange-500`
- `text-neutral-900` → uses `--color-neutral-900`
- `text-2.5xl` → uses `--font-size-2\.5xl`

## Tailwind Config File

The `tailwind.config.ts` file is simplified in v4 and mainly just defines content paths. Most configuration is now in the CSS file.

## Migration Notes

If you need to add more custom values:
1. Add them to the `@theme` block in `app/globals.css`
2. Follow the CSS custom property naming convention
3. Use standard Tailwind class names in your components

## Resources

- [Tailwind CSS v4 Documentation](https://tailwindcss.com/docs)
- [PostCSS Plugin Documentation](https://github.com/tailwindlabs/tailwindcss-postcss)

