/**
 * The Gallery page (/gallery). Raylene asked for "a gallery of our church
 * people or our latest celebration, holiday, and baptisms."
 *
 * To add photos: put the file in public/photos and add a line to a section.
 * Newest section first. A section with no photos is not shown.
 * Only use their own photos, and never the previous caretaker's family
 * (the group photo at the stone chapel was removed for that reason).
 */
export type Photo = { src: string; alt: string; caption?: string };
export type GallerySection = { id: string; title: string; note?: string; photos: Photo[] };

export const gallery: GallerySection[] = [
  {
    id: "celebrations",
    title: "Celebrations, holidays & baptisms",
    photos: [],
  },
  {
    id: "sundays",
    title: "Sundays in the Lodge",
    photos: [
      {
        src: "/photos/worship-in-the-lodge.jpg",
        alt: "A full Sunday in the Lodge, hands raised in worship under paper lanterns and autumn leaves",
      },
      {
        src: "/photos/pastor-jerry-preaching.jpg",
        alt: "Pastor Jerry preaching in the Lodge, people listening at round tables",
      },
      {
        src: "/photos/jerry-raylene-ministering.jpg",
        alt: "Raylene speaking at the pulpit while Pastor Jerry stands beside her",
      },
      {
        src: "/photos/lodge-gathered.jpg",
        alt: "The Lodge set with tables and balloons, people gathered for a meal",
      },
      {
        src: "/photos/kids-church-room.jpg",
        alt: "The Kids Church room with a pretend campfire, a teepee and small pine trees",
      },
    ],
  },
  {
    id: "weddings",
    title: "Weddings at the stone chapel",
    photos: [
      {
        src: "/photos/chapel-wedding.jpg",
        alt: "A wedding at the stone chapel, the bride and groom under the arch and guests filling the benches",
      },
      {
        src: "/photos/chapel-benches.jpg",
        alt: "A wedding party lined up in front of the stone chapel, guests on the wooden benches",
      },
    ],
  },
  {
    id: "camp",
    title: "Around the camp",
    photos: [
      {
        src: "/photos/camp-from-above.jpg",
        alt: "Christian Hills Camp from the air: the Lodge, gravel drives, cabins, the pool and woods all around",
      },
      {
        src: "/photos/stone-chapel-summer.jpg",
        alt: "The open-air stone chapel in summer, a cross in the stone wall and benches in the shade",
      },
      { src: "/photos/flag-and-maples.jpg", alt: "The flag flying beside red maples in the fall" },
      { src: "/photos/maple-by-the-lodge.jpg", alt: "Afternoon sun through a red maple by the Lodge" },
      { src: "/photos/rainbow-over-camp.jpg", alt: "A rainbow over the trees at the camp" },
      { src: "/photos/camp-pool.jpg", alt: "The camp swimming pool on a summer day, a slide at one end" },
      {
        src: "/photos/cabin-bear-room.jpg",
        alt: "A cabin bedroom with plank walls, a bearskin on the wall and a bear quilt on the bed",
      },
      {
        src: "/photos/trail-home-banner.jpg",
        alt: "The hand-painted banner in the Lodge: Your Family’s Trail Home, Christian Hills Church, Welcome Sundays at 10:30",
      },
    ],
  },
  {
    id: "sundown",
    title: "Sundown on the Flint Hills",
    photos: [
      { src: "/photos/fire-ring-sunset.jpg", alt: "Sunset over the prairie behind the stone fire ring" },
      { src: "/photos/pond-sunset.jpg", alt: "A red and orange sunset over the pond and a lone pine" },
      { src: "/photos/flint-hills-sunset.jpg", alt: "The sun setting over the Flint Hills between the trees" },
      { src: "/photos/cross-at-sundown.jpg", alt: "A wooden cross on the prairie at sundown" },
    ],
  },
];
