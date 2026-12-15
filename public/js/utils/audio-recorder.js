/**
 * Gravador de áudio de até 30 segundos compatível com iOS Safari e Android Chrome.
 * Detecta automaticamente o MIME type suportado pelo dispositivo.
 */
window.AppUtils = window.AppUtils || {};

window.AppUtils.createVoiceRecorder = function () {
  let mediaRecorder = null;
  let audioChunks = [];
  let stream = null;

  function getSupportedMimeType() {
    if (typeof MediaRecorder === 'undefined') return '';
    const candidates = [
      'audio/mp4',
      'audio/webm;codecs=opus',
      'audio/webm',
      'audio/ogg;codecs=opus'
    ];
    for (const mime of candidates) {
      if (MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(mime)) {
        return mime;
      }
    }
    return '';
  }

  return {
    isSupported() {
      return !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && typeof MediaRecorder !== 'undefined');
    },

    async start() {
      if (!this.isSupported()) {
        throw new Error('Seu navegador não suporta gravação direta de áudio. Tente usar HTTPS ou escolha outro formato.');
      }

      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = getSupportedMimeType();
      audioChunks = [];

      mediaRecorder = mimeType
        ? new MediaRecorder(stream, { mimeType })
        : new MediaRecorder(stream);

      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunks.push(event.data);
        }
      };

      mediaRecorder.start();
      return mimeType || 'audio/webm';
    },

    stop() {
      return new Promise((resolve, reject) => {
        if (!mediaRecorder || mediaRecorder.state === 'inactive') {
          resolve(null);
          return;
        }

        mediaRecorder.onstop = () => {
          const mimeType = mediaRecorder.mimeType || 'audio/webm';
          const blob = new Blob(audioChunks, { type: mimeType });
          const objectUrl = URL.createObjectURL(blob);

          // Libera microfone imediatamente (importante no iOS)
          if (stream) {
            stream.getTracks().forEach((t) => t.stop());
            stream = null;
          }

          resolve({ blob, url: objectUrl, mimeType });
        };

        mediaRecorder.onerror = (err) => {
          if (stream) {
            stream.getTracks().forEach((t) => t.stop());
            stream = null;
          }
          reject(err);
        };

        mediaRecorder.stop();
      });
    },

    cancel() {
      if (mediaRecorder && mediaRecorder.state !== 'inactive') {
        mediaRecorder.stop();
      }
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
        stream = null;
      }
    }
  };
};

/**
 * Redimensiona imagem enviada (câmera/galeria) para economizar banda 4G/5G e localStorage.
 */
window.AppUtils.compressImageFile = function (file, maxDimension = 900) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDimension || height > maxDimension) {
          if (width > height) {
            height = Math.round((height * maxDimension) / width);
            width = maxDimension;
          } else {
            width = Math.round((width * maxDimension) / height);
            height = maxDimension;
          }
        }
        const offscreen = document.createElement('canvas');
        offscreen.width = width;
        offscreen.height = height;
        const ctx = offscreen.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(offscreen.toDataURL('image/jpeg', 0.78));
      };
      img.onerror = reject;
      img.src = ev.target.result;
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};
