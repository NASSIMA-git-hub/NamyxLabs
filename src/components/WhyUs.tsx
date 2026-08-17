import { Brain, Code2, Rocket, Layers } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const features = [
  {
    icon: Brain,
    title: "Built with AI-first thinking",
    description:
      "Every product starts with the question: how can AI make this fundamentally better? We don't bolt AI on after the fact — we architect around it.",
  },
  {
    icon: Code2,
    title: "Developer-focused",
    description:
      "We build for engineers, by engineers. Clean APIs, intuitive workflows, and integrations that fit naturally into your existing stack.",
  },
  {
    icon: Rocket,
    title: "Fast shipping",
    description:
      "We move quickly and deliberately. Ship, measure, iterate. Our products go from idea to production in weeks, not quarters.",
  },
  {
    icon: Layers,
    title: "Modern stack",
    description:
      "TypeScript, Next.js, cutting-edge AI models, and cloud-native infrastructure. We use the best tools available and build on proven foundations.",
  },
];

export default function WhyUs() {
  return (
    <section id="about" className="bg-[#fafafa] px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-[#7c3aed]">
            Why NamyxLabs
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            The way software should be built
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            We combine deep technical craft with a bias for shipping.
            Here&apos;s what drives everything we do.
          </p>
        </AnimatedSection>

        <div className="mx-auto mt-16 grid max-w-5xl gap-8 sm:grid-cols-2">
          {features.map((feature, i) => (
            <AnimatedSection key={feature.title} delay={i * 0.1}>
              <div className="flex gap-5 rounded-2xl bg-white p-7 shadow-sm ring-1 ring-gray-100 transition-shadow hover:shadow-md">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#7c3aed]/10">
                  <feature.icon className="h-5 w-5 text-[#7c3aed]" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-gray-900">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {feature.description}
                  </p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
