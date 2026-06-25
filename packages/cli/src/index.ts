#!/usr/bin/env node

import { Command } from "commander";
import { init } from "./commands/init";
import { add } from "./commands/add";

const program = new Command();

program
  .name("ion-ui")
  .description("CLI to easily add ion-ui components to your project")
  .version("0.1.0");

program
  .command("init")
  .description("Initialize your project and install core dependencies")
  .action(init);

program
  .command("add")
  .description("Add a component to your project")
  .argument("[component]", "The name of the component to add (e.g. button)")
  .action(add);

program.parse();
