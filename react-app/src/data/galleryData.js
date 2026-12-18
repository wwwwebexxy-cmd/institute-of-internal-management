import { events } from './eventsData.js';

function pickBestThree(images) {
  if (!Array.isArray(images) || images.length === 0) return [];
  if (images.length <= 3) return images;
  const mid = Math.floor((images.length - 1) / 2);
  return [images[0], images[mid], images[images.length - 1]];
}

const standaloneEventGalleries = {
  "ikigai-vts-charity": [
    "https://media.raihsuite.com/RS0002/web/VTS-Charity/gallery/charity-gallery-1.jpg",
    "https://media.raihsuite.com/RS0002/web/VTS-Charity/gallery/charity-gallery-7.jpg",
    "https://media.raihsuite.com/RS0002/web/VTS-Charity/gallery/charity-gallery-14.jpg"
  ],
  ILA: [
    "https://media.raihsuite.com/RS0002/web/ILA/gallery/ila-gallery-1.jpeg",
    "https://media.raihsuite.com/RS0002/web/ILA/gallery/ila-gallery-7.jpeg",
    "https://media.raihsuite.com/RS0002/web/ILA/gallery/ila-gallery-13.jpeg"
  ]
};

const excludedEventSlugs = new Set([
  "vocational-tailoring-training-project-2026"
]);

export const eventGalleryItems = events
  .filter((event) => !excludedEventSlugs.has(event.slug))
  .flatMap((event) => {
    const sourceImages =
      Array.isArray(event.gallery) && event.gallery.length > 0
        ? event.gallery
        : standaloneEventGalleries[event.slug] || [];

    return pickBestThree(sourceImages).map((src, index) => ({
      src,
      eventTitle: event.title,
      eventSlug: event.slug,
      alt: `${event.title} - Highlight Photo ${index + 1}`
    }));
  });

const legacyGalleryImages = [
  "https://media.raihsuite.com/RS0002/web/gallery/image-gllry-1.jpeg",
  "https://media.raihsuite.com/RS0002/web/gallery/image-gllry-2.jpeg",
  "https://media.raihsuite.com/RS0002/web/gallery/image-gllry-3.jpeg",
  "https://media.raihsuite.com/RS0002/web/gallery/image-gllry-4.jpeg",
  "https://media.raihsuite.com/RS0002/web/gallery/image-gllry-5.jpeg",
  "https://media.raihsuite.com/RS0002/web/gallery/5.png",
  "https://media.raihsuite.com/RS0002/web/gallery/10.png",
  "https://media.raihsuite.com/RS0002/web/BANNERS/RS0002_web_BANNERS_gallery2.webp",
  "https://media.raihsuite.com/RS0002/web/BANNERS/RS0002_web_BANNERS_gallery3.webp",
  "https://media.raihsuite.com/RS0002/web/BANNERS/RS0002_web_BANNERS_gallery4.webp",
  "https://media.raihsuite.com/RS0002/web/gallery/RS0002_web_gallery_9.webp",
  "https://media.raihsuite.com/RS0002/web/gallery/RS0002_web_gallery_1.webp",
  "https://media.raihsuite.com/RS0002/web/gallery/2.png",
  "https://media.raihsuite.com/RS0002/web/gallery/3.png",
  "https://media.raihsuite.com/RS0002/web/gallery/4.png",
  "https://media.raihsuite.com/RS0002/web/gallery/6.png",
  "https://media.raihsuite.com/RS0002/web/gallery/7.png",
  "https://media.raihsuite.com/RS0002/web/gallery/8.png",
  "https://media.raihsuite.com/RS0002/web/gallery/11.png",
  "https://media.raihsuite.com/RS0002/web/gallery/12.png",
  "https://media.raihsuite.com/RS0002/web/gallery/13.png",
  "https://media.raihsuite.com/RS0002/web/gallery/14.png",
  "https://media.raihsuite.com/RS0002/web/gallery/16.png",
  "https://media.raihsuite.com/RS0002/web/gallery/17.png",
  "https://media.raihsuite.com/RS0002/web/gallery/18.png",
  "https://media.raihsuite.com/RS0002/web/gallery/19.png",
  "https://media.raihsuite.com/RS0002/web/BANNERS/RS0002_web_BANNERS_gallery6.webp",
  "https://media.raihsuite.com/RS0002/web/BANNERS/gallery7.jpeg",
  "https://media.raihsuite.com/RS0002/web/BANNERS/gallery8.jpeg",
  "https://media.raihsuite.com/RS0002/web/BANNERS/gallery9.jpeg",
  "https://media.raihsuite.com/RS0002/web/BANNERS/gallery10.jpeg",
  "https://media.raihsuite.com/RS0002/web/BANNERS/gallery11.jpeg",
  "https://media.raihsuite.com/RS0002/web/gallery/15.png",
  "https://media.raihsuite.com/RS0002/web/BANNERS/gallery13.jpeg",
  "https://media.raihsuite.com/RS0002/web/BANNERS/gallery-workout.jpeg"
];

const seenGalleryUrls = new Set();

export const galleryItems = [
  ...eventGalleryItems,
  ...legacyGalleryImages.map((src, index) => ({
    src,
    eventTitle: null,
    eventSlug: null,
    alt: `Team Ikigai event photo - gallery memory ${index + 1}`
  }))
].filter((item) => {
  if (seenGalleryUrls.has(item.src)) return false;
  seenGalleryUrls.add(item.src);
  return true;
});

export const galleryImages = galleryItems.map((item) => item.src);
