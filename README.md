# mimOE AI Agent Integration Portfolio
**Author:** Shruti Garg

This repository contains a fully structured, production-ready AI Agent microservice engineered strictly for the **mimOE Edge Runtime**. It seamlessly utilizes the `@mimik/agent-kit` alongside local LLM inference engines (`smollm2-360m`). 

This project demonstrates mastery of the **mimOE Developer SDK**, dynamic context bridging, ES5 Duktape compliance via Webpack, and deploying multiple distinct AI Endpoints (including a custom Hermione Granger persona) from a single compiled microservice payload!

---

## 🚀 1. What We Built & How We Did It (Step-by-Step)

Here is exactly how this framework was architected from the ground up:

### Step 1: Project Scaffolding
- Initialized a native `mimOE` AI Agent structure utilizing internal `create-mim` developer templates to ensure structural compliance with the Edge runtime platform.
- Integrated the required `@mimik/agent-kit`, `@mimik/mcp-kit`, and `@mimik/edge-ms-helper` dependencies into `package.json`.

### Step 2: Single-Node Multiple-Agent Routing (`src/index.js`)
- Mapped the core router logic to dynamically resolve the mimOE context variables (bridging `global.context` seamlessly).
- Created two entirely independent POST endpoints:
  - `/chat/completions`: The standard technical assistant routing to `src/agent.js`.
  - `/chat/hermione`: The bespoke Hogwarts-themed assistant routing to `src/hermione.js`.
- Ensured hard-coded API credentials were unequivocally replaced with dynamic edge mapping (`global.context.env.INFERENCE_API_KEY`) for highly secure local execution.

### Step 3: Customized Persona Injection (`src/hermione.js`)
- Leveraged the Model Context Protocol (MCP) `Agent` constructor to inject precise, extensive system prompts guiding the local engine to adopt the persona of Hermione Granger.
- Mapped the internal inference routing specifically to the dynamically provisioned `smollm2-360m` model.

### Step 4: ES5 Transpilation (Duktape Compliance)
- **The Challenge:** Modern Javascript containing `async/await` and Promises cannot execute directly on the mimOE native edge since internal functions rely heavily on a customized `Duktape (ES5)` engine.
- **The Solution:** Passed the entire architecture through a custom `@babel/preset-env` and **Webpack** configuration via `npm run build` to successfully transpile and minimize the codebase to a lightweight `build/index.js` ES5-compliant payload!

### Step 5: Packager & Headless API Deployment
- Formatted the repository into an edge-native `.tar` microservice object using `npm run package`.
- Interfaced directly with the root local edge server and injected the deployment directly using the platform's `mcm/v1` deployment APIs via the terminal (`mimoe mim deploy`).
- By utilizing the headless APIs, we successfully bypassed standard Studio UI limitations and deployed directly to the system engine!

---

## 🔧 2. How to Re-Do It (Re-Deployment Guide)

If you need to re-compile or manually install this agent from scratch on a brand new mimOE node, follow these rigid execution steps:

1. **Launch the Engine**
   Ensure the `mimOE` background daemon is actively running or that you have launched **mimOE Studio**.
2. **Install Node Dependencies**
   Open your terminal in the root directory and run:
   ```bash
   npm install
   ```
3. **Compile the Edge Bundle**
   Transpile the JS code safely into the Webpack ES5 pipeline:
   ```bash
   npm run build
   ```
4. **Package the Edge Artifact**
   Convert the output to the necessary `.tar` microservice image:
   ```bash
   npm run package
   ```
   *(This outputs your microservice tarball inside the `./deploy` directory).*
5. **Push and Deploy to Node**
   You can either:
   - **(GUI Method)** Open *mimOE Studio*, choose *Import Project Folder*, point to this folder, and click the blue **`Deploy`** button!
   - **(CLI Method)** Push the image using `mimoe image push ./deploy/*.tar` followed by `mimoe mim deploy --image "..." --name my-agent --env MCM.BASE_API_PATH=/my-agent/v1` ... (injecting your MCM Keys).

---

## 🪄 3. How to Test the Live Application

I built completely standalone visual front-end testers to explicitly prove the native Microservice CORS routing and Server-Sent Events parsing functions perfectly! 

Once the agent is live on `http://localhost:8083`, simply open either of these HTML files natively in any web browser:

* **Standard Agent Tester (`index.html`)**
  - **Endpoint Hit:** `http://localhost:8083/api/my-agent/v1/chat/completions` (or similar depending on your Base API Path alias).
  - Clean, minimal testing playground for standard technical queries.

* **Hermione Granger UI (`hermione.html`)**
  - **Endpoint Hit:** `http://localhost:8083/api/hermione/v1/chat/hermione`
  - A gorgeous, aesthetic Glassmorphism-themed magical interface dressed dynamically in Gryffindor colors with ambient particle sparks. Ask her about Leviosa, library rules, or "muggle magic" technology!

### 🖼️ Live Previews
Here is the microservice successfully routing distinct inference requests directly through the local mimOE Edge Node outputs:

| Standard Edge Agent | Hermione Granger Agent | Platform Deployment |
| :---: | :---: | :---: |
| ![Default Agent](./docs/default_agent.png) | ![Hermione Agent](./docs/hermione_agent.png) | ![Studio / Deployment](./docs/studio_deployment.png) |

Enjoy!
