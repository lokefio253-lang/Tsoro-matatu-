import React, { useEffect, useRef } from 'react';

interface RainOverlayProps {
  isRaining: boolean;
  isWindy: boolean;
  lightingMode: 'sunset' | 'night';
}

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

interface Bird {
  x: number;
  y: number;
  speed: number;
  size: number;
  wingPhase: number;
  wingSpeed: number;
}

interface Animal {
  x: number;
  y: number;
  baseY: number;
  speed: number;
  size: number;
  runPhase: number;
  type: 'gazelle' | 'cattle';
}

interface Villager {
  x: number;
  y: number;
  startX: number;
  targetX: number; // shelter door coordinate
  speed: number;
  color: string;
  height: number;
  runPhase: number;
  opacity: number;
}

interface WindParticle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  rotation: number;
  rotSpeed: number;
  type: 'leaf' | 'dust' | 'grass';
  color: string;
}

export const RainOverlay: React.FC<RainOverlayProps> = ({ isRaining, isWindy, lightingMode }) => {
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

    // Initialize heavy raindrops
    const DROP_COUNT = Math.floor(Math.min(width, 1400) * 0.35);
    const drops: Drop[] = [];
    const splashes: Splash[] = [];

    for (let i = 0; i < DROP_COUNT; i++) {
      drops.push({
        x: Math.random() * (width + 400) - 200,
        y: Math.random() * height,
        length: Math.random() * 28 + 16,
        speed: Math.random() * 18 + 16,
        opacity: Math.random() * 0.55 + 0.35,
        width: Math.random() * 1.5 + 0.9,
      });
    }

    // Initialize birds
    const birds: Bird[] = [];
    for (let i = 0; i < 6; i++) {
      birds.push({
        x: -50 - Math.random() * 400,
        y: Math.random() * (height * 0.3) + 40,
        speed: Math.random() * 3.5 + 3.0,
        size: Math.random() * 6 + 10,
        wingPhase: Math.random() * Math.PI * 2,
        wingSpeed: Math.random() * 0.15 + 0.15,
      });
    }

    // Initialize wildlife
    const animals: Animal[] = [
      {
        x: width + 100,
        y: height * 0.82,
        baseY: height * 0.82,
        speed: 6.8,
        size: 28,
        runPhase: 0,
        type: 'gazelle',
      },
      {
        x: width + 280,
        y: height * 0.85,
        baseY: height * 0.85,
        speed: 7.5,
        size: 32,
        runPhase: 1.5,
        type: 'gazelle',
      },
      {
        x: width + 480,
        y: height * 0.88,
        baseY: height * 0.88,
        speed: 5.8,
        size: 36,
        runPhase: 3.0,
        type: 'cattle',
      },
    ];

    // Initialize Villagers / Humans
    const villagers: Villager[] = [
      {
        x: width * 0.22,
        y: height * 0.8,
        startX: width * 0.22,
        targetX: width * 0.15, // Doorway 1
        speed: 3.8,
        color: '#f59e0b', // Amber tunic
        height: 22,
        runPhase: 0,
        opacity: 1,
      },
      {
        x: width * 0.45,
        y: height * 0.82,
        startX: width * 0.45,
        targetX: width * 0.38, // Doorway 2
        speed: 4.2,
        color: '#ef4444', // Red tunic
        height: 24,
        runPhase: 1.2,
        opacity: 1,
      },
      {
        x: width * 0.68,
        y: height * 0.84,
        startX: width * 0.68,
        targetX: width * 0.78, // Doorway 3
        speed: 3.5,
        color: '#10b981', // Emerald tunic
        height: 20,
        runPhase: 2.4,
        opacity: 1,
      },
      {
        x: width * 0.85,
        y: height * 0.86,
        startX: width * 0.85,
        targetX: width * 0.78, // Doorway 3
        speed: 4.0,
        color: '#3b82f6', // Blue tunic
        height: 23,
        runPhase: 3.6,
        opacity: 1,
      },
    ];

    // Initialize Wind Particles (Flying leaves, grass, dust, & twigs)
    const windParticles: WindParticle[] = [];
    const particleColors = ['#84cc16', '#eab308', '#d97706', '#a16207', '#cbd5e1', '#f59e0b'];
    for (let i = 0; i < 90; i++) {
      windParticles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 10 + 5,
        speedX: Math.random() * 22 + 16, // High speed gale wind
        speedY: Math.random() * 6 - 3,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: Math.random() * 0.25 - 0.12,
        type: i % 3 === 0 ? 'leaf' : i % 3 === 1 ? 'grass' : 'dust',
        color: particleColors[Math.floor(Math.random() * particleColors.length)],
      });
    }

    let lightningOpacity = 0;
    let frameCount = 0;

    // Animation Loop
    const render = () => {
      ctx.clearRect(0, 0, width, height);

      frameCount++;

      const isSeekingCover = isRaining || lightingMode === 'night' || isWindy;

      // 1. Draw & Update Villagers / Humans (Running inside huts when raining/night/windy)
      for (let i = 0; i < villagers.length; i++) {
        const v = villagers[i];

        if (isSeekingCover) {
          // Move towards target hut door
          const dx = v.targetX - v.x;
          if (Math.abs(dx) > 4) {
            v.x += Math.sign(dx) * v.speed;
            v.runPhase += 0.35; // Fast leg movement
          } else {
            // Reached door -> go inside hut!
            if (v.opacity > 0) {
              v.opacity -= 0.08;
            }
          }
        } else {
          // Clear Day: Come back outside and stroll
          if (v.opacity < 1) {
            v.opacity += 0.05;
          }
          const dx = v.startX - v.x;
          if (Math.abs(dx) > 3) {
            v.x += Math.sign(dx) * (v.speed * 0.4);
            v.runPhase += 0.15; // Gentle walk
          } else {
            // Gentle idle sway
            v.x += Math.sin(frameCount * 0.05 + i) * 0.3;
          }
        }

        // Draw Villager if visible
        if (v.opacity > 0.01) {
          ctx.save();
          ctx.globalAlpha = Math.max(0, Math.min(1, v.opacity));
          ctx.translate(v.x, v.y);

          // Shadow
          ctx.beginPath();
          ctx.ellipse(0, 0, 8, 3, 0, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(0,0,0,0.3)';
          ctx.fill();

          // Body/Tunic
          ctx.beginPath();
          ctx.moveTo(-v.height * 0.25, 0);
          ctx.lineTo(-v.height * 0.15, -v.height * 0.65);
          ctx.lineTo(v.height * 0.15, -v.height * 0.65);
          ctx.lineTo(v.height * 0.25, 0);
          ctx.closePath();
          ctx.fillStyle = v.color;
          ctx.fill();

          // Head
          ctx.beginPath();
          ctx.arc(0, -v.height * 0.82, v.height * 0.18, 0, Math.PI * 2);
          ctx.fillStyle = '#451a03'; // Skin tone
          ctx.fill();

          // Running legs
          const legAngle = Math.sin(v.runPhase) * (isSeekingCover ? 0.7 : 0.3);
          ctx.strokeStyle = '#451a03';
          ctx.lineWidth = 2;

          ctx.beginPath();
          ctx.moveTo(-v.height * 0.1, 0);
          ctx.lineTo(-v.height * 0.1 + Math.sin(legAngle) * 8, 8);
          ctx.moveTo(v.height * 0.1, 0);
          ctx.lineTo(v.height * 0.1 - Math.sin(legAngle) * 8, 8);
          ctx.stroke();

          // Running posture / seeking cover indicator
          if (isSeekingCover && v.opacity > 0.3) {
            ctx.fillStyle = '#fef08a';
            ctx.font = 'bold 10px sans-serif';
            ctx.fillText('🏃', -6, -v.height * 1.1);
          }

          ctx.restore();
        }
      }

      // 2. Wind Gusts & Flying Foliage/Leaves
      if (isWindy || isRaining) {
        const windIntensity = isWindy ? 2.2 : 1.2;

        // Draw sweeping translucent gale wind streams across the sky
        if (isWindy) {
          for (let w = 0; w < 4; w++) {
            const windY = (height * 0.2) + w * (height * 0.22) + Math.sin(frameCount * 0.03 + w) * 30;
            const windOffset = (frameCount * (18 + w * 4)) % (width + 600) - 300;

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
            // Leaf shape
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size, p.size * 0.45, 0, 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.fill();
          } else if (p.type === 'grass') {
            // Grass blade
            ctx.beginPath();
            ctx.moveTo(-p.size, 0);
            ctx.quadraticCurveTo(0, -p.size * 0.6, p.size, 0);
            ctx.strokeStyle = p.color;
            ctx.lineWidth = 2;
            ctx.stroke();
          } else {
            // Dust streak line
            ctx.beginPath();
            ctx.moveTo(-p.size * 2.5, 0);
            ctx.lineTo(p.size * 2.5, 0);
            ctx.strokeStyle = 'rgba(254, 243, 199, 0.5)';
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }

          ctx.restore();

          // Reset offscreen right
          if (p.x > width + 100) {
            p.x = -100 - Math.random() * 200;
            p.y = Math.random() * height;
          }
        }
      }

      // 3. Rain Downpour
      if (isRaining) {
        // Random lightning flash
        if (frameCount % 450 === 0 && Math.random() < 0.6) {
          lightningOpacity = 0.65;
        }

        if (lightningOpacity > 0) {
          ctx.fillStyle = `rgba(255, 255, 255, ${lightningOpacity})`;
          ctx.fillRect(0, 0, width, height);
          lightningOpacity -= 0.04;
        }

        const dropColor =
          lightingMode === 'night'
            ? '160, 215, 255'
            : '255, 225, 170';

        const windAngle = isWindy ? 0.62 : 0.28; // Strong gale bending slant!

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

        // Birds escaping rain
        const birdColor =
          lightingMode === 'night' ? 'rgba(15, 23, 42, 0.85)' : 'rgba(30, 20, 10, 0.85)';

        for (let i = 0; i < birds.length; i++) {
          const b = birds[i];
          b.x += b.speed * (isWindy ? 1.4 : 1.0);
          b.wingPhase += b.wingSpeed;

          const wingY = Math.sin(b.wingPhase) * (b.size * 0.6);

          ctx.save();
          ctx.translate(b.x, b.y);

          ctx.beginPath();
          ctx.moveTo(-b.size, wingY);
          ctx.quadraticCurveTo(-b.size * 0.5, -b.size * 0.7 - wingY, 0, 0);
          ctx.quadraticCurveTo(b.size * 0.5, -b.size * 0.7 - wingY, b.size, wingY);

          ctx.strokeStyle = birdColor;
          ctx.lineWidth = 2.2;
          ctx.lineCap = 'round';
          ctx.stroke();
          ctx.restore();

          if (b.x > width + 100) {
            b.x = -100 - Math.random() * 300;
            b.y = Math.random() * (height * 0.35) + 30;
          }
        }

        // Animals escaping rain
        for (let i = 0; i < animals.length; i++) {
          const a = animals[i];
          a.x -= a.speed;
          a.runPhase += 0.25;

          const leapY = Math.abs(Math.sin(a.runPhase)) * (a.type === 'gazelle' ? 16 : 8);
          const currentY = a.baseY - leapY;

          ctx.save();
          ctx.translate(a.x, currentY);

          const animalColor =
            lightingMode === 'night' ? 'rgba(15, 23, 42, 0.9)' : 'rgba(40, 25, 15, 0.85)';

          ctx.fillStyle = animalColor;
          ctx.strokeStyle = animalColor;
          ctx.lineWidth = 2;

          if (a.type === 'gazelle') {
            ctx.beginPath();
            ctx.ellipse(0, 0, a.size * 0.6, a.size * 0.3, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(-a.size * 0.3, -a.size * 0.1);
            ctx.lineTo(-a.size * 0.6, -a.size * 0.7);
            ctx.lineTo(-a.size * 0.85, -a.size * 0.65);
            ctx.lineTo(-a.size * 0.5, -a.size * 0.4);
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(-a.size * 0.6, -a.size * 0.7);
            ctx.quadraticCurveTo(-a.size * 0.5, -a.size * 1.1, -a.size * 0.35, -a.size * 1.0);
            ctx.lineWidth = 2.5;
            ctx.stroke();

            const legAngle = Math.sin(a.runPhase) * 0.6;
            ctx.beginPath();
            ctx.moveTo(-a.size * 0.4, a.size * 0.2);
            ctx.lineTo(-a.size * 0.6 + Math.cos(legAngle) * 12, a.size * 0.8);
            ctx.moveTo(-a.size * 0.3, a.size * 0.2);
            ctx.lineTo(-a.size * 0.4 - Math.cos(legAngle) * 12, a.size * 0.8);
            ctx.moveTo(a.size * 0.3, a.size * 0.2);
            ctx.lineTo(a.size * 0.5 + Math.sin(legAngle) * 12, a.size * 0.8);
            ctx.moveTo(a.size * 0.4, a.size * 0.2);
            ctx.lineTo(a.size * 0.2 - Math.sin(legAngle) * 12, a.size * 0.8);
            ctx.lineWidth = 2.2;
            ctx.stroke();
          } else {
            ctx.beginPath();
            ctx.ellipse(0, 0, a.size * 0.65, a.size * 0.4, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.beginPath();
            ctx.ellipse(-a.size * 0.7, -a.size * 0.2, a.size * 0.25, a.size * 0.2, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(-a.size * 0.75, -a.size * 0.35);
            ctx.quadraticCurveTo(-a.size * 0.9, -a.size * 0.6, -a.size * 0.7, -a.size * 0.65);
            ctx.lineWidth = 3;
            ctx.stroke();

            const legAngle = Math.sin(a.runPhase) * 0.4;
            ctx.beginPath();
            ctx.moveTo(-a.size * 0.4, a.size * 0.3);
            ctx.lineTo(-a.size * 0.5 + Math.sin(legAngle) * 8, a.size * 0.85);
            ctx.moveTo(a.size * 0.4, a.size * 0.3);
            ctx.lineTo(a.size * 0.5 - Math.sin(legAngle) * 8, a.size * 0.85);
            ctx.lineWidth = 3;
            ctx.stroke();
          }

          ctx.restore();

          if (a.x < -150) {
            a.x = width + 200 + Math.random() * 300;
            a.baseY = height * (0.8 + Math.random() * 0.1);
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
  }, [isRaining, isWindy, lightingMode]);

  return (
    <div className="fixed inset-0 pointer-events-none z-10">
      <canvas ref={canvasRef} className="w-full h-full block" />
      {/* Savanna Rain & Fog/Mist Overlay */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          isRaining
            ? lightingMode === 'night'
              ? 'bg-gradient-to-b from-slate-900/30 via-indigo-950/20 to-slate-950/40 backdrop-blur-[0.5px]'
              : 'bg-gradient-to-b from-amber-950/20 via-slate-900/10 to-slate-950/30 backdrop-blur-[0.5px]'
            : 'opacity-0'
        }`}
      />
    </div>
  );
};
