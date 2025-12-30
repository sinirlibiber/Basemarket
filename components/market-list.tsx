"use client";

import { useReadContract } from "wagmi";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MarketCard } from "./market-card";
import { useEffect, useState } from "react";

interface MarketListProps {
  contractAddress: string;
  contractABI: any;
}

export function MarketList({ contractAddress, contractABI }: MarketListProps) {
  const [marketCount, setMarketCount] = useState<bigint>(BigInt(0));

  const { data: count } = useReadContract({
    address: contractAddress as `0x${string}`,
    abi: contractABI,
    functionName: "marketCount",
    query: {
      enabled: contractAddress !== "0x0000000000000000000000000000000000000000",
    },
  });

  useEffect(() => {
    if (count !== undefined) {
      setMarketCount(count);
    }
  }, [count]);

  const markets: React.ReactElement[] = [];
  for (let i = 0; i < Number(marketCount); i++) {
    markets.push(
      <MarketCard
        key={i}
        marketId={i}
        contractAddress={contractAddress}
        contractABI={contractABI}
      />
    );
  }

  if (markets.length === 0) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-center text-muted-foreground">
            No prediction markets yet. Create the first one!
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {markets}
    </div>
  );
}

