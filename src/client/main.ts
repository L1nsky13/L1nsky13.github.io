import { profile } from "../data/profile.ts";
import { initChart } from "./chart.ts";
import { initActivity, initRepoBadges } from "./github.ts";
import { initProjectFilters } from "./projects.ts";
import { initCopy, initCounters, initNav, initReveal, initRotator, initTabs, initTilt } from "./ui.ts";

const start = () => {
  document.documentElement.classList.add("js");
  initNav();
  initTabs();
  initReveal();
  initCounters();
  initRotator();
  initTilt();
  initCopy();
  initProjectFilters();
  initChart();
  void initActivity();
  void initRepoBadges(profile.github);
};

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
else start();
