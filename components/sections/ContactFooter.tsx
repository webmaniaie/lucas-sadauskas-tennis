"use client";

import Image from "next/image";
import { Facebook, Instagram, Linkedin, Mail, Phone, Youtube } from "lucide-react";
import { coachConfig } from "@/config/site.config";
import MagneticButton from "@/components/MagneticButton";
import { useBookingStore } from "@/store/booking-store";

export default function ContactFooter() {
  const openBooking = useBookingStore((state) => state.openBooking);
  const fullName = `${coachConfig.coach.firstName} ${coachConfig.coach.lastName}`;

  return (
    <footer id="contact" aria-label={coachConfig.copy.sections.contact} className="relative overflow-hidden border-t border-on-deep/10 bg-deep">
      <div className="container-shell grid gap-10 py-16 lg:grid-cols-[1fr_.74fr] lg:py-24">
        <div>
          <p className="eyebrow mb-6">{coachConfig.copy.sections.contact}</p>
          <h2 className="display-type max-w-4xl text-[clamp(5rem,14vw,14rem)]">
            {coachConfig.copy.contactHeadline}
          </h2>
          <MagneticButton
            type="button"
            className="mt-8"
            onClick={openBooking}
          >
            {coachConfig.copy.ctas.book}
          </MagneticButton>
        </div>

        <div className="grid gap-4">
          <div className="relative min-h-[280px] overflow-hidden rounded-md border border-on-deep/10">
            <Image
              src={coachConfig.contacts.location.mapImage.src}
              alt={coachConfig.contacts.location.mapImage.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
          <div className="dark-panel rounded-md p-6">
            <p className="text-xl font-black uppercase tracking-[0.12em]">
              {coachConfig.contacts.location.name}
            </p>
            <p className="mt-2 text-on-deep/60">{coachConfig.contacts.location.address}</p>
            <div className="mt-6 grid gap-3 text-sm font-bold uppercase tracking-[0.12em] text-on-deep/70">
              {coachConfig.contacts.email ? (
                <a className="flex items-center gap-3 hover:text-accent" href={`mailto:${coachConfig.contacts.email}`}>
                  <Mail className="h-4 w-4" /> {coachConfig.contacts.email}
                </a>
              ) : null}
              <a className="flex items-center gap-3 hover:text-accent" href={`tel:${coachConfig.contacts.phone}`}>
                <Phone className="h-4 w-4" /> {coachConfig.contacts.phone}
              </a>
            </div>
            <div className="mt-6 flex gap-3">
              {coachConfig.contacts.socials.instagram ? (
                <a className="icon-button" href={coachConfig.contacts.socials.instagram} aria-label="Instagram">
                  <Instagram className="h-5 w-5" />
                </a>
              ) : null}
              {coachConfig.contacts.socials.linkedin ? (
                <a className="icon-button" href={coachConfig.contacts.socials.linkedin} aria-label="LinkedIn">
                  <Linkedin className="h-5 w-5" />
                </a>
              ) : null}
              {coachConfig.contacts.socials.facebook ? (
                <a className="icon-button" href={coachConfig.contacts.socials.facebook} aria-label="Facebook">
                  <Facebook className="h-5 w-5" />
                </a>
              ) : null}
              {coachConfig.contacts.socials.youtube ? (
                <a className="icon-button" href={coachConfig.contacts.socials.youtube} aria-label="YouTube">
                  <Youtube className="h-5 w-5" />
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      <div className="container-shell border-t border-on-deep/10 py-8">
        <p
          aria-hidden="true"
          className="display-type pointer-events-none select-none text-[clamp(5rem,18vw,20rem)] leading-none text-on-deep/35"
        >
          {fullName}
        </p>
        <div className="flex flex-col justify-between gap-4 pt-5 text-xs font-black uppercase tracking-[0.16em] text-on-deep/45 md:flex-row">
          <p>Copyright {new Date().getFullYear()} {fullName}</p>
          <p>Template-ready coach website</p>
        </div>
      </div>
    </footer>
  );
}
