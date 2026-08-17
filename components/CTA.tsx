import { ArrowRight } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

export default function CTA() {
  return (
    <section id="contact" className="bg-[#0a0a0a] px-6 py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <AnimatedSection className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to see what we&apos;re building?
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            Whether you&apos;re curious about our products or want to explore a
            partnership, we&apos;d love to hear from you.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#products"
              className="inline-flex items-center gap-2 rounded-full bg-[#7c3aed] px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-[#6d28d9] hover:shadow-lg hover:shadow-[#7c3aed]/30"
            >
              Explore products
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="mailto:hello@namyxlabs.com"
              className="inline-flex items-center rounded-full border border-gray-700 px-7 py-3.5 text-sm font-semibold text-gray-300 transition-all hover:border-gray-500 hover:text-white"
            >
              Get in touch
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
