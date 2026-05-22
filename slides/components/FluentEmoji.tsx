import React from "react";

/**
 * Microsoft Fluent Emoji 3D — hosted from the public GitHub raw CDN.
 * Higher-quality than system emoji and consistent across platforms.
 * Verified URLs only — adding new ones requires probing the path first.
 */
const CATALOG = {
  locked: "Locked/3D/locked_3d.png",
  lockedWithKey: "Locked%20with%20key/3D/locked_with_key_3d.png",
  key: "Key/3D/key_3d.png",
  oldKey: "Old%20key/3D/old_key_3d.png",
  fire: "Fire/3D/fire_3d.png",
  skull: "Skull/3D/skull_3d.png",
  ghost: "Ghost/3D/ghost_3d.png",
  robot: "Robot/3D/robot_3d.png",
  package: "Package/3D/package_3d.png",
  gift: "Wrapped%20gift/3D/wrapped_gift_3d.png",
  moneyWings: "Money%20with%20wings/3D/money_with_wings_3d.png",
  moneyBag: "Money%20bag/3D/money_bag_3d.png",
  bank: "Bank/3D/bank_3d.png",
  phone: "Mobile%20phone/3D/mobile_phone_3d.png",
  shield: "Shield/3D/shield_3d.png",
  sparkles: "Sparkles/3D/sparkles_3d.png",
  rocket: "Rocket/3D/rocket_3d.png",
  cry: "Loudly%20crying%20face/3D/loudly_crying_face_3d.png",
  scream: "Face%20screaming%20in%20fear/3D/face_screaming_in_fear_3d.png",
  eyes: "Eyes/3D/eyes_3d.png",
  web: "Spider%20web/3D/spider_web_3d.png",
  mirror: "Mirror/3D/mirror_3d.png",
  siren: "Police%20car%20light/3D/police_car_light_3d.png",
  warning: "Warning/3D/warning_3d.png",
  bomb: "Bomb/3D/bomb_3d.png",
  fishingPole: "Fishing%20pole/3D/fishing_pole_3d.png",
  magnifier: "Magnifying%20glass%20tilted%20left/3D/magnifying_glass_tilted_left_3d.png",
  tools: "Hammer%20and%20wrench/3D/hammer_and_wrench_3d.png",
  globe: "Globe%20with%20meridians/3D/globe_with_meridians_3d.png",
  chains: "Chains/3D/chains_3d.png",
  hundred: "Hundred%20points/3D/hundred_points_3d.png",
  cookie: "Cookie/3D/cookie_3d.png",
  hugging: "Hugging%20face/3D/hugging_face_3d.png",
  sweat: "Sweat%20droplets/3D/sweat_droplets_3d.png",
} as const;

export type FluentEmojiName = keyof typeof CATALOG;

const BASE =
  "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/";

export const fluentEmojiUrl = (name: FluentEmojiName): string =>
  `${BASE}${CATALOG[name]}`;

export const FluentEmoji: React.FC<{
  name: FluentEmojiName;
  size?: number;
  style?: React.CSSProperties;
  alt?: string;
}> = ({ name, size = 160, style, alt }) => (
  <img
    src={fluentEmojiUrl(name)}
    alt={alt ?? name}
    width={size}
    height={size}
    draggable={false}
    style={{
      width: size,
      height: size,
      objectFit: "contain",
      display: "block",
      filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.4))",
      userSelect: "none",
      pointerEvents: "none",
      ...style,
    }}
  />
);
