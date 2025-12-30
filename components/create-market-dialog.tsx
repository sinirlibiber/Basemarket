"use client";

import { useState } from "react";
import { useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";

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
] as const;

const CONTRACT_ADDRESS = (typeof process !== "undefined" && process.env.NEXT_PUBLIC_CONTRACT_ADDRESS) || "0x0000000000000000000000000000000000000000";

export function CreateMarketDialog() {
  const [open, setOpen] = useState(false);
  const [question, setQuestion] = useState("");
  const [days, setDays] = useState("7");

  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const handleCreate = () => {
    if (!question.trim()) return;
    
    const daysFromNow = parseInt(days) || 7;
    const endTime = Math.floor(Date.now() / 1000) + daysFromNow * 24 * 60 * 60;

    writeContract({
      address: CONTRACT_ADDRESS as `0x${string}`,
      abi: CONTRACT_ABI,
      functionName: "createMarket",
      args: [question, BigInt(endTime)],
    });
  };

  if (isSuccess) {
    setTimeout(() => {
      setOpen(false);
      setQuestion("");
      setDays("7");
    }, 1000);
  }

  return (
    <>
      <Button onClick={() => setOpen(true)} size="lg">
        <Plus className="mr-2 h-4 w-4" />
        Create Market
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create Prediction Market</DialogTitle>
            <DialogDescription>
              Create a new prediction market. Users can bet on Yes or No.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">Question</label>
              <Input
                placeholder="e.g., Will ETH reach $5000 by end of year?"
                value={question}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQuestion(e.target.value)}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-2 block">Duration (days)</label>
              <Input
                type="number"
                min="1"
                value={days}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setDays(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleCreate}
              disabled={isPending || isConfirming || !question.trim()}
            >
              {isPending || isConfirming ? "Creating..." : "Create Market"}
            </Button>
          </DialogFooter>
          {isSuccess && (
            <p className="text-sm text-green-500">Market created successfully!</p>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
