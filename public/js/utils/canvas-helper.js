/**
 * Utilitário de Canvas de Desenho compatível com Android, iOS e Desktop.
 * Usa Pointer Events + touch-action: none e suporte a High-DPI (Retina).
 */
window.AppUtils = window.AppUtils || {};

window.AppUtils.createDrawingPad = function (canvas, options = {}) {
  if (!canvas) return null;

  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  let isDrawing = false;
  let hasDrawn = false;
  let color = options.color || '#1F1B18';
  let lineWidth = options.lineWidth || 4;
  let isEraser = false;
  let history = [];
  const maxHistory = 20;

  function setupSize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const previousImage = hasDrawn ? canvas.toDataURL('image/png') : null;

    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Fundo branco sólido para exportação limpa
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, rect.width, rect.height);

    if (previousImage) {
      const img = new Image();
      img.onload = () => {
        ctx.drawImage(img, 0, 0, rect.width, rect.height);
      };
      img.src = previousImage;
    }
  }

  function saveSnapshot() {
    try {
      history.push(canvas.toDataURL('image/png'));
      if (history.length > maxHistory) history.shift();
    } catch (e) {
      // ignora em caso de restrição
    }
  }

  function getPoint(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  }

  function startDraw(e) {
    e.preventDefault();
    if (canvas.setPointerCapture && e.pointerId !== undefined) {
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch (_) {}
    }
    saveSnapshot();
    isDrawing = true;
    const pt = getPoint(e);
    ctx.beginPath();
    ctx.moveTo(pt.x, pt.y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = isEraser ? '#FFFFFF' : color;
    ctx.lineWidth = isEraser ? lineWidth * 4 : lineWidth;

    // Permite desenhar um ponto com um único toque
    ctx.lineTo(pt.x + 0.1, pt.y + 0.1);
    ctx.stroke();

    hasDrawn = true;
    if (options.onChange) options.onChange(true);
  }

  function moveDraw(e) {
    if (!isDrawing) return;
    e.preventDefault();
    const pt = getPoint(e);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();
  }

  function endDraw(e) {
    if (!isDrawing) return;
    isDrawing = false;
    ctx.closePath();
    if (canvas.releasePointerCapture && e && e.pointerId !== undefined) {
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch (_) {}
    }
  }

  setupSize();

  canvas.addEventListener('pointerdown', startDraw, { passive: false });
  canvas.addEventListener('pointermove', moveDraw, { passive: false });
  canvas.addEventListener('pointerup', endDraw);
  canvas.addEventListener('pointercancel', endDraw);

  // Redimensionamento suave caso gire o celular
  const resizeHandler = () => setupSize();
  window.addEventListener('resize', resizeHandler);

  return {
    setColor(newColor) {
      color = newColor;
      isEraser = false;
    },
    setLineWidth(w) {
      lineWidth = w;
    },
    setEraser(active) {
      isEraser = active;
    },
    undo() {
      if (history.length === 0) return;
      const last = history.pop();
      const rect = canvas.getBoundingClientRect();
      const img = new Image();
      img.onload = () => {
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, rect.width, rect.height);
        ctx.drawImage(img, 0, 0, rect.width, rect.height);
      };
      img.src = last;
    },
    clear() {
      const rect = canvas.getBoundingClientRect();
      history = [];
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, rect.width, rect.height);
      hasDrawn = false;
      if (options.onChange) options.onChange(false);
    },
    hasContent() {
      return hasDrawn;
    },
    toDataURL() {
      return canvas.toDataURL('image/jpeg', 0.8);
    },
    resize() {
      setupSize();
    },
    destroy() {
      canvas.removeEventListener('pointerdown', startDraw);
      canvas.removeEventListener('pointermove', moveDraw);
      canvas.removeEventListener('pointerup', endDraw);
      canvas.removeEventListener('pointercancel', endDraw);
      window.removeEventListener('resize', resizeHandler);
    }
  };
};
