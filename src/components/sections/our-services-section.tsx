import Image from "next/image";
import { services } from "@/data/services";

const serviceAltText: Record<string, string> = {
  "lcd-replacement":
    "Smartphone with a damaged display and coloured lines requiring screen replacement",
  "battery-replacement":
    "Opened smartphone showing a swollen battery requiring replacement",
  "backglass-replacement":
    "iPhone with severely cracked rear glass",
  "motherboard-repair":
    "Forte Fix technician performing smartphone motherboard repair using a microscope",
  "glass-repair":
    "Smartphone with cracked front glass and a functioning display",
  others:
    "Forte Fix technician performing smartphone repair at a workbench",
};

export default function OurServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-white px-4 py-12 md:px-10 md:py-24"
    >
      <div className="mx-auto max-w-[1200px]">
        <h2
          id="services-heading"
          className="text-center text-[32px] font-bold leading-tight text-black md:text-[44px]"
        >
          Our Service
        </h2>

        <div className="mt-8 grid sm:mt-12 grid-cols-2 gap-x-3 gap-y-7 sm:gap-x-8 sm:gap-y-12 md:mt-16 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16">
          {services.map((service) => (
            <article
              key={service.id}
              className="flex flex-col items-center"
            >
              <div className="relative aspect-[3/4] w-full max-w-[400px] overflow-hidden">
                <Image
                  src={`/images/services/${service.id}.webp`}
                  alt={serviceAltText[service.id] ?? service.title}
                  fill
                  sizes="(max-width: 639px) min(400px, calc(100vw - 40px)), (max-width: 1023px) 45vw, (max-width: 1279px) 30vw, 374px"
                  className={
                    service.id === "motherboard-repair"
                      ? "object-cover object-center"
                      : "object-cover object-center"
                  }
                  loading="lazy"
                />
              </div>

              <h3 className="mt-3 text-center text-[12px] font-bold leading-snug tracking-[0.3px] sm:mt-5 sm:text-base sm:tracking-[1px] text-black md:text-xl">
                {service.title}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}