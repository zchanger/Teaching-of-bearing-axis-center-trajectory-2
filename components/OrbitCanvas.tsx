import React, { useRef, useEffect } from 'react';
import { OrbitParams } from '../types';

interface Props {
  params: OrbitParams;
}

const OrbitCanvas: React.FC<Props> = ({ params }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const requestRef = useRef<number>(0);
  const timeRef = useRef<number>(0);
  
  // Trail buffer to draw the path
  const trailRef = useRef<{x: number, y: number}[]>([]);
  const maxTrailLength = 300;

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const animate = () => {
      // 1. Setup Canvas Dimensions
      const width = container.clientWidth;
      const height = container.clientHeight; 
      const size = Math.min(width, height);
      
      // Handle High DPI displays
      const dpr = window.devicePixelRatio || 1;
      canvas.width = size * dpr;
      canvas.height = size * dpr;
      ctx.scale(dpr, dpr);
      
      // Center point
      const cx = size / 2;
      const cy = size / 2;
      const scaleFactor = size * 0.35; // Scale normalized 0-1 coordinates to canvas pixels

      // 2. Physics Calculation
      // Time increment
      timeRef.current += 0.02 * params.speed;
      const t = timeRef.current;

      // Forward Vector (CCW)
      // Using normalized amplitudes (assume input 0-100 mapped to 0.0-1.0)
      const Af = params.forwardAmp / 100;
      const xf = Af * Math.cos(t);
      const yf = Af * Math.sin(t); // Standard mathematical CCW

      // Backward Vector (CW)
      const Ab = params.backwardAmp / 100;
      const xb = Ab * Math.cos(-t); 
      const yb = Ab * Math.sin(-t); // Negative angle for CW

      // Resultant Position
      const xTotal = xf + xb;
      const yTotal = yf + yb;

      // 3. Update Trail
      trailRef.current.push({ x: xTotal, y: yTotal });
      if (trailRef.current.length > maxTrailLength) {
        trailRef.current.shift();
      }

      // 4. Drawing
      ctx.clearRect(0, 0, size, size);

      // Draw Rotor Rotation Direction (Reference)
      // Draw a large faint arrow outside the clearance circle
      drawArcArrow(ctx, cx, cy, scaleFactor * 1.35, true, '#94a3b8', '转子转向 (Rotor ω)');

      // Draw Grid/Clearance Circle
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 1;
      ctx.setLineDash([5, 5]); // Dashed for clearance
      ctx.beginPath();
      ctx.arc(cx, cy, scaleFactor * 1.2, 0, Math.PI * 2); // Reference clearance
      ctx.stroke();
      ctx.setLineDash([]);

      // Crosshairs
      ctx.strokeStyle = '#f1f5f9';
      ctx.beginPath();
      ctx.moveTo(cx - scaleFactor * 1.2, cy);
      ctx.lineTo(cx + scaleFactor * 1.2, cy);
      ctx.moveTo(cx, cy - scaleFactor * 1.2);
      ctx.lineTo(cx, cy + scaleFactor * 1.2);
      ctx.stroke();

      // Draw Ghost Circles if components enabled (Background)
      if (params.showComponents) {
          // Green Circle path (Forward Orbit Component)
          if (Af > 0.05) {
            ctx.strokeStyle = 'rgba(34, 197, 94, 0.3)'; 
            ctx.lineWidth = 1;
            ctx.setLineDash([5, 5]); 
            ctx.beginPath();
            ctx.arc(cx, cy, Af * scaleFactor, 0, Math.PI * 2);
            ctx.stroke();
            
            // Draw Direction Arrow on the Green Circle (CCW)
            drawArcArrow(ctx, cx, cy, Af * scaleFactor, true, '#22c55e');

            // Draw Moving Marker on Green Circle (Independent Motion)
            ctx.fillStyle = '#22c55e';
            ctx.beginPath();
            ctx.arc(cx + xf * scaleFactor, cy - yf * scaleFactor, 5, 0, Math.PI * 2);
            ctx.fill();
            // Label
            ctx.fillStyle = '#166534';
            ctx.font = '10px Inter';
            ctx.fillText("正进动", cx + xf * scaleFactor + 8, cy - yf * scaleFactor);
          }

          // Red Circle path (Backward Orbit Component)
          if (Ab > 0.05) {
            ctx.strokeStyle = 'rgba(239, 68, 68, 0.3)'; 
            ctx.lineWidth = 1;
            ctx.setLineDash([5, 5]);
            ctx.beginPath();
            ctx.arc(cx, cy, Ab * scaleFactor, 0, Math.PI * 2);
            ctx.stroke();
            ctx.setLineDash([]); 

             // Draw Direction Arrow on the Red Circle (CW)
             drawArcArrow(ctx, cx, cy, Ab * scaleFactor, false, '#ef4444');

             // Draw Moving Marker on Red Circle (Independent Motion)
             ctx.fillStyle = '#ef4444';
             ctx.beginPath();
             ctx.arc(cx + xb * scaleFactor, cy - yb * scaleFactor, 5, 0, Math.PI * 2);
             ctx.fill();
             // Label
             ctx.fillStyle = '#991b1b';
             ctx.font = '10px Inter';
             ctx.fillText("反进动", cx + xb * scaleFactor + 8, cy - yb * scaleFactor);
          }
      }

      // Draw Trail (The Orbit)
      if (trailRef.current.length > 1) {
        ctx.beginPath();
        ctx.strokeStyle = '#3b82f6'; // Blue-500
        ctx.lineWidth = 3;
        // Start from oldest point
        const start = trailRef.current[0];
        ctx.moveTo(cx + start.x * scaleFactor, cy - start.y * scaleFactor); // Invert Y for screen coords
        
        for (let i = 1; i < trailRef.current.length; i++) {
          const p = trailRef.current[i];
          ctx.lineTo(cx + p.x * scaleFactor, cy - p.y * scaleFactor);
        }
        ctx.stroke();
      }

      if (params.showVectors) {
        // 1. Draw Forward Vector (Green) - From Origin
        ctx.strokeStyle = '#22c55e'; // Green-500
        ctx.fillStyle = '#22c55e';
        ctx.lineWidth = 2;
        
        const fwdTipX = cx + xf * scaleFactor;
        const fwdTipY = cy - yf * scaleFactor;

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(fwdTipX, fwdTipY);
        ctx.stroke();
        drawArrowhead(ctx, cx, cy, fwdTipX, fwdTipY);

        // 2. NEW: Draw Independent Backward Vector (Red) - From Origin
        // This connects the shaft center to the backward precession direction
        const bwdOriginTipX = cx + xb * scaleFactor;
        const bwdOriginTipY = cy - yb * scaleFactor;
        
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.5)'; // Transparent Red
        ctx.fillStyle = 'rgba(239, 68, 68, 0.5)';
        ctx.setLineDash([4, 4]); // Dashed
        
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(bwdOriginTipX, bwdOriginTipY);
        ctx.stroke();
        
        drawArrowhead(ctx, cx, cy, bwdOriginTipX, bwdOriginTipY);
        ctx.setLineDash([]); // Reset dash

        // 3. Draw Added Backward Vector (Red) - From Tip of Forward to Result
        // This shows the vector addition (parallelogram/triangle rule)
        ctx.strokeStyle = '#ef4444'; // Red-500
        ctx.fillStyle = '#ef4444';
        
        const finalTipX = cx + xTotal * scaleFactor;
        const finalTipY = cy - yTotal * scaleFactor;

        ctx.beginPath();
        ctx.moveTo(fwdTipX, fwdTipY);
        ctx.lineTo(finalTipX, finalTipY);
        ctx.stroke();
        drawArrowhead(ctx, fwdTipX, fwdTipY, finalTipX, finalTipY);
      }

      // Draw The Shaft Center (Resultant)
      ctx.fillStyle = '#1e293b'; // Slate-800
      ctx.beginPath();
      const finalX = cx + xTotal * scaleFactor;
      const finalY = cy - yTotal * scaleFactor;
      ctx.arc(finalX, finalY, 6, 0, Math.PI * 2);
      ctx.fill();

      // Draw Static Center Point (Origin)
      ctx.fillStyle = '#64748b';
      ctx.beginPath();
      ctx.arc(cx, cy, 3, 0, Math.PI * 2);
      ctx.fill();

      requestRef.current = requestAnimationFrame(animate);
    };

    requestRef.current = requestAnimationFrame(animate);

    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, [params]);

  const drawArrowhead = (ctx: CanvasRenderingContext2D, fromX: number, fromY: number, toX: number, toY: number) => {
    const headLength = 10; 
    const dx = toX - fromX;
    const dy = toY - fromY;
    const length = Math.sqrt(dx*dx + dy*dy);
    const angle = Math.atan2(dy, dx);
    
    // Don't draw if length is too small
    if (length < 5) return;

    ctx.beginPath();
    ctx.moveTo(toX, toY);
    ctx.lineTo(toX - headLength * Math.cos(angle - Math.PI / 6), toY - headLength * Math.sin(angle - Math.PI / 6));
    ctx.lineTo(toX - headLength * Math.cos(angle + Math.PI / 6), toY - headLength * Math.sin(angle + Math.PI / 6));
    ctx.lineTo(toX, toY);
    ctx.fill();
  };

  const drawArcArrow = (
    ctx: CanvasRenderingContext2D, 
    cx: number, 
    cy: number, 
    radius: number, 
    isCCW: boolean, 
    color: string,
    label?: string
  ) => {
      const startAngle = -Math.PI / 4;
      const span = Math.PI / 6; 
      const endAngle = isCCW ? startAngle - span : startAngle + span; 
      
      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.arc(cx, cy, radius, startAngle, endAngle, isCCW);
      ctx.stroke();

      const tipX = cx + radius * Math.cos(endAngle);
      const tipY = cy + radius * Math.sin(endAngle);
      
      const tangent = endAngle + (isCCW ? -Math.PI / 2 : Math.PI / 2);
      const headLen = 8;

      ctx.beginPath();
      ctx.fillStyle = color;
      ctx.moveTo(tipX, tipY);
      ctx.lineTo(tipX - headLen * Math.cos(tangent - Math.PI/6), tipY - headLen * Math.sin(tangent - Math.PI/6));
      ctx.lineTo(tipX - headLen * Math.cos(tangent + Math.PI/6), tipY - headLen * Math.sin(tangent + Math.PI/6));
      ctx.fill();

      if (label) {
        ctx.fillStyle = color;
        ctx.font = '10px Inter';
        ctx.fillText(label, tipX + 10, tipY);
      }
  };

  return (
    <div ref={containerRef} className="w-full h-full min-h-[300px] relative bg-white rounded-xl border border-slate-200 shadow-inner overflow-hidden">
      <canvas ref={canvasRef} className="w-full h-full block" />
      
      {/* Overlay Legend */}
      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur p-3 rounded-lg border border-slate-100 shadow-sm text-xs space-y-2 pointer-events-none">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
          <span className="font-medium text-slate-700">合成轨迹 (Resultant)</span>
        </div>
        {params.showComponents && (
          <>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="font-medium text-slate-700">正进动 (Forward CCW)</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <span className="font-medium text-slate-700">反进动 (Backward CW)</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default OrbitCanvas;