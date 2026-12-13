(function () {
  "use strict";

  var songs = window.SONGS || [];
  var toc = document.getElementById("toc");
  var list = document.getElementById("songs");
  var ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV", "XVI", "XVII", "XVIII", "XIX", "XX"];

  var PLAY_ICON = '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 0 L10 5 L1 10 Z"/></svg>';
  var PAUSE_ICON = '<svg viewBox="0 0 10 10" aria-hidden="true"><rect x="1" y="0" width="3" height="10"/><rect x="6" y="0" width="3" height="10"/></svg>';
  var HOLLY = '<svg class="divider" viewBox="0 0 80 34" aria-hidden="true">' +
    '<path d="M40 18 C30 8 18 10 8 4 C12 10 6 14 12 18 C8 22 14 26 10 30 C22 26 30 28 40 18 Z" fill="#1f4d3a"/>' +
    '<path d="M40 18 C50 8 62 10 72 4 C68 10 74 14 68 18 C72 22 66 26 70 30 C58 26 50 28 40 18 Z" fill="#2c6249"/>' +
    '<path d="M12 17 Q26 16 40 18 Q54 16 68 17" stroke="#0f2a20" stroke-width=".8" fill="none"/>' +
    '<circle cx="36" cy="20" r="4" fill="#8e1b2c"/><circle cx="44" cy="20" r="4" fill="#8e1b2c"/><circle cx="40" cy="14.5" r="4" fill="#a3263a"/>' +
    '<circle cx="35" cy="19" r="1" fill="#f6dca0"/><circle cx="43" cy="19" r="1" fill="#f6dca0"/><circle cx="39" cy="13.5" r="1" fill="#f6dca0"/>' +
    '</svg>';

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function renderLyrics(song) {
    if (!song.lyrics || !song.lyrics.length) {
      var words = "https://www.google.com/search?q=" + encodeURIComponent(song.title + " lyrics");
      return '<p class="nolyrics"><a class="words" href="' + words + '" target="_blank" rel="noopener">Open the full words</a></p>' +
        (song.note ? '<p class="nolyrics small">' + esc(song.note) + "</p>" : "");
    }
    var verse = 0;
    var many = song.lyrics.filter(function (s) { return !s.chorus; }).length > 1;
    return '<div class="lyrics">' + song.lyrics.map(function (st) {
      var head = "";
      if (st.chorus || st.label) {
        head = '<span class="label">' + esc(st.label || "Chorus") + "</span>";
      } else if (many) {
        verse++;
        head = '<span class="vnum">' + ROMAN[verse - 1] + ".</span>";
      }
      var lines = st.text.split("\n").map(function (ln) {
        var refrain = /^\s{2,}/.test(ln);
        return '<span class="line' + (refrain ? " refrain" : "") + '">' + esc(ln.trim()) + "</span>";
      }).join("");
      return '<p class="stanza' + (st.chorus ? " chorus" : "") + '">' + head + lines + "</p>";
    }).join("") + "</div>";
  }

  // ---- Build the page ----
  songs.forEach(function (song, i) {
    var li = document.createElement("li");
    li.innerHTML = '<a href="#' + esc(song.id) + '"><span class="num">' + ROMAN[i] + '.</span>' +
      esc(song.title) + '<span class="arrow" aria-hidden="true">&#10087;</span></a>';
    toc.appendChild(li);

    var yt = song.youtube;
    var player = yt ? (
      '<button type="button" class="play" data-song="' + esc(song.id) + '" aria-label="Play ' + esc(song.title) + '">' +
        PLAY_ICON + '<span class="play-label">Play</span></button>' +
      '<p class="recording">Recording by ' + esc(yt.artist) + '</p>' +
      '<div class="frame" id="frame-' + esc(song.id) + '"><div class="mat"><div class="player" id="player-' + esc(song.id) + '"></div></div>' +
        '<p class="caption">' + esc(song.title) + '</p><p class="hint" hidden>If it does not start, tap the picture.</p></div>' +
      '<p class="fallback" id="fallback-' + esc(song.id) + '" hidden><a href="https://www.youtube.com/watch?v=' + encodeURIComponent(yt.id) +
        '" target="_blank" rel="noopener">Listen on YouTube &#8599;</a></p>'
    ) : "";

    var sec = document.createElement("section");
    sec.className = "song";
    sec.id = song.id;
    sec.innerHTML =
      "<header>" +
        '<p class="num">Carol ' + (ROMAN[i] || i + 1) + "</p>" +
        "<h2>" + esc(song.title) + "</h2>" +
        (song.credit ? '<p class="credit">' + esc(song.credit) + "</p>" : "") +
        player +
      "</header>" +
      renderLyrics(song) +
      '<a class="totop" href="#contents">&#8593; Back to songs</a>';

    if (i > 0) list.insertAdjacentHTML("beforeend", HOLLY);
    list.appendChild(sec);
  });

  // ---- Sticky "back to songs" bar ----
  var bar = document.getElementById("stickybar");
  function updateBar() {
    var r = toc.getBoundingClientRect();
    bar.hidden = r.bottom > 0;
  }
  window.addEventListener("scroll", updateBar, { passive: true });
  updateBar();

  // ---- Audio via the YouTube IFrame Player API (loaded on first play) ----
  var players = {};
  var currentId = null;
  var apiPromise = null;
  var npWrap = document.getElementById("nowplaying");
  var npTitle = document.getElementById("np-title");
  var npToggle = document.getElementById("np-toggle");

  function loadAPI() {
    if (apiPromise) return apiPromise;
    apiPromise = new Promise(function (resolve, reject) {
      if (window.YT && window.YT.Player) return resolve(window.YT);
      var timer = setTimeout(function () { reject(new Error("timeout")); }, 12000);
      window.onYouTubeIframeAPIReady = function () { clearTimeout(timer); resolve(window.YT); };
      var s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      s.onerror = function () { clearTimeout(timer); reject(new Error("load")); };
      document.head.appendChild(s);
    });
    apiPromise.catch(function () { apiPromise = null; });
    return apiPromise;
  }

  function songById(id) {
    for (var i = 0; i < songs.length; i++) if (songs[i].id === id) return songs[i];
  }
  function buttonFor(id) { return document.querySelector('.play[data-song="' + id + '"]'); }

  function setButton(id, playing) {
    var b = buttonFor(id);
    if (!b) return;
    b.classList.toggle("is-playing", playing);
    b.innerHTML = (playing ? PAUSE_ICON : PLAY_ICON) + '<span class="play-label">' + (playing ? "Pause" : "Play") + "</span>";
    b.setAttribute("aria-label", (playing ? "Pause " : "Play ") + songById(id).title);
  }

  function updateNowPlaying() {
    var p = currentId && players[currentId];
    var state = p && p.getPlayerState ? p.getPlayerState() : -1;
    if (!currentId || state === 0 /* ended */) { npWrap.hidden = true; return; }
    npWrap.hidden = false;
    npTitle.textContent = songById(currentId).title;
    npToggle.textContent = state === 1 || state === 3 ? "Pause" : "Play";
  }

  function showFallback(id) {
    var f = document.getElementById("frame-" + id);
    if (f) f.classList.remove("open");
    var fb = document.getElementById("fallback-" + id);
    if (fb) fb.hidden = false;
    var b = buttonFor(id);
    if (b) b.hidden = true;
    if (players[id]) { try { players[id].destroy(); } catch (e) {} delete players[id]; }
    if (currentId === id) { currentId = null; updateNowPlaying(); }
  }

  function pauseOthers(id) {
    Object.keys(players).forEach(function (other) {
      if (other !== id && players[other].pauseVideo) {
        try { players[other].pauseVideo(); } catch (e) {}
        setButton(other, false);
      }
    });
  }

  function onState(id, e) {
    var s = e.data;
    var frame = document.getElementById("frame-" + id);
    if (s === 1) { // playing
      pauseOthers(id);
      currentId = id;
      setButton(id, true);
      var hint = frame && frame.querySelector(".hint");
      if (hint) hint.hidden = true;
    } else if (s === 2 || s === 0 || s === 5) {
      setButton(id, false);
    }
    updateNowPlaying();
  }

  function start(id) {
    var song = songById(id);
    var frame = document.getElementById("frame-" + id);
    frame.classList.add("open");
    pauseOthers(id);
    currentId = id;

    var existing = players[id];
    if (existing && existing.playVideo) {
      existing.playVideo(); // direct user tap, so mobile browsers allow it
      return;
    }
    if (existing) return; // still loading

    players[id] = { loading: true };
    var label = buttonFor(id).querySelector(".play-label");
    label.textContent = "Loading…";

    loadAPI().then(function (YT) {
      var p = new YT.Player("player-" + id, {
        width: 232,
        height: 200,
        videoId: song.youtube.id,
        host: "https://www.youtube-nocookie.com",
        playerVars: { autoplay: 1, playsinline: 1, rel: 0, modestbranding: 1, controls: 1 },
        events: {
          onReady: function (e) {
            players[id] = e.target;
            if (currentId === id) e.target.playVideo();
            setButton(id, currentId === id);
            // Some phones refuse to start sound that was not tapped directly.
            setTimeout(function () {
              var st = e.target.getPlayerState ? e.target.getPlayerState() : -1;
              if (currentId === id && st !== 1 && st !== 3) {
                frame.querySelector(".hint").hidden = false;
                setButton(id, false);
              }
            }, 3000);
          },
          onStateChange: function (e) { onState(id, e); },
          onError: function () { showFallback(id); }
        }
      });
      players[id] = p;
    }).catch(function () { delete players[id]; showFallback(id); });
  }

  function toggle(id) {
    var p = players[id];
    var st = p && p.getPlayerState ? p.getPlayerState() : -1;
    if (st === 1 || st === 3) {
      p.pauseVideo();
      setButton(id, false);
    } else {
      start(id);
    }
  }

  list.addEventListener("click", function (e) {
    var b = e.target.closest(".play");
    if (b) toggle(b.getAttribute("data-song"));
  });

  npToggle.addEventListener("click", function () { if (currentId) toggle(currentId); });
})();
