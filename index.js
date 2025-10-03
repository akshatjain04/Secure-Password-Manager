#!/usr/bin/env node

import { Command } from "commander";
import chalk from "chalk";
import dotenv from "dotenv";
import { checkPasswordStrength } from "./src/strengthChecker.js";
import { generatePassword } from "./src/passwordGenerator.js";
import { checkHIBP } from "./src/hibpChecker.js";
import { sendToSlack } from "./src/slackIntegration.js";

dotenv.config();

const program = new Command();

program
  .name("password-manager")
  .description("Secure password strength checker and generator")
  .version("1.0.0");

program
  .command("check")
  .description("Check password strength and security")
  .argument("<password>", "Password to check")
  .action(async (password) => {
    console.log(chalk.blue("\n Analyzing password...\n"));

    const strengthResult = checkPasswordStrength(password);

    if (strengthResult.isStrong) {
      console.log(chalk.green("Password meets strength requirements"));
    } else {
      console.log(chalk.red("Password is weak:"));
      strengthResult.errors.forEach((error) => {
        console.log(chalk.yellow(`  - ${error}`));
      });
    }

    console.log(chalk.blue("\nChecking against breach database..."));
    const hibpResult = await checkHIBP(password);

    if (hibpResult.breached) {
      console.log(
        chalk.red(
          `✗ WARNING: This password has been found in ${hibpResult.count} data breaches!`
        )
      );
      console.log(chalk.yellow("  Please use a different password."));
    } else {
      console.log(chalk.green("Password not found in known breaches"));
    }

    console.log("");
  });

program
  .command("generate")
  .description("Generate a secure password")
  .option("-l, --length <number>", "Password length (16-24)", "16")
  .option("--no-symbols", "Exclude special characters")
  .option("-s, --slack", "Send to Slack")
  .action(async (options) => {
    const length = parseInt(options.length);

    if (length < 16 || length > 24) {
      console.log(
        chalk.red("Error: Length must be between 16 and 24 characters")
      );
      return;
    }

    console.log(chalk.blue("\nGenerating secure password...\n"));

    const password = generatePassword(length, options.symbols);

    if (!options.slack) {
      console.log(chalk.green("Generated Password:"));
      console.log(chalk.bold(password));
    }

    const strength = checkPasswordStrength(password);
    console.log(
      chalk.blue(`\nStrength: ${strength.isStrong ? "Strong" : "Weak"}`)
    );

    if (options.slack) {
      console.log(chalk.blue("\nSending to Slack..."));
      const slackResult = await sendToSlack(password);

      if (slackResult.success) {
        console.log(chalk.green("Password sent to Slack successfully"));
      } else {
        console.log(chalk.red(`Failed to send to Slack: ${slackResult.error}`));
      }
    }

    console.log("");
  });

program.parse();
