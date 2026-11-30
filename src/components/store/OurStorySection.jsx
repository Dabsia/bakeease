import React from "react";
import { motion } from "framer-motion";
import bread3 from "../../assets/bread2.jpg";
import { useLanguage } from "../../context/LanguageContext";

export default function OurStorySection() {
  const { t } = useLanguage();

  return (
    <section className="bg-secondary py-16 md:py-24 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 flex justify-center">
          <img
            src={bread3}
            alt="Stacked banana bread slices"
            className="rounded-2xl shadow-xl max-w-sm w-full object-cover"
          />
        </div>
        <div className="flex-1">
          <h2 className="font-heading text-3xl md:text-5xl font-black text-foreground mb-4">
            {t("story.title")}
          </h2>
          <h3 className="font-heading text-xl md:text-2xl font-bold text-primary mb-6">
            {t("story.subtitle")}
          </h3>
          <p className="font-body text-muted-foreground max-w-md leading-relaxed mb-4">
            {t("story.intro")}
          </p>
          <p className="font-body text-muted-foreground max-w-md leading-relaxed mb-4">
            {t("story.p1")}
          </p>
          <p className="font-body text-muted-foreground max-w-md leading-relaxed">
            {t("story.p2")}
          </p>
        </div>
      </div>
    </section>
  );
}
