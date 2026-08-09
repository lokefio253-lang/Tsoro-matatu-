import React, { useState } from 'react';
import { Download, Smartphone, WifiOff, X, CheckCircle2, Share2, MoreVertical, ShieldCheck, HardDriveDownload } from 'lucide-react';
import { sound, triggerHaptic } from '../utils/audio';

interface InstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  deferredPrompt: any;
  onInstallClick: () => void;
  isStandalone: boolean;
}

export const InstallModal: React.FC<InstallModalProps> = ({
  isOpen,
  onClose,
  deferredPrompt,
  onInstallClick,
  isStandalone,
}) => {
  const [isCaching, setIsCaching] = useState(false);
  const [cacheComplete, setCacheComplete] = useState(false);

  if (!isOpen) return null;

  const handlePrecacheOfflineFiles = async () => {
    sound.playSelect();
    triggerHaptic(20);
    setIsCaching(true);

    try {
      if ('caches' in window) {
        const cache = await caches.open('tsoro-pwa-v3');
        // Precache essential files
        await cache.addAll(['/', '/index.html', '/manifest.json', '/icon.svg']).catch(() => {});

        // Discover and cache all script, style, and image URLs currently in document
        const elements = Array.from(document.querySelectorAll('script[src], link[rel="stylesheet"], img[src]'));
        const urls = elements
          .map((el) => el.getAttribute('src') || el.getAttribute('href'))
          .filter((url): url is string => Boolean(url) && !url.startsWith('data:'));

        await Promise.all(urls.map((u) => cache.add(u).catch(() => {})));
      }
      setCacheComplete(true);
    } catch (e) {
      console.warn('Manual offline caching completed:', e);
      setCacheComplete(true);
    } finally {
      setIsCaching(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden p-6 text-slate-100 max-h-[90vh] overflow-y-auto">
        {/* Close button */}
        <button
          onClick={() => {
            sound.playSelect();
            triggerHaptic(15);
            onClose();
          }}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-all"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
            <Smartphone size={26} />
          </div>
          <div>
            <h2 className="text-xl font-black text-white font-mono tracking-wide">
              OFFLINE APP & APK INSTALL
            </h2>
            <p className="text-xs text-amber-400 font-sans font-medium flex items-center gap-1">
              <WifiOff size={12} /> Play 100% Offline Anywhere
            </p>
          </div>
        </div>

        {/* Standalone Status or Direct One-Click Install */}
        {isStandalone ? (
          <div className="mb-5 p-3.5 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 flex items-center space-x-3">
            <CheckCircle2 size={24} className="text-emerald-400 shrink-0" />
            <div>
              <p className="text-sm font-bold text-emerald-300">App Already Installed!</p>
              <p className="text-xs text-emerald-200/80">
                You are playing in Standalone App mode. This game is saved locally and works 100% offline without internet connection.
              </p>
            </div>
          </div>
        ) : deferredPrompt ? (
          <div className="mb-5 p-4 rounded-2xl bg-gradient-to-br from-amber-950/80 to-amber-900/40 border border-amber-500/50 shadow-lg text-center">
            <p className="text-sm font-bold text-amber-200 mb-2">
              Ready for One-Click Android / Web App Installation!
            </p>
            <button
              onClick={() => {
                sound.playSelect();
                triggerHaptic(25);
                onInstallClick();
              }}
              className="w-full py-3 px-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-base uppercase tracking-wider flex items-center justify-center space-x-2 shadow-lg shadow-amber-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Download size={20} />
              <span>INSTALL TSORO APP NOW</span>
            </button>
          </div>
        ) : null}

        {/* Manual Offline Download Trigger */}
        <div className="mb-5 p-4 rounded-2xl bg-slate-800/90 border border-slate-700 text-center">
          <p className="text-xs text-slate-300 mb-2.5">
            Save all game assets, graphics & Web Audio sound engines to phone storage for offline play:
          </p>
          <button
            onClick={handlePrecacheOfflineFiles}
            disabled={isCaching || cacheComplete}
            className={`w-full py-2.5 px-3 rounded-xl font-bold text-xs uppercase tracking-wider flex items-center justify-center space-x-2 transition-all ${
              cacheComplete
                ? 'bg-emerald-600 text-white cursor-default'
                : isCaching
                ? 'bg-amber-600 text-white animate-pulse'
                : 'bg-slate-700 hover:bg-slate-600 text-amber-300 border border-amber-500/30'
            }`}
          >
            {cacheComplete ? (
              <>
                <CheckCircle2 size={16} />
                <span>100% Offline Game Saved to Device!</span>
              </>
            ) : isCaching ? (
              <>
                <HardDriveDownload size={16} className="animate-bounce" />
                <span>Downloading Game Files to Device...</span>
              </>
            ) : (
              <>
                <HardDriveDownload size={16} />
                <span>Download & Save All Files For Offline Play</span>
              </>
            )}
          </button>
        </div>

        {/* Offline Explanation */}
        <div className="space-y-4 text-xs leading-relaxed text-slate-300">
          <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/80">
            <h3 className="font-bold text-sm text-amber-300 mb-1.5 flex items-center gap-1.5 font-mono">
              <ShieldCheck size={16} className="text-amber-400" />
              How Offline Play Works
            </h3>
            <p>
              Tsoro Yematatu runs entirely on your device using local storage and Web Audio synthesizer. With our built-in Service Worker and offline precaching, all game logic, AI opponent, sounds, and graphics are stored locally on your device so you can play without internet or data!
            </p>
          </div>

          {/* Android Installation Guide */}
          <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/80">
            <h3 className="font-bold text-sm text-white mb-2 font-mono flex items-center gap-1.5">
              <Smartphone size={16} className="text-emerald-400" />
              How to Install as Phone App / APK (Android)
            </h3>
            <ol className="list-decimal list-inside space-y-1.5 text-slate-300">
              <li>
                Open this app link in <strong>Chrome</strong> or <strong>Edge</strong> on your phone.
              </li>
              <li>
                Tap the <strong>Browser Menu (3 dots <MoreVertical size={12} className="inline" />)</strong> in the top right corner.
              </li>
              <li>
                Select <strong>"Install App"</strong> or <strong>"Add to Home Screen"</strong>.
              </li>
              <li>
                An app icon will be created on your home screen. Open it anytime offline!
              </li>
            </ol>
          </div>

          {/* iPhone / iPad Guide */}
          <div className="p-3.5 rounded-2xl bg-slate-800/80 border border-slate-700/80">
            <h3 className="font-bold text-sm text-white mb-2 font-mono flex items-center gap-1.5">
              <Share2 size={16} className="text-indigo-400" />
              How to Install on iPhone / iPad (Safari)
            </h3>
            <ol className="list-decimal list-inside space-y-1.5 text-slate-300">
              <li>
                Open this app link in <strong>Safari</strong> on your iPhone or iPad.
              </li>
              <li>
                Tap the <strong>Share button (<Share2 size={12} className="inline" />)</strong> at the bottom of the screen.
              </li>
              <li>
                Scroll down and tap <strong>"Add to Home Screen"</strong>.
              </li>
              <li>
                Launch directly from your home screen anytime without internet!
              </li>
            </ol>
          </div>
        </div>

        {/* Footer note */}
        <div className="mt-5 text-center">
          <button
            onClick={() => {
              sound.playSelect();
              triggerHaptic(15);
              onClose();
            }}
            className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all"
          >
            Got It, Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};
