"use client";

import React, { useEffect, useState } from "react";
import type { Experience, Profile, Project, Skill } from "@/types/portfolio";
import { publicApi } from "@/lib/api";
import {
  DEFAULT_EXPERIENCES,
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_SKILLS,
} from "@/lib/defaultData";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

interface PortfolioHomeClientProps {
  initialProfile?: Profile;
  initialSkills?: Skill[];
  initialProjects?: Project[];
  initialExperiences?: Experience[];
}

export function PortfolioHomeClient({
  initialProfile = DEFAULT_PROFILE,
  initialSkills = DEFAULT_SKILLS,
  initialProjects = DEFAULT_PROJECTS,
  initialExperiences = DEFAULT_EXPERIENCES,
}: PortfolioHomeClientProps) {
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [skills, setSkills] = useState<Skill[]>(initialSkills);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [experiences, setExperiences] =
    useState<Experience[]>(initialExperiences);

  useEffect(() => {
    let active = true;

    async function syncFromApi() {
      const [profRes, skillRes, projRes, expRes] = await Promise.allSettled([
        publicApi.get("/profile"),
        publicApi.get("/skills"),
        publicApi.get("/projects"),
        publicApi.get("/experiences"),
      ]);

      if (!active) return;

      if (profRes.status === "fulfilled" && profRes.value.data?.data) {
        setProfile(profRes.value.data.data);
      }
      if (
        skillRes.status === "fulfilled" &&
        Array.isArray(skillRes.value.data?.data)
      ) {
        setSkills(skillRes.value.data.data);
      }
      if (
        projRes.status === "fulfilled" &&
        Array.isArray(projRes.value.data?.data)
      ) {
        setProjects(projRes.value.data.data);
      }
      if (
        expRes.status === "fulfilled" &&
        Array.isArray(expRes.value.data?.data)
      ) {
        setExperiences(expRes.value.data.data);
      }
    }

    syncFromApi();
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection profile={profile} />
        <AboutSection profile={profile} />
        <SkillsSection skills={skills} />
        <ProjectsSection projects={projects} />
        <ExperienceSection experiences={experiences} />
        <ContactSection profile={profile} />
      </main>
      <Footer profile={profile} />
    </div>
  );
}
