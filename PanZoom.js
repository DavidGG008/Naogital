/**
 * PanZoom.js
 * A lightweight pan and zoom library that works with ES modules.
 */
export default function PanZoom(target, {
    minZoom = 0.1,
    maxZoom = 5,
    zoomSpeed = 0.1,
    bounds = false,
    boundsPadding = 0.05
} = {}) {
    let scale = 1;
    let pan = { x: 0, y: 0 };
    let isPanning = false;
    let startPoint = { x: 0, y: 0 };

    target.style.transformOrigin = '0 0';

    const setTransform = () => {
        target.style.transform = `translate(${pan.x}px, ${pan.y}px) scale(${scale})`;
    };

    const handleMouseDown = (e) => {
        // Pan on middle mouse button or Alt + left-click
        if (e.button !== 1 && !(e.altKey && e.button === 0)) return;
        e.preventDefault();
        isPanning = true;
        startPoint = { x: e.clientX - pan.x, y: e.clientY - pan.y };
        target.style.cursor = 'grabbing';
    };

    const handleMouseUp = () => {
        isPanning = false;
        target.style.cursor = 'grab';
    };

    const handleMouseMove = (e) => {
        if (!isPanning) return;
        pan.x = e.clientX - startPoint.x;
        pan.y = e.clientY - startPoint.y;
        setTransform();
    };

    const handleWheel = (e) => {
        e.preventDefault();
        const rect = target.parentElement.getBoundingClientRect();
        
        // Calculate mouse position relative to the container
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        // Calculate the new scale
        const delta = e.deltaY > 0 ? -zoomSpeed : zoomSpeed;
        const newScale = Math.max(minZoom, Math.min(maxZoom, scale + delta));

        // Calculate the new pan to zoom towards the mouse pointer
        const scaleChange = newScale / scale;
        pan.x = mouseX - (mouseX - pan.x) * scaleChange;
        pan.y = mouseY - (mouseY - pan.y) * scaleChange;
        
        scale = newScale;

        setTransform();
    };

    // Attach event listeners
    const container = target.parentElement;
    container.addEventListener('mousedown', handleMouseDown);
    container.addEventListener('mouseup', handleMouseUp);
    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseUp); // Stop panning if mouse leaves
    container.addEventListener('wheel', handleWheel);

    // Initial state
    target.style.cursor = 'grab';
    setTransform();

    // Public API
    return {
        getTransform: () => ({
            scale: scale,
            x: pan.x,
            y: pan.y,
        }),
        zoomIn: () => {
            const newScale = Math.min(maxZoom, scale * 1.2);
            scale = newScale;
            setTransform();
        },
        zoomOut: () => {
            const newScale = Math.max(minZoom, scale * 0.8);
            scale = newScale;
            setTransform();
        },
        center: () => {
            scale = 1;
            pan = { x: 0, y: 0 };
            setTransform();
        },
        destroy: () => {
            container.removeEventListener('mousedown', handleMouseDown);
            container.removeEventListener('mouseup', handleMouseUp);
            container.removeEventListener('mousemove', handleMouseMove);
            container.removeEventListener('mouseleave', handleMouseUp);
            container.removeEventListener('wheel', handleWheel);
        }
    };
}