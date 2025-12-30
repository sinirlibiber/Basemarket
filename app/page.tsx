"use client";

import { useAccount, useReadContract, useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { useAppKit } from "@reown/appkit/react";
import { useState, useEffect } from "react";
import { MarketList } from "@/components/market-list";
import { CreateMarketDialog } from "@/components/create-market-dialog";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

// Contract ABI - will be updated after contract deployment
const CONTRACT_ABI = [
  {
    inputs: [
      { name: "soru", type: "string" },
      { name: "bitisZamani", type: "uint256" },
    ],
    name: "createMarket",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [
      { name: "marketId", type: "uint256" },
      { name: "secim", type: "bool" },
    ],
    name: "bet",
    outputs: [],
    stateMutability: "payable",
    type: "function",
  },
  {
    inputs: [
      { name: "marketId", type: "uint256" },
      { name: "kazananSecim", type: "bool" },
    ],
    name: "resolveMarket",
    outputs: [],
    stateMutability: "nonpayable",
    type: "function",
  },
  {
    inputs: [{ name: "", type: "uint256" }],
    name: "markets",
    outputs: [
      { name: "soru", type: "string" },
      { name: "olusturan", type: "address" },
      { name: "bitisZamani", type: "uint256" },
      { name: "cozuldu", type: "bool" },
      { name: "kazananSecim", type: "bool" },
      { name: "toplamEvet", type: "uint256" },
      { name: "toplamHayir", type: "uint256" },
    ],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [],
    name: "marketCount",
    outputs: [{ name: "", type: "uint256" }],
    stateMutability: "view",
    type: "function",
  },
  {
    inputs: [{ name: "marketId", type: "uint256" }],
    name: "getMarket",
    outputs: [
      { name: "soru", type: "string" },
      { name: "olusturan", type: "address" },
      { name: "bitisZamani", type: "uint256" },
      { name: "cozuldu", type: "bool" },
      { name: "kazananSecim", type: "bool" },
      { name: "toplamEvet", type: "uint256" },
      { name: "toplamHayir", type: "uint256" },
    ],
    stateMutability: "view",
    type: "function",
  },
] as const;

// This will be set after deployment
const CONTRACT_ADDRESS = (typeof process !== "undefined" && process.env.NEXT_PUBLIC_CONTRACT_ADDRESS) || "0x0000000000000000000000000000000000000000";

export default function Home() {
  const { address, isConnected } = useAccount();
  const { open } = useAppKit();
  const [marketCount, setMarketCount] = useState<bigint>(BigInt(0));

  const { data: count } = useReadContract({
    address: CONTRACT_ADDRESS as `0x${string}`,
    abi: CONTRACT_ABI,
    functionName: "marketCount",
    query: {
      enabled: isConnected && CONTRACT_ADDRESS !== "0x0000000000000000000000000000000000000000",
    },
  });

  useEffect(() => {
    if (count !== undefined) {
      setMarketCount(count);
    }
  }, [count]);

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Predict Base</h1>
            <p className="text-muted-foreground">Decentralized Prediction Markets on Base</p>
          </div>
          <div className="flex gap-4 items-center">
            {!isConnected ? (
              <Button onClick={() => open()} size="lg">
                Connect Wallet
              </Button>
            ) : (
              <>
                <div className="text-sm text-muted-foreground">
                  {address?.slice(0, 6)}...{address?.slice(-4)}
                </div>
                <CreateMarketDialog />
              </>
            )}
          </div>
        </div>

        {isConnected ? (
          <MarketList contractAddress={CONTRACT_ADDRESS} contractABI={CONTRACT_ABI} />
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-muted-foreground mb-4">
              Connect your wallet to view and participate in prediction markets
            </p>
            <Button onClick={() => open()} size="lg">
              Connect Wallet
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}

