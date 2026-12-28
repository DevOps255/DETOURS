#!/usr/bin/env node

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
const WEB_URL = process.env.WEB_URL || "http://localhost:3000";

async function checkEndpoint(name, url) {
  const start = Date.now();
  try {
    const res = await fetch(url);
    const ms = Date.now() - start;
    console.log(`[OK] ${name} (${url}) -> HTTP ${res.status} (${ms}ms)`);
    return res.ok;
  } catch (err) {
    console.error(`[KO] ${name} (${url}) -> ${err.message}`);
    return false;
  }
}

const apiOk = await checkEndpoint("API Destinations", `${API_URL}/destinations`);
const webOk = await checkEndpoint("Front Next.js", WEB_URL);

if (!apiOk || !webOk) {
  process.exitCode = 1;
}
