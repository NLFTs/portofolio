# NLFTs Portfolio Engine

[![Nuxt UI](https://img.shields.io/badge/Made%20with-Nuxt%20UI-00DC82?logo=nuxt&labelColor=020420)](https://ui.nuxt.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Maintained by NLFTs](https://img.shields.io/badge/Maintained%20by-NLFTs-blue)](https://nlfts.dev)

A production-ready, feature-rich portfolio engine built on top of the open-source **Nuxt UI Portfolio Template**, heavily extended, enhanced, and maintained by the **NLFTs Community**.

- **Live Demo**: [destkaa.nlfts.dev](https://destkaa.nlfts.dev)
- **Documentation**: [developer.nlfts.dev/product/portofolio-nuxt](https://developer.nlfts.dev/product/portofolio-nuxt)

<a href="https://destkaa.nlfts.dev" target="_blank">
  <picture>
    <img alt="NLFTs Portfolio Template" src="/og.png">
  </picture>
</a>

---

## 📌 Acknowledgments & Attribution

This repository is derived from the official [Nuxt UI Portfolio Template](https://github.com/nuxt-ui-pro/portfolio) licensed under the **MIT License**. It has been further developed, enhanced, and tuned for production deployment by the **NLFTs Community**.

---

## 🚀 Key Improvements by NLFTs

- **Production-Ready Containerization**: Dockerfile & Devcontainer setup with multi-stage builds (`node:22-alpine` & `pnpm`).
- **Enhanced DX**: Full `.devcontainer` configuration for VS Code and GitHub Codespaces.
- **Optimized Build & SSR**: Production Nitro server runtime configuration.
- **Robust Type & Lint System**: Strict Vue/Nuxt type checking and ESLint standard compliance.

---

## 💻 Quick Start

### 1. Local Setup

```bash
# Clone the repository
git clone https://github.com/NLFTs/portofolio.git
cd portofolio

# Install dependencies
pnpm install

# Start development server
pnpm dev
```

### 2. Development via Docker / Devcontainer

Open this project in VS Code with the **Dev Containers** extension enabled, or run:

```bash
docker build -t nlfts-portfolio -f .devcontainer/Dockerfile .
docker run -p 3000:3000 nlfts-portfolio
```

---

## 🏭 Production Build & Running

Build the production application with Nitro:

```bash
pnpm build
```

Preview locally:

```bash
pnpm preview
```

Run output directly with Node:

```bash
node .output/server/index.mjs
```

---

## 📜 License

Distributed under the MIT License. See [`LICENSE`](./LICENSE) for details.
