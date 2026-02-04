#!/usr/bin/env node
import { Command } from "commander";
import fs from "fs/promises";
import path from "path";

import { generateLayout, layoutToHtml, layoutToVueSfc, loadRuntimeConfig } from "@imagetovue/shared";

const program = new Command();

program
  .name("imagetovue")
  .description("Generate Vue 3 SFC or HTML+Tailwind from a UI image.")
  .requiredOption("-i, --image <path>", "Path to PNG/JPG file")
  .option("-f, --format <format>", "vue | html", "vue")
  .option("-o, --output <path>", "Write output to file instead of stdout")
  .action(async (options) => {
    const filePath = path.resolve(process.cwd(), options.image);
    const imageBuffer = await fs.readFile(filePath);
    const imageBase64 = imageBuffer.toString("base64");
    const config = loadRuntimeConfig();

    const layout = await generateLayout({
      provider: config.provider,
      config,
      imageBase64,
      targetFormat: options.format
    });

    const code = options.format === "html" ? layoutToHtml(layout) : layoutToVueSfc(layout);

    if (options.output) {
      const outputPath = path.resolve(process.cwd(), options.output);
      await fs.writeFile(outputPath, code, "utf8");
      console.log(`Saved to ${outputPath}`);
      return;
    }

    process.stdout.write(code + "\n");
  });

program.parseAsync(process.argv).catch((error) => {
  console.error(error.message);
  process.exit(1);
});
