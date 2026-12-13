/*
  THE SONGS
  ---------
  To add a carol, copy one block below and change it. Songs appear in the
  order they are listed here. Fields:

    id        short name used in the page address (#silent-night), no spaces
    title     the song's title
    credit    who wrote it, shown under the title
    youtube   { id, artist, channel } -- id is the part after "watch?v=" in
              a YouTube link. Leave youtube out entirely if there is none.
    lyrics    a list of stanzas. Each stanza is { text } with one line per
              line of the song, and optionally label: "Chorus" and
              chorus: true (shown in italics, indented). Lines starting
              with "  " (two spaces) are indented as refrains.
              Leave lyrics out (or set it to null) to show no words;
              the "note" line is shown instead.
    note      optional short line shown when there are no lyrics
*/
window.SONGS = [
  {
    id: "silent-night",
    title: "Silent Night",
    credit: "Words by Joseph Mohr, music by Franz Xaver Gruber, 1818. English by John Freeman Young.",
    youtube: { id: "moHobaO9TlM", artist: "Bing Crosby", channel: "Bing Crosby (official)" },
    lyrics: [
      { text: `Silent night, holy night,
All is calm, all is bright
Round yon virgin mother and child,
Holy infant so tender and mild,
Sleep in heavenly peace,
Sleep in heavenly peace.` },
      { text: `Silent night, holy night,
Shepherds quake at the sight;
Glories stream from heaven afar,
Heavenly hosts sing Alleluia!
Christ the Savior is born,
Christ the Savior is born.` },
      { text: `Silent night, holy night,
Son of God, love's pure light
Radiant beams from thy holy face
With the dawn of redeeming grace,
Jesus, Lord, at thy birth,
Jesus, Lord, at thy birth.` }
    ]
  },
  {
    id: "deck-the-halls",
    title: "Deck the Halls",
    credit: "Traditional Welsh melody. English words by Thomas Oliphant, 1862.",
    youtube: { id: "07ahFaXBWPM", artist: "Mitch Miller & the Gang (Sing Along with Mitch)", channel: "Columbia/Legacy (official)" },
    lyrics: [
      { text: `Deck the halls with boughs of holly,
  Fa la la la la, la la la la.
'Tis the season to be jolly,
  Fa la la la la, la la la la.
Don we now our gay apparel,
  Fa la la, la la la, la la la.
Troll the ancient Yuletide carol,
  Fa la la la la, la la la la.` },
      { text: `See the blazing Yule before us,
  Fa la la la la, la la la la.
Strike the harp and join the chorus,
  Fa la la la la, la la la la.
Follow me in merry measure,
  Fa la la, la la la, la la la.
While I tell of Yuletide treasure,
  Fa la la la la, la la la la.` },
      { text: `Fast away the old year passes,
  Fa la la la la, la la la la.
Hail the new, ye lads and lasses,
  Fa la la la la, la la la la.
Sing we joyous, all together,
  Fa la la, la la la, la la la.
Heedless of the wind and weather,
  Fa la la la la, la la la la.` }
    ]
  },
  {
    id: "jingle-bells",
    title: "Jingle Bells",
    credit: "Words and music by James Lord Pierpont, 1857.",
    youtube: { id: "QveXfdC5Cgk", artist: "Mitch Miller & the Gang (Sing Along with Mitch, 1961)", channel: "Columbia/Legacy (official)" },
    lyrics: [
      { text: `Dashing through the snow
In a one-horse open sleigh,
O'er the fields we go,
Laughing all the way.
Bells on bob tail ring,
Making spirits bright;
What fun it is to ride and sing
A sleighing song tonight!` },
      { label: "Chorus", chorus: true, text: `Oh, jingle bells, jingle bells,
Jingle all the way!
Oh, what fun it is to ride
In a one-horse open sleigh, hey!
Jingle bells, jingle bells,
Jingle all the way!
Oh, what fun it is to ride
In a one-horse open sleigh!` },
      { text: `A day or two ago
I thought I'd take a ride,
And soon Miss Fanny Bright
Was seated by my side;
The horse was lean and lank,
Misfortune seemed his lot,
He got into a drifted bank,
And we, we got upsot.` },
      { label: "Chorus", chorus: true, text: `Oh, jingle bells, jingle bells,
Jingle all the way!
Oh, what fun it is to ride
In a one-horse open sleigh, hey!
Jingle bells, jingle bells,
Jingle all the way!
Oh, what fun it is to ride
In a one-horse open sleigh!` },
      { text: `Now the ground is white,
Go it while you're young,
Take the girls tonight
And sing this sleighing song;
Just get a bob-tailed bay,
Two-forty for his speed,
Then hitch him to an open sleigh
And crack! you'll take the lead.` },
      { label: "Chorus", chorus: true, text: `Oh, jingle bells, jingle bells,
Jingle all the way!
Oh, what fun it is to ride
In a one-horse open sleigh, hey!
Jingle bells, jingle bells,
Jingle all the way!
Oh, what fun it is to ride
In a one-horse open sleigh!` }
    ]
  },
  {
    id: "silver-bells",
    title: "Silver Bells",
    credit: "Words and music by Jay Livingston and Ray Evans, 1950.",
    youtube: { id: "bBFHUyVAch4", artist: "Bing Crosby & Carol Richards", channel: "Bing Crosby (official)" },
    lyrics: null,
    note: "These words are still under copyright, so they open on another page."
  },
  {
    id: "let-it-snow",
    title: "Let It Snow! Let It Snow! Let It Snow!",
    credit: "Words by Sammy Cahn, music by Jule Styne, 1945.",
    youtube: { id: "sE3uRRFVsmc", artist: "Frank Sinatra", channel: "Frank Sinatra (official)" },
    lyrics: null,
    note: "These words are still under copyright, so they open on another page."
  },
  {
    id: "holly-jolly-christmas",
    title: "A Holly Jolly Christmas",
    credit: "Words and music by Johnny Marks, 1962.",
    youtube: { id: "P_dI6fVZwd0", artist: "Burl Ives", channel: "Burl Ives (official)" },
    lyrics: null,
    note: "These words are still under copyright, so they open on another page."
  },
  {
    id: "beginning-to-look",
    title: "It's Beginning to Look a Lot Like Christmas",
    credit: "Words and music by Meredith Willson, 1951.",
    youtube: { id: "KmddeUJJEuU", artist: "Perry Como & the Fontane Sisters", channel: "Perry Como (official)" },
    lyrics: null,
    note: "These words are still under copyright, so they open on another page."
  },
  {
    id: "mele-kalikimaka",
    title: "Mele Kalikimaka",
    credit: "Words and music by R. Alex Anderson, 1949.",
    youtube: { id: "gLh5JzyKQqU", artist: "Bing Crosby & the Andrews Sisters", channel: "Bing Crosby (official)" },
    lyrics: null,
    note: "These words are still under copyright, so they open on another page."
  },
  {
    id: "feliz-navidad",
    title: "Feliz Navidad",
    credit: "Words and music by José Feliciano, 1970.",
    youtube: { id: "N8NcQzMQN_U", artist: "José Feliciano", channel: "José Feliciano (official)" },
    lyrics: null,
    note: "These words are still under copyright, so they open on another page."
  },
  {
    id: "christmas-waltz",
    title: "The Christmas Waltz",
    credit: "Words by Sammy Cahn, music by Jule Styne, 1954.",
    youtube: { id: "OfmcEok4mkE", artist: "Frank Sinatra", channel: "Frank Sinatra (official)" },
    lyrics: null,
    note: "These words are still under copyright, so they open on another page."
  },
  {
    id: "first-noel",
    title: "The First Noel",
    credit: "Traditional English carol, first printed 1823.",
    youtube: { id: "6lojNqIa9AM", artist: "Nat King Cole", channel: "Nat King Cole (official)" },
    lyrics: [
      { text: `The first Noel the angel did say
Was to certain poor shepherds in fields as they lay;
In fields where they lay keeping their sheep,
On a cold winter's night that was so deep.` },
      { label: "Chorus", chorus: true, text: `Noel, Noel, Noel, Noel,
Born is the King of Israel.` },
      { text: `They looked up and saw a star
Shining in the east beyond them far,
And to the earth it gave great light,
And so it continued both day and night.` },
      { text: `And by the light of that same star
Three wise men came from country far;
To seek for a king was their intent,
And to follow the star wherever it went.` },
      { text: `Then let us all with one accord
Sing praises to our heavenly Lord,
That hath made heaven and earth of naught,
And with his blood mankind hath bought.` }
    ]
  }
];

/* Singing order for the evening (Lindsay's list). Songs not named here go last. */
(function () {
  var ORDER = ["jingle-bells", "silver-bells", "silent-night", "let-it-snow",
    "holly-jolly-christmas", "beginning-to-look", "mele-kalikimaka", "feliz-navidad",
    "deck-the-halls", "christmas-waltz", "first-noel"];
  function rank(id) { var i = ORDER.indexOf(id); return i < 0 ? 999 : i; }
  window.SONGS.sort(function (a, b) { return rank(a.id) - rank(b.id); });
})();
