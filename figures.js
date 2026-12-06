const canvas = document.getElementById("spectral-art");
const context = canvas.getContext("2d");

if (context) {
  drawSpectrum(context, canvas.width, canvas.height);
}

// This illustration shows the idea of dispersing light into spectral channels.
function drawSpectrum(context, width, height) {
  context.fillStyle = "#edf4f1";
  context.fillRect(0, 0, width, height);

  context.fillStyle = "#2f6b6229";
  for (let x = 48; x < width; x += 48) {
    for (let y = 54; y < height; y += 48) {
      context.fillRect(x, y, 2, 2);
    }
  }

  const center = height / 2;
  const apertureX = 348;
  const origin = context.createLinearGradient(90, 0, apertureX, 0);
  origin.addColorStop(0, "#2f6b6229");
  origin.addColorStop(1, "#2f6b62");

  context.strokeStyle = origin;
  context.lineWidth = 3;
  for (const offset of [-13, 0, 13]) {
    context.beginPath();
    context.moveTo(90, center + offset);
    context.lineTo(apertureX, center + offset);
    context.stroke();
  }

  context.strokeStyle = "#2f6b62a6";
  context.fillStyle = "#d7e8e2";
  context.lineWidth = 2;
  context.fillRect(apertureX - 14, center - 98, 28, 196);
  context.strokeRect(apertureX - 14, center - 98, 28, 196);
  for (let offset = -84; offset <= 84; offset += 12) {
    context.beginPath();
    context.moveTo(apertureX - 14, center + offset);
    context.lineTo(apertureX + 14, center + offset);
    context.stroke();
  }

  const channels = ["#50678a", "#3e7895", "#3e8185", "#2f6b62", "#4c805e", "#6b8250", "#9c8147", "#ad7458"];
  context.lineWidth = 4;
  context.lineCap = "round";
  for (const [index, color] of channels.entries()) {
    const spread = index - (channels.length - 1) / 2;
    const outputY = center + spread * 56;
    const outputX = width - 98;

    context.strokeStyle = color;
    context.fillStyle = color;
    context.beginPath();
    context.moveTo(apertureX + 14, center + spread * 4);
    context.bezierCurveTo(520, center + spread * 14, 670, outputY, outputX, outputY);
    context.stroke();
    context.beginPath();
    context.arc(outputX, outputY, 5, 0, Math.PI * 2);
    context.fill();
  }
}
