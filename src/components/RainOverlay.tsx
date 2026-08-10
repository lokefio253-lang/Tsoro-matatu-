import React, { useEffect, useRef } from 'react';
import { WeatherType } from '../types';

interface RainOverlayProps {
  isRaining?: boolean;
  isWindy?: boolean;
  lightingMode?: 'sunset' | 'night';
  weatherType?: WeatherType;
  currentLevelNumber?: number;
}

export const getDefaultWeatherForLevel = (levelNumber: number = 1): WeatherType => {
  switch (levelNumber) {
    case 6: // Nyanga Highlands
    case 9: // Bvumba Mountain Valleys
    case 13: // Zambezi Alpine Escarpment
      return 'snow';
    case 7: // Harare Sunshine City Jacaranda Avenues
      return 'petals';
    case 3: // Victoria Falls Mosi-oa-Tunya
    case 4: // Lake Kariba Waters
    case 12: // Chinhoyi Cavern Pool
      return 'mist';
    case 10: // Mana Pools Zambezi
    case 15: // Batoka Gorge Apex
      return 'storm';
    case 11: // Gweru Plains
    case 14: // Gonarezhou Sandstone Cliffs
      return 'wind';
    case 1: // Great Zimbabwe Citadel
    case 2: // Matobo Balancing Rocks
    case 8: // Bulawayo City of Kings
    case 5: // Hwange Savanna
    default:
      return 'embers';
  }
};

// Snowflake Model
interface Snowflake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  swayAngle: number;
  swaySpeed: number;
  rotation: number;
  rotSpeed: number;
  arms: number;
}

// Jacaranda Petal Model
interface JacarandaPetal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotSpeed: number;
  swayAngle: number;
  opacity: number;
  color: string;
}

// Mist Cloud Model
interface MistParticle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  hue: number;
}

// Savanna Ember Model
interface EmberParticle {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  speedX: number;
  opacity: number;
  color: string;
  pulsePhase: number;
}

// Rain Drop & Splash
interface Drop {
  x: number;
  y: number;
  length: number;
  speed: number;
  opacity: number;
  width: number;
}

interface Splash {
  x: number;
  y: number;
  r: number;
  maxR: number;
  opacity: number;
}

// Wind Particle
interface WindParticle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  rotation: number;
  rotSpeed: number;
  type: 'leaf' | 'grass' | 'dust';
  color: string;
}

export const RainOverlay: React.FC<RainOverlayProps> = ({
  isRaining = false,
  isWindy = false,
  lightingMode = 'sunset',
  weatherType = 'auto',
  currentLevelNumber = 1,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Resolve Effective Weather Mode
    let activeWeather: WeatherType = (weatherType as WeatherType) || 'auto';
    if (activeWeather === 'auto') {
      if (isRaining && isWindy) activeWeather = 'storm';
      else if (isRaining) activeWeather = 'rain';
      else if (isWindy) activeWeather = 'wind';
      else activeWeather = getDefaultWeatherForLevel(currentLevelNumber);
    }

    if (activeWeather === 'clear') {
      ctx.clearRect(0, 0, width, height);
      return () => window.removeEventListener('resize', handleResize);
    }

    // 1. Initialize Snowflakes (Heavy Highland Snowstorm)
    const snowflakes: Snowflake[] = [];
    if (activeWeather === 'snow') {
      const SNOW_COUNT = Math.floor(Math.min(width, 1600) * 0.22) + 80;
      for (let i = 0; i < SNOW_COUNT; i++) {
        snowflakes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 4.5 + 1.5,
          speedY: Math.random() * 2.8 + 1.2,
          speedX: Math.random() * 1.5 - 0.75,
          opacity: Math.random() * 0.85 + 0.35,
          swayAngle: Math.random() * Math.PI * 2,
          swaySpeed: Math.random() * 0.04 + 0.015,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.05,
          arms: Math.random() > 0.3 ? 6 : 4,
        });
      }
    }

    // 2. Initialize Jacaranda Petals (Heavy Harare Blossom Falling)
    const petals: JacarandaPetal[] = [];
    if (activeWeather === 'petals') {
      const PETAL_COUNT = Math.floor(Math.min(width, 1600) * 0.16) + 60;
      const petalColors = ['#d8b4fe', '#c084fc', '#a855f7', '#e879f9', '#f472b6', '#a7f3d0'];
      for (let i = 0; i < PETAL_COUNT; i++) {
        petals.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 9 + 6,
          speedY: Math.random() * 2.2 + 1.1,
          speedX: Math.random() * 1.8 + 0.6,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: (Math.random() - 0.5) * 0.08,
          swayAngle: Math.random() * Math.PI * 2,
          opacity: Math.random() * 0.75 + 0.45,
          color: petalColors[Math.floor(Math.random() * petalColors.length)],
        });
      }
    }

    // 3. Initialize Victoria Falls Mist & Spray
    const mistParticles: MistParticle[] = [];
    if (activeWeather === 'mist') {
      const MIST_COUNT = Math.floor(Math.min(width, 1600) * 0.12) + 50;
      for (let i = 0; i < MIST_COUNT; i++) {
        mistParticles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 65 + 35,
          speedY: -(Math.random() * 1.2 + 0.5),
          speedX: Math.random() * 1.2 - 0.6,
          opacity: Math.random() * 0.45 + 0.2,
          hue: Math.floor(Math.random() * 80) + 160, // Cyan to violet rainbow mist
        });
      }
    }

    // 4. Initialize Savanna Embers & Campfire Sparks (Heavy Sparks)
    const embers: EmberParticle[] = [];
    if (activeWeather === 'embers') {
      const EMBER_COUNT = Math.floor(Math.min(width, 1600) * 0.18) + 70;
      const emberColors = ['#fbbf24', '#f59e0b', '#ef4444', '#f97316', '#fef08a', '#ff4500'];
      for (let i = 0; i < EMBER_COUNT; i++) {
        embers.push({
          x: Math.random() * width,
          y: Math.random() * height,
          radius: Math.random() * 4.5 + 1.2,
          speedY: -(Math.random() * 2.2 + 0.8),
          speedX: Math.random() * 1.6 - 0.8,
          opacity: Math.random() * 0.85 + 0.35,
          color: emberColors[Math.floor(Math.random() * emberColors.length)],
          pulsePhase: Math.random() * Math.PI * 2,
        });
      }
    }

    // 5. Initialize Rain & Storm
    const drops: Drop[] = [];
    const splashes: Splash[] = [];
    if (activeWeather === 'rain' || activeWeather === 'storm') {
      const count = activeWeather === 'storm' ? 380 : 220;
      for (let i = 0; i < count; i++) {
        drops.push({
          x: Math.random() * (width + 500) - 250,
          y: Math.random() * height,
          length: Math.random() * 38 + 22,
          speed: Math.random() * 24 + 20,
          opacity: Math.random() * 0.7 + 0.4,
          width: Math.random() * 2.2 + 1.2,
        });
      }
    }

    // 6. Initialize Wind Particles (Highland Gale Wind)
    const windParticles: WindParticle[] = [];
    if (activeWeather === 'wind' || activeWeather === 'storm') {
      const particleColors = ['#a3e635', '#facc15', '#f97316', '#d97706', '#fef08a', '#38bdf8'];
      const count = activeWeather === 'storm' ? 140 : 90;
      for (let i = 0; i < count; i++) {
        windParticles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          size: Math.random() * 14 + 6,
          speedX: Math.random() * 32 + 22,
          speedY: Math.random() * 10 - 5,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: Math.random() * 0.4 - 0.2,
          type: i % 3 === 0 ? 'leaf' : i % 3 === 1 ? 'grass' : 'dust',
          color: particleColors[Math.floor(Math.random() * particleColors.length)],
        });
      }
    }

    let lightningOpacity = 0;
    let frameCount = 0;

    // Render Animation Loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);
      frameCount++;

      // ==========================================
      // A. SNOWFALL ANIMATION (Highland Peaks)
      // ==========================================
      if (activeWeather === 'snow') {
        for (let i = 0; i < snowflakes.length; i++) {
          const s = snowflakes[i];
          s.swayAngle += s.swaySpeed;
          s.x += Math.sin(s.swayAngle) * 0.8 + s.speedX;
          s.y += s.speedY;
          s.rotation += s.rotSpeed;

          ctx.save();
          ctx.translate(s.x, s.y);
          ctx.rotate(s.rotation);

          // Draw Crystalline Snowflake
          ctx.strokeStyle = `rgba(224, 242, 254, ${s.opacity})`;
          ctx.fillStyle = `rgba(255, 255, 255, ${s.opacity})`;
          ctx.lineWidth = 1;

          if (s.arms === 6) {
            for (let a = 0; a < 6; a++) {
              ctx.rotate(Math.PI / 3);
              ctx.beginPath();
              ctx.moveTo(0, 0);
              ctx.lineTo(0, s.radius * 2.2);
              ctx.stroke();
            }
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, s.radius, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.restore();

          // Reset when off screen bottom or side
          if (s.y > height + 10) {
            s.y = -10;
            s.x = Math.random() * width;
          }
          if (s.x > width + 20) s.x = -20;
          if (s.x < -20) s.x = width + 20;
        }

        // Soft corner frost vignette
        const frostGrad = ctx.createRadialGradient(
          width / 2, height / 2, Math.min(width, height) * 0.4,
          width / 2, height / 2, Math.max(width, height) * 0.7
        );
        frostGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        frostGrad.addColorStop(1, 'rgba(186, 230, 253, 0.12)');
        ctx.fillStyle = frostGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // ==========================================
      // B. JACARANDA PETAL RAIN (Harare Avenues)
      // ==========================================
      if (activeWeather === 'petals') {
        for (let i = 0; i < petals.length; i++) {
          const p = petals[i];
          p.swayAngle += 0.03;
          p.x += Math.sin(p.swayAngle) * 1.5 + p.speedX;
          p.y += p.speedY;
          p.rotation += p.rotSpeed;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);

          ctx.beginPath();
          ctx.ellipse(0, 0, p.size, p.size * 0.5, 0, 0, Math.PI * 2);
          ctx.fillStyle = p.color;
          ctx.globalAlpha = p.opacity;
          ctx.fill();

          ctx.restore();

          if (p.y > height + 20) {
            p.y = -20;
            p.x = Math.random() * width;
          }
        }
      }

      // ==========================================
      // C. VICTORIA FALLS MIST & RAINBOW SPRAY
      // ==========================================
      if (activeWeather === 'mist') {
        for (let i = 0; i < mistParticles.length; i++) {
          const m = mistParticles[i];
          m.y += m.speedY;
          m.x += m.speedX + Math.sin(frameCount * 0.02 + i) * 0.4;
          m.hue = (m.hue + 0.2) % 360;

          const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, m.radius);
          grad.addColorStop(0, `hsla(${m.hue}, 80%, 75%, ${m.opacity})`);
          grad.addColorStop(1, 'hsla(190, 80%, 70%, 0)');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.radius, 0, Math.PI * 2);
          ctx.fill();

          if (m.y < -m.radius) {
            m.y = height + m.radius;
            m.x = Math.random() * width;
          }
        }
      }

      // ==========================================
      // D. SAVANNA EMBERS & DUST (Dusk & Night)
      // ==========================================
      if (activeWeather === 'embers') {
        for (let i = 0; i < embers.length; i++) {
          const e = embers[i];
          e.y += e.speedY;
          e.x += e.speedX + Math.sin(frameCount * 0.05 + e.pulsePhase) * 0.6;
          e.pulsePhase += 0.08;

          const currentOpacity = e.opacity * (0.6 + Math.sin(e.pulsePhase) * 0.4);

          ctx.beginPath();
          ctx.arc(e.x, e.y, e.radius, 0, Math.PI * 2);
          ctx.fillStyle = e.color;
          ctx.globalAlpha = currentOpacity;
          ctx.shadowBlur = 8;
          ctx.shadowColor = e.color;
          ctx.fill();

          ctx.shadowBlur = 0;
          ctx.globalAlpha = 1.0;

          if (e.y < -10) {
            e.y = height + 10;
            e.x = Math.random() * width;
          }
        }
      }

      // ==========================================
      // E. RAIN & THUNDERSTORM
      // ==========================================
      if (activeWeather === 'rain' || activeWeather === 'storm') {
        if (activeWeather === 'storm' && frameCount % 350 === 0 && Math.random() < 0.7) {
          lightningOpacity = 0.75;
        }

        if (lightningOpacity > 0) {
          ctx.fillStyle = `rgba(255, 255, 255, ${lightningOpacity})`;
          ctx.fillRect(0, 0, width, height);
          lightningOpacity -= 0.05;
        }

        const dropColor = lightingMode === 'night' ? '160, 215, 255' : '255, 225, 170';
        const windAngle = activeWeather === 'storm' ? 0.65 : 0.28;

        for (let i = 0; i < drops.length; i++) {
          const d = drops[i];

          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x - d.length * windAngle, d.y + d.length);
          ctx.strokeStyle = `rgba(${dropColor}, ${d.opacity})`;
          ctx.lineWidth = d.width;
          ctx.lineCap = 'round';
          ctx.stroke();

          d.x += d.speed * windAngle;
          d.y += d.speed;

          if (d.y > height) {
            if (Math.random() < 0.3) {
              splashes.push({
                x: d.x,
                y: height - Math.random() * 50,
                r: 1,
                maxR: Math.random() * 8 + 4,
                opacity: 0.7,
              });
            }

            d.y = -d.length - Math.random() * 40;
            d.x = Math.random() * (width + 400) - 200;
          }
        }

        for (let i = splashes.length - 1; i >= 0; i--) {
          const s = splashes[i];
          ctx.beginPath();
          ctx.ellipse(s.x, s.y, s.r, s.r * 0.35, 0, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(${dropColor}, ${s.opacity})`;
          ctx.lineWidth = 1.2;
          ctx.stroke();

          s.r += 0.5;
          s.opacity -= 0.05;

          if (s.opacity <= 0 || s.r >= s.maxR) {
            splashes.splice(i, 1);
          }
        }
      }

      // ==========================================
      // F. WIND GALE & FLYING LEAVES
      // ==========================================
      if (activeWeather === 'wind' || activeWeather === 'storm') {
        const windIntensity = activeWeather === 'storm' ? 2.5 : 1.8;

        for (let w = 0; w < 3; w++) {
          const windY = height * 0.25 + w * (height * 0.25) + Math.sin(frameCount * 0.03 + w) * 25;
          const windOffset = ((frameCount * (18 + w * 4)) % (width + 600)) - 300;

          ctx.beginPath();
          ctx.moveTo(windOffset - 250, windY - 20);
          ctx.quadraticCurveTo(
            windOffset,
            windY + Math.sin(frameCount * 0.04) * 40,
            windOffset + 250,
            windY + 10
          );
          ctx.strokeStyle =
            lightingMode === 'night'
              ? 'rgba(186, 230, 253, 0.25)'
              : 'rgba(254, 243, 199, 0.3)';
          ctx.lineWidth = 3 + w;
          ctx.stroke();
        }

        for (let i = 0; i < windParticles.length; i++) {
          const p = windParticles[i];
          p.x += p.speedX * windIntensity;
          p.y += p.speedY + Math.sin(frameCount * 0.08 + p.x * 0.02) * 2.5;
          p.rotation += p.rotSpeed;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);

          if (p.type === 'leaf') {
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size, p.size * 0.45, 0, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();
          } else if (p.type === 'grass') {
            ctx.beginPath();
            ctx.moveTo(-p.size, 0);
            ctx.quadraticCurveTo(0, -p.size * 0.6, p.size, 0);
            ctx.strokeStyle = p.color;
            ctx.lineWidth = 2;
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.moveTo(-p.size * 2.5, 0);
            ctx.lineTo(p.size * 2.5, 0);
            ctx.strokeStyle = 'rgba(254, 243, 199, 0.5)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }

          ctx.restore();

          if (p.x > width + 100) {
            p.x = -100 - Math.random() * 200;
            p.y = Math.random() * height;
          }
        }
      }

      animId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animId);
    };
  }, [isRaining, isWindy, lightingMode, weatherType, currentLevelNumber]);

  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      <canvas ref={canvasRef} className="w-full h-full block" />
      {/* Dynamic Weather Ambient Overlay */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          weatherType === 'storm' || weatherType === 'rain' || isRaining
            ? lightingMode === 'night'
              ? 'bg-gradient-to-b from-slate-900/30 via-indigo-950/20 to-slate-950/40 backdrop-blur-[0.5px]'
              : 'bg-gradient-to-b from-amber-950/20 via-slate-900/10 to-slate-950/30 backdrop-blur-[0.5px]'
            : weatherType === 'snow'
            ? 'bg-gradient-to-b from-sky-950/15 via-transparent to-sky-950/25'
            : weatherType === 'petals'
            ? 'bg-gradient-to-b from-purple-950/15 via-transparent to-fuchsia-950/20'
            : 'opacity-0'
        }`}
      />
    </div>
  );
};
