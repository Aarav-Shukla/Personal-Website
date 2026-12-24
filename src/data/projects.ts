import type { Project } from "@/types";
export const projects: Project[] = [
  {
    slug: "store-management",
    image: "/images/store-management.svg",
    imageAlt: "Illustration of a storefront with inventory boxes and a receipt",
    title: "Store Management System",
    status: "Built",
    stack: ["Python", "React", "FastAPI", "PostgreSQL"],
    repo: "https://github.com/Aarav-Shukla/store_management",
    demo: "https://store-management-beta-beryl.vercel.app",
    summary: "A point-of-sale system that tracks inventory across five stores.",
    overview:
      "I built a retail app where employees can check stock at other stores, process sales, and look up past transactions.",
    problem:
      "What happens when two cashiers try to sell the last item on the shelf at the same time?",
    solution:
      "I used PostgreSQL row locks and atomic transactions to prevent concurrent checkouts from selling the same unit twice.",
    architecture:
      "The React client runs on Vercel. It calls a FastAPI service on Render backed by PostgreSQL.",
    decisions:
      "I separated permissions for employees, store managers, and regional managers so each role could access the stores and operations it needed.",
    tradeoffs:
      "Locking an inventory row keeps checkout consistent, but a second checkout for the same item may have to wait.",
    contributions:
      "I designed the database schema and built the APIs for inventory, product availability, and sales analytics.",
  },
  {
    slug: "crypto-exchange",
    image: "/images/crypto-exchange.svg",
    imageAlt: "Illustrative candlestick chart with trading volume",
    repo: "https://github.com/Aarav-Shukla/crypto-exchange",
    title: "Crypto Exchange",
    summary:
      "A simulated market with an order book, matching engine, and live updates.",
    status: "In the works",
    stack: ["C++", "Python", "FastAPI", "Next.js", "TypeScript", "CMake"],
    overview:
      "I plan to build a simulated exchange to study how orders turn into trades. All balances will be simulated.",
    problem:
      "Two orders can compete for the same liquidity. How can each participant see a consistent balance and a fair execution order?",
    solution:
      "Start with a single market. Reserve funds when an order is accepted, match by price and then arrival time, and release unused funds on cancellation.",
    architecture:
      "Proposed flow: order validation → sequential matching engine → execution log → balance and market data views.",
    decisions:
      "I’ll test integer price ticks and quantity units so rounding can’t introduce funds during settlement.",
    challenges:
      "I want to replay partial fills, cancellations, and repeated requests and check that total funds are conserved after every event.",
    tradeoffs:
      "A single writer simplifies ordering but limits throughput. Measuring queue delays would help decide when to partition by market.",
  },
  {
    slug: "pgn-web-platform",
    image: "/images/pgn-web-platform.svg",
    imageAlt: "Phi Gamma Nu chapter building connected to member profiles",
    title: "PGN Web Platform",
    summary: "A public website and member portal for Phi Gamma Nu.",
    status: "In the works",
    stack: [],
    overview:
      "I’m working with Phi Gamma Nu’s tech team to plan updates to the chapter’s public website and internal member management tools.",
    problem:
      "Visitors need public chapter information while members and administrators need different levels of access to internal records.",
    solution:
      "Separate the public pages from a member portal with dedicated workflows for chapter administrators.",
    architecture:
      "Proposed structure: public content, a member area, and server-side checks for every administrative operation.",
    tradeoffs:
      "Sharing one application would reduce maintenance while making it important to test the boundary between cached public content and private data.",
  },
];
