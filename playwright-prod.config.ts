import { defineConfig, devices } from "@playwright/test";
import type { TestOptions } from "./test-options";

import dotenv from "dotenv";
require("dotenv").config();

export default defineConfig<TestOptions>({
  use: {
    globalsQaUrl: "https://www.globalsqa.com/demo-site/draganddrop/",
    baseURL: "http://localhost:4200/",
  },

  projects: [
    {
      name: "chromium",
      timeout: 40000,
    },
  ],
});
