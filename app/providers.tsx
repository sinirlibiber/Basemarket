"use client";

import { createAppKit } from "@reown/appkit/react";
import { WagmiProvider } from "wagmi";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { base, baseSepolia } from "wagmi/chains";
import { createConfig, http } from "wagmi";
import { ReactNode, useState } from "react";

const projectId = "8b0afcaf99464b72fe69705db84248f0";

const metadata = {
  name: "Predict Base",
  description: "Decentralized Prediction Markets on Base",
  url: "https://predict-base.vercel.app",
  icons: ["https://avatars.githubusercontent.com/u/37784886"],
};

const chains = [base, baseSepolia] as const;

const wagmiConfig = createConfig({
  chains,
  transports: {
    [base.id]: http(),
    [baseSepolia.id]: http(),
  },
});

createAppKit({
  adapters: [wagmiConfig],
  projectId,
  metadata,
  features: {
    analytics: true,
  },
  themeMode: "dark",
  themeVariables: {
    "--w3m-accent": "#0052FF",
  },
});

export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </WagmiProvider>
  );
}

