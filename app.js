const songs = [
  {
    id: "song-1",
    title: "World is Mine",
    producerId: "producer-1",
    producer: "ryo (supercell)",
    vocaloid: "Hatsune Miku",
    uploadDate: "2026-03-18",
    duration: 213,
    cover: "song-1.png",
    tags: ["electropop", "city", "dream"],
    world: "하츠네 미쿠를 대표하는 곡으로, 당당하고 공주 같은 화자의 매력이 돋보이는 작품.",
    lyrics: "Neon light, 잠든 거리 위\n작은 목소리 하나가 번져\n잊힌 멜로디를 다시 켜\n오늘 밤도 나는 노래해"
  },
  {
    id: "song-2",
    title: "Senbonzakura",
    producerId: "producer-2",
    producer: "Kurousa-P",
    vocaloid: "Kagamine Rin",
    uploadDate: "2026-01-09",
    duration: 189,
    cover: "song-2.png",
    tags: ["rock", "space", "bright"],
    world: "일본풍 선율과 빠른 전개가 특징인 보컬로이드 역사상 가장 유명한 곡 중 하나.",
    lyrics: "깨진 별의 조각을 모아\n두 손에 담은 빛을 던져\n아직 끝나지 않은 궤도\n너에게 닿을 때까지"
  },
  {
    id: "song-3",
    title: "Rolling Girl",
    producerId: "producer-3",
    producer: "wowaka",
    vocaloid: "Megurine Luka",
    uploadDate: "2025-12-21",
    duration: 244,
    cover: "song-3.png",
    tags: ["ballad", "story", "night"],
    world: "반복되는 감정의 소용돌이와 불안을 강렬하게 표현한 wowaka의 대표곡.",
    lyrics: "접힌 달빛 아래 서서\n마지막 열차를 기다려\n말하지 못한 문장들이\n바람에 조용히 흩어져"
  },
  {
    id: "song-4",
    title: "Matryoshka",
    producerId: "producer-4",
    producer: "Hachi",
    vocaloid: "GUMI",
    uploadDate: "2026-04-02",
    duration: 198,
    cover: "song-4.png",
    tags: ["future bass", "spring", "cute"],
    world: "독특한 가사와 개성적인 보컬 편집이 인상적인 Hachi의 인기곡.",
    lyrics: "분홍빛 코드가 피어나\n하늘 위로 흩날리는 봄\n버튼 하나로 시작되는\n우리만의 계절 속으로"
  },
  {
    id: "song-5",
    title: "Ghost Rule",
    producerId: "producer-1",
    producer: "ryo (supercell)",
    vocaloid: "Kaito",
    uploadDate: "2025-11-03",
    duration: 226,
    cover: "song-5.png",
    tags: ["jazz", "steampunk", "groove"],
    world: "자아와 거짓을 주제로 한 DECO*27의 강렬한 록 사운드 곡.",
    lyrics: "돌아가는 시계탑 아래\n금빛 리듬이 춤을 추면\n낡은 길도 새 노래가 돼\n퍼레이드는 멈추지 않아"
  },
  {
    id: "song-6",
    title: "Lost One's Weeping",
    producerId: "producer-5",
    producer: "Neru",
    vocaloid: "Kasane Teto",
    uploadDate: "2026-02-14",
    duration: 205,
    cover: "song-6.png",
    tags: ["hyperpop", "glitch", "dream"],
    world: "교육 현실과 압박을 비판적으로 다룬 Neru의 대표작.",
    lyrics: "찾을 수 없는 낮과 밤\n깜빡이는 창문 너머로\n오류가 된 내 심장이\n더 크게 뛰기 시작해"
  },
  {
    id: "song-7",
    title: "Just Be Friends",
    producerId: "producer-2",
    producer: "Kurousa-P",
    vocaloid: "Hatsune Miku",
    uploadDate: "2025-10-19",
    duration: 231,
    cover: "song-7.png",
    tags: ["lofi", "diary", "calm"],
    world: "이별 후의 감정을 담담하게 풀어낸 메구리네 루카 명곡.",
    lyrics: "푸른 시간의 끝자락\n낡은 페이지를 넘기면\n작은 후회와 고마움이\n같은 줄에 적혀 있어"
  },
  {
    id: "song-8",
    title: "Sand Planet",
    producerId: "producer-3",
    producer: "wowaka",
    vocaloid: "Kagamine Len",
    uploadDate: "2026-05-07",
    duration: 176,
    cover: "song-8.png",
    tags: ["dance", "space", "fast"],
    world: "보컬로이드 문화 자체를 되돌아보는 상징적인 곡.",
    lyrics: "쏟아지는 별의 암호\n한 번 더 입력해 봐\n닫힌 밤을 열어젖히면\n우리의 궤도가 시작돼"
  }
];

const producers = [
  {
    id: "producer-1",
    name: "ryo (supercell)",
    profile: "도시적 신스 사운드와 재즈 코드를 섞어 서사형 팝을 만드는 프로듀서.",
    since: "2023",
    followers: 12840
  },
  {
    id: "producer-2",
    name: "Kurousa-P",
    profile: "우주, 청춘, 밤을 주요 테마로 삼는 록/로파이 기반 작곡가.",
    since: "2022",
    followers: 9310
  },
  {
    id: "producer-3",
    name: "wowaka",
    profile: "문학적인 가사와 극적인 전개가 강점인 스토리텔링 프로듀서.",
    since: "2024",
    followers: 7760
  },
  {
    id: "producer-4",
    name: "Hachi",
    profile: "밝은 멜로디, 귀여운 사운드 디자인, 계절감을 살린 댄스 음악을 만든다.",
    since: "2025",
    followers: 6540
  },
  {
    id: "producer-5",
    name: "Neru",
    profile: "글리치, 하이퍼팝, 인터넷 문화의 감각을 빠른 템포로 풀어내는 신예.",
    since: "2026",
    followers: 4120
  }
];

const storageKey = "vocahub-state-v1";
const $ = (selector) => document.querySelector(selector);

const elements = {
  authArea: $("#authArea"),
  logoutButton: $("#logoutButton"),
  searchForm: $("#searchForm"),
  searchInput: $("#searchInput"),
  tagFilter: $("#tagFilter"),
  songGrid: $("#songGrid"),
  resultCount: $("#resultCount"),
  songDetail: $("#songDetail"),
  commentForm: $("#commentForm"),
  commentInput: $("#commentInput"),
  commentList: $("#commentList"),
  playlistForm: $("#playlistForm"),
  playlistInput: $("#playlistInput"),
  playlistList: $("#playlistList"),
  recommendList: $("#recommendList"),
  producerDetail: $("#producerDetail"),
  historyList: $("#historyList"),
  playButton: $("#playButton"),
  miniPlayButton: $("#miniPlayButton"),
  addToPlaylistButton: $("#addToPlaylistButton"),
  playerCover: $("#playerCover"),
  miniCover: $("#miniCover"),
  nowTitle: $("#now-title"),
  nowMeta: $("#nowMeta"),
  nowTags: $("#nowTags"),
  miniTitle: $("#miniTitle"),
  miniProducer: $("#miniProducer"),
  currentTime: $("#currentTime"),
  durationTime: $("#durationTime"),
  progressFill: $("#progressFill")
};

const initialComments = {
  "song-1": [
    {
      id: "comment-seed-1",
      user: "mint_listener",
      content: "보컬로이드 입문곡으로 추천할 만한 명곡입니다.",
      date: "2026-05-01"
    }
  ],
  "song-4": [
    {
      id: "comment-seed-2",
      user: "spring_loop",
      content: "독특한 보컬 편집이 계속 귀에 남아요.",
      date: "2026-05-03"
    }
  ]
};

let state = loadState();
let selectedSongId = songs[0].id;
let activeTag = "all";
let activeQuery = "";
let isPlaying = false;
let playhead = 0;
let playTimer = null;

function loadState() {
  const fallback = {
    users: [],
    currentUserId: null,
    playlists: [],
    comments: initialComments,
    history: [],
    following: []
  };

  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    return saved ? { ...fallback, ...saved, comments: { ...initialComments, ...(saved.comments || {}) } } : fallback;
  } catch (error) {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(storageKey, JSON.stringify(state));
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function getCurrentUser() {
  return state.users.find((user) => user.id === state.currentUserId) || null;
}

function getCurrentOwnerId() {
  return state.currentUserId || "guest";
}

function getSong(id = selectedSongId) {
  return songs.find((song) => song.id === id) || songs[0];
}

function getProducer(id) {
  return producers.find((producer) => producer.id === id) || producers[0];
}

function formatTime(seconds) {
  const safeSeconds = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(safeSeconds / 60);
  const remainder = String(safeSeconds % 60).padStart(2, "0");
  return `${minutes}:${remainder}`;
}

function formatDate(dateValue) {
  return new Intl.DateTimeFormat("ko-KR", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).format(new Date(dateValue));
}

function renderAuth() {
  const user = getCurrentUser();

  if (user) {
    elements.authArea.innerHTML = `
      <div class="user-card">
        <strong>${escapeHtml(user.nickname)}</strong>
        <span>${escapeHtml(user.email)}</span>
      </div>
    `;
    return;
  }

  elements.authArea.innerHTML = `
    <form class="auth-form" id="authForm">
      <label class="sr-only" for="emailInput">이메일</label>
      <input id="emailInput" type="email" placeholder="이메일" required />
      <label class="sr-only" for="passwordInput">비밀번호</label>
      <input id="passwordInput" type="password" placeholder="비밀번호" required />
      <label class="sr-only" for="nicknameInput">닉네임</label>
      <input id="nicknameInput" type="text" placeholder="닉네임" />
      <div class="button-row">
        <button type="submit" name="mode" value="signup">가입</button>
        <button type="submit" name="mode" value="login">로그인</button>
      </div>
    </form>
  `;

  $("#authForm").addEventListener("submit", handleAuthSubmit);
}

function handleAuthSubmit(event) {
  event.preventDefault();
  const mode = event.submitter?.value || "login";
  const email = $("#emailInput").value.trim().toLowerCase();
  const password = $("#passwordInput").value;
  const nickname = $("#nicknameInput").value.trim() || email.split("@")[0];

  if (mode === "signup") {
    if (state.users.some((user) => user.email === email)) {
      alert("이미 가입된 이메일입니다.");
      return;
    }

    const user = {
      id: `user-${Date.now()}`,
      email,
      password,
      nickname
    };

    state.users.push(user);
    state.currentUserId = user.id;
    saveState();
    renderAll();
    return;
  }

  const foundUser = state.users.find((user) => user.email === email && user.password === password);

  if (!foundUser) {
    alert("이메일 또는 비밀번호를 확인해 주세요.");
    return;
  }

  state.currentUserId = foundUser.id;
  saveState();
  renderAll();
}

function renderTags() {
  const tags = ["all", ...new Set(songs.flatMap((song) => song.tags))];
  elements.tagFilter.innerHTML = tags
    .map((tag) => {
      const label = tag === "all" ? "전체" : `#${tag}`;
      return `<button type="button" class="${tag === activeTag ? "is-active" : ""}" data-tag="${escapeHtml(tag)}">${escapeHtml(label)}</button>`;
    })
    .join("");
}

function getFilteredSongs() {
  const query = activeQuery.trim().toLowerCase();
  return songs.filter((song) => {
    const tagMatch = activeTag === "all" || song.tags.includes(activeTag);
    const queryMatch =
      !query ||
      [song.title, song.producer, song.vocaloid, song.world, song.tags.join(" ")]
        .join(" ")
        .toLowerCase()
        .includes(query);

    return tagMatch && queryMatch;
  });
}

function renderSongs() {
  const filteredSongs = getFilteredSongs();
  elements.resultCount.textContent = `${filteredSongs.length}곡`;

  if (!filteredSongs.length) {
    elements.songGrid.innerHTML = `<div class="empty-state">검색 결과가 없습니다.</div>`;
    return;
  }

  elements.songGrid.innerHTML = filteredSongs
    .map(
      (song) => `
      <button class="song-card ${song.id === selectedSongId ? "is-selected" : ""}" type="button" data-song-id="${song.id}">
        <span class="song-cover-wrap">
          <img class="song-cover" src="${song.cover}" alt="${escapeHtml(song.title)} 커버" />
        </span>
        <span>
          <strong>${escapeHtml(song.title)}</strong>
          <span>${escapeHtml(song.producer)} · ${escapeHtml(song.vocaloid)}</span>
        </span>
        <span class="song-meta-row">
          ${song.tags.slice(0, 3).map((tag) => `<b>#${escapeHtml(tag)}</b>`).join("")}
        </span>
      </button>
    `
    )
    .join("");
}

function renderNowPlaying() {
  const song = getSong();
  elements.playerCover.src = song.cover;
  elements.playerCover.alt = `${song.title} 커버`;
  elements.miniCover.src = song.cover;
  elements.nowTitle.textContent = song.title;
  elements.nowMeta.textContent = `${song.producer} · ${song.vocaloid} · ${formatDate(song.uploadDate)}`;
  elements.miniTitle.textContent = song.title;
  elements.miniProducer.textContent = `${song.producer} · ${song.vocaloid}`;
  elements.durationTime.textContent = formatTime(song.duration);
  elements.nowTags.innerHTML = song.tags.map((tag) => `<span class="tag-chip">#${escapeHtml(tag)}</span>`).join("");
  updatePlayButtons();
  updateProgress();
}

function renderSongDetail() {
  const song = getSong();
  const producer = getProducer(song.producerId);
  elements.songDetail.innerHTML = `
    <div class="detail-cover">
      <img class="song-cover" src="${song.cover}" alt="${escapeHtml(song.title)} 커버" />
    </div>
    <div>
      <p class="eyebrow">Song Detail</p>
      <h2>${escapeHtml(song.title)}</h2>
      <p>${escapeHtml(song.producer)} · ${escapeHtml(song.vocaloid)} · ${formatTime(song.duration)}</p>
    </div>
    <div class="world-box">
      <h3>곡 세계관</h3>
      <p>${escapeHtml(song.world)}</p>
    </div>
    <div class="lyrics-box">
      <h3>감상 포인트</h3>
      <p>${escapeHtml(song.lyrics)}</p>
    </div>
    <button class="follow-button" type="button" data-producer-id="${producer.id}">
      ${escapeHtml(producer.name)} 페이지 보기
    </button>
  `;
}

function renderComments() {
  const comments = state.comments[selectedSongId] || [];

  if (!comments.length) {
    elements.commentList.innerHTML = `<li><span>아직 댓글이 없습니다.</span></li>`;
    return;
  }

  elements.commentList.innerHTML = comments
    .slice()
    .reverse()
    .map(
      (comment) => `
      <li>
        <strong>${escapeHtml(comment.user)} · ${escapeHtml(comment.date)}</strong>
        <span>${escapeHtml(comment.content)}</span>
      </li>
    `
    )
    .join("");
}

function renderHistory() {
  const recentHistory = state.history.slice(0, 5);

  if (!recentHistory.length) {
    elements.historyList.innerHTML = `<li>아직 재생 기록이 없습니다.</li>`;
    return;
  }

  elements.historyList.innerHTML = recentHistory
    .map((item) => {
      const song = getSong(item.songId);
      return `<li>${escapeHtml(song.title)}<br /><small>${escapeHtml(song.producer)}</small></li>`;
    })
    .join("");
}

function getRecommendations() {
  if (!state.history.length) {
    return songs.slice(0, 4);
  }

  const tagScore = state.history.reduce((scoreMap, item) => {
    const song = getSong(item.songId);
    song.tags.forEach((tag) => {
      scoreMap[tag] = (scoreMap[tag] || 0) + 1;
    });
    return scoreMap;
  }, {});

  return songs
    .map((song) => {
      const score = song.tags.reduce((total, tag) => total + (tagScore[tag] || 0), 0);
      return { ...song, score };
    })
    .sort((a, b) => b.score - a.score || new Date(b.uploadDate) - new Date(a.uploadDate))
    .filter((song) => song.id !== selectedSongId)
    .slice(0, 4);
}

function renderRecommendations() {
  const recommendations = getRecommendations();
  elements.recommendList.innerHTML = recommendations
    .map(
      (song) => `
      <button class="recommend-item" type="button" data-song-id="${song.id}">
        <img src="${song.cover}" alt="${escapeHtml(song.title)} 커버" />
        <span>
          <strong>${escapeHtml(song.title)}</strong>
          <span>${escapeHtml(song.tags.map((tag) => `#${tag}`).join(" "))}</span>
        </span>
      </button>
    `
    )
    .join("");
}

function getVisiblePlaylists() {
  const ownerId = getCurrentOwnerId();
  return state.playlists.filter((playlist) => playlist.ownerId === ownerId);
}

function renderPlaylists() {
  const visiblePlaylists = getVisiblePlaylists();

  if (!visiblePlaylists.length) {
    elements.playlistList.innerHTML = `<div class="empty-state">플레이리스트를 생성해 보세요.</div>`;
    return;
  }

  elements.playlistList.innerHTML = visiblePlaylists
    .map((playlist) => {
      const playlistSongs = playlist.songIds.map((songId) => getSong(songId));
      return `
        <article class="playlist-item">
          <div>
            <strong>${escapeHtml(playlist.title)}</strong>
            <span>${playlistSongs.length}곡</span>
            <ul class="playlist-song-list">
              ${
                playlistSongs.length
                  ? playlistSongs.map((song) => `<li>${escapeHtml(song.title)} · ${escapeHtml(song.producer)}</li>`).join("")
                  : "<li>아직 담긴 곡이 없습니다.</li>"
              }
            </ul>
          </div>
          <button class="secondary-action" type="button" data-playlist-id="${playlist.id}">＋</button>
        </article>
      `;
    })
    .join("");
}

function renderProducerDetail(producerId = getSong().producerId) {
  const producer = getProducer(producerId);
  const producerSongs = songs.filter((song) => song.producerId === producer.id);
  const isFollowing = state.following.includes(producer.id);

  elements.producerDetail.innerHTML = `
    <article class="world-box">
      <p class="eyebrow">Selected Producer</p>
      <h3>${escapeHtml(producer.name)}</h3>
      <p>${escapeHtml(producer.profile)}</p>
      <p>활동 시작 ${escapeHtml(producer.since)} · 팔로워 ${producer.followers.toLocaleString("ko-KR")}</p>
      <button class="follow-button" type="button" data-follow-id="${producer.id}">
        ${isFollowing ? "팔로우 중" : "팔로우"}
      </button>
    </article>
    ${producerSongs
      .map(
        (song) => `
        <button class="producer-card" type="button" data-song-id="${song.id}">
          <img src="${song.cover}" alt="${escapeHtml(song.title)} 커버" />
          <span>
            <strong>${escapeHtml(song.title)}</strong>
            <span>${escapeHtml(song.vocaloid)} · ${escapeHtml(song.tags.map((tag) => `#${tag}`).join(" "))}</span>
          </span>
        </button>
      `
      )
      .join("")}
    <div class="tag-row">
      ${producers
        .map(
          (item) => `
          <button class="tag-chip" type="button" data-producer-tab="${item.id}">
            ${escapeHtml(item.name)}
          </button>
        `
        )
        .join("")}
    </div>
  `;
}

function renderAll() {
  renderAuth();
  renderTags();
  renderSongs();
  renderNowPlaying();
  renderSongDetail();
  renderComments();
  renderHistory();
  renderRecommendations();
  renderPlaylists();
  renderProducerDetail(getSong().producerId);
}

function selectSong(songId) {
  selectedSongId = songId;
  playhead = 0;
  stopPlayback(false);
  renderSongs();
  renderNowPlaying();
  renderSongDetail();
  renderComments();
  renderRecommendations();
  renderProducerDetail(getSong().producerId);
}

function startPlayback() {
  if (isPlaying) return;
  isPlaying = true;
  registerHistory();
  updatePlayButtons();
  playTimer = window.setInterval(() => {
    const song = getSong();
    playhead += 1;

    if (playhead >= song.duration) {
      playhead = song.duration;
      stopPlayback(false);
    }

    updateProgress();
  }, 1000);
}

function stopPlayback(reset = false) {
  isPlaying = false;
  window.clearInterval(playTimer);
  playTimer = null;

  if (reset) {
    playhead = 0;
  }

  updatePlayButtons();
  updateProgress();
}

function togglePlayback() {
  if (isPlaying) {
    stopPlayback(false);
  } else {
    startPlayback();
  }
}

function updatePlayButtons() {
  const label = isPlaying ? "Ⅱ 일시정지" : "▶ 재생";
  elements.playButton.textContent = label;
  elements.miniPlayButton.textContent = isPlaying ? "Ⅱ" : "▶";
}

function updateProgress() {
  const song = getSong();
  const progress = Math.min(100, (playhead / song.duration) * 100);
  elements.progressFill.style.width = `${progress}%`;
  elements.currentTime.textContent = formatTime(playhead);
  elements.durationTime.textContent = formatTime(song.duration);
}

function registerHistory() {
  state.history = [
    {
      songId: selectedSongId,
      playedAt: new Date().toISOString()
    },
    ...state.history.filter((item) => item.songId !== selectedSongId)
  ].slice(0, 20);

  saveState();
  renderHistory();
  renderRecommendations();
}

function addCurrentSongToPlaylist(playlistId = null) {
  let targetPlaylist = playlistId ? state.playlists.find((playlist) => playlist.id === playlistId) : getVisiblePlaylists()[0];

  if (!targetPlaylist) {
    targetPlaylist = {
      id: `playlist-${Date.now()}`,
      ownerId: getCurrentOwnerId(),
      title: "My Voca Mix",
      songIds: []
    };
    state.playlists.push(targetPlaylist);
  }

  if (!targetPlaylist.songIds.includes(selectedSongId)) {
    targetPlaylist.songIds.push(selectedSongId);
  }

  saveState();
  renderPlaylists();
}

function handleCommentSubmit(event) {
  event.preventDefault();
  const content = elements.commentInput.value.trim();

  if (!content) return;

  const user = getCurrentUser();
  const comment = {
    id: `comment-${Date.now()}`,
    user: user?.nickname || "guest",
    content,
    date: formatDate(new Date().toISOString())
  };

  state.comments[selectedSongId] = [...(state.comments[selectedSongId] || []), comment];
  elements.commentInput.value = "";
  saveState();
  renderComments();
}

function handlePlaylistSubmit(event) {
  event.preventDefault();
  const title = elements.playlistInput.value.trim();

  if (!title) return;

  state.playlists.push({
    id: `playlist-${Date.now()}`,
    ownerId: getCurrentOwnerId(),
    title,
    songIds: []
  });

  elements.playlistInput.value = "";
  saveState();
  renderPlaylists();
}

function bindEvents() {
  elements.searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    activeQuery = elements.searchInput.value;
    renderSongs();
  });

  elements.searchInput.addEventListener("input", (event) => {
    activeQuery = event.target.value;
    renderSongs();
  });

  elements.tagFilter.addEventListener("click", (event) => {
    const button = event.target.closest("[data-tag]");
    if (!button) return;
    activeTag = button.dataset.tag;
    renderTags();
    renderSongs();
  });

  elements.songGrid.addEventListener("click", (event) => {
    const button = event.target.closest("[data-song-id]");
    if (!button) return;
    selectSong(button.dataset.songId);
  });

  elements.recommendList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-song-id]");
    if (!button) return;
    selectSong(button.dataset.songId);
  });

  elements.songDetail.addEventListener("click", (event) => {
    const producerButton = event.target.closest("[data-producer-id]");
    if (!producerButton) return;
    renderProducerDetail(producerButton.dataset.producerId);
    document.querySelector("#producers").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  elements.producerDetail.addEventListener("click", (event) => {
    const songButton = event.target.closest("[data-song-id]");
    const producerTab = event.target.closest("[data-producer-tab]");
    const followButton = event.target.closest("[data-follow-id]");

    if (songButton) {
      selectSong(songButton.dataset.songId);
      return;
    }

    if (producerTab) {
      renderProducerDetail(producerTab.dataset.producerTab);
      return;
    }

    if (followButton) {
      const producerId = followButton.dataset.followId;
      state.following = state.following.includes(producerId)
        ? state.following.filter((id) => id !== producerId)
        : [...state.following, producerId];
      saveState();
      renderProducerDetail(producerId);
    }
  });

  elements.playButton.addEventListener("click", togglePlayback);
  elements.miniPlayButton.addEventListener("click", togglePlayback);
  elements.addToPlaylistButton.addEventListener("click", () => addCurrentSongToPlaylist());
  elements.commentForm.addEventListener("submit", handleCommentSubmit);
  elements.playlistForm.addEventListener("submit", handlePlaylistSubmit);

  elements.playlistList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-playlist-id]");
    if (!button) return;
    addCurrentSongToPlaylist(button.dataset.playlistId);
  });

  elements.logoutButton.addEventListener("click", () => {
    state.currentUserId = null;
    saveState();
    renderAll();
  });

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      document.querySelectorAll(".nav-link").forEach((navLink) => navLink.classList.remove("is-active"));
      link.classList.add("is-active");
    });
  });
}

bindEvents();
renderAll();

