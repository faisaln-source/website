"use client";

import { Row, IconButton, SmartLink, Text } from "@once-ui-system/core";
import { googleReviewLink, social } from "@/resources";
import styles from "./Footer.module.scss";
import { openEmailClient } from "@/components/ui/EmailModal";

/** `year` comes from the server: reading the clock here breaks hydration once the year changes. */
export const Footer = ({ year }: { year: number }) => {
  return (
    <Row as="footer" fillWidth padding="8" horizontal="center" direction="column">
      <nav className={styles.top} aria-label="Footer">
        <div>
          {/* biome-ignore lint/performance/noImgElement: two small static logos swapped by theme */}
          <img className={styles.logoLight} src="/images/logo-light-trim.png" alt="MakeWise Digital Solutions" width={117} height={76} loading="lazy" />
          <img className={styles.logoDark} src="/images/logo-dark-trim.png" alt="MakeWise Digital Solutions" width={117} height={76} loading="lazy" />
          <p className={styles.muted}>Software, websites and resumes, built in Kerala, India.</p>
        </div>
        <ul className={styles.links}>
          <li><SmartLink href="/services">Services and pricing</SmartLink></li>
          <li><SmartLink href="/services/restaurant-pos-software">Restaurant POS</SmartLink></li>
          <li><SmartLink href="/services/dental-clinic-software">ClinicDesk</SmartLink></li>
          <li><SmartLink href="/services/custom-software">Custom software</SmartLink></li>
          <li><SmartLink href="/services/website-design">Website design</SmartLink></li>
          <li><SmartLink href="/about">About</SmartLink></li>
          {googleReviewLink && <li><SmartLink href={googleReviewLink}>Write a Google review</SmartLink></li>}
          <li><SmartLink href="https://wa.me/917012080365">WhatsApp +91 70120 80365</SmartLink></li>
        </ul>
      </nav>
      <Row
        className={styles.mobile}
        maxWidth="xl"
        fillWidth
        style={{ maxWidth: "min(1280px, 100%)" }}
        paddingY="8"
        paddingX="32"
        gap="16"
        horizontal="between"
        vertical="center"
        s={{
          direction: "column",
          horizontal: "center",
          align: "center",
        }}
      >
        <Text variant="body-default-s" onBackground="neutral-strong">
          <Text onBackground="neutral-weak">© {year} MakeWise Digital Solutions · +91 70120 80365 · </Text>
          <SmartLink
            href="mailto:makewisedigitalsolution@gmail.com"
            onClick={(e) => {
              e.preventDefault();
              openEmailClient({
                to: "makewisedigitalsolution@gmail.com",
                subject: "Inquiry - MakeWise Digital Solutions",
              });
            }}
          >
            makewisedigitalsolution@gmail.com
          </SmartLink>
        </Text>
        <Row gap="16" vertical="center">
          <SmartLink href="/privacy">Privacy</SmartLink>
          <SmartLink href="/terms">Terms</SmartLink>
        </Row>
        <Row gap="8">
          {social
            .filter((item) => item.essential)
            .map(
              (item) =>
                item.link && (
                  <IconButton
                    key={item.name}
                    href={item.link}
                    icon={item.icon}
                    tooltip={item.name}
                    size="s"
                    variant="ghost"
                  />
                ),
            )}
        </Row>
      </Row>
      <Row height="80" hide s={{ hide: false }} />
    </Row>
  );
};
