const certifications = [
  {
    title: "Reinvention with Agentic AI learning program",
    issuer: "Accenture (with HAI)",
    issued: "Apr 16, 2026",
    credential: "Certificate available",
    url: "",
    priority: "primary",
  },
  {
    title: "Generative AI APIs for Practical Applications: An Introduction",
    issuer: "Skillsoft",
    issued: "Jan 2026",
    credential: "ID: 171841846",
    url: "",
    priority: "primary",
  },
  {
    title: "AI Fundamentals",
    issuer: "DataCamp",
    issued: "Aug 2024",
    credential: "ID: AIF004190853078",
    url: "",
    priority: "primary",
  },
  {
    title: "IBM Robotic Process Automation Introduction",
    issuer: "IBM Training",
    issued: "Apr 9, 2026",
    credential: "Certificate available",
    url: "",
    priority: "primary",
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco",
    issued: "Apr 2024",
    credential: "Credly badge",
    url: "https://www.credly.com/badges/9e7e0dec-88e1-45de-bb28-f8895d73c52e/print",
    priority: "primary",
  },
  {
    title: "Introduction to Mobile Automation Testing with Appium",
    issuer: "Skillsoft",
    issued: "Apr 2026",
    credential: "ID: 17874857",
    url: "",
    priority: "secondary",
  },
  {
    title: "Artificial Intelligence and Machine Learning",
    issuer: "Skillsoft",
    issued: "Jan 2026",
    credential: "ID: 17141176",
    url: "",
    priority: "secondary",
  },
  {
    title: "Leading Security Teams for GenAI Solutions: Use of Generative AI",
    issuer: "Skillsoft",
    issued: "Jul 2025",
    credential: "ID: 156414873",
    url: "",
    priority: "secondary",
  },
  {
    title: "Robotics Engineering & Application",
    issuer: "L&T EduTech",
    issued: "Apr 2026",
    credential: "Certificate available",
    url: "",
    priority: "secondary",
  },
];

const certList = document.getElementById("cert-list");
const toggleButton = document.getElementById("toggle-certs");
let showAll = false;

function renderCertifications() {
  const primary = certifications.filter((cert) => cert.priority === "primary");
  const displayList = showAll ? certifications : primary;

  certList.innerHTML = displayList
    .map((cert) => {
      const link = cert.url
        ? `<a href="${cert.url}" target="_blank" rel="noreferrer">View credential</a>`
        : `<span class="credential-text">${cert.credential}</span>`;

      return `
      <article class="card">
        <h3>${cert.title}</h3>
        <p class="meta">${cert.issuer} | Issued ${cert.issued}</p>
        ${link}
      </article>
    `;
    })
    .join("");

  toggleButton.textContent = showAll
    ? "Show recruiter-priority certifications"
    : "View all certifications";
}

toggleButton.addEventListener("click", () => {
  showAll = !showAll;
  renderCertifications();
});

renderCertifications();

const profilePhoto = document.getElementById("profile-photo");
const photoCandidates = [
  "./assets/profile-photo.jpg",
  "./assets/profile-photo.jpeg",
  "./assets/profile-photo.png",
  "./assets/profile-photo.webp",
];

if (profilePhoto) {
  let photoIndex = 0;

  profilePhoto.addEventListener("error", () => {
    photoIndex += 1;
    if (photoIndex < photoCandidates.length) {
      profilePhoto.src = photoCandidates[photoIndex];
      return;
    }

    const fallbackSvg =
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#2f5cff"/><stop offset="100%" stop-color="#6ea8ff"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><text x="50%" y="52%" text-anchor="middle" font-family="Arial, sans-serif" font-size="180" fill="white" font-weight="700">JC</text></svg>'
      );
    profilePhoto.src = fallbackSvg;
  });
}

const themeToggle = document.getElementById("theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
  document.body.classList.add("light");
}

if (themeToggle) {
  const setThemeButtonLabel = () => {
    const isLight = document.body.classList.contains("light");
    themeToggle.textContent = isLight ? "Dark mode" : "Light mode";
  };

  setThemeButtonLabel();

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
    const nextTheme = document.body.classList.contains("light")
      ? "light"
      : "dark";
    localStorage.setItem("portfolio-theme", nextTheme);
    setThemeButtonLabel();
  });
}
