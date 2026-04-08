# Core Print-on-Demand Platform
> Last updated: 2026-04-08
## Overview
The Rabot Print-on-Demand platform serves as a self-hosted solution for supply chain companies, enabling them to manage product design, cataloging, and order fulfillment efficiently.
## How It Works
The platform is built using a Node.js/Express backend and a Next.js frontend, utilizing Tailwind for styling. Key components include the `ProductDesigner` for design creation, `ProductCatalog` for displaying product variants, and `OrderRoutingService` for managing order flow to print providers. The `MockupGenerator` utilizes the Canvas API to create product images dynamically.
## Configuration
No configuration required.
## Usage
To run the platform, clone the repository and execute `npm install` followed by `npm run dev` to start the server.
## References
- Closes issue #1