# Factory photos

The carousel reads `factory-1.jpg … factory-4.jpg` from this folder.
`.jpeg`, `.png` and `.webp` also work.

`npm run build` then automatically:

1. converts each photo to WebP at 480 / 768 / 1200 / 1600 px (`generated/`),
2. creates `/og.jpg` (1200x630) from `factory-1` for WhatsApp and Facebook previews,
3. records the result in `src/config/image-manifest.json`.

If this folder is empty the site still builds — it shows a tidy "Photo coming
soon" panel instead of broken images.

## What is in here now

| File | Shows | Alt text lives in |
| --- | --- | --- |
| `factory-1.jpg` | Printing line with operators — used as the hero / LCP image and the OG image | `gallery` in `src/config/business.ts` |
| `factory-2.jpg` | White polythene film rolls | same |
| `factory-3.jpg` | Flexo printing / laminating machine | same |
| `factory-4.jpg` | Film extrusion machine in production | same |

## Two things worth doing

**Shoot your own photos.** The current images are low resolution (512–672 px
wide). The build cannot add detail that is not in the source, so on a modern
phone screen they will look slightly soft. Replace them with photos taken on
any recent phone at roughly 1600 px wide or more and they will look sharp.
Nothing in the code needs to change — same filenames, rebuild, done.

**Make sure they are yours.** If any of these are not photographs of your own
factory, replace them before you promote the site. A buyer who recognises a
stock photo stops trusting the rest of the page, and using someone else's
photograph commercially can be a copyright problem.

Good shots to take, in this order:

1. The printing line running, with a printed bag visible — best hero image
2. Film rolls stacked and ready
3. Finished shoppers packed in bulk lots by weight
4. Coloured and printed bags laid out side by side
5. A bulk order packed and ready for dispatch

If you add a fifth photo, add a matching entry to `gallery` in
`src/config/business.ts` and it appears in the carousel automatically.
