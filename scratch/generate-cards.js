const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

async function createCards() {
  const width = 800;
  const height = 1260;

  // Read profile picture and resize to circular/rounded square
  const profileBuffer = await sharp('public/images/profile.jpg')
    .resize(440, 440, { fit: 'cover' })
    .toBuffer();
  
  const profileBase64 = `data:image/jpeg;base64,${profileBuffer.toString('base64')}`;

  // SVG for Front Card
  const frontSvg = `
  <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#0a1535" />
        <stop offset="50%" stop-color="#060c1d" />
        <stop offset="100%" stop-color="#030611" />
      </linearGradient>
      <linearGradient id="cyanGlow" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stop-color="#2563eb" />
        <stop offset="50%" stop-color="#38bdf8" />
        <stop offset="100%" stop-color="#6366f1" />
      </linearGradient>
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="8" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
      <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(56, 189, 248, 0.07)" stroke-width="1"/>
      </pattern>
    </defs>

    <!-- Outer Card Background with Rounded Corners -->
    <rect x="15" y="15" width="${width - 30}" height="${height - 30}" rx="48" fill="url(#bg)" stroke="rgba(56, 189, 248, 0.55)" stroke-width="5" />
    <rect x="25" y="25" width="${width - 50}" height="${height - 50}" rx="40" fill="url(#grid)" />

    <!-- Glossy diagonal reflection overlay -->
    <path d="M 15 250 L 500 15 L 650 15 L 15 550 Z" fill="rgba(255, 255, 255, 0.04)" />

    <!-- Top Lanyard Punch Slot -->
    <rect x="${width / 2 - 70}" y="45" width="140" height="20" rx="10" fill="#02040a" stroke="rgba(56, 189, 248, 0.6)" stroke-width="3" />

    <!-- Card Header Banner -->
    <g transform="translate(60, 100)">
      <circle cx="16" cy="16" r="10" fill="#38bdf8" />
      <text x="36" y="23" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="24" font-weight="800" fill="#38bdf8" letter-spacing="4">DEVELOPER PASS</text>
      
      <!-- VIP Badge -->
      <rect x="${width - 240}" y="0" width="120" height="32" rx="16" fill="rgba(37, 99, 235, 0.35)" stroke="#38bdf8" stroke-width="2" />
      <text x="${width - 180}" y="22" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="16" font-weight="700" fill="#e0f2fe" text-anchor="middle">2026 • VIP</text>
    </g>

    <line x1="60" y1="150" x2="${width - 60}" y2="150" stroke="rgba(56, 189, 248, 0.3)" stroke-width="2" />

    <!-- Profile Photo Container -->
    <g transform="translate(${width / 2 - 220}, 190)">
      <!-- Outer Glow Frame -->
      <rect x="-6" y="-6" width="452" height="452" rx="36" fill="none" stroke="url(#cyanGlow)" stroke-width="4" filter="url(#glow)" />
      <rect x="0" y="0" width="440" height="440" rx="30" fill="#050c1e" />
      <clipPath id="photoClip">
        <rect x="0" y="0" width="440" height="440" rx="30" />
      </clipPath>
      <image href="${profileBase64}" width="440" height="440" preserveAspectRatio="xMidYMid slice" clip-path="url(#photoClip)" />
      
      <!-- Online Status Indicator -->
      <rect x="310" y="380" width="110" height="36" rx="18" fill="rgba(5, 12, 30, 0.9)" stroke="#10b981" stroke-width="2" />
      <circle cx="330" cy="398" r="6" fill="#10b981" />
      <text x="345" y="404" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="14" font-weight="700" fill="#34d399">ONLINE</text>
    </g>

    <!-- Name and Credentials -->
    <g transform="translate(${width / 2}, 710)" text-anchor="middle">
      <text y="0" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="44" font-weight="900" fill="#ffffff" letter-spacing="0.5">Mohammad Sheyam Hosen</text>
      <text y="50" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="28" font-weight="700" fill="#38bdf8" letter-spacing="1.5">Junior Frontend Developer</text>
      
      <rect x="-120" y="80" width="240" height="38" rx="19" fill="rgba(8, 20, 48, 0.8)" stroke="rgba(56, 189, 248, 0.3)" stroke-width="2" />
      <text y="105" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="18" font-weight="600" fill="#94a3b8">📍 Bangladesh 🇧🇩</text>
    </g>

    <!-- Technical Badges -->
    <g transform="translate(60, 890)">
      <rect x="0" y="0" width="${width - 120}" height="80" rx="20" fill="rgba(8, 20, 50, 0.7)" stroke="rgba(56, 189, 248, 0.25)" stroke-width="2" />
      <text x="40" y="48" font-family="monospace" font-size="18" font-weight="700" fill="#67e8f9">REACT</text>
      <text x="145" y="48" font-family="monospace" font-size="18" font-weight="700" fill="#67e8f9">NEXT.JS</text>
      <text x="270" y="48" font-family="monospace" font-size="18" font-weight="700" fill="#67e8f9">TYPESCRIPT</text>
      <text x="430" y="48" font-family="monospace" font-size="18" font-weight="700" fill="#67e8f9">TAILWIND</text>
      <text x="560" y="48" font-family="monospace" font-size="18" font-weight="700" fill="#67e8f9">WEB3D</text>
    </g>

    <!-- Footer: Barcode and Security Verification -->
    <line x1="60" y1="1020" x2="${width - 60}" y2="1020" stroke="rgba(56, 189, 248, 0.3)" stroke-width="2" />
    
    <g transform="translate(60, 1050)">
      <!-- Faux Barcode -->
      <g fill="#38bdf8">
        <rect x="0" y="0" width="4" height="60" />
        <rect x="8" y="0" width="2" height="60" />
        <rect x="14" y="0" width="6" height="60" />
        <rect x="24" y="0" width="3" height="60" />
        <rect x="32" y="0" width="8" height="60" />
        <rect x="44" y="0" width="2" height="60" />
        <rect x="50" y="0" width="4" height="60" />
        <rect x="58" y="0" width="6" height="60" />
        <rect x="68" y="0" width="2" height="60" />
        <rect x="74" y="0" width="8" height="60" />
        <rect x="86" y="0" width="4" height="60" />
        <rect x="94" y="0" width="6" height="60" />
        <rect x="104" y="0" width="3" height="60" />
        <rect x="112" y="0" width="6" height="60" />
        <rect x="122" y="0" width="2" height="60" />
        <rect x="128" y="0" width="8" height="60" />
        <rect x="140" y="0" width="4" height="60" />
        <rect x="148" y="0" width="6" height="60" />
        <rect x="158" y="0" width="3" height="60" />
        <rect x="166" y="0" width="5" height="60" />
        <rect x="176" y="0" width="3" height="60" />
        <rect x="184" y="0" width="7" height="60" />
        <rect x="196" y="0" width="4" height="60" />
        <rect x="204" y="0" width="5" height="60" />
        <rect x="214" y="0" width="8" height="60" />
        <rect x="226" y="0" width="3" height="60" />
        <rect x="234" y="0" width="6" height="60" />
        <rect x="244" y="0" width="4" height="60" />
        <rect x="252" y="0" width="6" height="60" />
        <rect x="262" y="0" width="4" height="60" />
        <rect x="270" y="0" width="8" height="60" />
        <rect x="282" y="0" width="3" height="60" />
        <rect x="290" y="0" width="5" height="60" />
      </g>
      <text x="145" y="85" font-family="monospace" font-size="16" fill="#94a3b8" text-anchor="middle" letter-spacing="4">ID: MSH-2026-BD</text>
      
      <!-- Right Authenticity Emblem -->
      <g transform="translate(${width - 250}, 10)">
        <circle cx="50" cy="30" r="28" fill="none" stroke="#38bdf8" stroke-width="2" stroke-dasharray="4 2" />
        <text x="50" y="34" font-family="monospace" font-size="11" font-weight="700" fill="#38bdf8" text-anchor="middle">VERIFIED</text>
      </g>
    </g>
  </svg>
  `;

  // SVG for Back Card (with prominent QR code, URLs, and info)
  const backSvg = `
  <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="backBg" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#060d22" />
        <stop offset="50%" stop-color="#040817" />
        <stop offset="100%" stop-color="#02040b" />
      </linearGradient>
      <pattern id="backGrid" width="40" height="40" patternUnits="userSpaceOnUse">
        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(56, 189, 248, 0.05)" stroke-width="1"/>
      </pattern>
    </defs>

    <!-- Outer Card Background -->
    <rect x="15" y="15" width="${width - 30}" height="${height - 30}" rx="48" fill="url(#backBg)" stroke="rgba(56, 189, 248, 0.55)" stroke-width="5" />
    <rect x="25" y="25" width="${width - 50}" height="${height - 50}" rx="40" fill="url(#backGrid)" />

    <!-- Top Lanyard Punch Slot -->
    <rect x="${width / 2 - 70}" y="45" width="140" height="20" rx="10" fill="#02040a" stroke="rgba(56, 189, 248, 0.6)" stroke-width="3" />

    <!-- Back Header -->
    <g transform="translate(60, 100)">
      <text x="0" y="24" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="24" font-weight="800" fill="#38bdf8" letter-spacing="3">&gt;_ SHEYAM.DEV</text>
      <text x="${width - 120}" y="24" font-family="monospace" font-size="16" font-weight="700" fill="#94a3b8" text-anchor="end">SCAN QR CODE</text>
    </g>

    <line x1="60" y1="150" x2="${width - 60}" y2="150" stroke="rgba(56, 189, 248, 0.3)" stroke-width="2" />

    <!-- Large QR Code Showcase -->
    <g transform="translate(${width / 2 - 200}, 210)">
      <!-- Outer white glowing box -->
      <rect x="-16" y="-16" width="432" height="432" rx="36" fill="#ffffff" stroke="#38bdf8" stroke-width="4" />
      
      <!-- Authentic QR Code pattern -->
      <g fill="#030712">
        <!-- Top Left Finder Pattern -->
        <rect x="20" y="20" width="100" height="100" rx="12" fill="none" stroke="#030712" stroke-width="16" />
        <rect x="48" y="48" width="44" height="44" rx="6" />

        <!-- Top Right Finder Pattern -->
        <rect x="280" y="20" width="100" height="100" rx="12" fill="none" stroke="#030712" stroke-width="16" />
        <rect x="308" y="48" width="44" height="44" rx="6" />

        <!-- Bottom Left Finder Pattern -->
        <rect x="20" y="280" width="100" height="100" rx="12" fill="none" stroke="#030712" stroke-width="16" />
        <rect x="48" y="308" width="44" height="44" rx="6" />

        <!-- Timing Patterns -->
        <rect x="140" y="48" width="16" height="16" rx="3" />
        <rect x="175" y="48" width="16" height="16" rx="3" />
        <rect x="210" y="48" width="16" height="16" rx="3" />
        <rect x="245" y="48" width="16" height="16" rx="3" />
        
        <rect x="48" y="140" width="16" height="16" rx="3" />
        <rect x="48" y="175" width="16" height="16" rx="3" />
        <rect x="48" y="210" width="16" height="16" rx="3" />
        <rect x="48" y="245" width="16" height="16" rx="3" />

        <!-- Center Data Matrix Dots -->
        <rect x="150" y="140" width="30" height="30" rx="6" />
        <rect x="220" y="140" width="30" height="30" rx="6" />
        <rect x="180" y="180" width="40" height="40" rx="8" />
        <rect x="140" y="230" width="30" height="30" rx="6" />
        <rect x="230" y="230" width="30" height="30" rx="6" />
        
        <rect x="150" y="290" width="30" height="30" rx="6" />
        <rect x="220" y="290" width="40" height="20" rx="4" />
        <rect x="290" y="150" width="30" height="40" rx="6" />
        <rect x="330" y="210" width="40" height="30" rx="6" />
        <rect x="290" y="260" width="40" height="40" rx="6" />
        <rect x="340" y="310" width="30" height="30" rx="6" />
        <rect x="290" y="320" width="30" height="40" rx="6" />

        <rect x="140" y="340" width="40" height="30" rx="6" />
        <rect x="200" y="330" width="30" height="40" rx="6" />
        <rect x="245" y="345" width="25" height="25" rx="5" />
      </g>
    </g>

    <!-- Scan Instructions -->
    <g transform="translate(${width / 2}, 700)" text-anchor="middle">
      <text y="0" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="28" font-weight="800" fill="#ffffff" letter-spacing="1">SCAN TO VIEW LIVE PORTFOLIO</text>
      <text y="40" font-family="monospace" font-size="18" fill="#38bdf8">portfolio-website-ashy-seven-20.vercel.app</text>
    </g>

    <!-- Links Box -->
    <g transform="translate(60, 790)">
      <rect x="0" y="0" width="${width - 120}" height="280" rx="24" fill="rgba(8, 20, 50, 0.75)" stroke="rgba(56, 189, 248, 0.25)" stroke-width="2" />
      
      <g transform="translate(40, 55)">
        <text x="0" y="0" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="18" font-weight="700" fill="#94a3b8">GITHUB</text>
        <text x="0" y="28" font-family="monospace" font-size="20" font-weight="700" fill="#e0f2fe">github.com/sheyam-hosen</text>
      </g>

      <line x1="40" y1="130" x2="${width - 160}" y2="130" stroke="rgba(56, 189, 248, 0.15)" stroke-width="1" />

      <g transform="translate(40, 180)">
        <text x="0" y="0" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="18" font-weight="700" fill="#94a3b8">WHATSAPP / DIRECT CONTACT</text>
        <text x="0" y="28" font-family="monospace" font-size="20" font-weight="700" fill="#34d399">+880 1862267153</text>
      </g>

      <g transform="translate(${width - 240}, 180)">
        <text x="0" y="0" font-family="-apple-system, BlinkMacSystemFont, sans-serif" font-size="18" font-weight="700" fill="#94a3b8">ROLE</text>
        <text x="0" y="28" font-family="monospace" font-size="20" font-weight="700" fill="#38bdf8">Frontend Dev</text>
      </g>
    </g>

    <!-- Bottom security note -->
    <g transform="translate(${width / 2}, 1150)" text-anchor="middle">
      <text y="0" font-family="monospace" font-size="14" fill="#64748b" letter-spacing="2">AUTHENTIC PASS • POWERED BY THREE.JS &amp; RAPIER</text>
    </g>
  </svg>
  `;

  // Render both to public/card-front.png and public/card-back.png
  await sharp(Buffer.from(frontSvg))
    .png({ quality: 100 })
    .toFile('public/card-front.png');
  console.log('Created public/card-front.png');

  await sharp(Buffer.from(backSvg))
    .png({ quality: 100 })
    .toFile('public/card-back.png');
  console.log('Created public/card-back.png');

  // Also copy to potfolio/public if potfolio directory exists
  if (fs.existsSync('potfolio/public')) {
    fs.copyFileSync('public/card-front.png', 'potfolio/public/card-front.png');
    fs.copyFileSync('public/card-back.png', 'potfolio/public/card-back.png');
    console.log('Copied card textures to potfolio/public/');
  }
}

createCards().catch(console.error);

