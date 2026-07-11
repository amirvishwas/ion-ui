import fs from "fs";
import path from "path";
import chalk from "chalk";
import ora from "ora";
import { execSync } from "child_process";
import fetch from "node-fetch";
import registryData from "../registry.json";

export async function add(componentName: string) {
  if (!componentName) {
    console.error(chalk.red("Please specify a component name."));
    process.exit(1);
  }

  const spinner = ora(`Fetching ${componentName}...`).start();

  try {
    // Determine where components.json is
    const configPath = path.join(process.cwd(), "components.json");
    let componentsPath = "src/components";
    if (fs.existsSync(configPath)) {
      const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
      componentsPath = config.ionPath || "src/components";
    }

    // Ensure the ui folder exists
    const uiDir = path.join(process.cwd(), componentsPath, "ui");
    if (!fs.existsSync(uiDir)) {
      fs.mkdirSync(uiDir, { recursive: true });
    }

    // Attempt to fetch the live registry from the website so users always get the latest components
    let registry: any[] = registryData;
    try {
      const res = await fetch("https://ion-ui.com/registry/components.json");
      if (res.ok) {
        registry = (await res.json()) as any[];
      }
    } catch (error) {
      // Silently fallback to the local bundled registry if offline or website is down
    }

    const component = registry.find((c: any) => c.name === componentName);

    if (!component) {
      spinner.fail(`Component ${chalk.bold(componentName)} not found in registry.`);
      process.exit(1);
    }

    spinner.text = `Installing dependencies for ${componentName}...`;
    
    // Install NPM dependencies
    if (component.dependencies && component.dependencies.length > 0) {
      const deps = component.dependencies.join(" ");
      try {
        execSync(`npm install ${deps}`, { stdio: 'ignore' });
      } catch (err) {
        spinner.fail(`Failed to install dependencies: ${deps}`);
        process.exit(1);
      }
    }

    spinner.text = `Creating files...`;

    // Write files
    for (const file of component.files) {
      const filePath = path.join(uiDir, file.name);
      fs.writeFileSync(filePath, file.content, "utf8");
    }

    spinner.succeed(`Successfully added ${chalk.bold.green(componentName)} to ${componentsPath}/ui`);
  } catch (error: any) {
    spinner.fail(`An error occurred: ${error.message}`);
    process.exit(1);
  }
}
