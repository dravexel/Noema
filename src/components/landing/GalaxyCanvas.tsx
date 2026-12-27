"use client";

import { useEffect, useRef } from "react";
import { GALAXY_PREVIEW } from "./content";
import { usePrefersReducedMotion } from "./useEnvironment";

interface GraphNode {
  x: number;
  y: number;
  z: number;
  size: number;
  color: string;
  label?: string;
}

function createNodes(): GraphNode[] {
  const nodes: GraphNode[] = [];
  const count = 60;
  const palette = ["#7C5CFF", "#22D3EE", "#9A82FF", "#5DE4F5", "#EDEEF3"];

  // Seeded pseudo-random generator for stable layout across renders
  let seed = 4207;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < count; i++) {
    const theta = rand() * Math.PI * 2;
    const phi = Math.acos(2 * rand() - 1);
    const radius = 0.35 + rand() * 0.65;
    nodes.push({
      x: radius * Math.sin(phi) * Math.cos(theta),
      y: radius * Math.sin(phi) * Math.sin(theta) * 0.68,
      z: radius * Math.cos(phi),
      size: 1.6 + rand() * 2.4,
      color: i % 13 === 0 ? "#FFB86B" : palette[Math.floor(rand() * palette.length)],
    });
  }

  // Place labeled anchor entities near prominent coordinates
  GALAXY_PREVIEW.labels.forEach((lbl, idx) => {
    nodes[idx] = {
      x: (lbl.x - 0.5) * 1.45,
      y: (lbl.y - 0.5) * 1.05,
      z: (idx % 2 === 0 ? 1 : -1) * 0.25,
      size: 4.2,
      color: lbl.color,
      label: lbl.name,
    };
  });

  return nodes;
}

export default function GalaxyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const nodes = createNodes();
    const edges: Array<[number, number]> = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dx = nodes[i].x - nodes[j].x;
        const dy = nodes[i].y - nodes[j].y;
        const dz = nodes[i].z - nodes[j].z;
        const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (dist < 0.44) {
          edges.push([i, j]);
        }
      }
    }

    let width = 0;
    let height = 0;
    let dpr = 1;
    let isVisible = true;
    let frameId = 0;
    let angle = 0;
    let targetMx = 0;
    let targetMy = 0;
    let mx = 0;
    let my = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const scale = Math.min(width, height * 1.4) * 0.44;

      if (!reducedMotion) {
        angle += 0.0022;
      }
      mx += (targetMx - mx) * 0.06;
      my += (targetMy - my) * 0.06;

      const rotY = angle + mx * 0.45;
      const rotX = my * 0.32 + 0.14;
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      const projected = nodes.map((n) => {
        const x1 = n.x * cosY - n.z * sinY;
        const z1 = n.z * cosY + n.x * sinY;
        const y1 = n.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + n.y * sinX;
        const perspective = 2.6 / (2.6 - z2);
        return {
          sx: cx + x1 * scale * perspective,
          sy: cy + y1 * scale * perspective,
          z: z2,
          scale: perspective,
          node: n,
        };
      });

      // Draw edges
      ctx.lineWidth = 0.85;
      for (const [i, j] of edges) {
        const a = projected[i];
        const b = projected[j];
        const depthAlpha = Math.max(0.05, Math.min(0.28, (a.z + b.z + 2) * 0.075));
        ctx.strokeStyle =
          a.node.color === "#22D3EE" || b.node.color === "#22D3EE"
            ? `rgba(34, 211, 238, ${depthAlpha})`
            : `rgba(124, 92, 255, ${depthAlpha})`;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();
      }

      // Sort back-to-front
      const sorted = [...projected].sort((a, b) => a.z - b.z);

      for (const p of sorted) {
        const r = p.node.size * p.scale;
        const alpha = Math.max(0.32, Math.min(1, (p.z + 1.2) * 0.48));

        // Soft glow
        const grad = ctx.createRadialGradient(p.sx, p.sy, 0, p.sx, p.sy, r * 4.2);
        grad.addColorStop(0, p.node.color);
        grad.addColorStop(1, "rgba(5, 6, 10, 0)");
        ctx.globalAlpha = alpha * (p.node.label ? 0.55 : 0.34);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r * 4.2, 0, Math.PI * 2);
        ctx.fill();

        // Crisp core
        ctx.globalAlpha = alpha;
        ctx.fillStyle = p.node.color;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, r, 0, Math.PI * 2);
        ctx.fill();

        // Label anchor nodes
        if (p.node.label) {
          ctx.globalAlpha = 0.92;
          ctx.font = '500 12px var(--font-geist), ui-sans-serif, system-ui, sans-serif';
          const textWidth = ctx.measureText(p.node.label).width;
          const padX = 8;
          const lx = p.sx + 10;
          const ly = p.sy - 11;
          ctx.fillStyle = "rgba(11, 13, 20, 0.82)";
          ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(lx, ly, textWidth + padX * 2, 22, 999);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = "#EDEEF3";
          ctx.textBaseline = "middle";
          ctx.fillText(p.node.label, lx + padX, ly + 11.5);
        }
      }

      ctx.globalAlpha = 1;
    };

    const loop = () => {
      if (!isVisible) return;
      draw();
      frameId = requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          cancelAnimationFrame(frameId);
          if (reducedMotion) {
            draw();
          } else {
            loop();
          }
        } else {
          cancelAnimationFrame(frameId);
        }
      },
      { threshold: 0.05 }
    );

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      targetMx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
      targetMy = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
      if (reducedMotion) draw();
    };

    const onPointerLeave = () => {
      targetMx = 0;
      targetMy = 0;
      if (reducedMotion) draw();
    };

    resize();
    draw();
    observer.observe(canvas);
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);

    if (!reducedMotion) {
      loop();
    }

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Interactive knowledge galaxy graph showing connected topics such as Pricing, Roadmap, Research, Onboarding, and Architecture."
      className="h-full w-full cursor-grab active:cursor-grabbing"
    />
  );
}
