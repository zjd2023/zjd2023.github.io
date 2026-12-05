const canvas = document.getElementById("spectral-art");
const context = canvas.getContext("2d");

if (context) {
  drawSpectrum(context, canvas.width, canvas.height);
}

// This illustration shows the idea of dispersing light into spectral channels.
function drawSpectrum(context, width, height) {
  const background = context.createLinearGradient(0, 0, width, height);
  background.addColorStop(0, "#102623");
  background.addColorStop(1, "#1a3936");
  context.fillStyle = background;
  context.fillRect(0, 0, width, height);

  context.fillStyle = "#c2e2d128";
  for (let x = 48; x < width; x += 48) {
    for (let y = 54; y < height; y += 48) {
      context.fillRect(x, y, 2, 2);
    }
  }

  const center = height / 2;
  const apertureX = 348;
  const origin = context.createLinearGradient(90, 0, apertureX, 0);
  origin.addColorStop(0, "#c4eae900");
  origin.addColorStop(1, "#e6f7ec");

  context.strokeStyle = origin;
  context.lineWidth = 2;
  for (const offset of [-13, 0, 13]) {
    context.beginPath();
    context.moveTo(90, center + offset);
    context.lineTo(apertureX, center + offset);
    context.stroke();
  }

  context.strokeStyle = "#e1f2e279";
  context.fillStyle = "#accabe16";
  context.lineWidth = 1;
  context.fillRect(apertureX - 14, center - 98, 28, 196);
  context.strokeRect(apertureX - 14, center - 98, 28, 196);
  for (let offset = -84; offset <= 84; offset += 12) {
    context.beginPath();
    context.moveTo(apertureX - 14, center + offset);
    context.lineTo(apertureX + 14, center + offset);
    context.stroke();
  }

  const channels = ["#9aaaf0", "#86bbec", "#79cedb", "#79d3ad", "#a8d491", "#d8d28f", "#eab879", "#e48d72"];
  for (const [index, color] of channels.entries()) {
    const spread = index - (channels.length - 1) / 2;
    const outputY = center + spread * 56;
    const outputX = width - 98;

    context.strokeStyle = color;
    context.fillStyle = color;
    context.globalAlpha = .24;
    context.lineWidth = 15;
    context.beginPath();
    context.moveTo(apertureX + 14, center + spread * 4);
    context.bezierCurveTo(520, center + spread * 14, 670, outputY, outputX, outputY);
    context.stroke();

    context.globalAlpha = .95;
    context.lineWidth = 2.5;
    context.stroke();
    context.beginPath();
    context.arc(outputX, outputY, 4, 0, Math.PI * 2);
    context.fill();
  }
  context.globalAlpha = 1;
}
