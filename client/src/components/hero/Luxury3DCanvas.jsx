import React, { useEffect, useRef } from 'react';

/**
 * Luxury3DCanvas
 * Ultra-Premium Cinematic 3D Canvas Engine for ROOTS STUDIEOZ Hero Section
 *
 * Capabilities:
 * 1. Realistic 3D Hair Simulation: Natural flowing hair locks, individual micro-strands
 *    and silky golden ribbon dynamics inspired by the high-fashion model.
 * 2. Real Salon Building Architectural Lighting: Dynamic warm golden uplights,
 *    illuminated storefront signage glow, and subtle glass reflections.
 * 3. Volumetric God Rays & Depth Particles: 3D floating golden embers with Z-axis
 *    depth-of-field and cursor proximity displacement.
 * 4. Interactive Ambient Spotlight: Tracks cursor smoothly with physics easing.
 * 5. High-DPI Retina rendering, 60 FPS, prefers-reduced-motion compliance.
 */
export const Luxury3DCanvas = ({ mouseX = 0, mouseY = 0 }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId;
    let width = 0;
    let height = 0;
    let dpr = 1;

    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    let time = 0;

    // Particle field definition
    const PARTICLE_COUNT = prefersReducedMotion ? 25 : 60;
    const particles = [];

    const initCanvasSize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.scale(dpr, dpr);
    };

    const createParticle = (isInitial = false) => {
      const z = Math.random() * 1.6 + 0.3; // Depth factor: 0.3 (far) to 1.9 (near)
      return {
        x: Math.random() * width,
        y: isInitial ? Math.random() * height : height + 10 + Math.random() * 30,
        z,
        baseRadius: (Math.random() * 1.5 + 0.6) * z,
        alpha: Math.random() * 0.45 + 0.2,
        pulseSpeed: Math.random() * 0.02 + 0.008,
        pulseOffset: Math.random() * Math.PI * 2,
        vx: (Math.random() - 0.5) * 0.35,
        vy: -(Math.random() * 0.45 + 0.25) * z,
        wobbleSpeed: Math.random() * 0.015 + 0.008,
        wobbleAmp: Math.random() * 1.2 + 0.4,
        hue: Math.random() > 0.3 ? 42 : 38,
        lightness: Math.random() * 20 + 65,
      };
    };

    const initParticles = () => {
      particles.length = 0;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push(createParticle(true));
      }
    };

    // Flowing hair strands definition (hair strands originating from right-center model area)
    const HAIR_STRAND_COUNT = prefersReducedMotion ? 6 : 18;
    const hairStrands = [];

    const initHairStrands = () => {
      hairStrands.length = 0;
      for (let i = 0; i < HAIR_STRAND_COUNT; i++) {
        hairStrands.push({
          id: i,
          thickness: (i % 3 === 0 ? 2.8 : 1.2) * (Math.random() * 0.6 + 0.7),
          alpha: Math.random() * 0.35 + 0.15,
          speed: Math.random() * 0.35 + 0.45,
          phase: i * 0.45,
          amp: Math.random() * 16 + 12,
          yOffset: (i / HAIR_STRAND_COUNT) * 0.55 - 0.25,
          curvature: Math.random() * 0.3 + 0.85,
          isRibbon: i % 4 === 0, // Wide luxury silk ribbon
        });
      }
    };

    initCanvasSize();
    initParticles();
    initHairStrands();

    const resizeObserver = new ResizeObserver(() => {
      initCanvasSize();
    });
    resizeObserver.observe(canvas);

    let lastTime = performance.now();

    const render = (currentTime) => {
      const delta = Math.min((currentTime - lastTime) / 1000, 0.1);
      lastTime = currentTime;
      time += delta;

      // Mouse smoothing (lerp)
      smoothMouseX += (targetMouseX - smoothMouseX) * 0.055;
      smoothMouseY += (targetMouseY - smoothMouseY) * 0.055;

      ctx.clearRect(0, 0, width, height);

      // ======================================================================
      // 1. REAL SALON BUILDING ARCHITECTURAL LIGHTING (LEFT SIDE)
      // Realistic warm exterior spotlights, neon nameplate illumination & glass gleams
      // ======================================================================
      ctx.save();
      const buildingX = width * 0.22 + smoothMouseX * 40;
      const buildingY = height * 0.48 + smoothMouseY * 25;

      // A. Storefront Illuminated Signboard Glow ("ROOTS Studieoz UNISEX SALON")
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const signPulse = 0.10 + Math.sin(time * 1.8) * 0.025;
      const signGlow = ctx.createRadialGradient(
        buildingX - 10,
        buildingY - 20,
        5,
        buildingX - 10,
        buildingY - 20,
        Math.min(width * 0.22, 180)
      );
      signGlow.addColorStop(0, `rgba(229, 199, 122, ${signPulse * 1.1})`);
      signGlow.addColorStop(0.35, `rgba(198, 161, 91, ${signPulse * 0.5})`);
      signGlow.addColorStop(0.7, `rgba(152, 120, 52, ${signPulse * 0.15})`);
      signGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = signGlow;
      ctx.beginPath();
      ctx.arc(buildingX - 10, buildingY - 20, Math.min(width * 0.22, 180), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // B. Architectural Facade Uplight Cones (Warm Golden Exterior Lighting)
      if (!prefersReducedMotion) {
        ctx.globalCompositeOperation = 'screen';
        const uplightSources = [
          { xOffset: -120, yOffset: 120, width: 80, height: 260, angle: -0.06 },
          { xOffset: -40, yOffset: 130, width: 95, height: 280, angle: 0.02 },
          { xOffset: 60, yOffset: 125, width: 85, height: 250, angle: 0.08 },
        ];

        uplightSources.forEach((light, idx) => {
          const lx = buildingX + light.xOffset;
          const ly = buildingY + light.yOffset;
          const lightGrad = ctx.createLinearGradient(
            lx,
            ly,
            lx + Math.sin(light.angle) * light.height,
            ly - light.height
          );
          const lAlpha = 0.05 + Math.sin(time * 0.7 + idx) * 0.015;
          lightGrad.addColorStop(0, `rgba(229, 199, 122, ${lAlpha * 1.6})`);
          lightGrad.addColorStop(0.4, `rgba(198, 161, 91, ${lAlpha})`);
          lightGrad.addColorStop(1, 'rgba(8, 8, 8, 0)');

          ctx.fillStyle = lightGrad;
          ctx.beginPath();
          ctx.moveTo(lx - light.width * 0.15, ly);
          ctx.lineTo(lx + light.width * 0.15, ly);
          ctx.lineTo(lx + light.width * 0.8, ly - light.height);
          ctx.lineTo(lx - light.width * 0.8, ly - light.height);
          ctx.closePath();
          ctx.fill();
        });

        // C. Window Glass Reflections (Smooth ambient light sweeps across salon windows)
        const gleamX = buildingX - 80 + Math.sin(time * 0.4) * 50 + smoothMouseX * 60;
        const gleamGrad = ctx.createLinearGradient(gleamX, buildingY - 140, gleamX + 60, buildingY);
        gleamGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
        gleamGrad.addColorStop(0.5, 'rgba(255, 246, 215, 0.04)');
        gleamGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = gleamGrad;
        ctx.fillRect(buildingX - 180, buildingY - 160, 240, 180);
      }
      ctx.restore();

      // ======================================================================
      // 2. DYNAMIC AMBIENT CHAMPAGNE SPOTLIGHT (CURSOR TRACKING)
      // ======================================================================
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const spotCenterX = width * 0.5 + smoothMouseX * 180;
      const spotCenterY = height * 0.38 + smoothMouseY * 120;
      const spotRadius = Math.max(width * 0.45, 380);

      const spotGradient = ctx.createRadialGradient(
        spotCenterX,
        spotCenterY,
        0,
        spotCenterX,
        spotCenterY,
        spotRadius
      );
      const spotIntensity = 0.045 + Math.sin(time * 0.8) * 0.01;
      spotGradient.addColorStop(0, `rgba(198, 161, 91, ${spotIntensity})`);
      spotGradient.addColorStop(0.35, `rgba(229, 199, 122, ${spotIntensity * 0.4})`);
      spotGradient.addColorStop(0.7, `rgba(152, 120, 52, ${spotIntensity * 0.1})`);
      spotGradient.addColorStop(1, 'rgba(0, 0, 0, 0)');

      ctx.fillStyle = spotGradient;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      // ======================================================================
      // 3. REALISTIC 3D HAIR SIMULATION & SILK RIBBONS
      // Commercial-grade flowing hair motion from the right model area
      // ======================================================================
      ctx.save();
      ctx.globalCompositeOperation = 'screen';

      const hairOriginX = width * 0.94 + smoothMouseX * 30;
      const hairOriginY = height * 0.22 + smoothMouseY * 20;

      // Base wind wave modulation
      const windWave1 = Math.sin(time * 0.85);
      const windWave2 = Math.cos(time * 1.35);
      const mouseWindFactor = smoothMouseX * 25;

      hairStrands.forEach((strand) => {
        const startX = hairOriginX + Math.sin(strand.phase) * 35;
        const startY = hairOriginY + strand.yOffset * height * 0.6;

        // End point curves dynamically across the canvas toward center-left
        const endX = width * 0.42 + Math.sin(time * strand.speed + strand.phase) * 60 - mouseWindFactor;
        const endY = height * 0.72 + Math.cos(time * strand.speed * 0.8 + strand.phase) * 45;

        // Two dynamic Bézier control points creating natural flowing S-curves
        const cp1X = width * 0.78 + Math.cos(time * strand.speed * 0.9 + strand.phase) * strand.amp * 2.2 + mouseWindFactor;
        const cp1Y = startY + height * 0.18 + Math.sin(time * strand.speed + strand.phase) * strand.amp;

        const cp2X = width * 0.58 + Math.sin(time * strand.speed * 1.1 + strand.phase) * strand.amp * 2.5 - mouseWindFactor * 0.5;
        const cp2Y = endY - height * 0.16 + Math.cos(time * strand.speed * 0.7 + strand.phase) * strand.amp * 1.2;

        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, endX, endY);

        if (strand.isRibbon) {
          // Flowing Golden Silk Ribbon (wide glowing banner as in reference image)
          const ribbonWidth = 14 + Math.sin(time * strand.speed + strand.phase) * 6;
          const ribbonGrad = ctx.createLinearGradient(startX, startY, endX, endY);
          const rAlpha = (strand.alpha * 0.55 + Math.sin(time * 0.5 + strand.phase) * 0.04) * (prefersReducedMotion ? 0.3 : 1);
          ribbonGrad.addColorStop(0, `rgba(255, 245, 220, 0)`);
          ribbonGrad.addColorStop(0.25, `rgba(229, 199, 122, ${rAlpha * 1.3})`);
          ribbonGrad.addColorStop(0.65, `rgba(198, 161, 91, ${rAlpha})`);
          ribbonGrad.addColorStop(1, `rgba(152, 120, 52, 0)`);

          ctx.lineWidth = ribbonWidth;
          ctx.strokeStyle = ribbonGrad;
          ctx.lineCap = 'round';
          ctx.stroke();

          // Shiny ribbon center core
          ctx.lineWidth = 1.8;
          ctx.strokeStyle = `rgba(255, 255, 255, ${rAlpha * 0.85})`;
          ctx.stroke();
        } else {
          // Fine Natural Hair Strands with Golden Highlights
          const strandGrad = ctx.createLinearGradient(startX, startY, endX, endY);
          const sAlpha = (strand.alpha * 0.8 + Math.sin(time * 0.6 + strand.phase) * 0.05);
          strandGrad.addColorStop(0, `rgba(255, 240, 200, 0)`);
          strandGrad.addColorStop(0.3, `rgba(229, 199, 122, ${sAlpha})`);
          strandGrad.addColorStop(0.7, `rgba(198, 161, 91, ${sAlpha * 0.7})`);
          strandGrad.addColorStop(1, `rgba(140, 100, 30, 0)`);

          ctx.lineWidth = strand.thickness;
          ctx.strokeStyle = strandGrad;
          ctx.lineCap = 'round';
          ctx.stroke();
        }
      });
      ctx.restore();

      // ======================================================================
      // 4. VOLUMETRIC GOLDEN LIGHT RAYS (GOD RAYS)
      // ======================================================================
      if (!prefersReducedMotion) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';

        const rayAngles = [
          { base: -0.32, sway: 0.04, speed: 0.35, alpha: 0.045, widthRatio: 0.18, offset: 0.18 },
          { base: -0.22, sway: 0.06, speed: 0.28, alpha: 0.055, widthRatio: 0.24, offset: 0.5 },
          { base: -0.12, sway: 0.05, speed: 0.42, alpha: 0.04, widthRatio: 0.16, offset: 0.8 },
        ];

        rayAngles.forEach((ray, i) => {
          const currentAngle = ray.base + Math.sin(time * ray.speed + i * 1.5) * ray.sway + smoothMouseX * 0.07;
          const rayOriginX = width * ray.offset + Math.sin(time * 0.2 + i) * 50 + smoothMouseX * 90;
          const rayOriginY = -40;

          const rayLength = height * 1.5;
          const rayGrad = ctx.createLinearGradient(
            rayOriginX,
            rayOriginY,
            rayOriginX + Math.sin(currentAngle) * rayLength,
            rayOriginY + Math.cos(currentAngle) * rayLength
          );

          const rAlpha = (ray.alpha + Math.sin(time * 0.6 + i) * 0.012) * (1 - Math.abs(smoothMouseX) * 0.2);
          rayGrad.addColorStop(0, `rgba(229, 199, 122, ${rAlpha * 1.4})`);
          rayGrad.addColorStop(0.35, `rgba(198, 161, 91, ${rAlpha})`);
          rayGrad.addColorStop(0.75, `rgba(152, 120, 52, ${rAlpha * 0.3})`);
          rayGrad.addColorStop(1, 'rgba(8, 8, 8, 0)');

          ctx.fillStyle = rayGrad;
          ctx.beginPath();
          const halfWidth = width * ray.widthRatio * 0.5;
          ctx.moveTo(rayOriginX - halfWidth * 0.3, rayOriginY);
          ctx.lineTo(rayOriginX + halfWidth * 0.3, rayOriginY);
          ctx.lineTo(rayOriginX + Math.sin(currentAngle) * rayLength + halfWidth, rayOriginY + Math.cos(currentAngle) * rayLength);
          ctx.lineTo(rayOriginX + Math.sin(currentAngle) * rayLength - halfWidth, rayOriginY + Math.cos(currentAngle) * rayLength);
          ctx.closePath();
          ctx.fill();
        });
        ctx.restore();
      }

      // ======================================================================
      // 5. 3D GOLDEN DUST & EMBER PARTICLES
      // Depth-of-field, parallax displacement, radial glowing embers
      // ======================================================================
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.y += p.vy * (prefersReducedMotion ? 0.3 : 1);
        p.x += p.vx + Math.sin(time * p.wobbleSpeed * 60 + p.pulseOffset) * (p.wobbleAmp * 0.4);

        const parallaxOffsetX = smoothMouseX * 50 * p.z;
        const parallaxOffsetY = smoothMouseY * 35 * p.z;
        const renderX = p.x + parallaxOffsetX;
        const renderY = p.y + parallaxOffsetY;

        if (!prefersReducedMotion) {
          const mousePixelX = width * 0.5 + smoothMouseX * width * 0.5;
          const mousePixelY = height * 0.5 + smoothMouseY * height * 0.5;
          const dx = renderX - mousePixelX;
          const dy = renderY - mousePixelY;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 180 && dist > 0) {
            const force = ((180 - dist) / 180) * 1.2 * p.z;
            p.x += (dx / dist) * force;
            p.y += (dy / dist) * force;
          }
        }

        if (p.y < -20 || p.x < -30 || p.x > width + 30) {
          particles[i] = createParticle(false);
          continue;
        }

        const pulse = Math.sin(time * p.pulseSpeed * 60 + p.pulseOffset);
        const currentAlpha = Math.max(0.05, Math.min(0.9, p.alpha + pulse * 0.18));

        const glowRadius = p.baseRadius * 2.8;
        const emberGrad = ctx.createRadialGradient(
          renderX,
          renderY,
          0,
          renderX,
          renderY,
          glowRadius
        );

        emberGrad.addColorStop(0, `hsla(${p.hue}, 85%, ${p.lightness}%, ${currentAlpha})`);
        emberGrad.addColorStop(0.35, `hsla(${p.hue}, 70%, 55%, ${currentAlpha * 0.6})`);
        emberGrad.addColorStop(1, `hsla(${p.hue}, 70%, 45%, 0)`);

        ctx.fillStyle = emberGrad;
        ctx.beginPath();
        ctx.arc(renderX, renderY, glowRadius, 0, Math.PI * 2);
        ctx.fill();

        if (p.z > 1.1) {
          ctx.fillStyle = `rgba(255, 246, 220, ${currentAlpha * 0.8})`;
          ctx.beginPath();
          ctx.arc(renderX, renderY, p.baseRadius * 0.45, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    const updateTargetMouse = (normX, normY) => {
      targetMouseX = normX;
      targetMouseY = normY;
    };

    canvas._updateMouse = updateTargetMouse;

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (canvasRef.current && canvasRef.current._updateMouse) {
      canvasRef.current._updateMouse(mouseX, mouseY);
    }
  }, [mouseX, mouseY]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 4,
      }}
    />
  );
};
