"use client";

import { motion } from "motion/react";
import { SectionHeader } from "@/components/common";
import { skillsData } from "@/constant/skills";

import { SkillChip } from "./_components/SkillChip";

export const SkillsSection = () => {
  return (
    <section
      id="skills"
      className="relative w-full select-none py-24 md:py-32"
    >
      <div className="mx-auto w-full max-w-5xl px-6 md:px-12 lg:px-20">
        <div className="mb-20 md:mb-24">
          <SectionHeader number="03" title="Skills" align="right" />
        </div>

        <motion.dl
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col gap-8 md:gap-6"
        >
          {skillsData.map((skillCategory) => (
            <div
              key={skillCategory.title}
              className="grid grid-cols-1 gap-3 md:grid-cols-[13rem_1fr] md:gap-6 md:items-start"
            >
              <dt className="font-mono text-xs font-semibold uppercase tracking-widest text-primary/60 md:pt-3">
                {skillCategory.title}
              </dt>
              <dd className="flex flex-wrap gap-2.5 md:gap-3">
                {skillCategory.data.map((skill) => (
                  <SkillChip
                    key={skill.title}
                    LogoComponent={skill.logoComponent}
                    color={skill.color ?? "#ffffff"}
                    title={skill.title}
                  />
                ))}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
};
