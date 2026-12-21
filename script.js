// Dữ liệu 6 Track bài tập — bạn chỉ cần sửa nội dung trực tiếp ở đây
const tracks = [
  {
    cover: "PNG/banh1.png",
    shortTitle: "Tệp tin & Thư mục",
    title: "Thao tác cơ bản với tệp tin và thư mục",
    "muc-tieu": `
      <h4>Mục tiêu bài học</h4>
      <p>Xây dựng hệ thống lưu trữ, phân loại thư mục và quy tắc đặt tên tệp khoa học phục vụ học tập lâu dài.</p>
      <h4>Tự đánh giá &amp; Bài học rút ra</h4>
      <p>Ghi lại thói quen quản lý tệp mới sau bài thực hành giúp bạn tìm tài liệu nhanh và không bị thất lạc bài tập.</p>
    `,
    "quy-trinh": `
      <h4>Các bước thực hiện</h4>
      <ul>
        <li>Tạo cây thư mục theo học kỳ → môn học → tuần/chủ đề.</li>
        <li>Áp dụng quy tắc đặt tên thống nhất: <strong>MSSV_TenBai_Ngay</strong>.</li>
        <li>Sao lưu và đồng bộ thư mục quan trọng lên Google Drive.</li>
      </ul>
    `,
    "minh-chung": `
      <h4>Sản phẩm &amp; Minh chứng</h4>
      <div class="evidence-box">
        Chèn ảnh chụp màn hình cấu trúc thư mục hoặc dán link Google Drive bài làm 01 tại đây.
      </div>
    `
  },
  {
    cover: "PNG/banh2.png",
    shortTitle: "Tìm kiếm & Đánh giá tin",
    title: "Tìm kiếm và đánh giá thông tin học tập",
    "muc-tieu": `
      <h4>Mục tiêu bài học</h4>
      <p>Thành thạo kỹ thuật lọc từ khóa nâng cao và kiểm chứng độ tin cậy của nguồn tài liệu học thuật.</p>
      <h4>Tự đánh giá &amp; Bài học rút ra</h4>
      <p>Biết cách phân biệt nguồn tin chính thống với các bài viết thiếu kiểm chứng trên mạng xã hội.</p>
    `,
    "quy-trinh": `
      <h4>Công cụ &amp; Kỹ thuật</h4>
      <ul>
        <li>Sử dụng toán tử tìm kiếm trên Google / Google Scholar (dấu ngoặc kép, <code>site:</code>, <code>filetype:pdf</code>).</li>
        <li>Đánh giá nguồn dựa trên tác giả, cơ quan xuất bản, năm công bố và trích dẫn.</li>
      </ul>
    `,
    "minh-chung": `
      <h4>Sản phẩm &amp; Minh chứng</h4>
      <div class="evidence-box">
        Chèn bảng tổng hợp nguồn tin hoặc ảnh chụp kết quả tra cứu bài 02 tại đây.
      </div>
    `
  },
  {
    cover: "PNG/banh3.png",
    shortTitle: "Viết Prompt hiệu quả",
    title: "Viết prompt hiệu quả cho các tác vụ học tập",
    "muc-tieu": `
      <h4>Mục tiêu bài học</h4>
      <p>Làm chủ cấu trúc câu lệnh rõ ràng (Vai trò – Bối cảnh – Nhiệm vụ – Định dạng đầu ra) để khai thác AI chính xác.</p>
      <h4>Tự đánh giá &amp; Bài học rút ra</h4>
      <p>Nhận thấy sự khác biệt rõ rệt về độ sâu và tính ứng dụng khi tinh chỉnh prompt từng bước.</p>
    `,
    "quy-trinh": `
      <h4>Các bước thực hiện</h4>
      <ul>
        <li>Viết câu lệnh ban đầu để khảo sát kết quả mặc định của AI.</li>
        <li>Bổ sung bối cảnh, giới hạn và yêu cầu định dạng cụ thể để tối ưu đầu ra.</li>
      </ul>
    `,
    "minh-chung": `
      <h4>Sản phẩm &amp; Minh chứng</h4>
      <div class="evidence-box">
        Chèn bộ prompt mẫu và ảnh chụp so sánh kết quả trước/sau khi tinh chỉnh tại đây.
      </div>
    `
  },
  {
    cover: "PNG/banh4.png",
    shortTitle: "Hợp tác trực tuyến",
    title: "Sử dụng công cụ hợp tác trực tuyến cho dự án nhóm",
    "muc-tieu": `
      <h4>Mục tiêu bài học</h4>
      <p>Phối hợp làm việc nhóm hiệu quả theo thời gian thực, phân công công việc minh bạch và theo dõi tiến độ rõ ràng.</p>
      <h4>Tự đánh giá &amp; Bài học rút ra</h4>
      <p>Nâng cao kỹ năng giao tiếp số và xử lý trùng lặp phiên bản khi cùng chỉnh sửa tài liệu.</p>
    `,
    "quy-trinh": `
      <h4>Công cụ đã sử dụng</h4>
      <ul>
        <li>Dùng Google Drive / Docs / Sheets để chia sẻ tài liệu và quản lý tiến độ nhóm.</li>
        <li>Sử dụng tính năng bình luận (Comment) và lịch sử phiên bản để phản hồi chéo.</li>
      </ul>
    `,
    "minh-chung": `
      <h4>Sản phẩm &amp; Minh chứng</h4>
      <div class="evidence-box">
        Chèn ảnh bảng phân công nhiệm vụ hoặc liên kết tài liệu dự án nhóm tại đây.
      </div>
    `
  },
  {
    cover: "PNG/banh5.png",
    shortTitle: "Nội dung đa phương tiện",
    title: "Lập kế hoạch và sáng tạo nội dung số đa phương tiện",
    "muc-tieu": `
      <h4>Mục tiêu bài học</h4>
      <p>Kết hợp tư duy thương hiệu và công cụ thiết kế để tạo ra sản phẩm truyền thông trực quan, nhất quán.</p>
      <h4>Tự đánh giá &amp; Bài học rút ra</h4>
      <p>Cải thiện khả năng kể chuyện bằng hình ảnh, bố cục chữ và màu sắc theo đúng tinh thần đề tài.</p>
    `,
    "quy-trinh": `
      <h4>Các bước thực hiện</h4>
      <ul>
        <li>Lên ý tưởng chủ đạo, bảng màu, phông chữ và kịch bản triển khai.</li>
        <li>Thiết kế và hoàn thiện sản phẩm trên Canva, Photoshop, Illustrator hoặc After Effects.</li>
      </ul>
    `,
    "minh-chung": `
      <h4>Sản phẩm &amp; Minh chứng</h4>
      <div class="evidence-box">
        Chèn poster, slide, infographic hoặc đường dẫn video sản phẩm bài 05 tại đây.
      </div>
    `
  },
  {
    cover: "PNG/banh6.png",
    shortTitle: "AI có trách nhiệm",
    title: "Sử dụng AI có trách nhiệm trong học tập và nghiên cứu",
    "muc-tieu": `
      <h4>Mục tiêu bài học</h4>
      <p>Xác lập nguyên tắc sử dụng AI minh bạch, tôn trọng bản quyền, bảo mật dữ liệu và giữ vững tư duy độc lập.</p>
      <h4>Tự đánh giá &amp; Bài học rút ra</h4>
      <p>Hiểu rằng AI là công cụ hỗ trợ tư duy, không thay thế quá trình kiểm chứng và sáng tạo cá nhân.</p>
    `,
    "quy-trinh": `
      <h4>Nguyên tắc thực hành</h4>
      <ul>
        <li>Luôn kiểm chứng lại số liệu và nguồn dẫn do AI đưa ra.</li>
        <li>Ghi chú rõ phạm vi hỗ trợ của AI trong các bài tập học thuật.</li>
      </ul>
    `,
    "minh-chung": `
      <h4>Sản phẩm &amp; Minh chứng</h4>
      <div class="evidence-box">
        Chèn bài phân tích tình huống hoặc bản cam kết sử dụng AI có trách nhiệm tại đây.
      </div>
    `
  }
];

const trackButtons = document.querySelectorAll(".track-item");
const subTabs = document.querySelectorAll(".sub-tab");
const detailBadge = document.getElementById("detail-badge");
const detailTitle = document.getElementById("detail-title");
const detailBody = document.getElementById("detail-body");
const nowPlayingTitle = document.getElementById("now-playing-title");
const albumCover = document.querySelector(".album-cover");
const trackProgress = document.getElementById("track-progress");
const trackCurrentLabel = document.getElementById("track-current-label");
const footerCounter = document.getElementById("footer-counter");

const prevTrackBtn = document.getElementById("prev-track-btn");
const nextTrackBtn = document.getElementById("next-track-btn");
const playToggleBtn = document.getElementById("play-toggle-btn");
const footerPrev = document.getElementById("footer-prev");
const footerNext = document.getElementById("footer-next");
const printBtn = document.getElementById("print-btn");

let currentTrack = 0;
let currentTab = "muc-tieu";

function renderPlayer() {
  const data = tracks[currentTrack];
  const numStr = String(currentTrack + 1).padStart(2, "0");

  trackButtons.forEach((btn, idx) => {
    const isActive = idx === currentTrack;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", isActive ? "true" : "false");
  });

  subTabs.forEach((tab) => {
    tab.classList.toggle("active", tab.getAttribute("data-tab") === currentTab);
  });

  nowPlayingTitle.textContent = `Track ${numStr} · ${data.shortTitle}`;
  if (albumCover) {
    albumCover.src = data.cover;
    albumCover.alt = `Ảnh bìa ${data.shortTitle}`;
  }

  detailBadge.textContent = `Track ${numStr} / 06`;
  detailTitle.textContent = data.title;
  detailBody.innerHTML = data[currentTab];

  detailBody.style.animation = "none";
  void detailBody.offsetWidth;
  detailBody.style.animation = "fadeSlide 0.25s ease";

  trackProgress.style.width = `${((currentTrack + 1) / tracks.length) * 100}%`;
  trackCurrentLabel.textContent = `${numStr} / 06`;
  footerCounter.textContent = `Track ${currentTrack + 1} / 6`;

  footerPrev.disabled = currentTrack === 0;
  footerNext.disabled = currentTrack === tracks.length - 1;
}

trackButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentTrack = parseInt(btn.getAttribute("data-index"), 10);
    renderPlayer();
  });
});

subTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    currentTab = tab.getAttribute("data-tab");
    renderPlayer();
  });
});

function goPrev() {
  if (currentTrack > 0) {
    currentTrack--;
    renderPlayer();
  }
}

function goNext() {
  if (currentTrack < tracks.length - 1) {
    currentTrack++;
    renderPlayer();
  }
}

prevTrackBtn.addEventListener("click", goPrev);
nextTrackBtn.addEventListener("click", goNext);
footerPrev.addEventListener("click", goPrev);
footerNext.addEventListener("click", goNext);

playToggleBtn.addEventListener("click", () => {
  currentTrack = (currentTrack + 1) % tracks.length;
  renderPlayer();
});

// Tự động sáng các mục menu trên cùng khi cuộn trang
const navLinks = document.querySelectorAll(".nav-link");
const mainSections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
  let activeId = "intro";
  mainSections.forEach((sec) => {
    if (window.scrollY >= sec.offsetTop - 160) {
      activeId = sec.getAttribute("id");
    }
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
  });
});

printBtn.addEventListener("click", () => window.print());

renderPlayer();

// ==================== MỞ TRANG BÌA KHI BẤM PLAY ====================
const coverScreen = document.getElementById("cover-screen");
const startBtn = document.getElementById("start-btn");

if (startBtn && coverScreen) {
  document.body.classList.add("on-cover");
  document.body.style.overflow = "hidden";

  startBtn.addEventListener("click", () => {
    coverScreen.classList.add("cover-hide");
    document.body.classList.remove("on-cover");
    document.body.style.overflow = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// ==================== HIỆU ỨNG NỐT NHẠC BAY KHI DI CHUỘT ====================
const noteSymbols = ["♪", "♫", "♩", "♬"];
const noteColors = ["#7c6cf0", "#f4499b", "#a855f7"];
let lastNoteTime = 0;

window.addEventListener("mousemove", (e) => {
  const now = Date.now();
  if (now - lastNoteTime < 95) return;
  lastNoteTime = now;

  const note = document.createElement("span");
  note.className = "cursor-note";
  note.textContent = noteSymbols[Math.floor(Math.random() * noteSymbols.length)];
  note.style.left = `${e.clientX + (Math.random() * 14 - 7)}px`;
  note.style.top = `${e.clientY + (Math.random() * 10 - 5)}px`;
  note.style.color = noteColors[Math.floor(Math.random() * noteColors.length)];
  note.style.fontSize = `${12 + Math.random() * 8}px`;

  document.body.appendChild(note);
  setTimeout(() => note.remove(), 950);
});

// ==================== CHẾ ĐỘ SÁNG / TỐI (DARK MODE) ====================
const themeToggleBtn = document.getElementById("theme-toggle-btn");

if (localStorage.getItem("portfolio-theme") === "dark") {
  document.body.classList.add("dark-mode");
  themeToggleBtn.textContent = "☀";
}

themeToggleBtn.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark-mode");
  themeToggleBtn.textContent = isDark ? "☀" : "☾";
  localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
});
// ==================== NÚT FOLLOW / FOLLOWING ====================
const followBtn = document.getElementById("follow-btn");

if (followBtn) {
  followBtn.addEventListener("click", () => {
    const isFollowing = followBtn.classList.toggle("following");
    followBtn.textContent = isFollowing ? "Following" : "Follow";
  });
}
// ==================== DYNAMIC GRADIENT GLOW THEO TỪNG TRACK ====================
const trackGlowColors = [
  "rgba(255, 179, 217, 0.30)", // Track 1: Hồng pastel
  "rgba(186, 164, 255, 0.30)", // Track 2: Tím lavender
  "rgba(147, 232, 206, 0.30)", // Track 3: Xanh mint
  "rgba(255, 224, 150, 0.30)", // Track 4: Vàng kem
  "rgba(160, 210, 255, 0.30)", // Track 5: Xanh da trời nhạt
  "rgba(255, 183, 178, 0.30)"  // Track 6: Cam đào pastel
];

const playerShellEl = document.querySelector(".player-shell");
const allTrackBtns = document.querySelectorAll(".track-item");

function applyTrackGlow(index) {
  if (!playerShellEl) return;
  const color = trackGlowColors[index] || trackGlowColors[0];
  playerShellEl.style.setProperty("--track-glow", color);
}

// Đổi màu khi bấm trực tiếp vào từng bài
allTrackBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const idx = Number(btn.getAttribute("data-index")) || 0;
    applyTrackGlow(idx);
  });
});

// Đồng bộ màu luôn khi bấm nút Next / Prev / Play / Footer Pager
["prev-track-btn", "next-track-btn", "play-toggle-btn", "footer-prev", "footer-next"].forEach((id) => {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener("click", () => {
      setTimeout(() => {
        const activeBtn = document.querySelector(".track-item.active");
        if (activeBtn) {
          applyTrackGlow(Number(activeBtn.getAttribute("data-index")) || 0);
        }
      }, 20);
    });
  }
});

// Áp dụng màu cho Track 1 ngay khi mở trang
applyTrackGlow(0);