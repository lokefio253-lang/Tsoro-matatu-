import React, { useState, useEffect } from "react";
import { GAME_ASSET_MANIFEST } from "../utils/gameLevels";

export const OfflineManager: React.FC = () => {
  const [isOfflineReady, setIsOfflineReady] = useState<boolean>(false);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [currentFile, setCurrentFile] = useState<string>("");

  useEffect(() => {
    if ("caches" in window) {
      caches.has("tsoro-game-v1").then((exists) => {
        if (exists) {
          caches.open("tsoro-game-v1").then((cache) => {
            cache.match("/sounds/eagle_screech.mp3").then((match) => {
              if (match) setIsOfflineReady(true);
            });
          });
        }
      });
    }
  }, []);

  const handleInstallOffline = () => {
    if (!("serviceWorker" in navigator) || !navigator.serviceWorker.controller) {
      alert("Offline engine is initializing. Please refresh once and try again.");
      return;
    }

    setIsDownloading(true);
    setProgress(0);

    const messageChannel = new MessageChannel();

    messageChannel.port1.onmessage = (event) => {
      if (event.data.type === "PROGRESS") {
        setProgress(event.data.progress);
        setCurrentFile(event.data.currentFile);
      } else if (event.data.type === "COMPLETE") {
        setIsDownloading(false);
        setIsOfflineReady(true);
      }
    };

    navigator.serviceWorker.controller.postMessage(
      {
        type: "DOWNLOAD_OFFLINE_BUNDLE",
        urls: GAME_ASSET_MANIFEST
      },
      [messageChannel.port2]
    );
  };

  return (
    <div style={styles.card}>
      <h3 style={styles.title}>Offline Play Settings</h3>
      <p style={styles.description}>
        Download all audio effects, level textures, and animal guides to play Levels 1–15 anywhere without internet.
      </p>

      <div style={styles.statusBox}>
        <span>Status: </span>
        <strong style={{ color: isOfflineReady ? "#2ecc71" : "#e67e22" }}>
          {isOfflineReady ? "Ready for Full Offline Play" : "Online Only"}
        </strong>
      </div>

      {isDownloading && (
        <div style={styles.progressContainer}>
          <div style={styles.progressBarBackground}>
            <div style={{ ...styles.progressBarFill, width: `${progress}%` }} />
          </div>
          <div style={styles.progressText}>
            <span>Downloading game files... {progress}%</span>
            <small style={styles.filePath}>{currentFile}</small>
          </div>
        </div>
      )}

      {!isDownloading && !isOfflineReady && (
        <button style={styles.installButton} onClick={handleInstallOffline}>
          Install Offline Package
        </button>
      )}

      {!isDownloading && isOfflineReady && (
        <button style={styles.recheckButton} onClick={handleInstallOffline}>
          Re-sync / Update Offline Files
        </button>
      )}
    </div>
  );
};

const styles: Record<string, React.CSSProperties> = {
  card: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    border: "1px solid rgba(212, 175, 55, 0.3)",
    borderRadius: "12px",
    padding: "20px",
    color: "#ffffff",
    maxWidth: "450px",
    marginTop: "15px",
    fontFamily: "system-ui, sans-serif"
  },
  title: {
    margin: "0 0 10px 0",
    color: "#d4af37",
    fontSize: "1.2rem"
  },
  description: {
    fontSize: "0.9rem",
    color: "#ccc",
    lineHeight: "1.4"
  },
  statusBox: {
    margin: "15px 0",
    fontSize: "0.95rem"
  },
  installButton: {
    backgroundColor: "#d4af37",
    color: "#1a0f08",
    border: "none",
    padding: "12px 20px",
    borderRadius: "8px",
    fontWeight: "bold",
    cursor: "pointer",
    width: "100%",
    fontSize: "1rem"
  },
  recheckButton: {
    backgroundColor: "transparent",
    color: "#d4af37",
    border: "1px solid #d4af37",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer",
    width: "100%",
    fontSize: "0.9rem"
  },
  progressContainer: {
    marginTop: "15px"
  },
  progressBarBackground: {
    width: "100%",
    height: "10px",
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: "5px",
    overflow: "hidden"
  },
  progressBarFill: {
    height: "100%",
    backgroundColor: "#2ecc71",
    transition: "width 0.2s ease-in-out"
  },
  progressText: {
    display: "flex",
    flexDirection: "column",
    marginTop: "8px",
    fontSize: "0.85rem",
    color: "#aaa"
  },
  filePath: {
    fontSize: "0.75rem",
    color: "#777",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis"
  }
};
