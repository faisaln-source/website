"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useState } from "react";

import { Fade, Flex, Line, Row, ToggleButton } from "@once-ui-system/core";

import { routes, display, person, about, blog, work, gallery } from "@/resources";
import type { IconName } from "@/resources/icons";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Header.module.scss";

type TimeDisplayProps = {
  timeZone: string;
  locale?: string; // Optionally allow locale, defaulting to 'en-GB'
};

const TimeDisplay: React.FC<TimeDisplayProps> = ({ timeZone, locale = "en-GB" }) => {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
      };
      const timeString = new Intl.DateTimeFormat(locale, options).format(now);
      setCurrentTime(timeString);
    };

    updateTime();
    const intervalId = setInterval(updateTime, 1000);

    return () => clearInterval(intervalId);
  }, [timeZone, locale]);

  return <>{currentTime}</>;
};

export default TimeDisplay;

// Pages in the menu, in order. A page shows when its route is enabled in
// src/resources/once-ui.config.ts; add a page here to give it a menu item.
const navItems: { href: string; route: keyof typeof routes; icon: IconName; label: string }[] = [
  { href: "/#work", route: "/", icon: "gallery", label: "Work" },
  { href: "/services", route: "/services", icon: "grid", label: work.label },
  { href: "/about", route: "/about", icon: "person", label: about.label },
  { href: "/blog", route: "/blog", icon: "book", label: blog.label },
  { href: "/gallery", route: "/gallery", icon: "gallery", label: gallery.label },
];

const onNavClick = (href: string) => {
  // On the home page a section link has to lift the hero first
  if (href.startsWith("/#")) window.dispatchEvent(new CustomEvent("makewise:show-section", { detail: href.slice(2) }));
  else window.scrollTo({ top: 0, behavior: "instant" });
};

export const Header = () => {
  const pathname = usePathname() ?? "";

  return (
    <>
      <Fade s={{ hide: true }} fillWidth position="fixed" height="80" zIndex={9} />
      <Fade
        hide
        s={{ hide: false }}
        fillWidth
        position="fixed"
        bottom="0"
        to="top"
        height="80"
        zIndex={9}
      />
      <Row
        fitHeight
        className={styles.position}
        position="sticky"
        as="header"
        zIndex={9}
        fillWidth
        padding="8"
        horizontal="center"
        data-border="rounded"
        s={{
          position: "fixed",
        }}
      >
        <Row paddingLeft="12" fillWidth vertical="center" textVariant="body-default-s">
          {display.location && <Row s={{ hide: true }}>{person.location}</Row>}
        </Row>
        <Row fillWidth horizontal="center">
          <Row
            background="page"
            border="neutral-alpha-weak"
            radius="m-4"
            shadow="l"
            padding="4"
            horizontal="center"
            zIndex={1}
          >
            <Row gap="4" vertical="center" textVariant="body-default-s" suppressHydrationWarning>
              {routes["/"] && (
                <Link
                  href="/"
                  aria-label="MakeWise home"
                  className={styles.logoBtn}
                  data-selected={pathname === "/" || undefined}
                  onClick={() => {
                    window.scrollTo({ top: 0, behavior: "instant" });
                    window.dispatchEvent(new CustomEvent("makewise:reset-hero"));
                  }}
                >
                  {/* biome-ignore lint/a11y/useAltText: decorative, the link has an aria-label */}
                  <img src="/images/logo-icon-trim.png" alt="" width={26} height={18} />
                </Link>
              )}
              <Line background="neutral-alpha-medium" vert maxHeight="24" />
              {navItems.map(
                (item) =>
                  routes[item.route] && (
                    <Fragment key={item.href}>
                      <Row s={{ hide: true }}>
                        <ToggleButton
                          prefixIcon={item.icon}
                          href={item.href}
                          label={item.label}
                          selected={pathname.startsWith(item.href)}
                          onClick={() => onNavClick(item.href)}
                        />
                      </Row>
                      <Row hide s={{ hide: false }}>
                        <ToggleButton
                          href={item.href}
                          label={item.label}
                          selected={pathname.startsWith(item.href)}
                          onClick={() => onNavClick(item.href)}
                        />
                      </Row>
                    </Fragment>
                  ),
              )}
              {display.themeSwitcher && (
                <>
                  <Line background="neutral-alpha-medium" vert maxHeight="24" />
                  <ThemeToggle />
                </>
              )}
            </Row>
          </Row>
        </Row>
        <Flex fillWidth horizontal="end" vertical="center">
          <Flex
            paddingRight="12"
            horizontal="end"
            vertical="center"
            textVariant="body-default-s"
            gap="20"
          >
            <Flex s={{ hide: true }}>
              {display.time && <TimeDisplay timeZone={person.location} />}
            </Flex>
          </Flex>
        </Flex>
      </Row>
    </>
  );
};
