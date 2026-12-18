import Image from "next/image";

import styles from "./payment-partners.module.css";

const partners = [
  {
    name: "SPayLater",
    image: "/images/partners/spaylater.webp",
    width: 150,
  },
  {
    name: "Atome",
    image: "/images/partners/atome.webp",
    width: 180,
  },
  {
    name: "Visa",
    image: "/images/partners/visa.webp",
    width: 135,
  },
  {
    name: "Mastercard",
    image: "/images/partners/mastercard.webp",
    width: 85,
  },
  {
    name: "PayLater by Grab",
    image: "/images/partners/grab-paylater.webp",
    width: 250,
  },
];

export default function PaymentPartnersSection() {
  return (
    <section
      aria-label="Flexible payment options"
      className={styles.section}
    >
      <div className={styles.viewport}>
        <div className={styles.track}>
          {[0, 1, 2, 3].map((group) => (
            <div
              key={group}
              className={styles.group}
              aria-hidden={group > 0 ? true : undefined}
            >
              {partners.map((partner) => (
                <div
                  key={partner.name}
                  className={styles.logo}
                  style={{ width: partner.width }}
                >
                  <Image
                    src={partner.image}
                    alt={group === 0 ? partner.name : ""}
                    fill
                    sizes={`${partner.width}px`}
                    className={styles.image}
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}