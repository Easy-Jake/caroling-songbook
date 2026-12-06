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
    youtube: { id: "kORRidv-p0Y", artist: "Nat King Cole", channel: "Nat King Cole (official)" },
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
    youtube: { id: "Gn_ANKbax74", artist: "Bing Crosby & the Andrews Sisters", channel: "Bing Crosby (official)" },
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
In a one-horse open sleigh!` }
    ]
  },
  {
    id: "silver-bells",
    title: "Silver Bells",
    credit: "Words and music by Jay Livingston and Ray Evans, 1950.",
    youtube: { id: "bBFHUyVAch4", artist: "Bing Crosby & Carol Richards", channel: "Bing Crosby (official)" },
    lyrics: null,
    note: "Sing along with the recording."
  }
];
