// Kinds of media, how many of each are in the atlas, and the fields each can be grouped by
const MEDIA_TYPES = {
  book: { n: "Books", count: 14653, min: 5, person: 0, f: ["Author", "Publisher", "Series"] },
  comic: { n: "Comics and manga", count: 5046, min: 3, person: 0, f: ["Author", "Publisher", "Series"] },
  press: { n: "Newspapers and magazines", count: 4140, min: 5, person: 0, f: ["Publisher"] },
  film: { n: "Movies", count: 37426, min: 8, person: 0, f: ["Director", "Studio", "Franchise", "Based on"] },
  tv: { n: "TV series", count: 15597, min: 5, person: 0, f: ["Creator", "Network", "Studio", "Franchise"] },
  stage: { n: "Musicals, plays, operas and ballets", count: 3648, min: 3, person: 0, f: ["Writer", "Composer"] },
  web: { n: "Web videos, web series and memes", count: 2241, min: 1, person: 0, f: ["Creator", "Platform"] },
  videogame: { n: "Video games", count: 17069, min: 4, person: 0, f: ["Developer", "Publisher", "Platform", "Series"] },
  tabletop: { n: "Board, card and role-playing games", count: 4795, min: 1, person: 0, f: ["Designer", "Publisher"] },
  album: { n: "Music albums", count: 14647, min: 7, person: 0, f: ["Artist", "Label"] },
  song: { n: "Songs", count: 6698, min: 8, person: 0, f: ["Artist", "Label", "Album"] },
  podcast: { n: "Podcasts", count: 1496, min: 1, person: 0, f: ["Host", "Network"] },
  radio: { n: "Radio shows", count: 3799, min: 1, person: 0, f: ["Network", "Creator"] },
  youtuber: { n: "YouTubers", count: 16270, min: 6, person: 1, f: [] },
  streamer: { n: "Twitch streamers", count: 904, min: 3, person: 1, f: [] },
  website: { n: "Websites and apps", count: 1337, min: 8, person: 0, f: ["Owner", "Developer"] },
  character: { n: "Fictional characters", count: 3633, min: 8, person: 0, f: ["Creator", "Appears in", "Franchise", "Universe"] }
};
