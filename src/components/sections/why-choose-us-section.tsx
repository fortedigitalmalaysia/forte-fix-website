import Image from "next/image";

const features = [
  {
    id: "fast-repair",
    title: "Fast Phone Repair",
    icon: "/images/features/fast-phone-repair.svg",
  },
  {
    id: "experienced-technician",
    title: "Experienced Technician",
    icon: "/images/features/experienced-technician.svg",
  },
  {
    id: "affordable-price",
    title: "Affordable Price",
    icon: "/images/features/affordable-price.svg",
  },
];

export default function WhyChooseUsSection() {
  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="bg-white px-5 py-12 md:px-10 md:py-16"
    >
      <div className="mx-auto max-w-[1200px]">
        <h2
          id="why-choose-us-heading"
          className="mx-auto max-w-[1000px] text-balance text-center text-[26px] font-bold leading-tight text-black md:text-[36px] lg:text-[40px]"
        >
          <span className="lg:block">
            Reliable Mobile Phone Repair
          </span>{" "}
          <span className="lg:block">
            Services You Can Trust
          </span>
        </h2>

        <div className="mx-auto mt-8 grid max-w-[340px] grid-cols-1 gap-5 sm:max-w-none sm:grid-cols-3 sm:gap-6 md:mt-10 lg:gap-10">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="flex items-center gap-5 sm:flex-col sm:gap-0 sm:text-center"
            >
              <Image
                src={feature.icon}
                alt=""
                width={120}
                height={120}
                unoptimized
                className="h-20 w-20 shrink-0 sm:h-[100px] sm:w-[100px] lg:h-[120px] lg:w-[120px]"
              />

              <h3 className="text-lg font-bold leading-snug text-black sm:mt-4 md:text-xl lg:text-2xl">
                {feature.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}