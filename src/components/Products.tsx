import { Bug, Newspaper, ArrowUpRight } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const products = [
  {
    name: "Culprit",
    description:
      "AI-powered root cause analysis for production bugs. Connects to GitHub, error trackers, and logs to instantly find what broke and why — so your team stops guessing and starts fixing.",
    icon: Bug,
    href: "https://culprit-web-eight.vercel.app/",
    gradient: "from-[#7c3aed]/10 to-[#a78bfa]/5",
    iconBg: "bg-[#7c3aed]/10",
    iconColor: "text-[#7c3aed]",
  },
  {
    name: "SynapseHub",
    description:
      "AI news intelligence platform with automated weekly reports. Curates, summarizes, and delivers the insights your team needs to stay ahead — without drowning in tabs.",
    icon: Newspaper,
    href: "https://www.synapsehub.site/",
    gradient: "from-violet-500/10 to-purple-500/5",
    iconBg: "bg-violet-500/10",
    iconColor: "text-violet-500",
  },
];

export default function Products() {
  return (
    <section id="products" className="bg-white px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#7c3aed]">
            Products
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Tools engineered to solve real problems
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Every product we build starts with a pain point we&apos;ve lived
            through. These aren&apos;t experiments — they&apos;re
            production-ready tools built for engineering teams.
          </p>
        </AnimatedSection>

        <div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-2">
          {products.map((product, i) => (
            <AnimatedSection key={product.name} delay={i * 0.15}>
              <div
                className={`group relative flex h-full flex-col rounded-2xl border border-gray-200 bg-gradient-to-br ${product.gradient} p-8 transition-all hover:shadow-xl hover:shadow-gray-200/50`}
              >
                <div
                  className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl ${product.iconBg}`}
                >
                  <product.icon
                    className={`h-6 w-6 ${product.iconColor}`}
                  />
                </div>

                <h3 className="text-xl font-bold text-gray-900">
                  {product.name}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-600">
                  {product.description}
                </p>

                <a
                  href={product.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#7c3aed] transition-colors hover:text-[#6d28d9]"
                >
                  Learn more
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
