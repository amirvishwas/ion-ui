const fs = require('fs');

let code = fs.readFileSync('src/app/components/page.tsx', 'utf8');

const newButtonsContent = `function ButtonsContent() {
  return (
    <div className="animate-fade-in">
      <h1 className="font-display text-3xl sm:text-4xl font-bold mb-4 tracking-tight">Interactive Buttons</h1>
      <p className="text-base sm:text-lg text-muted-foreground mb-8 max-w-2xl">
        A collection of 6 highly interactive, modern, physics-driven buttons crafted with Tailwind and Framer Motion.
      </p>
      
      <ComponentShowcase 
        code={\`import { 
  InteractiveHoverButton, 
  ShimmerButton, 
  SpotlightButton, 
  MagneticButton, 
  GradientEdgeButton, 
  BrutalButton 
} from "@/components/ui/button"

export default function ButtonDemo() {
  return (
    <div className="flex flex-wrap gap-8 items-center justify-center p-8 bg-zinc-950/50 rounded-xl">
      <InteractiveHoverButton>Get Started</InteractiveHoverButton>
      <ShimmerButton>Shimmer Effect</ShimmerButton>
      <SpotlightButton>Spotlight</SpotlightButton>
      <MagneticButton>Magnetic</MagneticButton>
      <GradientEdgeButton>Gradient Edge</GradientEdgeButton>
      <BrutalButton>Brutal 3D</BrutalButton>
    </div>
  )
}\`}
      >
        <div className="flex flex-wrap gap-12 items-center justify-center w-full min-h-[400px] p-10 bg-[#050505] rounded-xl border border-white/10 relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/[0.03] to-transparent pointer-events-none" />
          <InteractiveHoverButton>Get Started</InteractiveHoverButton>
          <ShimmerButton>Shimmer Effect</ShimmerButton>
          <SpotlightButton>Spotlight</SpotlightButton>
          <MagneticButton>Magnetic</MagneticButton>
          <GradientEdgeButton>Gradient Edge</GradientEdgeButton>
          <BrutalButton>Brutal 3D</BrutalButton>
        </div>
      </ComponentShowcase>
    </div>
  );
}`;

code = code.replace(/function ButtonsContent\(\) \{[\s\S]*?<\/ComponentShowcase>\s+<\/div>\s+;\s+\}/, newButtonsContent);
fs.writeFileSync('src/app/components/page.tsx', code);
console.log('ButtonsContent replaced');
