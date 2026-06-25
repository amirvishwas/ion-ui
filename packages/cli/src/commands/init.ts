import fs from "fs";
import path from "path";
import prompts from "prompts";
import chalk from "chalk";

export async function init() {
  console.log(chalk.bold.blue("Welcome to Ion UI!"));
  console.log("Let's configure your project.\\n");

  const response = await prompts([
    {
      type: "text",
      name: "components",
      message: "Where is your components folder?",
      initial: "src/components",
    },
    {
      type: "text",
      name: "utils",
      message: "Where is your utils file (cn function)?",
      initial: "src/lib/utils.ts",
    }
  ]);

  const configPath = path.join(process.cwd(), "components.json");

  const config = {
    $schema: "https://ion-ui.com/schema.json",
    style: "default",
    tailwind: {
      config: "tailwind.config.ts",
      css: "src/app/globals.css",
      baseColor: "zinc",
      cssVariables: true,
    },
    aliases: {
      components: "@/components",
      utils: "@/lib/utils",
    },
    ionPath: response.components,
    ionUtilsPath: response.utils
  };

  fs.writeFileSync(configPath, JSON.stringify(config, null, 2), "utf8");
  
  console.log(chalk.green(`\\nSuccess! Configuration written to ${chalk.bold("components.json")}.`));
  console.log(`You can now add components using ${chalk.cyan("npx ion-ui add <component>")}\\n`);
}
