/* ============================================================
   CHỈNH NỘI DUNG Ở ĐÂY
   - Ảnh để trong thư mục images/ với tên img1.jpg, img2.jpg, ...
   - Nếu ảnh là .png/.webp thì đổi IMG_EXT bên dưới.
   - Chưa có ảnh thì web tự hiện khung giữ chỗ ghi "imgN".
   ============================================================ */
const IMG_DIR = "images/";
const IMG_EXT = ".jpg";

// Mục 2: Quá trình làm (img1 → img5)
const PROCESS = [
  { img: "img1", title: "Lên ý tưởng", text: "Nhìn tên sách, nhóm thấy ngay một gánh hát nhỏ có đủ vai – từ đó chọn hình thức sân khấu thu nhỏ trong khung tranh. Buổi họp lên ý tưởng diễn ra ngày 18/11/2026 tại lớp 12A17." },
  { img: "img2", title: "Chuẩn bị vật liệu", text: "Chọn vật liệu cho khung, rèm nhung, nhà cửa, cầu thang và nhân vật. (……………)" },
  { img: "img3", title: "Dựng khung & sân khấu", text: "Làm khung tranh, rèm hai bên và nền sân khấu. (……………)" },
  { img: "img4", title: "Làm nhà hẻm, cầu thang & nhân vật", text: "Tạo xóm Ba-ra-dô: nhà cũ, cầu thang cong, dây phơi và nhóm trẻ con. (……………)" },
  { img: "img5", title: "Lắp đèn & hoàn thiện", text: "Lắp hệ thống đèn, hộp máy chiếu và hoàn thiện chi tiết. (……………)" }
];

// Mục 3: Ảnh mô hình (img6 → img10)
const MODEL = [
  { img: "img6",  title: "Toàn cảnh mô hình" },
  { img: "img7",  title: "Hộp máy chiếu & màn ảnh" },
  { img: "img8",  title: "Căn phòng đỏ" },
  { img: "img9",  title: "Tụi con nít xóm nhỏ" },
  { img: "img10", title: "Cầu thang, nhà hẻm & dây phơi" }
];

// Các khu vực (bấm để nhảy tới ảnh tương ứng; viewIndex = vị trí trong MODEL, bắt đầu từ 0)
const ZONES = [
  { em: "🎞️", name: "Hộp máy chiếu ở trung tâm", desc: "Tượng trưng cho xe chiếu bóng thùng của chú Hai Ngon, có ô cửa sáng, máy quay trên chân máy và tay quay xoay thử được.", view: 1 },
  { em: "📽️", name: "Màn ảnh & ban công phía sau", desc: "Màn ảnh trắng đen với những bóng người ngồi xem – không khí cả xóm quây lại xem chiếu bóng.", view: 1 },
  { em: "🟥", name: "Căn phòng đỏ", desc: "Bàn nhỏ, gương oval, khung ảnh và những lá bài: gợi thầy Khổng Có và tay đánh bài.", view: 2 },
  { em: "🧒", name: "Tụi con nít", desc: "Thằng Minh, Ti, Chim, Cảnh, con Hồng ngồi sát nhau trong ánh đèn ấm; tiền cảnh có bạn chơi bi, chạy nhảy trên bậc thang.", view: 3 },
  { em: "🏚️", name: "Cầu thang, nhà hẻm & dây phơi", desc: "Hai cầu thang cong, nhà cũ cửa gỗ, dây điện chằng chịt – xóm nghèo Ba-ra-dô: chật nhưng ai cũng quen mặt nhau.", view: 4 },
  { em: "🖼️", name: "Khung tranh, rèm & dải băng", desc: "Khung gỗ chạm hoa văn, rèm nhung đỏ tạo cảm giác sân khấu. Dải băng dưới ghi tên mô hình: “……………”.", view: 0 }
];

// Thông số (điền số thật vào chỗ ……)
const SPECS = [
  ["Kích thước (dài × rộng × cao)", "khoảng 60 × 50 × 52 cm"],
  ["Cân nặng", "0.5 kg"],
  ["Tỉ lệ nhân vật", "1 : 1:100"], ["Số nhân vật trang trí", "15 nhân vật"],
  ["Thời gian hoàn thành", "20 ngày"], ["Kinh phí", "khoảng 252.000 VND"],
  ["Thời lượng thuyết trình", "khoảng 5 phút"]
];
const MATERIALS = [
  ["Vật liệu tái chế", "Bìa carton, giấy vụn, que gỗ tái sử dụng"],
  ["Cơ chế", "Trục xoay, mô-tơ"],
  ["Hiệu ứng ánh sáng", "Ánh sáng vàng ấm + màn chiếu xuyên sáng tạo bóng nhân vật"],
  ["Vật liệu trang trí", "Rèm nhung & Dây tua"], ["Hệ thống đèn", "đèn led chạy bằng pin tiểu"], ["Nguồn điện", "từ pin"]
];

// Thành viên nhóm (theo bảng phân công ngày 23/11/2026)
const TEAM = [
  { name: "Huỳnh Xuân Nghi", role: "Trưởng nhóm", task: "Lên ý tưởng, làm mô hình, soạn nội dung, PPT" },
  { name: "Ngô Kim Yến", role: "Thành viên", task: "Lên ý tưởng, làm mô hình, phụ trách hình ảnh" },
  { name: "Phạm Ngọc Xuân", role: "Thành viên", task: "Làm mô hình, thuyết trình" },
  { name: "La Trần Tuấn Tú", role: "Thành viên", task: "Làm mô hình" },
  { name: "Nguyễn Lê Ngọc Thương", role: "Thành viên", task: "Làm mô hình" },
  { name: "Nguyễn Thị Mai Anh", role: "Thành viên", task: "Làm mô hình" },
  { name: "Ngô Tấn Long", role: "Thành viên", task: "Làm mô hình" }
];

// Liên kết (đổi href cho đúng)
const LINKS = [
  { em: "📁", title: "Hồ sơ học tập nhóm", desc: "Thư mục tài liệu trên Google Drive", href: "https://drive.google.com/drive/folders/1LvduLUVuaUmuiPM1RyWjVcnfR2mFABb-" },
  { em: "📚", title: "Mua / đọc sách", desc: "Trang sách của NXB Trẻ", href: "https://vietmessenger.com/books/?title=chu%20chieu%20bong%20nha%20ao%20thuat%20tay%20danh%20bai%20va%20tui%20con%20nit%20xom%20nho%20saigon%20nam%20ay" },
  { em: "🎬", title: "Video giới thiệu", desc: "Clip thuyết trình / quay mô hình", href: "https://drive.google.com/drive/u/0/folders/1yg1n2huJQmewQ_7RhnSrsdvzT2wDEHTl" },
  { em: "💬", title: "Fanpage / Facebook nhóm", desc: "Theo dõi nhóm", href: "#" }
];

/* ============================================================ */
const $ = (s, el = document) => el.querySelector(s);
const imgSrc = n => IMG_DIR + n + IMG_EXT;

function placeholder(name, title) {
  const d = document.createElement("div");
  d.className = "ph";
  d.innerHTML = `<b>${name}</b><small>${title || ""}</small><small>(chưa có ảnh)</small>`;
  return d;
}
function makeImg(item, eager) {
  const im = new Image();
  im.src = imgSrc(item.img);
  im.alt = item.title;
  im.decoding = "async";
  if (!eager) im.loading = "lazy";
  im.onerror = () => im.replaceWith(placeholder(item.img, item.title));
  return im;
}

/* Rèm mở đầu */
const curtain = $("#curtain");
document.body.classList.add("locked");
function openCurtain() {
  curtain.classList.add("open");
  document.body.classList.remove("locked");
  setTimeout(() => (curtain.hidden = true), 1600);
  try { sessionStorage.setItem("opened", "1"); } catch (e) {}
}
let seen = false;
try { seen = sessionStorage.getItem("opened") === "1"; } catch (e) {}
if (seen) { curtain.hidden = true; document.body.classList.remove("locked"); }
$("#openCurtain").addEventListener("click", openCurtain);

/* Menu mobile */
const menu = $("#menu"), menuBtn = $("#menuBtn");
menuBtn.addEventListener("click", () => {
  const on = menu.classList.toggle("show");
  menuBtn.setAttribute("aria-expanded", on);
});
menu.addEventListener("click", e => { if (e.target.tagName === "A") menu.classList.remove("show"); });

/* Timeline */
$("#timeline").append(...PROCESS.map((p, i) => {
  const s = document.createElement("div");
  s.className = "step reveal";
  s.dataset.n = i + 1;
  s.innerHTML = `<h3>${p.title}</h3><p>${p.text}</p>`;
  const ph = document.createElement("div");
  ph.className = "photo";
  ph.append(makeImg(p));
  ph.addEventListener("click", () => openLB(PROCESS, i));
  s.append(ph);
  return s;
}));

/* Viewer ảnh mô hình */
let vi = 0;
const stage = $("#vStage"), cap = $("#vCaption"), thumbs = $("#vThumbs");
MODEL.forEach((m, i) => {
  const b = document.createElement("button");
  b.setAttribute("aria-label", m.title);
  b.append(makeImg(m));
  b.addEventListener("click", () => show(i));
  thumbs.append(b);
});
function show(i) {
  vi = (i + MODEL.length) % MODEL.length;
  stage.replaceChildren(makeImg(MODEL[vi], true));
  cap.textContent = MODEL[vi].title;
  [...thumbs.children].forEach((b, k) => b.classList.toggle("on", k === vi));
}
$("#vPrev").addEventListener("click", () => show(vi - 1));
$("#vNext").addEventListener("click", () => show(vi + 1));
stage.addEventListener("click", () => openLB(MODEL, vi));
show(0);

/* Khu vực */
$("#zones").append(...ZONES.map(z => {
  const d = document.createElement("div");
  d.className = "zone reveal";
  d.innerHTML = `<div class="em">${z.em}</div><div><h4>${z.name}</h4><p>${z.desc}</p></div>`;
  d.addEventListener("click", () => {
    show(z.view);
    $("#mo-hinh").scrollIntoView({ behavior: "smooth" });
  });
  return d;
}));

/* Thông số, liên kết */
const dl = (el, rows) => { el.innerHTML = rows.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join(""); };
dl($("#specs"), SPECS);
dl($("#materials"), MATERIALS);
$("#team").innerHTML = TEAM.map((m, i) =>
  `<div class="member reveal"><div class="avatar">${m.name.split(" ").pop()[0]}</div><h4>${m.name}</h4><span class="role${i === 0 ? " lead" : ""}">${m.role}</span><p>${m.task}</p></div>`).join("");
$("#links").innerHTML = LINKS.map(l =>
  `<a class="link-card reveal" href="${l.href}" target="_blank" rel="noopener"><div class="em">${l.em}</div><h4>${l.title}</h4><p>${l.desc}</p></a>`).join("");

/* Lightbox */
const lb = $("#lightbox"); let list = [], li = 0, tx = null;
function openLB(arr, i) { list = arr; li = i; lb.hidden = false; document.body.classList.add("locked"); renderLB(); }
function closeLB() { lb.hidden = true; document.body.classList.remove("locked"); }
function renderLB() {
  const it = list[li];
  $("#lbImg").replaceChildren(makeImg(it, true));
  $("#lbCap").textContent = it.title;
  $("#lbCount").textContent = `${li + 1} / ${list.length}`;
}
const step = d => { li = (li + d + list.length) % list.length; renderLB(); };
$("#lbClose").addEventListener("click", closeLB);
$("#lbPrev").addEventListener("click", () => step(-1));
$("#lbNext").addEventListener("click", () => step(1));
lb.addEventListener("click", e => { if (e.target === lb) closeLB(); });
document.addEventListener("keydown", e => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLB();
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});
lb.addEventListener("touchstart", e => { tx = e.touches[0].clientX; }, { passive: true });
lb.addEventListener("touchend", e => {
  if (tx === null) return;
  const dx = e.changedTouches[0].clientX - tx;
  if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
  tx = null;
});

/* Reveal khi cuộn */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

/* Menu active + thanh tiến trình + nút lên đầu */
const links = [...menu.querySelectorAll("a")];
const secs = links.map(a => $(a.getAttribute("href")));
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
secs.forEach(s => s && spy.observe(s));
const bar = $("#progress"), toTopBtn = $("#toTop");
addEventListener("scroll", () => {
  const h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
  toTopBtn.classList.toggle("show", h.scrollTop > 600);
}, { passive: true });
toTopBtn.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
