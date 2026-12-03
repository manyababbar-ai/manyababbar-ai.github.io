import { useEffect, useRef } from 'react';
import type { ThemeMode } from '../hooks/useTheme';

interface AgentGraphCanvasProps {
  theme: ThemeMode;
}

interface GraphNode {
  id: string;
  label: string;
  sublabel: string;
  rx: number;
  ry: number;
  radius: number;
  isHub?: boolean;
  offsetX: number;
  offsetY: number;
}

interface DataPulse {
  from: number;
  to: number;
  progress: number;
  speed: number;
  direction: 1 | -1;
}

const NODE_DEFS: Omit<GraphNode, 'offsetX' | 'offsetY'>[] = [
  { id: 'orchestrator', label: 'Orchestrator', sublabel: 'Routing & Control', rx: 0.5, ry: 0.44, radius: 11, isHub: true },
  { id: 'vision', label: 'Vision', sublabel: 'MSTAF-2D · MRI', rx: 0.14, ry: 0.28, radius: 6.5 },
  { id: 'retrieval', label: 'Retrieval', sublabel: 'FAISS · RAG', rx: 0.84, ry: 0.28, radius: 6.5 },
  { id: 'evaluation', label: 'Evaluation', sublabel: 'LLM · Metrics', rx: 0.78, ry: 0.68, radius: 6.5 },
  { id: 'backend', label: 'Backend', sublabel: 'FastAPI · A*', rx: 0.22, ry: 0.68, radius: 6.5 },
];

const PRIMARY_EDGES: readonly [number, number][] = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
];

const SECONDARY_EDGES: readonly [number, number][] = [
  [1, 2],
  [2, 3],
  [3, 4],
  [4, 1],
];

/**
 * Restrained editorial "agent graph" rendered on HTML5 canvas in Slate Blue.
 * - Edges rendered at 25% opacity in slate blue, pulses at 80% opacity.
 * - Pauses automatically when scrolled off-screen or tab is hidden.
 * - Renders a crisp static plate when prefers-reduced-motion is active.
 */
export function AgentGraphCanvas({ theme }: AgentGraphCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) {
      return;
    }

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = reducedMotionQuery.matches;
    let isVisible = true;
    let animationFrameId: number | null = null;
    let lastTime = performance.now();

    const nodes: GraphNode[] = NODE_DEFS.map((n) => ({
      ...n,
      offsetX: 0,
      offsetY: 0,
    }));

    const pulses: DataPulse[] = [
      { from: 0, to: 1, progress: 0.14, speed: 0.15, direction: 1 },
      { from: 0, to: 2, progress: 0.56, speed: 0.14, direction: -1 },
      { from: 0, to: 3, progress: 0.32, speed: 0.15, direction: 1 },
      { from: 0, to: 4, progress: 0.78, speed: 0.13, direction: -1 },
      { from: 1, to: 2, progress: 0.42, speed: 0.08, direction: 1 },
      { from: 3, to: 4, progress: 0.24, speed: 0.08, direction: -1 },
    ];

    const pointer = { x: -1000, y: -1000, active: false };

    const readPalette = () => {
      const isDark = theme === 'dark';
      return {
        surface: isDark ? '#121826' : '#FFFFFF',
        ink: isDark ? '#E5E7EB' : '#0F172A',
        muted: isDark ? '#9CA3AF' : '#52525B',
        accent: isDark ? '#8FA8E8' : '#3B5BA9',
        // Slate blue edges at 25% opacity, secondary perimeter edges subtler
        edgePrimary: isDark ? 'rgba(143, 168, 232, 0.25)' : 'rgba(59, 91, 169, 0.25)',
        edgeHighlight: isDark ? 'rgba(143, 168, 232, 0.65)' : 'rgba(59, 91, 169, 0.65)',
        edgeSecondary: isDark ? 'rgba(143, 168, 232, 0.13)' : 'rgba(59, 91, 169, 0.13)',
        // Pulses at 80% opacity
        pulseColor: isDark ? 'rgba(143, 168, 232, 0.80)' : 'rgba(59, 91, 169, 0.80)',
        pulseTrail: isDark ? 'rgba(143, 168, 232, 0.42)' : 'rgba(59, 91, 169, 0.42)',
        accentTint: isDark ? '#1A2440' : '#EAEFF8',
        gridLine: isDark ? 'rgba(229, 231, 235, 0.045)' : 'rgba(15, 23, 42, 0.04)',
      };
    };

    let width = 720;
    let height = 200;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      width = Math.max(260, Math.floor(rect.width));
      height = Math.max(170, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const drawFrame = (dt: number) => {
      const palette = readPalette();
      ctx.clearRect(0, 0, width, height);

      // Quiet architectural coordinate grid
      ctx.strokeStyle = palette.gridLine;
      ctx.lineWidth = 1;
      const step = 48;
      for (let x = step; x < width; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 10);
        ctx.lineTo(x, height - 10);
        ctx.stroke();
      }
      for (let y = step; y < height; y += step) {
        ctx.beginPath();
        ctx.moveTo(10, y);
        ctx.lineTo(width - 10, y);
        ctx.stroke();
      }

      const compact = width < 440;
      let nearestIndex = -1;
      let nearestDist = Infinity;

      const coords = nodes.map((node, index) => {
        // Slightly inset X coordinates on narrow mobile screens so edge labels never clip
        const adjustedRx = compact
          ? 0.5 + (node.rx - 0.5) * 0.82
          : node.rx;
        const baseX = adjustedRx * width;
        const baseY = node.ry * height;

        let targetOffsetX = 0;
        let targetOffsetY = 0;

        if (pointer.active && !prefersReducedMotion) {
          const dx = pointer.x - baseX;
          const dy = pointer.y - baseY;
          const dist = Math.hypot(dx, dy);
          if (dist < nearestDist) {
            nearestDist = dist;
            nearestIndex = index;
          }
          if (dist > 1 && dist < 170) {
            const pull = (1 - dist / 170) * (node.isHub ? 3.5 : 6.5);
            targetOffsetX = (dx / dist) * pull;
            targetOffsetY = (dy / dist) * pull;
          }
        }

        const ease = prefersReducedMotion ? 1 : Math.min(1, dt * 6);
        node.offsetX += (targetOffsetX - node.offsetX) * ease;
        node.offsetY += (targetOffsetY - node.offsetY) * ease;

        return {
          x: baseX + node.offsetX,
          y: baseY + node.offsetY,
        };
      });

      const highlightedIdx = pointer.active && nearestDist < 120 ? nearestIndex : -1;

      // Secondary dashed perimeter edges
      ctx.save();
      ctx.setLineDash([3, 5]);
      ctx.strokeStyle = palette.edgeSecondary;
      ctx.lineWidth = 1;
      for (const [a, b] of SECONDARY_EDGES) {
        ctx.beginPath();
        ctx.moveTo(coords[a].x, coords[a].y);
        ctx.lineTo(coords[b].x, coords[b].y);
        ctx.stroke();
      }
      ctx.restore();

      // Primary orchestrator edges (slate blue 25% opacity)
      for (const [a, b] of PRIMARY_EDGES) {
        const isEdgeHighlighted = highlightedIdx === a || highlightedIdx === b;
        ctx.strokeStyle = isEdgeHighlighted ? palette.edgeHighlight : palette.edgePrimary;
        ctx.lineWidth = isEdgeHighlighted ? 1.5 : 1.2;
        ctx.beginPath();
        ctx.moveTo(coords[a].x, coords[a].y);
        ctx.lineTo(coords[b].x, coords[b].y);
        ctx.stroke();
      }

      // Slow data pulses in slate blue at 80% opacity
      for (const pulse of pulses) {
        if (!prefersReducedMotion) {
          pulse.progress += pulse.speed * dt;
          if (pulse.progress > 1) {
            pulse.progress -= 1;
            pulse.direction = pulse.direction === 1 ? -1 : 1;
          }
        }
        const t = pulse.direction === 1 ? pulse.progress : 1 - pulse.progress;
        const start = coords[pulse.from];
        const end = coords[pulse.to];
        const px = start.x + (end.x - start.x) * t;
        const py = start.y + (end.y - start.y) * t;

        const trailT = Math.max(0, Math.min(1, t - pulse.direction * 0.08));
        const tx = start.x + (end.x - start.x) * trailT;
        const ty = start.y + (end.y - start.y) * trailT;

        ctx.strokeStyle = palette.pulseTrail;
        ctx.lineWidth = pulse.from === 0 ? 1.6 : 1.05;
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(px, py);
        ctx.stroke();

        ctx.fillStyle = palette.pulseColor;
        ctx.beginPath();
        ctx.arc(px, py, pulse.from === 0 ? 2.8 : 2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw nodes and crisp labels
      nodes.forEach((node, index) => {
        const { x, y } = coords[index];
        const isHighlighted = index === highlightedIdx;

        if (node.isHub) {
          ctx.beginPath();
          ctx.arc(x, y, node.radius + 8, 0, Math.PI * 2);
          ctx.fillStyle = palette.accentTint;
          ctx.fill();

          ctx.beginPath();
          ctx.arc(x, y, node.radius + 4.5, 0, Math.PI * 2);
          ctx.strokeStyle = palette.edgeHighlight;
          ctx.lineWidth = 1;
          ctx.stroke();
        } else if (isHighlighted) {
          ctx.beginPath();
          ctx.arc(x, y, node.radius + 5.5, 0, Math.PI * 2);
          ctx.fillStyle = palette.accentTint;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(x, y, node.radius, 0, Math.PI * 2);
        ctx.fillStyle = palette.surface;
        ctx.fill();
        ctx.lineWidth = node.isHub || isHighlighted ? 1.85 : 1.35;
        ctx.strokeStyle = node.isHub || isHighlighted ? palette.accent : palette.ink;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(x, y, node.isHub ? 3 : 2, 0, Math.PI * 2);
        ctx.fillStyle = node.isHub || isHighlighted ? palette.accent : palette.ink;
        ctx.fill();

        ctx.textAlign = 'center';
        const labelOffsetY = node.isHub
          ? node.radius + 20
          : node.ry < 0.5
            ? -(node.radius + 17)
            : node.radius + 16;

        ctx.font = node.isHub
          ? '600 11.5px "DM Sans", system-ui, sans-serif'
          : '500 11px "DM Sans", system-ui, sans-serif';
        ctx.fillStyle = isHighlighted || node.isHub ? palette.accent : palette.ink;
        ctx.fillText(node.label, x, y + labelOffsetY);

        if (!compact || node.isHub) {
          ctx.font = '400 9.5px "IBM Plex Mono", ui-monospace, monospace';
          ctx.fillStyle = palette.muted;
          ctx.fillText(node.sublabel, x, y + labelOffsetY + 12);
        }
      });
    };

    const tick = (now: number) => {
      if (!isVisible || document.hidden || prefersReducedMotion) {
        animationFrameId = null;
        return;
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      drawFrame(dt);
      animationFrameId = window.requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (prefersReducedMotion) {
        drawFrame(0);
        return;
      }
      if (animationFrameId === null && isVisible && !document.hidden) {
        lastTime = performance.now();
        animationFrameId = window.requestAnimationFrame(tick);
      }
    };

    const stopLoop = () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const resizeObserver = new ResizeObserver(() => {
      resize();
      if (prefersReducedMotion || !isVisible) {
        drawFrame(0);
      }
    });
    resizeObserver.observe(container);

    const handleVisibility = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches;
      if (prefersReducedMotion) {
        stopLoop();
        drawFrame(0);
      } else {
        startLoop();
      }
    };

    const handlePointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    document.addEventListener('visibilitychange', handleVisibility);
    reducedMotionQuery.addEventListener('change', handleMotionChange);
    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerleave', handlePointerLeave);

    drawFrame(0);
    startLoop();

    return () => {
      stopLoop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [theme]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="relative w-full h-[185px] sm:h-[205px] rounded-[12px] border border-line bg-surface overflow-hidden"
    >
      <canvas
        ref={canvasRef}
        data-testid="agent-graph-canvas"
        className="block w-full h-full"
      />
      <div className="pointer-events-none absolute bottom-2.5 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-ink-muted">
        <span>Fig. 01 · Agentic &amp; Research Topology</span>
        <span>Interactive</span>
      </div>
    </div>
  );
}
