type FAQItem = {
  question: string;
  answer: string;
};

export function FAQ({ items }: { items: readonly FAQItem[] }) {
  return (
    <section aria-labelledby="faq-heading">
      <h2 id="faq-heading" className="font-display text-3xl font-bold uppercase text-white">
        FAQ
      </h2>
      <div className="mt-5 divide-y divide-white/10 rounded-lg border border-white/10 bg-white/[0.04]">
        {items.map((item) => (
          <details key={item.question} className="group p-5">
            <summary className="cursor-pointer list-none font-semibold text-white">
              <span className="inline-flex w-full items-center justify-between gap-4">
                {item.question}
                <span className="text-blue-200 transition group-open:rotate-45">+</span>
              </span>
            </summary>
            <p className="mt-3 text-sm leading-6 text-slate-300">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
