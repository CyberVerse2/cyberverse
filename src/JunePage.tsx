import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Reveal } from "./Reveal";
import { trackEvent } from "./analytics";

const JUNE_VERSION = "0.1.0";
const JUNE_DOWNLOAD_URL =
  "https://github.com/CyberVerse2/june-releases/releases/latest/download/June.dmg";
const JUNE_CHECKSUM_URL =
  "https://github.com/CyberVerse2/june-releases/releases/latest/download/June.dmg.sha256";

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
        style={{ marginBottom: "2.4rem", animationDelay: "0.04s" }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1.2rem",
            marginBottom: "1.4rem",
          }}
        >
          <img
            src="/june-icon-glass.png"
            alt="June app icon"
            width={44}
            height={44}
            className="june-mark-glass"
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
            lineHeight: 1.55,
            color: "var(--text)",
            margin: "0 0 1.4rem",
          }}
        >
          Your brain moves faster than your keyboard. By the time you finish
          typing a prompt, an email, or a half-formed idea, you've already
          smoothed out the best parts.
        </p>
        <p
          style={{
            fontSize: "1.65rem",
            fontWeight: 400,
            lineHeight: 1.55,
            color: "var(--text-secondary)",
            margin: 0,
          }}
        >
          June gets out of the way. Hold a key, talk like you're thinking out
          loud, let go — the words are already sitting where your cursor was. No
          account, no $15/mo tax on your own voice, and it runs right on your
          Mac even when the Wi-Fi dies.
        </p>
      </section>

      <section
        className="fade-in"
        style={{ marginBottom: "3.2rem", animationDelay: "0.08s" }}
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
            marginTop: "0.8rem",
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

      <Reveal delay={0.1}>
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
