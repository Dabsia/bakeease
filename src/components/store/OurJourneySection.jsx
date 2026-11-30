import React from "react";
import { motion } from "framer-motion";
import smoothie from "../../assets/smoothie.jpg";
import { useLanguage } from "../../context/LanguageContext";

const journeySteps = [
  { number: "01", titleKey: "journey.1.title", textKey: "journey.1.text" },
  { number: "02", titleKey: "journey.2.title", textKey: "journey.2.text" },
  { number: "03", titleKey: "journey.3.title", textKey: "journey.3.text" },
  { number: "04", titleKey: "journey.4.title", textKey: "journey.4.text" },
];

export default function OurJourneySection() {
  const { t } = useLanguage();

  return (
    <section className="bg-background py-16 md:py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl md:text-5xl font-black text-foreground mb-4">
            {t("journey.title")}
          </h2>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-12 mb-16">
          <div className="flex-1 flex justify-center">
            <img
              src={smoothie}
              alt="Delicious fruit smoothie"
              className="rounded-2xl shadow-xl max-w-sm w-full object-cover"
            />
          </div>
          <div className="flex-1 space-y-8">
            {journeySteps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <div className="flex items-start gap-4">
                  <span className="font-heading text-2xl font-black text-primary flex-shrink-0">
                    {step.number}
                  </span>
                  <div>
                    <h4 className="font-heading text-lg font-bold text-foreground mb-2">
                      {t(step.titleKey)}
                    </h4>
                    <p className="font-body text-muted-foreground text-sm leading-relaxed">
                      {t(step.textKey)}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="bg-secondary rounded-2xl p-8 md:p-12 text-center">
          <h3 className="font-heading text-2xl md:text-3xl font-black text-foreground mb-6">
            {t("journey.promise.title")}
          </h3>
          <p className="font-body text-muted-foreground max-w-2xl mx-auto mb-8 leading-relaxed">
            {t("journey.promise.text")}
          </p>
          <p className="font-heading text-lg font-bold text-primary">
            {t("journey.tagline")}
          </p>
        </div>
      </div>
    </section>
  );
}
