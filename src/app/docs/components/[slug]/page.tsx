import fs from "fs";
import path from "path";
import { MDXRemote } from "next-mdx-remote/rsc";
import rehypePrettyCode from "rehype-pretty-code";
import { notFound } from "next/navigation";
import { ComponentPreview } from "@/components/mdx/component-preview";

// Components to inject into MDX
const mdxComponents = {
  ComponentPreview,
  h1: (props: any) => <h1 className="font-display text-4xl font-bold tracking-tight mb-4 mt-8" {...props} />,
  h2: (props: any) => <h2 className="font-display text-2xl font-bold tracking-tight mb-4 mt-10 border-b border-white/10 pb-2" {...props} />,
  p: (props: any) => <p className="text-muted-foreground leading-7 mb-4" {...props} />,
  code: (props: any) => <code className="font-mono text-sm px-1.5 py-0.5 rounded-md bg-white/10 text-ion-200" {...props} />,
  pre: (props: any) => (
    <pre className="p-4 rounded-xl bg-[#09090b] border border-white/10 overflow-x-auto text-sm my-6" {...props} />
  )
};

export async function generateStaticParams() {
  const contentDir = path.join(process.cwd(), "content/components");
  if (!fs.existsSync(contentDir)) return [];
  
  const files = fs.readdirSync(contentDir);
  return files
    .filter(file => file.endsWith(".mdx"))
    .map(file => ({ slug: file.replace(".mdx", "") }));
}

export default async function ComponentDocPage({ params }: { params: { slug: string } }) {
  const filePath = path.join(process.cwd(), `content/components/${params.slug}.mdx`);
  
  if (!fs.existsSync(filePath)) {
    notFound();
  }

  const fileContent = fs.readFileSync(filePath, "utf8");

  // Strip frontmatter for now (simple regex)
  const content = fileContent.replace(/---[\s\S]*?---/, "");

  return (
    <article className="animate-fade-in max-w-3xl">
      <MDXRemote 
        source={content} 
        components={mdxComponents}
        options={{
          mdxOptions: {
            rehypePlugins: [
              [rehypePrettyCode, { theme: "github-dark" }]
            ],
          }
        }}
      />
    </article>
  );
}
