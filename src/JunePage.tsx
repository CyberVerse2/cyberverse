import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "./Reveal";
import { trackEvent } from "./analytics";

const JUNE_VERSION = "0.1.0";
const JUNE_DOWNLOAD_URL =
  "https://github.com/CyberVerse2/june-releases/releases/latest/download/June.dmg";
const JUNE_CHECKSUM_URL =
  "https://github.com/CyberVerse2/june-releases/releases/latest/download/June.dmg.sha256";

const points = [
  {
    title: "works anywhere you type",
    detail:
      "Slack, email, notes, browser, docs — wherever your cursor is, June writes there.",
  },
  {
    title: "works offline, no account",
    detail:
      "runs right on your Mac by default, so your voice stays on your machine and it works even without internet.",
  },
  {
    title: "cleans up what you say",
    detail:
      "cuts filler words, remembers names and phrases you use often, and lets you highlight any text and tell June how to rewrite it.",
  },
];

export function JunePage() {
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title = "June — Cyberverse";
    return () => {
      document.title = previousTitle;
    };
  }, []);

  function handleDownloadClick() {
    setDownloaded(true);
    trackEvent("june_download_clicked", {
      version: JUNE_VERSION,
      source: "june_page",
      platform: "macos",
    });
  }

  return (
    <main
      className="home"
      style={{
        maxWidth: "60rem",
        margin: "0 auto",
      }}
    >
      <header className="fade-in" style={{ marginBottom: "2.4rem" }}>
        <Link to="/" className="june-back-link">
          ← cyberverse.studio
        </Link>
      </header>

      <section
        className="fade-in"
        style={{ marginBottom: "2.2rem", animationDelay: "0.04s" }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1.2rem",
            marginBottom: "1rem",
          }}
        >
          <img
            src="/june-icon.svg"
            alt="June app icon"
            width={40}
            height={40}
            className="june-mark"
          />
          <h1
            style={{
              fontSize: "2.6rem",
              fontWeight: 500,
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
              color: "var(--text)",
              margin: 0,
            }}
          >
            June
          </h1>
        </div>
        <p
          style={{
            fontSize: "1.65rem",
            fontWeight: 400,
            lineHeight: 1.5,
            color: "var(--text-secondary)",
            margin: 0,
          }}
        >
          stop typing everything out. hold a key, talk like you normally do, and
          June writes it for you in any app.
        </p>
      </section>

      <section
        className="fade-in"
        style={{ marginBottom: "3rem", animationDelay: "0.08s" }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "baseline",
            gap: "1.2rem",
          }}
        >
          <a
            href={JUNE_DOWNLOAD_URL}
            onClick={handleDownloadClick}
            className="june-download-link"
            data-track-event="june_download_clicked"
            data-version={JUNE_VERSION}
          >
            <span>{downloaded ? "Downloading…" : "Download for Mac"}</span>
            <span className="june-download-arrow" aria-hidden="true">
              ↓
            </span>
          </a>
        </div>

        <p
          style={{
            fontSize: "1.35rem",
            lineHeight: 1.5,
            color: "rgba(11, 18, 32, 0.62)",
            marginTop: "0.9rem",
            marginBottom: 0,
          }}
        >
          free · macOS 26+ · Apple Silicon · v{JUNE_VERSION} ·{" "}
          <a
            href={JUNE_CHECKSUM_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: "var(--text-secondary)" }}
          >
            SHA-256
          </a>
        </p>
      </section>

      <section
        aria-label="Details"
        style={{
          marginBottom: "2.8rem",
          display: "flex",
          flexDirection: "column",
          gap: "1.8rem",
        }}
      >
        {points.map((item, index) => (
          <Reveal key={item.title} delay={index * 0.04}>
            <div>
              <h2
                style={{
                  fontSize: "1.7rem",
                  fontWeight: 500,
                  lineHeight: 1.4,
                  color: "var(--text)",
                  margin: 0,
                }}
              >
                {item.title}
              </h2>
              <p
                style={{
                  fontSize: "1.55rem",
                  fontWeight: 400,
                  lineHeight: 1.5,
                  color: "var(--text-secondary)",
                  marginTop: "0.25rem",
                  marginBottom: 0,
                }}
              >
                {item.detail}
              </p>
            </div>
          </Reveal>
        ))}
      </section>

      <Reveal delay={0.12}>
        <section>
          <p
            style={{
              fontSize: "1.6rem",
              lineHeight: 1.5,
              color: "var(--text)",
              margin: 0,
            }}
          >
            <span style={{ color: "var(--text-secondary)" }}>Find me on</span>{" "}
            <a
              href="https://x.com/thecyberverse"
              target="_blank"
              rel="noopener noreferrer"
            >
              @thecyberverse
            </a>
            .
          </p>
        </section>
      </Reveal>
    </main>
  );
}
