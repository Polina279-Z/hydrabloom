"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { AddWaterButton } from "./add-water-button";
import { DayStats } from "./day-stats";
import { WaterIntakeSheet } from "./water-intake-sheet";
import { WaterProgress } from "./water-progress";

const DAILY_GOAL_ML = 2000;
const SERVING_ML = 250;

export function HydraHomeScreen() {
  const [intakeMl, setIntakeMl] = useState(750);
  const [dropKey, setDropKey] = useState(0);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [lastAmountMl, setLastAmountMl] = useState(SERVING_ML);

  const glasses = Math.round(intakeMl / SERVING_ML);

  function addWater(amountMl: number) {
    setIntakeMl((current) => current + amountMl);
    setDropKey((key) => key + 1);
  }

  function handleSheetAdd(amountMl: number) {
    setLastAmountMl(amountMl);
    addWater(amountMl);
    setIsSheetOpen(false);
  }

  return (
    <div className="relative flex flex-1 flex-col justify-between overflow-hidden">
      <div
        className={cn(
          "absolute inset-0 transition-transform duration-500 ease-out motion-reduce:transition-none",
          isSheetOpen && "-translate-y-12",
        )}
      >
        <Image
          src="/images/windowsill-scene.png"
          alt="Росток в терракотовом горшке на деревянном подоконнике у открытого окна"
          fill
          priority
          sizes="400px"
          className="object-cover object-bottom"
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-36 bg-linear-to-b from-background/90 to-transparent"
      />

      <header className="relative z-10 flex flex-col items-center gap-3 px-6 pt-6">
        <h1 className="font-serif text-5xl font-bold leading-none text-accent">
          HydraBloom
        </h1>
        <WaterProgress intakeMl={intakeMl} goalMl={DAILY_GOAL_ML} />
      </header>

      {dropKey > 0 && (
        <span
          key={dropKey}
          aria-hidden="true"
          className="animate-drop-fall absolute left-1/2 top-1/3 size-4 -translate-x-1/2 rounded-full rounded-tl-none bg-water"
          style={{ rotate: "45deg" }}
        />
      )}

      <section
        inert={isSheetOpen}
        className={cn(
          "relative z-10 flex flex-col items-center gap-3 px-6 pb-4 transition-opacity duration-300",
          isSheetOpen && "opacity-0",
        )}
      >
        <AddWaterButton
          amountMl={SERVING_ML}
          onAdd={() => addWater(SERVING_ML)}
        />
        <button
          type="button"
          onClick={() => setIsSheetOpen(true)}
          aria-haspopup="dialog"
          aria-expanded={isSheetOpen}
          className="rounded-full bg-background/85 px-4 py-1 text-sm font-semibold text-muted-foreground underline-offset-4 backdrop-blur-sm transition-colors hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
        >
          {"Другой вариант →"}
        </button>
        <DayStats glasses={glasses} streakDays={5} />
      </section>

      <WaterIntakeSheet
        open={isSheetOpen}
        selectedAmountMl={lastAmountMl}
        onAdd={handleSheetAdd}
        onClose={() => setIsSheetOpen(false)}
      />
    </div>
  );
}
