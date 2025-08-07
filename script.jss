const flame = document.getElementById('flame');
const message = document.getElementById('message');
const confettiCanvas = document.getElementById('confetti');

navigator.mediaDevices.getUserMedia({ audio: true })
  .then(stream => {
    const audioContext = new AudioContext();
    const mic = audioContext.createMediaStreamSource(stream);
    const analyser = audioContext.createAnalyser();
    mic.connect(analyser);
    analyser.fftSize = 256;
    const dataArray = new Uint8Array(analyser.frequencyBinCount);

    function detectBlow() {
      analyser.getByteFrequencyData(dataArray);
      const volume = dataArray.reduce((a, b) => a + b) / dataArray.length;
      if (volume > 30) {
        flame.style.display = 'none';
        message.classList.remove('hidden');
        confettiCanvas.classList.remove('hidden');
        launchConfetti();
      } else {
        requestAnimationFrame(detectBlow);
      }
    }

    detectBlow();
  });

function launchConfetti() {
  const ctx = confettiCanvas.getContext('2d');
  const pieces = Array.from({ length: 100 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 6 + 4,
    color: `hsl(${Math.random() * 360}, 100%, 50%)`,
    dx: Math.random() * 2 - 1,
    dy: Math.random() * -3 - 2
  }));

  function draw() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    pieces.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
      p.x += p.dx;
      p.y += p.dy;
      p.dy += 0.1;
    });
    requestAnimationFrame(draw);
  }

  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
  draw();
}