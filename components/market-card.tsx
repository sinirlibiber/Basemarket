"use client";

import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { parseEther, formatEther } from "viem";
import { Input } from "@/components/ui/input";

interface MarketCardProps {
  marketId: number;
  contractAddress: string;
  contractABI: any;
}

export function MarketCard({ marketId, contractAddress, contractABI }: MarketCardProps) {
  const [betAmount, setBetAmount] = useState("0.001");
  const [bettingOn, setBettingOn] = useState<boolean | null>(null);

  const { data: marketData } = useReadContract({
    address: contractAddress as `0x${string}`,
    abi: contractABI,
    functionName: "getMarket",
    args: [BigInt(marketId)],
    query: {
      enabled: contractAddress !== "0x0000000000000000000000000000000000000000",
    },
  });

  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const handleBet = (secim: boolean) => {
    if (!betAmount || parseFloat(betAmount) <= 0) return;
    setBettingOn(secim);
    writeContract({
      address: contractAddress as `0x${string}`,
      abi: contractABI,
      functionName: "bet",
      args: [BigInt(marketId), secim],
      value: parseEther(betAmount),
    });
  };

  if (!marketData) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-muted-foreground">Loading market...</p>
        </CardContent>
      </Card>
    );
  }

  const [soru, olusturan, bitisZamani, cozuldu, kazananSecim, toplamEvet, toplamHayir] = marketData;
  const endDate = new Date(Number(bitisZamani) * 1000);
  const isExpired = Date.now() > endDate.getTime();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="line-clamp-2">{soru}</CardTitle>
        <CardDescription>
          Created by: {olusturan.slice(0, 6)}...{olusturan.slice(-4)}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="text-sm text-muted-foreground">
            <p>Ends: {endDate.toLocaleString()}</p>
            {cozuldu && (
              <p className="mt-2 font-semibold text-foreground">
                Resolved: {kazananSecim ? "Yes" : "No"}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="p-3 rounded border bg-secondary/50">
              <div className="font-semibold">Yes</div>
              <div className="text-muted-foreground">
                {formatEther(toplamEvet as bigint)} ETH
              </div>
            </div>
            <div className="p-3 rounded border bg-secondary/50">
              <div className="font-semibold">No</div>
              <div className="text-muted-foreground">
                {formatEther(toplamHayir as bigint)} ETH
              </div>
            </div>
          </div>

          {!cozuldu && !isExpired && (
            <div className="space-y-2">
              <Input
                type="number"
                step="0.001"
                min="0.001"
                placeholder="Bet amount (ETH)"
                value={betAmount}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setBetAmount(e.target.value)}
              />
              <div className="grid grid-cols-2 gap-2">
                <Button
                  onClick={() => handleBet(true)}
                  disabled={isPending || isConfirming}
                  variant="default"
                >
                  {isPending && bettingOn === true ? "Confirming..." : "Bet Yes"}
                </Button>
                <Button
                  onClick={() => handleBet(false)}
                  disabled={isPending || isConfirming}
                  variant="outline"
                >
                  {isPending && bettingOn === false ? "Confirming..." : "Bet No"}
                </Button>
              </div>
            </div>
          )}

          {isExpired && !cozuldu && (
            <p className="text-sm text-muted-foreground">Market expired, awaiting resolution</p>
          )}

          {isSuccess && (
            <p className="text-sm text-green-500">Bet placed successfully!</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

