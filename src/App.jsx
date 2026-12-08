
import { useState } from "react";
import { ArrowUpRight, Building2 } from "lucide-react";
import "./App.css";

const assetUrl = (filename) =>
  `${import.meta.env.BASE_URL}image/${filename}`;

const applications = [
  {
    number: "01",
    title: "NPI Dashboard",
    description:
      "Monitor NPI Critical Path, Process & Quality, Material Readiness, PPIC Status, dan IE Pack.",
    category: "PRODUCT DEVELOPMENT",
    logo: assetUrl("npi-logo.png"),
    url: "https://npi-workspace-worker.npi-dashboard.workers.dev/",
  },
  {
    number: "02",
    title: "Machine Tracking System",
    description:
      "Kelola data mesin, pantau lokasi mesin, dan lakukan monitoring perpindahan mesin.",
    category: "MACHINE MANAGEMENT",
    logo: assetUrl("machine-logo.png"),
    url: "https://machine-tracking-system.mekanik-esgi.workers.dev/login",
  },
  {
    number: "03",
    title: "Change Over Dashboard",
    description:
      "Pantau dan kelola aktivitas change over secara terintegrasi.",
    category: "CHANGEOVER MANAGEMENT",
    logo: assetUrl("change-over-dashboard.png"),
    url: "https://change-over-dashboard.pages.dev",
  },
];

function LetterText({ text, delay = 0 }) {
  return (
    <span className="letter-group" aria-label={text}>
      {Array.from(text).map((char, index) => (
        <span
          className="animated-letter"
          key={`${text}-${index}`}
          aria-hidden="true"
          style={{
            animationDelay: `${delay + index * 55}ms`,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}

function App() {
  const [hasIndustrialLogo, setHasIndustrialLogo] = useState(true);

  return (
    <div
      className="workspace"
      style={{
        "--workspace-background": `url("${assetUrl("workspace-bg.png")}")`,
      }}
    >
      <main className="main-content">
        <section className="hero">

          {/* BAGIAN KIRI */}
          <div className="hero-left">
            <div
              className="hero-image"
              style={{
                "--industrial-card-background": `url("${assetUrl("industrial-card.png")}")`,
              }}
            >
              <div className="image-overlay" />

              <div className="factory-placeholder">
                {hasIndustrialLogo ? (
                  <img
                    src={assetUrl("industrial-logo.png")}
                    alt="Industrial Engineering logo"
                    onError={() => setHasIndustrialLogo(false)}
                  />
                ) : (
                  <Building2 size={90} strokeWidth={1} />
                )}
              
              </div>

              <div className="image-caption">
                <span>SMART MAN POWER</span>
                <span>USE GOOD TOOLS</span>
              </div>
            </div>
          </div>

          {/* BAGIAN KANAN */}
          <div className="hero-right">

            <div className="welcome-label">
              <span className="welcome-line" />
              <LetterText text="WELCOME TO" delay={100} />
            </div>

            <h1>
              <span className="heading-dark">
                <LetterText text="INDUSTRIAL" delay={400} />
              </span>

              <br />

              <span className="heading-blue">
                <LetterText text="ENGINEERING" delay={1050} />
              </span>

              <br />

              <span className="heading-dark">
                <LetterText text="DEVELOPMENT" delay={1750} />
              </span>
            </h1>

            <p className="hero-description">
              One integrated platform to access your digital applications.
              Select an application below to get started.
            </p>

            {/* DAFTAR APLIKASI */}
            <div className="application-list">
              {applications.map((app) => {
                return (
                  <a
                    className="application-card"
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    key={app.number}
                  >
                    <div className="app-icon">
                      <img src={app.logo} alt={`${app.title} logo`} />
                    </div>

                    <div className="app-info">
                      <span className="app-category">
                        {app.category}
                      </span>

                      <h2>{app.title}</h2>

                      <p>{app.description}</p>
                    </div>

                    <div className="app-arrow">
                      <ArrowUpRight size={22} />
                    </div>
                  </a>
                );
              })}
            </div>

          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
