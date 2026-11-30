// Kinds of media, how many of each are in the atlas, and the fields each can be grouped by
const MEDIA_TYPES = {
  book: { n: "Books", count: 1952, min: 20, person: 0, f: ["Author"] },
  comic: { n: "Comics and manga", count: 1169, min: 10, person: 0, f: ["Author"] },
  film: { n: "Movies", count: 5324, min: 25, person: 0, f: ["Director"] },
  tv: { n: "TV series", count: 3068, min: 15, person: 0, f: ["Creator"] },
  videogame: { n: "Video games", count: 2550, min: 15, person: 0, f: ["Developer"] },
  tabletop: { n: "Board, card and role-playing games", count: 1093, min: 3, person: 0, f: ["Designer"] },
  youtuber: { n: "YouTubers", count: 13079, min: 8, person: 1, f: [] },
  streamer: { n: "Twitch streamers", count: 619, min: 5, person: 1, f: [] },
  web: { n: "Web videos, web series and memes", count: 757, min: 3, person: 0, f: ["Creator"] },
  podcast: { n: "Podcasts", count: 34, min: 4, person: 0, f: ["Creator"] }
};
