const fs = require('fs');
const file = 'src/app/components/page.tsx';
let content = fs.readFileSync(file, 'utf8');

// Replacements
content = content.replace('const [variant, setVariant] = React.useState<any>("glass");', 'const [variant, setVariant] = React.useState<"glass" | "neo-brutalism" | "solid">("glass");');

content = content.replace('const updateBox = (id: number, updates: any) => {', 'const updateBox = (id: number, updates: Partial<{ id: number, colSpan: number, rowSpan: number, title: string, subtitle: string }>) => {');

content = content.replace('let updates: any = {};', 'let updates: Partial<{ id: number, colSpan: number, rowSpan: number, title: string, subtitle: string }> = {};');

content = content.replace('    // threshold for expanding one grid unit\n', '');
content = content.replace('// Interactive drag-to-resize code disabled in showcase snippet', '');
content = content.replace('          {/* Controls Bar */}\n', '');
content = content.replace('                  {/* Drag Handles */}\n', '');

fs.writeFileSync(file, content, 'utf8');
console.log("Cleaned up BentoGridContent");
