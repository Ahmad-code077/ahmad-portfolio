'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { SystemDiagram as Diagram, SystemEdge, SystemNode } from '@/lib/types';
import { DEFAULT_ICON, DiagramIcon } from '@/components/ui/DiagramIcons';

const W = 720;
const CHANNEL = 26; // side margins that long upward edges run down
const PAD_TOP = 12;
const PAD_BOTTOM = 52; // room for the zoom controls
const LAYER_LABEL = 22;
const LAYER_PAD = 10;
const LAYER_GAP = 52;
const NODE_H = 78;
const NODE_GAP = 20;
const NODE_MAX_W = 180;
const MIN_READABLE_SCALE = 0.62;
const MAX_SCALE = 2.2;

interface Box {
    x: number;
    y: number;
    w: number;
    h: number;
    layer: number;
    node: SystemNode;
}

interface LaidOutEdge {
    edge: SystemEdge;
    index: number;
    d: string;
    label: { x: number; y: number };
    /** Between side-by-side boxes there is only room for the step number. */
    inline?: boolean;
}

function layout(diagram: Diagram) {
    const boxes = new Map<string, Box>();
    const layers: { label: string; y: number; h: number }[] = [];
    const inner = W - CHANNEL * 2 - LAYER_PAD * 2;
    let y = PAD_TOP;

    diagram.layers.forEach((layer, li) => {
        const n = layer.nodes.length;
        const w = Math.min(NODE_MAX_W, (inner - (n - 1) * NODE_GAP) / n);
        const rowW = n * w + (n - 1) * NODE_GAP;
        const x0 = CHANNEL + LAYER_PAD + (inner - rowW) / 2;
        const top = y + LAYER_LABEL + LAYER_PAD;
        layer.nodes.forEach((node, i) => {
            boxes.set(node.id, { x: x0 + i * (w + NODE_GAP), y: top, w, h: NODE_H, layer: li, node });
        });
        const h = LAYER_LABEL + LAYER_PAD * 2 + NODE_H;
        layers.push({ label: layer.label, y, h });
        y += h + LAYER_GAP;
    });

    const height = y - LAYER_GAP + PAD_BOTTOM;
    return { boxes, layers, height };
}

/** Spread edges that leave or enter the same side of a box so they don't stack on one point. */
function anchorOffsets(diagram: Diagram, boxes: Map<string, Box>) {
    const sides = new Map<string, { index: number; otherX: number }[]>();
    const push = (key: string, index: number, otherX: number) => {
        const list = sides.get(key) ?? [];
        list.push({ index, otherX });
        sides.set(key, list);
    };
    diagram.edges.forEach((edge, index) => {
        const a = boxes.get(edge.from);
        const b = boxes.get(edge.to);
        if (!a || !b || edge.route || a.layer === b.layer) return;
        const down = b.layer > a.layer;
        push(`${edge.from}:${down ? 'bottom' : 'top'}`, index, b.x + b.w / 2);
        push(`${edge.to}:${down ? 'top' : 'bottom'}`, index, a.x + a.w / 2);
    });
    const offsets = new Map<string, number>();
    sides.forEach((list, key) => {
        const box = boxes.get(key.split(':')[0])!;
        const step = Math.min(18, (box.w - 24) / Math.max(1, list.length));
        list.sort((p, q) => p.otherX - q.otherX).forEach((item, i) => {
            offsets.set(`${key}:${item.index}`, (i - (list.length - 1) / 2) * step);
        });
    });
    return offsets;
}

function layoutEdges(diagram: Diagram, boxes: Map<string, Box>): LaidOutEdge[] {
    const offsets = anchorOffsets(diagram, boxes);
    const out: LaidOutEdge[] = [];

    diagram.edges.forEach((edge, index) => {
        const a = boxes.get(edge.from);
        const b = boxes.get(edge.to);
        if (!a || !b) return;

        if (edge.route) {
            const left = edge.route === 'left';
            const sx = left ? a.x : a.x + a.w;
            const tx = left ? b.x : b.x + b.w;
            const sy = a.y + a.h / 2 + 8;
            const ty = b.y + b.h / 2 + 8;
            const mx = left ? CHANNEL / 2 : W - CHANNEL / 2;
            const r = 10;
            const dirX = left ? -1 : 1;
            const dirY = ty < sy ? -1 : 1;
            const d = [
                `M ${sx} ${sy}`,
                `H ${mx - dirX * r}`,
                `Q ${mx} ${sy} ${mx} ${sy + dirY * r}`,
                `V ${ty - dirY * r}`,
                `Q ${mx} ${ty} ${mx - dirX * r} ${ty}`,
                `H ${tx}`,
            ].join(' ');
            // Prefer the empty run into the target, then the run out of the source, then the margin itself.
            const need = (edge.label?.length ?? 0) * 5.4 + 40;
            const endRun = Math.abs(mx - tx);
            const startRun = Math.abs(mx - sx);
            const label =
                endRun >= need
                    ? { x: (mx + tx) / 2, y: ty }
                    : startRun >= need
                      ? { x: (mx + sx) / 2, y: sy }
                      : { x: mx, y: (sy + ty) / 2 };
            out.push({ edge, index, d, label });
            return;
        }

        if (a.layer === b.layer) {
            const forward = b.x > a.x;
            if (forward) {
                const sx = a.x + a.w;
                const tx = b.x;
                const cy = a.y + a.h / 2;
                out.push({ edge, index, d: `M ${sx} ${cy} L ${tx} ${cy}`, label: { x: (sx + tx) / 2, y: cy }, inline: true });
            } else {
                const sx = a.x + a.w * 0.35;
                const tx = b.x + b.w * 0.65;
                const sy = a.y + a.h;
                const dip = 30;
                const d = `M ${sx} ${sy} C ${sx} ${sy + dip}, ${tx} ${sy + dip}, ${tx} ${sy}`;
                out.push({ edge, index, d, label: { x: (sx + tx) / 2, y: sy + dip * 0.75 } });
            }
            return;
        }

        const down = b.layer > a.layer;
        const so = offsets.get(`${edge.from}:${down ? 'bottom' : 'top'}:${index}`) ?? 0;
        const to = offsets.get(`${edge.to}:${down ? 'top' : 'bottom'}:${index}`) ?? 0;
        const sx = a.x + a.w / 2 + so;
        const tx = b.x + b.w / 2 + to;
        const sy = down ? a.y + a.h : a.y;
        const ty = down ? b.y : b.y + b.h;
        const dy = Math.max(26, Math.abs(ty - sy) / 2) * (down ? 1 : -1);
        const c1 = { x: sx, y: sy + dy };
        const c2 = { x: tx, y: ty - dy };
        const d = `M ${sx} ${sy} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${tx} ${ty}`;
        // Midpoint of the cubic, where the label sits.
        const label = {
            x: (sx + 3 * c1.x + 3 * c2.x + tx) / 8,
            y: (sy + 3 * c1.y + 3 * c2.y + ty) / 8,
        };
        out.push({ edge, index, d, label });
    });
    return out;
}

function NodeCard({ box, mine }: { box: Box; mine: boolean }) {
    const { x, y, w, h, node } = box;
    const external = node.kind === 'external';
    return (
        <g>
            <rect
                x={x}
                y={y}
                width={w}
                height={h}
                rx={10}
                fill={mine ? 'color-mix(in srgb, var(--color-ink) 7%, var(--color-paper))' : 'var(--color-paper)'}
                stroke={mine ? 'var(--color-ink)' : 'color-mix(in srgb, var(--color-ink) 28%, var(--color-paper))'}
                strokeWidth={mine ? 1.4 : 1}
                strokeDasharray={external ? '5 4' : undefined}
            />
            <DiagramIcon name={node.icon ?? DEFAULT_ICON[node.kind]} x={x + w / 2 - 8} y={y + 9} size={16} />
            <foreignObject x={x + 6} y={y + 28} width={w - 12} height={h - 30}>
                <div className="flex flex-col items-center text-center leading-tight">
                    <span className="line-clamp-2 text-[12px] text-ink">{node.label}</span>
                    {node.detail && (
                        <span className="mt-0.5 line-clamp-2 font-mono text-[9px] leading-snug text-soft">{node.detail}</span>
                    )}
                </div>
            </foreignObject>
        </g>
    );
}

export const SystemDiagram: React.FC<{ diagram: Diagram; title: string }> = ({ diagram, title }) => {
    const { boxes, layers, height } = useMemo(() => layout(diagram), [diagram]);
    const edges = useMemo(() => layoutEdges(diagram, boxes), [diagram, boxes]);

    const labels = useMemo(() => {
        const placed: { x: number; y: number; w: number }[] = [];
        const overlaps = (a: { x: number; y: number; w: number }) =>
            placed.some((b) => a.x < b.x + b.w + 4 && b.x < a.x + a.w + 4 && Math.abs(a.y - b.y) < 18);
        return edges.map(({ edge, index, label, inline }) => {
            const text = inline ? '' : (edge.label ?? '');
            if (!text && !edge.step) return null;
            const badge = edge.step ? 15 : 0;
            const w = text ? text.length * 5.4 + 10 + badge : 14;
            // Two edges between the same pair would put their labels on one spot.
            const reverse = edges.find((o) => o.edge.from === edge.to && o.edge.to === edge.from && !o.edge.route);
            const shift = reverse && !edge.route ? (reverse.index > index ? -1 : 1) * (w / 2 + 4) : 0;
            const box = { x: Math.max(4, Math.min(W - 4 - w, label.x - w / 2 + shift)), y: label.y, w };
            for (let i = 1; overlaps(box) && i < 6; i++) box.y = label.y + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * 18;
            placed.push(box);
            return { index, edge, text, badge, ...box };
        });
    }, [edges]);

    const [hoverNode, setHoverNode] = useState<string | null>(null);
    const [pinnedNode, setPinnedNode] = useState<string | null>(null);
    const [activeStep, setActiveStep] = useState<number | null>(null);
    const activeNode = hoverNode ?? pinnedNode;

    const highlight = useMemo(() => {
        if (activeStep !== null) {
            const hit = edges.filter((e) => e.edge.step === activeStep);
            return { edges: new Set(hit.map((e) => e.index)), nodes: new Set(hit.flatMap((e) => [e.edge.from, e.edge.to])) };
        }
        if (activeNode) {
            const hit = edges.filter((e) => e.edge.from === activeNode || e.edge.to === activeNode);
            return {
                edges: new Set(hit.map((e) => e.index)),
                nodes: new Set([activeNode, ...hit.flatMap((e) => [e.edge.from, e.edge.to])]),
            };
        }
        return null;
    }, [activeNode, activeStep, edges]);

    // Pan and zoom
    const viewportRef = useRef<HTMLDivElement>(null);
    const [fit, setFit] = useState<number | null>(null);
    const [viewportW, setViewportW] = useState(0);
    const [dragging, setDragging] = useState(false);
    const [view, setView] = useState({ scale: 1, x: 0, y: 0 });
    const drag = useRef<{ id: number; x: number; y: number; vx: number; vy: number; moved: boolean } | null>(null);

    const clamp = useCallback(
        (v: { scale: number; x: number; y: number }, base: number) => {
            const el = viewportRef.current;
            if (!el) return v;
            const cw = el.clientWidth;
            const ch = height * base;
            const contentW = W * v.scale;
            const contentH = height * v.scale;
            const minX = Math.min(0, cw - contentW);
            const minY = Math.min(0, ch - contentH);
            const x = contentW <= cw ? (cw - contentW) / 2 : Math.max(minX, Math.min(0, v.x));
            const y = Math.max(minY, Math.min(0, v.y));
            return { scale: v.scale, x, y };
        },
        [height],
    );

    useEffect(() => {
        const el = viewportRef.current;
        if (!el) return;
        const measure = () => {
            const base = Math.max(MIN_READABLE_SCALE, Math.min(1, el.clientWidth / W));
            setFit(base);
            setViewportW(el.clientWidth);
            setView((v) => clamp({ scale: base, x: v.x, y: 0 }, base));
        };
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        return () => ro.disconnect();
    }, [clamp]);

    const zoomTo = useCallback(
        (scale: number, cx?: number, cy?: number) => {
            const el = viewportRef.current;
            if (!el || fit === null) return;
            setView((v) => {
                const next = Math.max(fit, Math.min(MAX_SCALE, scale));
                const px = cx ?? el.clientWidth / 2;
                const py = cy ?? (height * fit) / 2;
                const k = next / v.scale;
                return clamp({ scale: next, x: px - (px - v.x) * k, y: py - (py - v.y) * k }, fit);
            });
        },
        [clamp, fit, height],
    );

    useEffect(() => {
        const el = viewportRef.current;
        if (!el) return;
        // Only zoom on ctrl/cmd + wheel (and trackpad pinch), so normal scrolling keeps scrolling the page.
        const onWheel = (e: WheelEvent) => {
            if (!(e.ctrlKey || e.metaKey)) return;
            e.preventDefault();
            const rect = el.getBoundingClientRect();
            setView((v) => {
                const target = v.scale * Math.exp(-e.deltaY * 0.004);
                if (fit === null) return v;
                const next = Math.max(fit, Math.min(MAX_SCALE, target));
                const px = e.clientX - rect.left;
                const py = e.clientY - rect.top;
                const k = next / v.scale;
                return clamp({ scale: next, x: px - (px - v.x) * k, y: py - (py - v.y) * k }, fit);
            });
        };
        el.addEventListener('wheel', onWheel, { passive: false });
        return () => el.removeEventListener('wheel', onWheel);
    }, [clamp, fit]);

    const pannable = fit !== null && (view.scale > fit + 0.001 || W * fit > viewportW + 1);
    const zoomed = fit !== null && view.scale > fit + 0.001;

    const onPointerDown = (e: React.PointerEvent) => {
        if (!pannable || e.button !== 0) return;
        drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY, vx: view.x, vy: view.y, moved: false };
    };
    const onPointerMove = (e: React.PointerEvent) => {
        const d = drag.current;
        if (!d || d.id !== e.pointerId || fit === null) return;
        const dx = e.clientX - d.x;
        const dy = e.clientY - d.y;
        if (!d.moved && Math.hypot(dx, dy) < 4) return;
        if (!d.moved) {
            d.moved = true;
            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
            setDragging(true);
        }
        setView((v) => clamp({ scale: v.scale, x: d.vx + dx, y: d.vy + dy }, fit));
    };
    const endDrag = (e: React.PointerEvent) => {
        const d = drag.current;
        if (!d || d.id !== e.pointerId) return;
        setDragging(false);
        // Let the click that follows a drag know it should not toggle a node.
        if (d.moved) setTimeout(() => (drag.current = null), 0);
        else drag.current = null;
    };

    const hasExternal = diagram.layers.some((l) => l.nodes.some((n) => n.kind === 'external'));
    const hasAsync = diagram.edges.some((e) => e.async);

    const dim = (on: boolean) => (highlight && !on ? 0.18 : 1);
    const base = fit ?? 1;

    return (
        <div>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-soft" aria-label="Legend">
                {hasExternal && (
                    <li className="flex items-center gap-1.5">
                        <span className="inline-block h-[14px] w-[24px] rounded-[4px] border border-dashed border-soft" aria-hidden="true" />
                        Third-party service
                    </li>
                )}
                {hasAsync && (
                    <li className="flex items-center gap-1.5">
                        <svg width="28" height="10" aria-hidden="true">
                            <line x1="1" y1="5" x2="27" y2="5" stroke="currentColor" strokeDasharray="4 3" />
                        </svg>
                        Async or background
                    </li>
                )}
                {diagram.showOwnership && (
                    <li className="flex items-center gap-1.5">
                        <span className="inline-block h-[14px] w-[24px] rounded-[4px] border-[1.4px] border-ink bg-ink/[0.07]" aria-hidden="true" />
                        My part
                    </li>
                )}
            </ul>

            <div
                ref={viewportRef}
                className="relative mt-4 select-none overflow-hidden rounded-xl border border-line bg-paper"
                style={{
                    height: fit === null ? undefined : height * base,
                    aspectRatio: fit === null ? `${W} / ${height}` : undefined,
                    touchAction: zoomed ? 'none' : pannable ? 'pan-y' : 'auto',
                    cursor: pannable ? (dragging ? 'grabbing' : 'grab') : 'default',
                }}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onClick={(e) => {
                    if (e.target === e.currentTarget) setPinnedNode(null);
                }}
                onKeyDown={(e) => {
                    if (e.key === 'Escape') {
                        setPinnedNode(null);
                        setHoverNode(null);
                    }
                }}
            >
                <svg
                    role="img"
                    aria-label={`Architecture of ${title}. The steps are listed below the diagram.`}
                    viewBox={`0 0 ${W} ${height}`}
                    width={fit === null ? '100%' : W}
                    height={fit === null ? '100%' : height}
                    className="absolute left-0 top-0 origin-top-left"
                    style={fit === null ? undefined : { transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})` }}
                >
                    <defs>
                        {['idle', 'active'].map((state) => (
                            <marker
                                key={state}
                                id={`arrow-${state}`}
                                viewBox="0 0 10 10"
                                refX="9"
                                refY="5"
                                markerWidth="7"
                                markerHeight="7"
                                orient="auto-start-reverse"
                            >
                                <path
                                    d="M 0 1 L 9 5 L 0 9 z"
                                    fill={state === 'active' ? 'var(--color-ink)' : 'color-mix(in srgb, var(--color-ink) 45%, var(--color-paper))'}
                                />
                            </marker>
                        ))}
                    </defs>

                    {layers.map((layer) => (
                        <g key={layer.label}>
                            <rect
                                x={CHANNEL}
                                y={layer.y}
                                width={W - CHANNEL * 2}
                                height={layer.h}
                                rx={14}
                                fill="color-mix(in srgb, var(--color-ink) 2.5%, var(--color-paper))"
                                stroke="var(--color-line)"
                            />
                        </g>
                    ))}

                    {edges.map(({ edge, index, d }) => {
                        const on = highlight?.edges.has(index) ?? false;
                        return (
                            <path
                                key={index}
                                d={d}
                                fill="none"
                                stroke={on ? 'var(--color-ink)' : 'color-mix(in srgb, var(--color-ink) 38%, var(--color-paper))'}
                                strokeWidth={on ? 1.6 : 1.1}
                                strokeDasharray={edge.async ? '5 4' : undefined}
                                markerEnd={`url(#arrow-${on ? 'active' : 'idle'})`}
                                opacity={dim(on)}
                                className="transition-opacity duration-150 motion-reduce:transition-none"
                            />
                        );
                    })}

                    {[...boxes.values()].map((box) => {
                        const on = highlight?.nodes.has(box.node.id) ?? false;
                        const mine = Boolean(diagram.showOwnership && box.node.mine);
                        const name = `${box.node.label}${box.node.detail ? `: ${box.node.detail}` : ''}${mine ? ' (my part)' : ''}`;
                        return (
                            <g
                                key={box.node.id}
                                tabIndex={0}
                                role="button"
                                aria-pressed={pinnedNode === box.node.id}
                                aria-label={`${name}. Highlight its connections.`}
                                opacity={dim(on)}
                                className="cursor-pointer outline-none transition-opacity duration-150 motion-reduce:transition-none [&:focus-visible>rect.focus]:opacity-100"
                                onMouseEnter={() => setHoverNode(box.node.id)}
                                onMouseLeave={() => setHoverNode(null)}
                                onFocus={() => setHoverNode(box.node.id)}
                                onBlur={() => setHoverNode(null)}
                                onClick={(e) => {
                                    e.stopPropagation();
                                    if (drag.current?.moved) return;
                                    setPinnedNode((id) => (id === box.node.id ? null : box.node.id));
                                }}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter' || e.key === ' ') {
                                        e.preventDefault();
                                        setPinnedNode((id) => (id === box.node.id ? null : box.node.id));
                                    }
                                }}
                            >
                                <rect
                                    className="focus opacity-0"
                                    x={box.x - 4}
                                    y={box.y - 4}
                                    width={box.w + 8}
                                    height={box.h + 8}
                                    rx={13}
                                    fill="none"
                                    stroke="var(--color-ink)"
                                    strokeWidth={1.5}
                                />
                                <NodeCard box={box} mine={mine} />
                            </g>
                        );
                    })}

                    {labels.map((l) => {
                        if (!l) return null;
                        const { edge, index, text, badge, x, y: cy, w: tw } = l;
                        const on = highlight?.edges.has(index) ?? false;
                        return (
                            <g key={`l${index}`} opacity={dim(on)} className="pointer-events-none transition-opacity duration-150 motion-reduce:transition-none">
                                <rect
                                    x={x}
                                    y={cy - 8}
                                    width={tw}
                                    height={16}
                                    rx={8}
                                    fill="var(--color-paper)"
                                    stroke={on ? 'var(--color-ink)' : 'var(--color-line)'}
                                />
                                {edge.step && (
                                    <>
                                        <circle cx={x + (text ? 8 : tw / 2)} cy={cy} r={6} fill={on ? 'var(--color-ink)' : 'var(--color-soft)'} />
                                        <text x={x + (text ? 8 : tw / 2)} y={cy + 3} textAnchor="middle" className="fill-paper text-[8.5px] font-medium">
                                            {edge.step}
                                        </text>
                                    </>
                                )}
                                {text && (
                                    <text x={x + badge + 5} y={cy + 3.5} className={on ? 'fill-ink text-[9.5px]' : 'fill-soft text-[9.5px]'}>
                                        {text}
                                    </text>
                                )}
                            </g>
                        );
                    })}

                    {layers.map((layer) => (
                        <g key={`t${layer.label}`} className="pointer-events-none">
                            <rect
                                x={CHANNEL + 8}
                                y={layer.y + 5}
                                width={layer.label.length * 5.9 + 12}
                                height={17}
                                rx={4}
                                fill="color-mix(in srgb, var(--color-ink) 2.5%, var(--color-paper))"
                            />
                            <text x={CHANNEL + 14} y={layer.y + 17} className="fill-soft text-[11px]">
                                {layer.label}
                            </text>
                        </g>
                    ))}
                </svg>

                <div className="absolute bottom-2 right-2 flex items-center gap-1 rounded-lg border border-line bg-paper/90 p-1 text-soft backdrop-blur">
                    {pannable && <span className="hidden px-1.5 text-[11px] sm:inline">Drag to pan</span>}
                    <button type="button" aria-label="Zoom in" onClick={() => zoomTo(view.scale * 1.25)} className="grid size-7 place-items-center rounded hover:bg-ink/5 hover:text-ink">
                        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M7 2v10M2 7h10" stroke="currentColor" strokeWidth="1.4" /></svg>
                    </button>
                    <button type="button" aria-label="Zoom out" onClick={() => zoomTo(view.scale / 1.25)} className="grid size-7 place-items-center rounded hover:bg-ink/5 hover:text-ink">
                        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h10" stroke="currentColor" strokeWidth="1.4" /></svg>
                    </button>
                    <button
                        type="button"
                        aria-label="Reset view"
                        onClick={() => fit !== null && setView(clamp({ scale: fit, x: 0, y: 0 }, fit))}
                        className="grid size-7 place-items-center rounded hover:bg-ink/5 hover:text-ink"
                    >
                        <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                            <path d="M2.5 5V2.5H5M9 2.5h2.5V5M11.5 9v2.5H9M5 11.5H2.5V9" fill="none" stroke="currentColor" strokeWidth="1.4" />
                        </svg>
                    </button>
                </div>
            </div>

            {pannable && !zoomed && (
                <p className="mt-2 text-xs text-soft sm:hidden">Drag sideways to see the rest of the diagram.</p>
            )}
            {diagram.caption && <p className="mt-3 text-sm text-soft">{diagram.caption}</p>}

            <h3 className="mt-10 text-[15px] text-soft">How it works</h3>
            <ol className="mt-4 space-y-2.5">
                {diagram.steps.map((step, i) => {
                    const n = i + 1;
                    const on = activeStep === n;
                    return (
                        <li
                            key={step}
                            tabIndex={0}
                            onMouseEnter={() => setActiveStep(n)}
                            onMouseLeave={() => setActiveStep(null)}
                            onFocus={() => setActiveStep(n)}
                            onBlur={() => setActiveStep(null)}
                            className="flex gap-3 rounded-md text-[16px] leading-relaxed outline-none focus-visible:ring-1 focus-visible:ring-ink"
                        >
                            <span
                                aria-hidden="true"
                                className={`mt-[5px] grid size-5 shrink-0 place-items-center rounded-full text-[11px] transition-colors ${on ? 'bg-ink text-paper' : 'bg-soft/80 text-paper'}`}
                            >
                                {n}
                            </span>
                            <span>{step}</span>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
};
