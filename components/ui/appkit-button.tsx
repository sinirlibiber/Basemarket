"use client";

import { useAppKit } from "@reown/appkit/react";
import { Button } from "./button";

export function AppKitButton() {
  const { open } = useAppKit();

  return (
    <Button onClick={() => open()}>
      Connect Wallet
    </Button>
  );
}

