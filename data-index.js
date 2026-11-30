// Kinds of media, how many of each are in the atlas, and the fields each can be grouped by
const MEDIA_TYPES = {
  book: { n: "Books", count: 14607, min: 5, person: 0, f: ["Author", "Publisher", "Series"] },
  comic: { n: "Comics and manga", count: 2968, min: 5, person: 0, f: ["Author", "Publisher", "Series"] },
  press: { n: "Newspapers and magazines", count: 1124, min: 10, person: 0, f: ["Publisher"] },
  film: { n: "Movies", count: 19057, min: 12, person: 0, f: ["Director", "Studio", "Franchise", "Based on"] },
  tv: { n: "TV series", count: 8739, min: 8, person: 0, f: ["Creator", "Network", "Studio", "Franchise"] },
  stage: { n: "Musicals, plays, operas and ballets", count: 1757, min: 6, person: 0, f: ["Writer", "Composer"] },
  web: { n: "Web videos, web series and memes", count: 1159, min: 2, person: 0, f: ["Creator", "Platform"] },
  videogame: { n: "Video games", count: 10264, min: 6, person: 0, f: ["Developer", "Publisher", "Platform", "Series"] },
  tabletop: { n: "Board, card and role-playing games", count: 1902, min: 2, person: 0, f: ["Designer", "Publisher"] },
  album: { n: "Music albums", count: 6120, min: 12, person: 0, f: ["Artist", "Label"] },
  song: { n: "Songs", count: 1836, min: 15, person: 0, f: ["Artist", "Label", "Album"] },
  podcast: { n: "Podcasts", count: 247, min: 2, person: 0, f: ["Host", "Network"] },
  radio: { n: "Radio shows", count: 236, min: 3, person: 0, f: ["Network", "Creator"] },
  youtuber: { n: "YouTubers", count: 16270, min: 6, person: 1, f: [] },
  streamer: { n: "Twitch streamers", count: 904, min: 3, person: 1, f: [] },
  website: { n: "Websites and apps", count: 454, min: 20, person: 0, f: ["Owner", "Developer"] },
  character: { n: "Fictional characters", count: 3612, min: 8, person: 0, f: ["Creator", "Appears in", "Franchise", "Universe"] }
};
