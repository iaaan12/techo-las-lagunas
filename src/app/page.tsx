"use client";

import * as React from "react";
import { SiteNav } from "@/components/site-nav";
import { FloatingActions, SiteFooter } from "@/components/floating-actions";
import { ServiceWorkerRegister } from "@/components/sw-register";
import { WelcomeModal } from "@/components/welcome-modal";
import { CustomCursor } from "@/components/custom-cursor";
import { SectionCheckpoints } from "@/components/section-checkpoints";
import { StickyCredentialCTA } from "@/components/sticky-credential-cta";
import { Hero } from "@/sections/hero";
import { WhatYouWillLive } from "@/sections/what-you-will-live";
import { RolesVideo } from "@/sections/roles-video";
import { WeekendTimeline } from "@/sections/weekend-timeline";
import { SmartPackingChecklist } from "@/sections/smart-packing-checklist";
import { PreArrivalChecklist } from "@/sections/pre-arrival-checklist";
import { WhatNotToBring } from "@/sections/what-not-to-bring";
import { ViviendaSection } from "@/sections/vivienda-section";
import { SafetyRules } from "@/sections/safety-rules";
import { SelfCare } from "@/sections/self-care";
import { CommunityGuidelines } from "@/sections/community-guidelines";
import { CoexistenceRules } from "@/sections/coexistence-rules";
import { KnowTheBarrio } from "@/sections/know-the-barrio";
import { EmergencyContacts } from "@/sections/emergency-contacts";
import { FAQ } from "@/sections/faq";
import { Glossary } from "@/sections/glossary";
import { SituationSimulator } from "@/sections/situation-simulator";
import { AchievementsGallery } from "@/sections/achievements-gallery";
import { MinigameAccessCard } from "@/components/minigame-access-card";
import { CredentialSection } from "@/sections/credential/credential-section";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <CustomCursor />
      <SiteNav />
      <main className="flex-1">
        <Hero />
        <WhatYouWillLive />
        <RolesVideo />
        <WeekendTimeline />
        <SmartPackingChecklist />
        <PreArrivalChecklist />
        <WhatNotToBring />
        <ViviendaSection />
        <SafetyRules />
        <SelfCare />
        <CommunityGuidelines />
        <CoexistenceRules />
        <KnowTheBarrio />
        <EmergencyContacts />
        <FAQ />
        <Glossary />
        <SituationSimulator />
        <AchievementsGallery />
        <MinigameAccessCard />
        <CredentialSection />
      </main>
      <SiteFooter />
      <FloatingActions />
      <SectionCheckpoints />
      <StickyCredentialCTA />
      <WelcomeModal />
      <ServiceWorkerRegister />
    </div>
  );
}
