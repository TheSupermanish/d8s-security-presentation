import { TitleSlide } from "./TitleSlide";
import { PlaybookSlide } from "./PlaybookSlide";
import { PhishingFlavorsSlide } from "./PhishingFlavorsSlide";
import { PhishingSlide } from "./PhishingSlide";
import { MaliciousAppsSlide } from "./MaliciousAppsSlide";
import { TwoFactorSlide } from "./TwoFactorSlide";
import { JapanSlide } from "./JapanSlide";
import { SupplyChainSlide } from "./SupplyChainSlide";
import { VercelSlide } from "./VercelSlide";
import { AiRiskSlide } from "./AiRiskSlide";
import { RollCallSlide } from "./RollCallSlide";
import { PersonalFixesSlide } from "./PersonalFixesSlide";
import { DeveloperFixesSlide } from "./DeveloperFixesSlide";
import { ClosingSlide } from "./ClosingSlide";
import { SlideManifestEntry } from "./types";

export const SLIDES: SlideManifestEntry[] = [
  { id: "title", label: "Title", maxStep: 3, component: TitleSlide },
  { id: "playbook", label: "The Playbook", maxStep: 5, component: PlaybookSlide },
  { id: "flavors", label: "Phishing flavors", maxStep: 5, component: PhishingFlavorsSlide },
  { id: "phishing", label: "Phishing", maxStep: 5, component: PhishingSlide },
  { id: "twofa", label: "2FA Bypass", maxStep: 6, component: TwoFactorSlide },
  { id: "apps", label: "Malicious apps", maxStep: 6, component: MaliciousAppsSlide },
  { id: "japan", label: "Asahi (Japan)", maxStep: 6, component: JapanSlide },
  { id: "supplychain", label: "axios (Supply Chain)", maxStep: 5, component: SupplyChainSlide },
  { id: "vercel", label: "Vercel (one Roblox cheat)", maxStep: 7, component: VercelSlide },
  { id: "ai", label: "AI risk", maxStep: 5, component: AiRiskSlide },
  { id: "rollcall", label: "Roll call", maxStep: 9, component: RollCallSlide },
  { id: "personal", label: "Personal Fixes", maxStep: 6, component: PersonalFixesSlide },
  { id: "agency", label: "Agency Fixes", maxStep: 6, component: DeveloperFixesSlide },
  { id: "closing", label: "Close", maxStep: 2, component: ClosingSlide },
];
