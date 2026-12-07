# Shelf Background Images

Place your custom shelf background image here and name it `shelf-background.jpg` (or update the path in `lib/shelf-config.ts`).

## Recommended Specifications

- **Aspect ratio**: ~16:9 or 4:3 (wide format works best)
- **Resolution**: At least 1920px wide for crisp display
- **Format**: JPG, PNG, or WebP
- **Style**: Wood shelf, marble, glass, or any surface that looks like a perfume display shelf

## How to Use

1. Add your image to this folder as `shelf-background.jpg`
2. The shelf will automatically use it (configured in `lib/shelf-config.ts`)

## Configuration

Edit `lib/shelf-config.ts` to customize:

```typescript
export const shelfConfig = {
  backgroundImage: "/images/shelf-background.jpg", // Change path if using different name
  useWoodTexture: true, // Fallback if image not found
  shelfHeight: 420,
  bottleHeight: 300,
  // customPositions: [15, 30, 45, 60, 75, 85], // Uncomment to set exact bottle positions (%)
  ...
};
```

## Custom Bottle Positions

Uncomment and modify `customPositions` to place bottles at specific percentages from the left:
- Values are percentages (0-100)
- Array length should match number of perfumes
- Example: `[10, 25, 40, 55, 70, 85]` for 6 bottles

## Fallback

If no image is provided or the file doesn't exist, a wood-texture gradient will be used automatically.