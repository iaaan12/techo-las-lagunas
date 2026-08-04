"use client";

import * as React from "react";
import {
  Hammer, HardHat, Compass, School, Truck, Utensils, Shield, Users, Group,
  ClipboardCheck, Moon, Coffee, Bus, BookOpen, Home, Package, PackageCheck,
  Heart, Shirt, Bed, Smartphone, Hand, Footprints, Zap, Plug, Wrench,
  AlertTriangle, Droplet, Sun, ThermometerSun, ThermometerSnowflake, Wind,
  CloudRain, CloudDrizzle, Ban, Wine, VolumeX, Luggage, HeartOff, ShieldOff,
  LogOut, Sparkles, Map, Siren, Camera, HelpCircle, UserX, MessageCircleX,
  Pause, HeartPulse, HandHeart, RefreshCw, Activity, PaintRoller, Backpack,
  ShieldCheck, Clapperboard, Trophy, Award, CreditCard, CloudSun,
  BatteryCharging, Phone, type LucideProps,
} from "lucide-react";

const ICONS: Record<string, React.ComponentType<LucideProps>> = {
  hammer: Hammer, "hard-hat": HardHat, compass: Compass, school: School,
  truck: Truck, utensils: Utensils, shield: Shield, users: Users, group: Group,
  "clipboard-check": ClipboardCheck, moon: Moon, coffee: Coffee, bus: Bus,
  "book-open": BookOpen, home: Home, package: Package, "package-check": PackageCheck,
  heart: Heart, shirt: Shirt, bed: Bed, smartphone: Smartphone, hand: Hand,
  footprints: Footprints, zap: Zap, plug: Plug, wrench: Wrench,
  "alert-triangle": AlertTriangle, droplet: Droplet, sun: Sun,
  "thermometer-sun": ThermometerSun, "thermometer-snowflake": ThermometerSnowflake,
  wind: Wind, "cloud-rain": CloudRain, "cloud-drizzle": CloudDrizzle, ban: Ban,
  wine: Wine, "volume-x": VolumeX, luggage: Luggage, "heart-off": HeartOff,
  "shield-off": ShieldOff, "log-out": LogOut, sparkles: Sparkles, map: Map,
  siren: Siren, camera: Camera, "help-circle": HelpCircle, "user-x": UserX,
  "message-circle-x": MessageCircleX, pause: Pause, "heart-pulse": HeartPulse,
  "hand-heart": HandHeart, "refresh-cw": RefreshCw, activity: Activity,
  "paint-roller": PaintRoller, backpack: Backpack, "shield-check": ShieldCheck,
  clapperboard: Clapperboard, trophy: Trophy, award: Award,
  "credit-card": CreditCard, "cloud-sun": CloudSun,
  "battery-charging": BatteryCharging, phone: Phone,
};

export function DynamicIcon({
  name,
  ...props
}: { name: string } & LucideProps) {
  const Cmp = ICONS[name] ?? Shield;
  return <Cmp {...props} />;
}
