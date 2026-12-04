"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig } from "motion/react";
import EnvelopeIntro from "./EnvelopeIntro";
import Navigation from "./Navigation";
import InvitationMotion from "./motion/InvitationMotion";
import ScrollAtmosphere from "./motion/ScrollAtmosphere";
import BackgroundMusic, { type BackgroundMusicHandle } from "./BackgroundMusic";
import OpeningMedia from "../sections/OpeningMedia";
import Hero from "../sections/Hero";
import Countdown from "../sections/Countdown";
import Gallery from "./Gallery";
import OurStory from "../sections/OurStory";
import WeddingProgram from "../sections/WeddingProgram";
import PhotoBreak from "./PhotoBreak";
import Entourage from "../sections/Entourage";
import Venues from "../sections/Venues";
import MovingPhotoStrips from "../sections/MovingPhotoStrips";
import Attire from "../sections/Attire";
import PhotoMemories from "../sections/PhotoMemories";
import Sharing from "../sections/Sharing";
import Gifts from "../sections/Gifts";
import OtherDetails from "../sections/OtherDetails";
import FAQ from "../sections/FAQ";
import AfterFaqSlideshow from "../sections/AfterFaqSlideshow";
import MemoryMosaic from "../sections/MemoryMosaic";
import RsvpSection from "../sections/RsvpSection";
import SeatFinder from "../sections/SeatFinder";
import Footer from "./Footer";
import { photoAfterEntourage, photoAfterGifts, photoAfterOtherDetails, photoAfterTimeline } from "../data/photo-break-media";
import { program, wedding } from "../data/wedding";

export default function Invitation() {
  const [preparing,setPreparing]=useState(false);
  const [opened,setOpened]=useState(false);
  const main=useRef<HTMLElement>(null);
  const music=useRef<BackgroundMusicHandle>(null);
  const prepare=useCallback(()=>{setPreparing(true);void music.current?.play();},[]);
  const finishOpening=useCallback(()=>setOpened(true),[]);
  useEffect(()=>{if(opened)main.current?.focus({preventScroll:true});},[opened]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="ben-aj-invitation min-h-svh overflow-x-clip bg-[rgb(var(--ba-olive-shadow))] text-[rgb(var(--ba-ink))]">
        {!opened && <EnvelopeIntro onOpening={prepare} onOpened={finishOpening} />}
        {(preparing || opened) && <div inert={!opened} aria-hidden={!opened} style={{visibility:opened?"visible":"hidden"}}>
          <InvitationMotion active={opened}>
            <ScrollAtmosphere />
            <Navigation />
            <main ref={main} tabIndex={-1} className="outline-none">
              <OpeningMedia />
              <Hero active={opened} />
              <Countdown />
              <Gallery />
              <OurStory />
              <WeddingProgram events={[...program]} />
              <PhotoBreak photo={photoAfterTimeline} fitOnMobile />
              <Entourage />
              <PhotoBreak photo={photoAfterEntourage} fitOnMobile />
              <Venues />
              <MovingPhotoStrips />
              <Attire />
              <PhotoMemories />
              <Sharing />
              <Gifts />
              <PhotoBreak photo={photoAfterGifts} fitOnMobile />
              <OtherDetails />
              <PhotoBreak photo={photoAfterOtherDetails} fitOnMobile />
              <FAQ />
              <AfterFaqSlideshow />
              <SeatFinder />
              <MemoryMosaic />
              <RsvpSection />
            </main>
            <Footer groom={wedding.groom} bride={wedding.bride} dateDisplay={wedding.dateDisplay} hashtag="" />
          </InvitationMotion>
        </div>}
        <BackgroundMusic ref={music} visible={opened} />
        <noscript><div className="fixed inset-x-5 bottom-5 z-[110] bg-[rgb(var(--ba-paper))] p-5 text-center"><p>Ben &amp; AJ · {wedding.dateDisplay}</p><p>Entrance {wedding.entrance}; ceremony {wedding.ceremonyTime} at {wedding.ceremony}, Tagaytay. Enable JavaScript to open the full invitation.</p></div></noscript>
      </div>
    </MotionConfig>
  );
}
