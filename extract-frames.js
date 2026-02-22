const ffmpegPath = require('ffmpeg-static');
const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const videos = [
  { input: '1 burger.mp4', output: 'public/images/burger' },
  { input: '2 pizza.mp4', output: 'public/images/pizza' },
  { input: '3 sandwitch.mp4', output: 'public/images/sandwich' },
];

const DESIRED_FRAMES = 120;

for (const video of videos) {
  const videoPath = path.resolve(__dirname, video.input);
  const outputDir = path.resolve(__dirname, video.output);

  if (!fs.existsSync(videoPath)) {
    console.error(`Video not found: ${videoPath}`);
    continue;
  }

  // Clear existing frames
  if (fs.existsSync(outputDir)) {
    const existing = fs.readdirSync(outputDir).filter(f => f.endsWith('.webp'));
    existing.forEach(f => fs.unlinkSync(path.join(outputDir, f)));
    console.log(`  Cleared ${existing.length} old frames from ${video.output}`);
  } else {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log(`\n=== Processing: ${video.input} ===`);

  // Probe video info
  let fps = 30;
  let totalFrames = 0;
  try {
    execSync(`"${ffmpegPath}" -i "${videoPath}" 2>&1`, { encoding: 'utf8' });
  } catch (e) {
    const output = (e.stderr || e.stdout || e.message || '').toString();
    const fpsMatch = output.match(/(\d+(?:\.\d+)?)\s*fps/);
    if (fpsMatch) fps = parseFloat(fpsMatch[1]);
    const durMatch = output.match(/Duration:\s*(\d+):(\d+):(\d+)\.(\d+)/);
    if (durMatch) {
      const secs = parseInt(durMatch[1]) * 3600 + parseInt(durMatch[2]) * 60 + parseInt(durMatch[3]) + parseInt(durMatch[4]) / 100;
      totalFrames = Math.floor(secs * fps);
      console.log(`  Duration: ${secs.toFixed(2)}s, FPS: ${fps}, Total frames: ~${totalFrames}`);
    }
  }

  const interval = Math.max(1, Math.floor(totalFrames / DESIRED_FRAMES));
  console.log(`  Extracting every ${interval}th frame → ${DESIRED_FRAMES} WebP frames`);

  // Scale to 1280px wide (good quality, fast decode), quality 82 for balance
  const cmd = `"${ffmpegPath}" -i "${videoPath}" -vf "select=not(mod(n\\,${interval})),scale=1280:-2" -vsync vfr -frames:v ${DESIRED_FRAMES} -c:v libwebp -quality 82 "${outputDir}/%d.webp" -y`;

  try {
    execSync(cmd, { stdio: 'inherit' });
    const files = fs.readdirSync(outputDir).filter(f => f.endsWith('.webp'));
    console.log(`  ✓ Extracted ${files.length} frames to ${video.output}`);
  } catch (e) {
    console.error(`  Error: ${e.message}`);
  }
}

console.log('\n✅ All done! Frames ready in public/images/{burger,pizza,sandwich}/');
