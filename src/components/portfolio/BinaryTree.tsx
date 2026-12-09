'use client';

// The original growing binary-tree animation, carried over unchanged.

import React, { useEffect, useRef } from 'react';

interface Branch {
  x1: number; y1: number;
  x2: number; y2: number;
  depth: number;
  progress: number;
  started: boolean;
  children: Branch[];
}

function buildTree(
  x: number, y: number,
  angleDeg: number, len: number,
  depth: number, maxDepth: number
): Branch {
  const rad = (angleDeg * Math.PI) / 180;
  const x2 = x + Math.sin(rad) * len;
  const y2 = y - Math.cos(rad) * len;
  const branch: Branch = { x1: x, y1: y, x2, y2, depth, progress: 0, started: false, children: [] };
  if (depth < maxDepth) {
    const childLen = len * 0.7;
    const spread = 16 + depth * 1.0;
    branch.children = [
      buildTree(x2, y2, angleDeg - spread, childLen, depth + 1, maxDepth),
      buildTree(x2, y2, angleDeg + spread, childLen, depth + 1, maxDepth),
    ];
  }
  return branch;
}

function resetBranches(b: Branch, isRoot = true) {
  b.progress = 0;
  b.started = isRoot;
  b.children.forEach(c => resetBranches(c, false));
}

const BinaryTree: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const treeRef = useRef<Branch | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const init = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
      const w = canvas.width;
      const h = canvas.height;
      // No cap — trunk scales with screen so branches fill the full hero
      const trunkLen = h * 0.26;
      const maxDepth = w < 768 ? 9 : 11;
      const tree = buildTree(w / 2, h, 0, trunkLen, 0, maxDepth);
      tree.started = true;
      treeRef.current = tree;
    };

    init();
    let allDone = false;

    const updateBranch = (b: Branch): boolean => {
      if (!b.started) return true;
      // Slower base rate so growth is clearly visible
      const rate = 0.014 * (0.7 + b.depth * 0.07);
      if (b.progress < 1) b.progress = Math.min(1, b.progress + rate);
      if (b.progress >= 0.6) b.children.forEach(c => { c.started = true; });
      let done = b.progress >= 1;
      b.children.forEach(c => { if (!updateBranch(c)) done = false; });
      return done;
    };

    const drawBranch = (b: Branch) => {
      if (!b.started || b.progress <= 0) return;
      const p = Math.min(b.progress, 1);
      const ex = b.x1 + (b.x2 - b.x1) * p;
      const ey = b.y1 + (b.y2 - b.y1) * p;

      const alpha = Math.max(0.15, 0.9 - (b.depth / 11) * 0.62);
      const width = Math.max(0.5, 4.5 - b.depth * 0.35);

      // Glow on lower depth branches
      if (b.depth < 5) {
        ctx.shadowBlur = Math.max(0, 10 - b.depth * 2);
        ctx.shadowColor = 'rgba(74, 222, 128, 0.45)';
      } else {
        ctx.shadowBlur = 0;
      }

      ctx.beginPath();
      ctx.moveTo(b.x1, b.y1);
      ctx.lineTo(ex, ey);
      ctx.strokeStyle = `rgba(74, 222, 128, ${alpha})`;
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.stroke();

      // Glowing growing tip on actively-growing branches
      if (p < 1) {
        const tipR = Math.max(1.2, 3 - b.depth * 0.2);
        ctx.shadowBlur = 12;
        ctx.shadowColor = 'rgba(134, 239, 172, 0.9)';
        ctx.beginPath();
        ctx.arc(ex, ey, tipR, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(134, 239, 172, 0.95)';
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      b.children.forEach(drawBranch);
    };

    const scheduleRestart = () => {
      timerRef.current = setTimeout(() => {
        if (!treeRef.current) return;
        resetBranches(treeRef.current);
        allDone = false;
        rafRef.current = requestAnimationFrame(render);
      }, 1800);
    };

    const render = () => {
      if (!treeRef.current) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!allDone) allDone = updateBranch(treeRef.current);
      drawBranch(treeRef.current);
      ctx.shadowBlur = 0;
      if (!allDone) {
        rafRef.current = requestAnimationFrame(render);
      } else {
        scheduleRestart();
      }
    };

    rafRef.current = requestAnimationFrame(render);

    const onResize = () => {
      cancelAnimationFrame(rafRef.current);
      if (timerRef.current) clearTimeout(timerRef.current);
      allDone = false;
      init();
      rafRef.current = requestAnimationFrame(render);
    };

    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(rafRef.current);
      if (timerRef.current) clearTimeout(timerRef.current);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} />;
};

export default BinaryTree;
