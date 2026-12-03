"use client";

import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import type { InvitationActions, InvitationPage } from "./types";
import { wedding } from "../data";
import { Ornament } from "../components/artwork";
import { photoPages } from "./photo-pages";
import { attirePage } from "./attire";
import giftBoxes from "../assets/design/gift-boxes-white.webp";

export function detailPages({ copyHashtag, copied, copyError }: InvitationActions): InvitationPage[] {
  const galleryPhotos = wedding.galleryPhotos.slice(0, 30 - Math.min(30, wedding.storyPhotos.length));
  return [
    ...photoPages(galleryPhotos, "Our moments", "our-moments"),
    attirePage(),
    {
      id: "gifts",
      label: "A Note on Gifts",
      tone: "white",
      content: (
        <div className="op-gifts-page flex flex-col items-center gap-4 [@media(max-height:740px)]:gap-2">
          <span aria-hidden="true" className="op-gift-illustration mb-3 block aspect-[660/425] w-[180px] max-w-full sm:w-[220px]" style={{ maskImage: `url(${giftBoxes.src})`, WebkitMaskImage: `url(${giftBoxes.src})` }} />
          <h2 className="op-gift-heading flex flex-col items-center" aria-label="Gift Note">
            <span className="op-gift-script" aria-hidden="true">Gift</span>
            <span className="op-gift-serif" aria-hidden="true">NOTE</span>
          </h2>
          <div className="op-gift-copy space-y-2">
            <p className="op-body whitespace-pre-line">{wedding.gifts.message}</p>
            {wedding.gifts.registryMessage && <p className="op-body">{wedding.gifts.registryMessage}</p>}
          </div>
          {wedding.gifts.registryQr && <figure className="w-fit">
            <a
              href={wedding.gifts.registryQr}
              target="_blank"
              rel="noreferrer"
              aria-label="Open a larger gift registry QR code (opens in a new tab)"
              data-op-reveal
              className="op-registry-qr relative block aspect-square w-[220px] overflow-hidden mix-blend-multiply focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--op-olive)] [@media(max-height:740px)]:w-[200px]"
            >
              <Image
                src={wedding.gifts.registryQr}
                alt={`QR code for ${wedding.title}’s gift registry`}
                fill
                sizes="220px"
                unoptimized
                className="object-contain p-1"
              />
            </a>
            <figcaption data-op-reveal className="mt-2 text-[11px] leading-relaxed text-[var(--op-muted)]">
              Scan to view our gift registry.
              <br />
              Tap the code to enlarge.
            </figcaption>
          </figure>}
          {wedding.gifts.registryUrl && (
            <a
              className="op-button inline-flex items-center justify-center gap-[14px] min-h-11 py-[15px] px-6 mt-[26px] op-button-outline"
              href={wedding.gifts.registryUrl}
              target="_blank"
              rel="noreferrer"
            >
              View registry <ArrowUpRight size={15} />
            </a>
          )}
          <Ornament className="op-ornament !m-0 [@media(max-height:740px)]:hidden" />
        </div>
      ),
    },
    ...(wedding.hashtag
      ? [
          {
            id: "share-the-joy",
            label: "Share the joy",
            content: (
              <div>
                <h2 className="op-heading">Share the joy</h2>
                <p className="op-body">
                  We’d love to see the day through your eyes. When sharing your
                  photos, use our wedding hashtag.
                </p>
                <button
                  className="op-text-button inline-flex items-center justify-center gap-[14px] min-h-11 py-[10px] px-0 mt-6"
                  onClick={copyHashtag}
                >
                  {wedding.hashtag} {copied && <Check size={16} />}
                </button>
                <p role="status" className="op-body">
                  {copied
                    ? "Hashtag copied."
                    : copyError
                      ? "Please select and copy the hashtag above."
                      : ""}
                </p>
              </div>
            ),
          },
        ]
      : []),
  ];
}
