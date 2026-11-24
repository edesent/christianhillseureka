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
    photos: [
      {
        src: "/photos/abbey-jason-wedding-kiss.jpg",
        alt: "Abbey and Jason kissing on their wedding day beneath golden autumn trees",
        caption: "Abbey and Jason on their wedding day.",
      },
      {
        src: "/photos/abbey-graduation.jpg",
        alt: "Abbey smiling in her blue graduation cap and gown",
        caption: "Abbey at graduation.",
      },
      {
        src: "/photos/jerrica-baptism-celebration.jpg",
        alt: "Jerrica standing in the pond after her baptism with both arms raised while Pastor Jerry smiles beside her",
        caption: "Jerrica celebrating her baptism at Christian Hills.",
      },
    ],
  },
  {
    id: "family",
    title: "Our family through the years",
    note: "Childhood snapshots, family gatherings, and the ordinary moments that became part of our story.",
    photos: [
      {
        src: "/photos/abbey-toddler.jpg",
        alt: "Abbey as a toddler in a pink dress, smiling for the camera",
        caption: "Abbey as a little girl.",
      },
      {
        src: "/photos/burns-zimmerman-family-gathering.jpg",
        alt: "Jerry and Raylene surrounded by Abbey, Jason, and grandchildren during a family gathering at Christian Hills",
        caption: "Three generations together at Christian Hills.",
      },
      {
        src: "/photos/zimmerman-incredibles.jpg",
        alt: "Abbey, Jason, and their children dressed together as the Incredibles family",
        caption: "The Zimmermans dressed as the Incredibles.",
      },
      {
        src: "/photos/jerrica-baby.jpg",
        alt: "Jerrica as a smiling baby in a red dress",
        caption: "Jerrica as a baby.",
      },
      {
        src: "/photos/jerrica-james-prairie.jpg",
        alt: "Jerrica and James standing together beside a fence on the Kansas prairie",
        caption: "Jerrica and James on the prairie.",
      },
      {
        src: "/photos/jerrica-portrait.jpg",
        alt: "A close portrait of Jerrica wearing glasses and a patterned scarf",
        caption: "Jerrica.",
      },
      {
        src: "/photos/jerrica-james-vana-at-church.jpg",
        alt: "Jerrica and James holding young Vana inside Christian Hills Church",
        caption: "Jerrica, James, and Vana at Christian Hills.",
      },
      {
        src: "/photos/jerrica-james-selfie.jpg",
        alt: "A black-and-white close-up selfie of Jerrica and James smiling together",
        caption: "Jerrica and James.",
      },
      {
        src: "/photos/jerry-raylene-cabin-porch.jpg",
        alt: "Jerry and Raylene standing together on a sunny cabin porch at Christian Hills",
        caption: "Jerry and Raylene by one of the cabins.",
      },
      {
        src: "/photos/jerry-raylene-cabin.jpg",
        alt: "Jerry and Raylene embracing inside a rustic cabin at Christian Hills",
        caption: "Jerry and Raylene at home on the grounds.",
      },
      {
        src: "/photos/christian-hills-family-group.jpg",
        alt: "The extended Christian Hills family gathered outdoors for a large group picture",
        caption: "The Christian Hills family together.",
      },
    ],
  },
  {
    id: "milestones",
    title: "Music, ministry & milestones",
    note: "The gifts, games, music, and memories God has woven through our family.",
    photos: [
      {
        src: "/photos/abbey-arcade-basketball.jpg",
        alt: "Abbey holding a basketball beside an arcade basketball game",
      },
      {
        src: "/photos/abbey-guitar-shop.jpg",
        alt: "Abbey playing an acoustic guitar in a music shop lined with guitars",
      },
      {
        src: "/photos/abbey-color-of-worship.jpg",
        alt: "A profile of Abbey's Color of Worship artwork, including window painting, sign painting, banners, and personalized athletic balls",
      },
      {
        src: "/photos/abbey-softball.jpg",
        alt: "Abbey at bat during a softball game",
      },
      {
        src: "/photos/abbey-volleyball.jpg",
        alt: "Abbey serving the ball during a volleyball match",
      },
      {
        src: "/photos/jerrica-football.jpg",
        alt: "Jerrica as a girl in a football uniform, kneeling beside a football",
      },
      {
        src: "/photos/jerrica-softball.jpg",
        alt: "Jerrica fielding a ground ball during a youth softball game",
      },
      {
        src: "/photos/james-music-at-sunset.jpg",
        alt: "James singing and playing guitar outdoors as the sun sets",
      },
      {
        src: "/photos/jerrica-james-leading-worship.jpg",
        alt: "Jerrica singing while James plays acoustic guitar beside her",
      },
      {
        src: "/photos/jerrica-softball-newspaper.jpg",
        alt: "A newspaper clipping showing Jerrica sliding safely into base during her senior softball season",
      },
    ],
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
      {
        src: "/photos/family-pond-sunset.jpg",
        alt: "The sun dropping over the Flint Hills beyond the pond at Christian Hills",
      },
      { src: "/photos/fire-ring-sunset.jpg", alt: "Sunset over the prairie behind the stone fire ring" },
      { src: "/photos/pond-sunset.jpg", alt: "A red and orange sunset over the pond and a lone pine" },
      { src: "/photos/flint-hills-sunset.jpg", alt: "The sun setting over the Flint Hills between the trees" },
      { src: "/photos/cross-at-sundown.jpg", alt: "A wooden cross on the prairie at sundown" },
    ],
  },
];
