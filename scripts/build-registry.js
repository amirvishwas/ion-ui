const fs = require('fs');
const path = require('path');

const uiDir = path.join(__dirname, '../src/components/ui');
const registryDir = path.join(__dirname, '../public/registry');

// Ensure public/registry exists
if (!fs.existsSync(registryDir)) {
  fs.mkdirSync(registryDir, { recursive: true });
}

const registry = [];

// Helper to determine NPM dependencies from the file content
function extractDependencies(content) {
  const deps = new Set();
  if (content.includes('framer-motion')) deps.add('framer-motion');
  if (content.includes('lucide-react')) deps.add('lucide-react');
  if (content.includes('class-variance-authority')) deps.add('class-variance-authority');
  if (content.includes('clsx')) deps.add('clsx');
  if (content.includes('tailwind-merge')) deps.add('tailwind-merge');
  if (content.includes('@radix-ui/')) {
    // Extract radix dependencies
    const matches = content.match(/@radix-ui\/[^\s'"]+/g);
    if (matches) {
      matches.forEach(m => deps.add(m));
    }
  }
  if (content.includes('three')) deps.add('three');
  if (content.includes('@react-three/fiber')) deps.add('@react-three/fiber');
  if (content.includes('@react-three/drei')) deps.add('@react-three/drei');
  return Array.from(deps);
}

// Read all UI files
const files = fs.readdirSync(uiDir).filter(file => file.endsWith('.tsx') || file.endsWith('.ts'));

for (const file of files) {
  const name = file.replace(/\.tsx?$/, '');
  const content = fs.readFileSync(path.join(uiDir, file), 'utf8');
  
  const component = {
    name,
    dependencies: extractDependencies(content),
    files: [
      {
        name: file,
        content
      }
    ]
  };
  
  registry.push(component);
}

// Write the main index
fs.writeFileSync(
  path.join(registryDir, 'components.json'),
  JSON.stringify(registry, null, 2)
);

console.log(`Registry built with ${registry.length} components.`);
