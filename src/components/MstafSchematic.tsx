/**
 * Clean architectural SVG schematic of MSTAF-2D:
 * Hybrid CNN + Vision Transformer with Anatomical Attention Fusion.
 * Purely structural — no fabricated intermediate layer dimensions or fake numbers.
 */
export function MstafSchematic() {
  return (
    <figure className="rounded-[12px] border border-line bg-surface p-5 sm:p-7">
      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 860 280"
          role="img"
          aria-labelledby="mstaf-diagram-title mstaf-diagram-desc"
          className="w-full min-w-[600px] h-auto text-ink"
        >
          <title id="mstaf-diagram-title">
            MSTAF-2D Hybrid CNN and Vision Transformer Architecture Schematic
          </title>
          <desc id="mstaf-diagram-desc">
            A 2D brain MRI slice enters parallel CNN local spatial and Vision Transformer global context branches, which converge into an Anatomical Attention Fusion module before 3-class classification.
          </desc>

          <defs>
            <marker
              id="arrow-ink"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--ink-muted)" />
            </marker>
            <marker
              id="arrow-accent"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-primary)" />
            </marker>
          </defs>

          {/* Subtle pipeline guide frame */}
          <rect
            x="8"
            y="8"
            width="844"
            height="264"
            rx="8"
            fill="none"
            stroke="var(--border-hairline)"
            strokeDasharray="4 4"
          />

          {/* Stage 1: Input MRI Slice */}
          <g transform="translate(28, 92)">
            <rect
              width="142"
              height="96"
              rx="8"
              fill="var(--bg-paper)"
              stroke="var(--border-strong)"
              strokeWidth="1.25"
            />
            <ellipse
              cx="71"
              cy="34"
              rx="20"
              ry="14"
              fill="none"
              stroke="var(--accent-primary)"
              strokeWidth="1.25"
            />
            <path
              d="M 71 21 L 71 47 M 58 34 Q 65 29 71 34 Q 77 39 84 34"
              fill="none"
              stroke="var(--ink-muted)"
              strokeWidth="1"
            />
            <text
              x="71"
              y="66"
              textAnchor="middle"
              fill="var(--ink-primary)"
              fontSize="12.5"
              fontWeight="600"
              fontFamily="DM Sans, sans-serif"
            >
              2D Brain MRI Slice
            </text>
            <text
              x="71"
              y="82"
              textAnchor="middle"
              fill="var(--ink-muted)"
              fontSize="10.5"
              fontFamily="IBM Plex Mono, monospace"
            >
              Preprocessed input
            </text>
          </g>

          {/* Split arrows from Input to Dual Branches */}
          <path
            d="M 170 140 L 204 140 L 204 74 L 236 74"
            fill="none"
            stroke="var(--ink-muted)"
            strokeWidth="1.4"
            markerEnd="url(#arrow-ink)"
          />
          <path
            d="M 170 140 L 204 140 L 204 206 L 236 206"
            fill="none"
            stroke="var(--ink-muted)"
            strokeWidth="1.4"
            markerEnd="url(#arrow-ink)"
          />

          {/* Stage 2A: CNN Branch */}
          <g transform="translate(242, 34)">
            <rect
              width="210"
              height="80"
              rx="8"
              fill="var(--bg-paper)"
              stroke="var(--border-strong)"
              strokeWidth="1.25"
            />
            <text
              x="16"
              y="26"
              fill="var(--accent-primary)"
              fontSize="10.5"
              fontFamily="IBM Plex Mono, monospace"
            >
              Branch A · Local Spatial
            </text>
            <text
              x="16"
              y="47"
              fill="var(--ink-primary)"
              fontSize="13.5"
              fontWeight="600"
              fontFamily="DM Sans, sans-serif"
            >
              CNN Feature Encoder
            </text>
            <text
              x="16"
              y="65"
              fill="var(--ink-secondary)"
              fontSize="11"
              fontFamily="DM Sans, sans-serif"
            >
              Local features
            </text>
          </g>

          {/* Stage 2B: Vision Transformer Branch */}
          <g transform="translate(242, 166)">
            <rect
              width="210"
              height="80"
              rx="8"
              fill="var(--bg-paper)"
              stroke="var(--border-strong)"
              strokeWidth="1.25"
            />
            <text
              x="16"
              y="26"
              fill="var(--accent-primary)"
              fontSize="10.5"
              fontFamily="IBM Plex Mono, monospace"
            >
              Branch B · Global Context
            </text>
            <text
              x="16"
              y="47"
              fill="var(--ink-primary)"
              fontSize="13.5"
              fontWeight="600"
              fontFamily="DM Sans, sans-serif"
            >
              Vision Transformer
            </text>
            <text
              x="16"
              y="65"
              fill="var(--ink-secondary)"
              fontSize="11"
              fontFamily="DM Sans, sans-serif"
            >
              Long-range inter-region attention
            </text>
          </g>

          {/* Converge arrows into Anatomical Attention Fusion */}
          <path
            d="M 452 74 L 486 74 L 486 122 L 506 122"
            fill="none"
            stroke="var(--accent-primary)"
            strokeWidth="1.5"
            markerEnd="url(#arrow-accent)"
          />
          <path
            d="M 452 206 L 486 206 L 486 158 L 506 158"
            fill="none"
            stroke="var(--accent-primary)"
            strokeWidth="1.5"
            markerEnd="url(#arrow-accent)"
          />

          {/* Stage 3: Anatomical Attention Fusion */}
          <g transform="translate(512, 86)">
            <rect
              width="174"
              height="108"
              rx="8"
              fill="var(--accent-soft)"
              stroke="var(--accent-primary)"
              strokeWidth="1.5"
            />
            <text
              x="87"
              y="30"
              textAnchor="middle"
              fill="var(--accent-primary)"
              fontSize="10.5"
              fontFamily="IBM Plex Mono, monospace"
            >
              Cross-Branch Fusion
            </text>
            <text
              x="87"
              y="52"
              textAnchor="middle"
              fill="var(--ink-primary)"
              fontSize="13.5"
              fontWeight="600"
              fontFamily="DM Sans, sans-serif"
            >
              Anatomical
            </text>
            <text
              x="87"
              y="69"
              textAnchor="middle"
              fill="var(--ink-primary)"
              fontSize="13.5"
              fontWeight="600"
              fontFamily="DM Sans, sans-serif"
            >
              Attention Fusion
            </text>
            <text
              x="87"
              y="91"
              textAnchor="middle"
              fill="var(--ink-secondary)"
              fontSize="10.5"
              fontFamily="DM Sans, sans-serif"
            >
              Fused representation
            </text>
          </g>

          {/* Arrow from Fusion to Output Head */}
          <path
            d="M 686 140 L 716 140"
            fill="none"
            stroke="var(--ink-muted)"
            strokeWidth="1.4"
            markerEnd="url(#arrow-ink)"
          />

          {/* Stage 4: 3-Class Classification Output */}
          <g transform="translate(722, 98)">
            <rect
              width="112"
              height="84"
              rx="8"
              fill="var(--bg-paper)"
              stroke="var(--border-strong)"
              strokeWidth="1.25"
            />
            <text
              x="56"
              y="33"
              textAnchor="middle"
              fill="var(--ink-primary)"
              fontSize="13"
              fontWeight="600"
              fontFamily="DM Sans, sans-serif"
            >
              3-Class Head
            </text>
            <text
              x="56"
              y="52"
              textAnchor="middle"
              fill="var(--ink-secondary)"
              fontSize="10.5"
              fontFamily="DM Sans, sans-serif"
            >
              Early Alzheimer’s
            </text>
            <text
              x="56"
              y="67"
              textAnchor="middle"
              fill="var(--ink-muted)"
              fontSize="10"
              fontFamily="IBM Plex Mono, monospace"
            >
              Prediction
            </text>
          </g>
        </svg>
      </div>
      <figcaption className="mt-4 pt-3 border-t border-line flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-ink-muted">
        <span>
          <strong className="font-medium text-ink">Schematic 1.</strong> High-level MSTAF-2D dual-branch hybrid CNN + Vision Transformer architecture with Anatomical Attention Fusion.
        </span>
        <span className="font-mono shrink-0">ICDAM-2026 · Springer</span>
      </figcaption>
    </figure>
  );
}
