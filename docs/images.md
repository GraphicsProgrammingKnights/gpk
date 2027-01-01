# Preparing WebP photos for the website

## Start with the original

Confirm that GPK has permission to publish the photo and verify the person's name or the event caption. Keep the original and the permission record in storage that future officers can access. Everything under `public/` can be downloaded directly.

Export a WebP copy with orientation applied and location and device metadata removed. Start around quality 80 and compare faces, text and fine details against the original. If you need another crop, export again from the original to avoid accumulating compression artifacts.

## Choose a crop

| Use | Suggested export | Framing |
| --- | --- | --- |
| Team portrait | 800 × 800 | Center the face above the bottom quarter where the photo fades into the caption. Names and roles sit below the photo. |
| Event carousel | 1600 × 1000 | Keep people and important details inside the central 16:10 crop and clear of captions. |

These are targets for new photos. Keep existing WebPs that look sharp at their displayed size. Enlarging a small source adds no detail. Try a less aggressive crop before requesting a replacement.

- Save portraits under `public/teampics/`, for example `jane-doe.webp`. Use lowercase words separated by hyphens and set `pfpSrc` to `/teampics/jane-doe.webp` in [TeamSection](../components/TeamSection.tsx). Leave it empty to show initials.
- Use an event name and date for carousel photos, for example `public/shader-workshop-2026-10.webp`. Update the matching entry in [AboutSection](../components/AboutSection.tsx). Review the title, caption and alternative text together.

## Check what the browser downloads

1. Run the website locally. Inspect the image at phone and desktop widths, at 1× and 2× device pixel ratios. Reload with the browser cache disabled between checks.
2. Select the image in the Elements panel. In the console, compare `$0.getBoundingClientRect().width * devicePixelRatio` with the `w` parameter of `$0.currentSrc` when using the Next.js image optimizer. The browser chooses from discrete candidate widths. Inspect the actual response dimensions too, since the requested width can exceed the original.
3. If the downloaded image is too small or consistently much larger than required, check the component's `sizes` hint against the CSS width and breakpoints. For a cover crop, check the rendered height and source aspect ratio as well.
4. Verify faces are clear, text stays legible and missing portraits show initials. Request a new photo only if the original still lacks usable detail or cannot be framed well.
