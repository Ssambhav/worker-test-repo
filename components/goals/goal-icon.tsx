"use client";

import { Car, Gem, GraduationCap, Home, Plane, Sparkles, Target, WalletCards } from "lucide-react";

const icons = { Sparkles, Plane, Home, Car, Gem, GraduationCap, Target, WalletCards };

export const goalIconNames = Object.keys(icons);

export function GoalIcon({ name, color, size = 18 }: { name: string; color?: string; size?: number }) {
  const Icon = icons[name as keyof typeof icons] ?? Target;
  return <Icon size={size} color={color} />;
}
