const fs = require('fs');
const file = 'src/app/components/page.tsx';
let content = fs.readFileSync(file, 'utf8');

const newBento = `function BentoGridContent() {
  const [variant, setVariant] = React.useState<any>("glass");
  const [gap, setGap] = React.useState(16);
  const [radius, setRadius] = React.useState(24);
  const [boxes, setBoxes] = React.useState([
    { id: 1, colSpan: 2, rowSpan: 2, title: 'Lightning Fast', subtitle: 'React Server Components' },
    { id: 2, colSpan: 2, rowSpan: 1, title: 'Modular Design', subtitle: 'Easily compose layouts' },
    { id: 3, colSpan: 1, rowSpan: 1, title: '99.9%', subtitle: 'Uptime' },
    { id: 4, colSpan: 1, rowSpan: 1, title: '100k+', subtitle: 'Users' },
  ]);

  const addBox = () => {
    setBoxes([...boxes, { 
      id: Date.now(), 
      colSpan: 1, 
      rowSpan: 1, 
      title: \`Box \${boxes.length + 1}\`, 
      subtitle: 'Dynamic content' 
    }]);
  };

  const updateBox = (id: number, updates: any) => {
    setBoxes(boxes.map(b => b.id === id ? { ...b, ...updates } : b));
  };

  const removeBox = (id: number) => {
    setBoxes(boxes.filter(b => b.id !== id));
  };

  const getColSpanClass = (span: number) => {
    const map: Record<number, string> = { 1: "md:col-span-1 lg:col-span-1", 2: "md:col-span-2 lg:col-span-2", 3: "md:col-span-3 lg:col-span-3", 4: "md:col-span-4 lg:col-span-4" };
    return map[span] || "md:col-span-1 lg:col-span-1";
  };
  
  const getRowSpanClass = (span: number) => {
    const map: Record<number, string> = { 1: "row-span-1", 2: "row-span-2", 3: "row-span-3", 4: "row-span-4" };
    return map[span] || "row-span-1";
  };

  return (
    <div className="animate-fade-in">
      <div className="inline-flex items-center gap-2 rounded-full bg-ion-500/[0.08] border border-ion-500/[0.15] px-3 py-1 mb-4">
        <Sparkles className="w-3.5 h-3.5 text-ion-400" />
        <span className="text-[11px] font-semibold text-ion-400 uppercase tracking-wider">New</span>
      </div>
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Interactive Bento Grid</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A highly responsive, animated bento box grid layout. Use the controls below to dynamically add boxes and resize them independently.
      </p>

      <ComponentShowcase componentName="bento-grid" propsData={[]} 
        code={\`import { BentoGrid, BentoCard } from "@/components/ui/bento-grid"
// Interactive demo code
\`}
      >
        <div className="w-full flex flex-col p-4 sm:p-8 bg-background/50 rounded-xl overflow-hidden">
          
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-8 border-b border-white/10 mb-8">
            <div className="flex bg-black/40 p-1 rounded-lg border border-white/10 overflow-x-auto w-full sm:w-auto">
              <button 
                onClick={() => { setVariant("glass"); setRadius(24); }}
                className={cn("px-4 py-1.5 text-sm font-medium rounded-md transition-all whitespace-nowrap", variant === "glass" ? "bg-white/10 text-white" : "text-muted-foreground hover:text-white")}
              >
                Glass (Default)
              </button>
              <button 
                onClick={() => { setVariant("neo-brutalism"); setRadius(12); }}
                className={cn("px-4 py-1.5 text-sm font-medium rounded-md transition-all whitespace-nowrap", variant === "neo-brutalism" ? "bg-white/10 text-white" : "text-muted-foreground hover:text-white")}
              >
                Brutalism
              </button>
              <button 
                onClick={() => { setVariant("solid"); setRadius(20); }}
                className={cn("px-4 py-1.5 text-sm font-medium rounded-md transition-all whitespace-nowrap", variant === "solid" ? "bg-white/10 text-white" : "text-muted-foreground hover:text-white")}
              >
                Solid
              </button>
            </div>

            <div className="flex items-center gap-6 w-full sm:w-auto justify-between sm:justify-end">
              <button 
                onClick={addBox}
                className="px-4 py-2 bg-ion-500 hover:bg-ion-600 text-white text-sm font-medium rounded-md transition-colors whitespace-nowrap"
              >
                + Add Box
              </button>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>Gap Size</span>
                  <span>{gap}px</span>
                </div>
                <input 
                  type="range" 
                  min="4" 
                  max="32" 
                  step="4" 
                  value={gap} 
                  onChange={(e) => setGap(Number(e.target.value))} 
                  className="w-24 accent-ion-500" 
                />
              </div>
            </div>
          </div>

          <div className="w-full relative">
            <BentoGrid variant={variant} style={{ gap: \`\${gap}px\` }} className="max-w-4xl mx-auto">
              {boxes.map((box, index) => (
                <BentoCard 
                  key={box.id}
                  style={{ borderRadius: \`\${radius}px\` }} 
                  index={index} 
                  className={cn("col-span-1 p-6 flex flex-col justify-between group/card relative", getColSpanClass(box.colSpan), getRowSpanClass(box.rowSpan))}
                >
                  {/* Internal Controls Overlay */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover/card:opacity-100 transition-opacity z-50 flex gap-1 bg-black/50 backdrop-blur-md p-1 rounded-lg border border-white/10">
                    <button 
                      onClick={() => updateBox(box.id, { colSpan: Math.max(1, box.colSpan - 1) })}
                      className="px-2 py-1 text-xs bg-white/10 hover:bg-white/20 rounded text-white font-medium"
                      title="Decrease Width"
                    >W-</button>
                    <button 
                      onClick={() => updateBox(box.id, { colSpan: Math.min(4, box.colSpan + 1) })}
                      className="px-2 py-1 text-xs bg-white/10 hover:bg-white/20 rounded text-white font-medium"
                      title="Increase Width"
                    >W+</button>
                    <div className="w-px h-full bg-white/20 mx-1" />
                    <button 
                      onClick={() => updateBox(box.id, { rowSpan: Math.max(1, box.rowSpan - 1) })}
                      className="px-2 py-1 text-xs bg-white/10 hover:bg-white/20 rounded text-white font-medium"
                      title="Decrease Height"
                    >H-</button>
                    <button 
                      onClick={() => updateBox(box.id, { rowSpan: Math.min(4, box.rowSpan + 1) })}
                      className="px-2 py-1 text-xs bg-white/10 hover:bg-white/20 rounded text-white font-medium"
                      title="Increase Height"
                    >H+</button>
                    <div className="w-px h-full bg-white/20 mx-1" />
                    <button 
                      onClick={() => removeBox(box.id)}
                      className="px-2 py-1 text-xs bg-red-500/50 hover:bg-red-500/80 rounded text-white font-bold"
                      title="Remove Box"
                    >X</button>
                  </div>

                  <div className="relative z-10 flex flex-col h-full items-center justify-center text-center">
                     <div className="text-xl md:text-2xl font-bold text-black dark:text-white mb-2">{box.title}</div>
                     {box.subtitle && <div className="text-sm text-muted-foreground">{box.subtitle}</div>}
                  </div>
                </BentoCard>
              ))}
            </BentoGrid>
          </div>
        </div>
      </ComponentShowcase>
    </div>
  );
}`;

const startStr = "function BentoGridContent() {";
const endStr = "function AnimatedTerminalContent() {";

const startIndex = content.indexOf(startStr);
const endIndex = content.indexOf(endStr);

if (startIndex !== -1 && endIndex !== -1) {
  content = content.substring(0, startIndex) + newBento + "\n\n\n" + content.substring(endIndex);
  fs.writeFileSync(file, content, 'utf8');
  console.log("Success");
} else {
  console.log("Could not find start or end strings");
}
