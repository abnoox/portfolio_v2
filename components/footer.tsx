"use client";
import React from "react";
import { usePathname } from "next/navigation";
import Container from "./container";
import { FooterScene } from "./footer-scene";

export const Footer = () => {
  const pathname = usePathname();
  if (pathname?.startsWith("/blog")) return null;

  return (
    <Container className="footer-shell">
      <FooterScene />
    </Container>
  );
};
