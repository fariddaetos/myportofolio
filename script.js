// 1. Buka-tutup menu navigasi di layar HP & Tablet
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// 2. Tandai menu navbar yang sedang aktif saat di-scroll
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 130;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach((a) => {
    a.classList.remove("active");
    if (a.getAttribute("href") === `#${current}`) {
      a.classList.add("active");
    }
  });
});

// 3. Mode Terang & Gelap + Penyimpanan Pilihan User
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = document.getElementById("themeLabel");

function applyTheme(isDark) {
  document.body.classList.toggle("dark", isDark);
  themeIcon.textContent = isDark ? "☀️" : "🌙";
  themeLabel.textContent = isDark ? "Terang" : "Gelap";
  localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
}

const savedTheme = localStorage.getItem("portfolio-theme");
applyTheme(savedTheme === "dark");

themeToggle.addEventListener("click", () => {
  const willBeDark = !document.body.classList.contains("dark");
  applyTheme(willBeDark);
});

// 4. Efek Bintang Jatuh & Bergerak (aktif di Mode Gelap)
const canvas = document.getElementById("starfield");
const ctx = canvas.getContext("2d");

let width = 0;
let height = 0;
let stars = [];
let shootingStars = [];

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  createStars();
}

function createStars() {
  const count = Math.min(140, Math.floor((width * height) / 9500));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 1.6 + 0.4,
    speedY: Math.random() * 0.45 + 0.15,
    speedX: (Math.random() - 0.5) * 0.2,
    alpha: Math.random() * 0.7 + 0.25,
  }));
}

function spawnShootingStar() {
  shootingStars.push({
    x: Math.random() * width * 0.85,
    y: Math.random() * height * 0.45,
    length: Math.random() * 90 + 60,
    speedX: Math.random() * 6 + 6,
    speedY: Math.random() * 3.5 + 2.5,
    life: 1,
  });
}

function animateStars() {
  ctx.clearRect(0, 0, width, height);

  if (document.body.classList.contains("dark")) {
    // Bintang yang bergerak pelan
    for (const s of stars) {
      s.y += s.speedY;
      s.x += s.speedX;

      if (s.y > height) {
        s.y = -4;
        s.x = Math.random() * width;
      }
      if (s.x > width) s.x = 0;
      if (s.x < 0) s.x = width;

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(248, 250, 252, ${s.alpha})`;
      ctx.fill();
    }

    // Bintang jatuh sesekali
    if (Math.random() < 0.012 && shootingStars.length < 3) {
      spawnShootingStar();
    }

    for (let i = shootingStars.length - 1; i >= 0; i--) {
      const st = shootingStars[i];
      const grad = ctx.createLinearGradient(
        st.x,
        st.y,
        st.x - st.length,
        st.y - st.length * 0.55,
      );
      grad.addColorStop(0, `rgba(125, 211, 252, ${st.life})`);
      grad.addColorStop(1, "rgba(125, 211, 252, 0)");

      ctx.beginPath();
      ctx.moveTo(st.x, st.y);
      ctx.lineTo(st.x - st.length, st.y - st.length * 0.55);
      ctx.strokeStyle = grad;
      ctx.lineWidth = 2;
      ctx.stroke();

      st.x += st.speedX;
      st.y += st.speedY;
      st.life -= 0.022;

      if (st.life <= 0 || st.x > width || st.y > height) {
        shootingStars.splice(i, 1);
      }
    }
  }

  requestAnimationFrame(animateStars);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
animateStars();

// 5. Tahun otomatis di footer
document.getElementById("year").textContent = new Date().getFullYear();

// 6. Form kontak
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("senderName").value;
  const email = document.getElementById("senderEmail").value;
  const message = document.getElementById("senderMessage").value;

  const mailtoLink = `mailto:[EMAIL ANDA]?subject=Pesan Portofolio dari ${encodeURIComponent(name)}&body=${encodeURIComponent(message + "\n\nDari: " + email)}`;
  window.location.href = mailtoLink;
  formStatus.textContent = "Membuka aplikasi email Anda...";
});
