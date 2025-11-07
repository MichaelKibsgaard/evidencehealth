# Images Folder

Place your image files here.

## Required Images

For the homepage hero section, you'll need:
- `woman1.webp` or `woman1.jpg` - Hero image of woman on phone

For the homepage testimonial section:
- `person1.jpg` - First testimonial avatar
- `person2.jpg` - Second testimonial avatar
- `person3.jpg` - Third testimonial avatar

## Usage

Once you add the images, update the image references in:
- `app/page.tsx` - Replace the placeholder hero image div with:

```tsx
<Image
  src="/images/woman1.webp"
  alt="Woman on phone"
  fill
  className="object-cover"
  style={{ objectPosition: '75% 0%' }}
  priority
/>
```

Make sure to import Image from 'next/image' at the top of the file.

