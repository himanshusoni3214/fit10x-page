import React, { useEffect, useRef, useState } from 'react';

interface Node {
  id: string;
  label: string;
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  size: number;
  vx: number;
  vy: number;
  iconName: string;
}

export default function NetworkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const nodesRef = useRef<Node[]>([]);
  const animationFrameRef = useRef<number | null>(null);

  // Initialize nodes
  useEffect(() => {
    const nodes: Node[] = [
      { id: 'brain', label: 'AI Operating Brain', x: 0.5, y: 0.5, baseX: 0.5, baseY: 0.5, size: 28, vx: 0, vy: 0, iconName: 'Brain' },
      { id: 'restaurants', label: 'Restaurants', x: 0.25, y: 0.25, baseX: 0.25, baseY: 0.25, size: 14, vx: 0.0005, vy: -0.0003, iconName: 'Utensils' },
      { id: 'grocery', label: 'Grocery Stores', x: 0.75, y: 0.25, baseX: 0.75, baseY: 0.25, size: 14, vx: -0.0004, vy: 0.0005, iconName: 'ShoppingBag' },
      { id: 'kitchens', label: 'Home Kitchens', x: 0.15, y: 0.6, baseX: 0.15, baseY: 0.6, size: 14, vx: 0.0006, vy: 0.0002, iconName: 'Home' },
      { id: 'wearables', label: 'Wearable Sensors', x: 0.35, y: 0.8, baseX: 0.35, baseY: 0.8, size: 14, vx: -0.0003, vy: -0.0004, iconName: 'Activity' },
      { id: 'hospitals', label: 'Hospitals & Doctors', x: 0.85, y: 0.6, baseX: 0.85, baseY: 0.6, size: 14, vx: -0.0005, vy: -0.0003, iconName: 'Stethoscope' },
      { id: 'fitness', label: 'Fitness Hubs', x: 0.65, y: 0.8, baseX: 0.65, baseY: 0.8, size: 14, vx: 0.0004, vy: 0.0006, iconName: 'Dumbbell' },
      { id: 'corporate', label: 'Corporate Offices', x: 0.8, y: 0.4, baseX: 0.8, baseY: 0.4, size: 14, vx: 0.0003, vy: -0.0005, iconName: 'Briefcase' },
      { id: 'nutritionists', label: 'Dietitians & Nutritionists', x: 0.2, y: 0.4, baseX: 0.2, baseY: 0.4, size: 14, vx: -0.0004, vy: 0.0004, iconName: 'Users' },
      { id: 'users', label: 'Individual Users', x: 0.5, y: 0.15, baseX: 0.5, baseY: 0.15, size: 14, vx: 0.0005, vy: 0.0003, iconName: 'User' },
    ];
    nodesRef.current = nodes;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;

    const handleResize = () => {
      if (containerRef.current && canvas) {
        width = containerRef.current.clientWidth;
        height = containerRef.current.clientHeight;
        canvas.width = width;
        canvas.height = height;
      }
    };

    handleResize();
    const resizeObserver = new ResizeObserver(handleResize);
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    let pulseTime = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      pulseTime += 0.015;

      const isDarkMode = document.documentElement.classList.contains('dark');
      
      // Theme specific colors
      const themeConfig = {
        bg: isDarkMode ? 'transparent' : 'transparent',
        nodeCore: isDarkMode ? '#10b981' : '#059669', // Emerald green representing health/nutrition
        nodeOther: isDarkMode ? '#38bdf8' : '#0284c7', // Sky blue representing SaaS / connectivity
        connectionColor: isDarkMode ? 'rgba(56, 189, 248, 0.12)' : 'rgba(2, 132, 199, 0.1)',
        connectionPulse: isDarkMode ? 'rgba(16, 185, 129, 0.4)' : 'rgba(5, 150, 105, 0.3)',
        textColor: isDarkMode ? 'rgba(243, 244, 246, 0.85)' : 'rgba(17, 24, 39, 0.85)',
        textBg: isDarkMode ? 'rgba(17, 24, 39, 0.8)' : 'rgba(255, 255, 255, 0.9)',
        textBorder: isDarkMode ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.05)',
      };

      const nodes = nodesRef.current;
      const brainNode = nodes.find(n => n.id === 'brain');

      // Update positions with gentle floating
      nodes.forEach(node => {
        if (node.id === 'brain') return; // Core stays centered

        // Drift around base coordinates
        node.x += node.vx;
        node.y += node.vy;

        // Boundary check (keep near base coordinates)
        const maxDrift = 0.05;
        const dx = node.x - node.baseX;
        const dy = node.y - node.baseY;

        if (Math.abs(dx) > maxDrift) {
          node.vx *= -1;
        }
        if (Math.abs(dy) > maxDrift) {
          node.vy *= -1;
        }
      });

      // Draw connections first
      if (brainNode) {
        const brainX = brainNode.x * width;
        const brainY = brainNode.y * height;

        nodes.forEach(node => {
          if (node.id === 'brain') return;

          const nodeX = node.x * width;
          const nodeY = node.y * height;

          const isHoveredConnection = hoveredNode === node.id || hoveredNode === 'brain';

          // Drawing standard connection lines
          ctx.beginPath();
          ctx.moveTo(brainX, brainY);
          ctx.lineTo(nodeX, nodeY);
          ctx.strokeStyle = isHoveredConnection 
            ? (isDarkMode ? 'rgba(16, 185, 129, 0.3)' : 'rgba(5, 150, 105, 0.25)')
            : themeConfig.connectionColor;
          ctx.lineWidth = isHoveredConnection ? 2.5 : 1.2;
          ctx.stroke();

          // Draw floating animated data pulses
          const distance = Math.hypot(nodeX - brainX, nodeY - brainY);
          const speed = 0.5; // pulses travel speed
          const pulseOffset = (pulseTime * speed) % 1;
          
          // Draw multiple pulses per line
          for (let i = 0; i < 3; i++) {
            const progress = (pulseOffset + i / 3) % 1;
            // Linear interpolation
            const pulseX = brainX + (nodeX - brainX) * progress;
            const pulseY = brainY + (nodeY - brainY) * progress;

            ctx.beginPath();
            ctx.arc(pulseX, pulseY, isHoveredConnection ? 3.5 : 2, 0, Math.PI * 2);
            ctx.fillStyle = themeConfig.connectionPulse;
            ctx.shadowBlur = isDarkMode ? 6 : 0;
            ctx.shadowColor = themeConfig.connectionPulse;
            ctx.fill();
            ctx.shadowBlur = 0; // Reset
          }
        });
      }

      // Draw glowing background for central AI Brain
      if (brainNode) {
        const bx = brainNode.x * width;
        const by = brainNode.y * height;
        const pulseRadius = brainNode.size * (1 + 0.15 * Math.sin(pulseTime * 2.5));

        const gradient = ctx.createRadialGradient(bx, by, 5, bx, by, pulseRadius * 2);
        gradient.addColorStop(0, isDarkMode ? 'rgba(16, 185, 129, 0.25)' : 'rgba(5, 150, 105, 0.15)');
        gradient.addColorStop(0.5, isDarkMode ? 'rgba(16, 185, 129, 0.05)' : 'rgba(5, 150, 105, 0.03)');
        gradient.addColorStop(1, 'rgba(0,0,0,0)');

        ctx.beginPath();
        ctx.arc(bx, by, pulseRadius * 2, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
      }

      // Draw node bodies and labels
      nodes.forEach(node => {
        const nx = node.x * width;
        const ny = node.y * height;
        const isCore = node.id === 'brain';
        const isHovered = hoveredNode === node.id;

        // Base circle
        ctx.beginPath();
        const sizeMultiplier = isHovered ? 1.25 : 1.0;
        ctx.arc(nx, ny, node.size * sizeMultiplier, 0, Math.PI * 2);

        if (isCore) {
          ctx.fillStyle = isDarkMode ? '#10b981' : '#059669';
          ctx.shadowBlur = isDarkMode ? 20 : 10;
          ctx.shadowColor = isDarkMode ? 'rgba(16, 185, 129, 0.6)' : 'rgba(5, 150, 105, 0.4)';
        } else {
          ctx.fillStyle = isHovered 
            ? (isDarkMode ? '#0ea5e9' : '#0284c7')
            : (isDarkMode ? 'rgba(30, 41, 59, 0.9)' : 'rgba(255, 255, 255, 0.9)');
          ctx.strokeStyle = isDarkMode ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.1)';
          ctx.lineWidth = isHovered ? 2.5 : 1.5;
        }

        ctx.fill();
        if (!isCore) {
          ctx.stroke();
        }
        ctx.shadowBlur = 0; // Reset

        // Custom icon representations (drawn clean & vector inside canvas)
        ctx.fillStyle = isCore 
          ? '#ffffff' 
          : (isHovered ? '#ffffff' : (isDarkMode ? '#38bdf8' : '#0284c7'));
        ctx.beginPath();
        if (isCore) {
          // Draw small neat cross-hairs or central core star
          ctx.arc(nx, ny, 6, 0, Math.PI * 2);
          ctx.fill();
        } else {
          // Draw micro inner dot
          ctx.arc(nx, ny, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Draw nice text card overlaying nodes for readability
        const showLabel = isCore || isHovered || hoveredNode === null;
        if (showLabel) {
          ctx.font = isCore ? "600 12px 'Space Grotesk', sans-serif" : "500 11px 'Inter', sans-serif";
          const textMetrics = ctx.measureText(node.label);
          const textWidth = textMetrics.width;
          const paddingX = 10;
          const paddingY = 5;
          const labelY = ny + node.size + (isHovered ? 15 : 12);

          // Draw glass card background for labels
          ctx.beginPath();
          ctx.roundRect(
            nx - textWidth / 2 - paddingX, 
            labelY - 11, 
            textWidth + paddingX * 2, 
            22, 
            6
          );
          ctx.fillStyle = themeConfig.textBg;
          ctx.strokeStyle = themeConfig.textBorder;
          ctx.lineWidth = 1;
          ctx.fill();
          ctx.stroke();

          // Draw Text
          ctx.fillStyle = themeConfig.textColor;
          ctx.textAlign = 'center';
          ctx.fillText(node.label, nx, labelY + 4);
        }
      });

      animationFrameRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
      resizeObserver.disconnect();
    };
  }, [hoveredNode]);

  // Track mouse interactions to activate hovered connections
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const width = rect.width;
    const height = rect.height;

    let foundNode: string | null = null;
    nodesRef.current.forEach(node => {
      const nx = node.x * width;
      const ny = node.y * height;
      const dist = Math.hypot(nx - x, ny - y);
      if (dist < node.size + 15) {
        foundNode = node.id;
      }
    });

    setHoveredNode(foundNode);
  };

  const handleMouseLeave = () => {
    setHoveredNode(null);
  };

  return (
    <div ref={containerRef} className="absolute inset-0 w-full h-full pointer-events-auto overflow-hidden">
      <canvas
        ref={canvasRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="w-full h-full cursor-crosshair block"
      />
    </div>
  );
}
