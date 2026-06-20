import { services, type ServiceGroup } from "@/lib/site";
import { ServiceCard } from "./ServiceCard";

const groups: ServiceGroup[] = ["Interior", "Exterior", "Additional Services"];

export function PricingSection({ featuredOnly = false }: { featuredOnly?: boolean }) {
  if (featuredOnly) {
    return (
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services
          .filter((service) => service.featured)
          .slice(0, 6)
          .map((service) => (
            <ServiceCard key={service.name} service={service} />
          ))}
      </div>
    );
  }

  return (
    <div className="grid gap-10">
      {groups.map((group) => (
        <section key={group} aria-labelledby={`${group.replace(/\s+/g, "-").toLowerCase()}-services`}>
          <h2 id={`${group.replace(/\s+/g, "-").toLowerCase()}-services`} className="font-display text-3xl font-bold uppercase text-white">
            {group}
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services
              .filter((service) => service.group === group)
              .map((service) => (
                <ServiceCard key={service.name} service={service} />
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
