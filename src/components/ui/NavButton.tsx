"use client";

import Link from "next/link";
import { Button, ButtonProps } from "@mui/material";

type NavButtonProps = Omit<ButtonProps, "href"> & {
  href: string;
};

function isExternalHref(href: string) {
  return /^https?:\/\//i.test(href);
}

export default function NavButton({ href, children, ...props }: NavButtonProps) {
  if (isExternalHref(href)) {
    return (
      <Button
        component="a"
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        {...props}
      >
        {children}
      </Button>
    );
  }

  return (
    <Button component={Link} href={href} {...props}>
      {children}
    </Button>
  );
}
