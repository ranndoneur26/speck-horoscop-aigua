import React, { useEffect, useRef } from 'react';

interface Droplet {
    x: number;
    y: number;
    radius: number;
    vx: number;
    vy: number;
    alpha: number;
    layer: 'bokeh' | 'medium' | 'micro';
    phase: number;
    swaySpeed: number;
    swayAmp: number;
}

const WaterDropletsBackground: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        let width = 0;
        let height = 0;
        let droplets: Droplet[] = [];
        let animationFrameId = 0;
        let lastTime = performance.now();

        const createDroplet = (w: number, h: number, randomPos = true): Droplet => {
            const roll = Math.random();
            let layer: Droplet['layer'] = 'medium';
            let radius = 4 + Math.random() * 6;
            let alpha = 0.06 + Math.random() * 0.08;
            let speedScale = 1;

            if (roll < 0.25) {
                layer = 'bokeh';
                radius = 12 + Math.random() * 18;
                alpha = 0.025 + Math.random() * 0.035;
                speedScale = 0.55;
            } else if (roll > 0.65) {
                layer = 'micro';
                radius = 1.5 + Math.random() * 2.2;
                alpha = 0.08 + Math.random() * 0.1;
                speedScale = 1.25;
            }

            const x = Math.random() * w;
            const y = randomPos ? Math.random() * h : h + radius * 2;

            // Gentle radial dispersion outward from center blended with soft upward buoyancy
            const dx = x - w * 0.5;
            const dy = y - h * 0.5;
            const dist = Math.hypot(dx, dy) || 1;
            const radialSpeed = (4 + Math.random() * 8) * speedScale;

            return {
                x,
                y,
                radius,
                vx: (dx / dist) * radialSpeed * 0.55 + (Math.random() - 0.5) * 4,
                vy: (dy / dist) * radialSpeed * 0.3 - (8 + Math.random() * 12) * speedScale,
                alpha,
                layer,
                phase: Math.random() * Math.PI * 2,
                swaySpeed: 0.4 + Math.random() * 0.7,
                swayAmp: 4 + Math.random() * 8,
            };
        };

        const initDroplets = () => {
            const area = width * height;
            const targetCount = Math.min(72, Math.max(28, Math.floor(area / 22000)));
            droplets = Array.from({ length: targetCount }, () => createDroplet(width, height, true));
        };

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            canvas.style.width = `${width}px`;
            canvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            initDroplets();
        };

        const drawDroplet = (d: Droplet) => {
            if (d.layer === 'bokeh') {
                const grad = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.radius);
                grad.addColorStop(0, `rgba(186, 230, 253, ${d.alpha * 0.45})`);
                grad.addColorStop(0.7, `rgba(125, 211, 252, ${d.alpha * 0.75})`);
                grad.addColorStop(1, 'rgba(125, 211, 252, 0)');
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
                ctx.fill();
                return;
            }

            if (d.layer === 'micro') {
                const grad = ctx.createRadialGradient(
                    d.x - d.radius * 0.3,
                    d.y - d.radius * 0.3,
                    0,
                    d.x,
                    d.y,
                    d.radius
                );
                grad.addColorStop(0, `rgba(255, 255, 255, ${d.alpha * 1.4})`);
                grad.addColorStop(0.6, `rgba(186, 230, 253, ${d.alpha * 0.7})`);
                grad.addColorStop(1, 'rgba(125, 211, 252, 0)');
                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
                ctx.fill();
                return;
            }

            // Medium translucent glass droplet with soft rim and specular highlight
            const grad = ctx.createRadialGradient(
                d.x - d.radius * 0.25,
                d.y - d.radius * 0.25,
                d.radius * 0.1,
                d.x,
                d.y,
                d.radius
            );
            grad.addColorStop(0, `rgba(255, 255, 255, ${d.alpha * 0.25})`);
            grad.addColorStop(0.65, `rgba(186, 230, 253, ${d.alpha * 0.45})`);
            grad.addColorStop(0.92, `rgba(224, 242, 254, ${d.alpha * 1.15})`);
            grad.addColorStop(1, 'rgba(186, 230, 253, 0)');

            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
            ctx.fill();

            // Specular catchlight dot
            ctx.fillStyle = `rgba(255, 255, 255, ${d.alpha * 1.9})`;
            ctx.beginPath();
            ctx.arc(
                d.x - d.radius * 0.33,
                d.y - d.radius * 0.33,
                Math.max(0.8, d.radius * 0.22),
                0,
                Math.PI * 2
            );
            ctx.fill();
        };

        const renderFrame = (now: number) => {
            const dt = Math.min((now - lastTime) / 1000, 0.05);
            lastTime = now;
            const timeSec = now / 1000;

            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < droplets.length; i++) {
                const d = droplets[i];

                if (!prefersReducedMotion) {
                    const sway = Math.sin(timeSec * d.swaySpeed + d.phase) * d.swayAmp;
                    d.x += (d.vx + sway) * dt;
                    d.y += d.vy * dt;

                    const margin = d.radius * 2 + 12;
                    if (d.y < -margin || d.x < -margin || d.x > width + margin || d.y > height + margin) {
                        // Respawn smoothly at bottom or opposite side
                        const spawned = createDroplet(width, height, false);
                        if (d.x < -margin) spawned.x = width + spawned.radius;
                        else if (d.x > width + margin) spawned.x = -spawned.radius;
                        if (d.y >= -margin && d.y <= height + margin && (d.x < -margin || d.x > width + margin)) {
                            spawned.y = Math.random() * height;
                        }
                        droplets[i] = spawned;
                    }
                }

                drawDroplet(droplets[i]);
            }

            if (!prefersReducedMotion) {
                animationFrameId = window.requestAnimationFrame(renderFrame);
            }
        };

        resize();
        lastTime = performance.now();
        animationFrameId = window.requestAnimationFrame(renderFrame);

        const handleVisibilityChange = () => {
            if (prefersReducedMotion) return;
            if (document.hidden) {
                window.cancelAnimationFrame(animationFrameId);
            } else {
                lastTime = performance.now();
                animationFrameId = window.requestAnimationFrame(renderFrame);
            }
        };

        window.addEventListener('resize', resize);
        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            window.cancelAnimationFrame(animationFrameId);
            window.removeEventListener('resize', resize);
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 w-full h-full pointer-events-none z-0"
            aria-hidden="true"
        />
    );
};

export default WaterDropletsBackground;
