const { execSync } = require('child_process');
const fs = require('fs');

const commit = '6f62c9b';

const filesToRestore = [
  'app/globals.css',
  'app/layout.tsx',
  'components/Navbar.tsx',
  'components/Hero.tsx',
  'components/About.tsx',
  'components/Skills.tsx',
  'components/Projects.tsx',
  'components/Education.tsx',
  'components/Contact.tsx',
  'components/Footer.tsx'
];

for (const file of filesToRestore) {
  try {
    const content = execSync(`git -c safe.directory=* show ${commit}:${file}`).toString();
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Restored: ${file} (${content.length} bytes)`);
    
    // Also sync to potfolio/ if directory exists
    const potfolioPath = `potfolio/${file}`;
    if (fs.existsSync(`potfolio/${file.split('/')[0]}`)) {
      fs.writeFileSync(potfolioPath, content, 'utf8');
      console.log(`Synced to: ${potfolioPath}`);
    }
  } catch (err) {
    console.error(`Error restoring ${file}:`, err.message);
  }
}

