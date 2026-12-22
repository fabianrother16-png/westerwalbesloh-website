import { BaseIcon, type IconProps } from "./Icon";

export function IconShield(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 3.5 5 6.3v5.4c0 4.6 3 8.1 7 9.8 4-1.7 7-5.2 7-9.8V6.3L12 3.5Z" />
      <path d="m9 12 2 2 4-4.5" />
    </BaseIcon>
  );
}

export function IconUsers(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="9" cy="8.5" r="3" />
      <path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5" />
      <path d="M15.5 6a3 3 0 0 1 0 5.8M20 20c0-2.6-1.8-4.6-4.2-5.3" />
    </BaseIcon>
  );
}

export function IconClock(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </BaseIcon>
  );
}

export function IconStar(props: IconProps) {
  return (
    <BaseIcon {...props} strokeLinejoin="round" fill="currentColor">
      <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9L12 3.5Z" />
    </BaseIcon>
  );
}

export function IconMapPin(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 21s7-6.1 7-11.5a7 7 0 1 0-14 0C5 14.9 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </BaseIcon>
  );
}

export function IconPhone(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 5.5 5.5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" />
    </BaseIcon>
  );
}

export function IconMail(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
      <path d="m4.5 7 7.5 6 7.5-6" />
    </BaseIcon>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4.5 12.5 9.5 17.5 19.5 6.5" />
    </BaseIcon>
  );
}

export function IconChevronDown(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m6 9 6 6 6-6" />
    </BaseIcon>
  );
}

export function IconChevronRight(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m9 6 6 6-6 6" />
    </BaseIcon>
  );
}

export function IconMenu(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 6.5h16M4 12h16M4 17.5h16" />
    </BaseIcon>
  );
}

export function IconClose(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m5 5 14 14M19 5 5 19" />
    </BaseIcon>
  );
}

export function IconSend(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M20.5 3.5 3 10.3l6.7 2.9 2.9 6.7L20.5 3.5Z" />
      <path d="M9.7 13.2 20.5 3.5" />
    </BaseIcon>
  );
}

export function IconMic(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="9" y="3" width="6" height="11" rx="3" />
      <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" />
    </BaseIcon>
  );
}

export function IconSparkles(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 3v4M12 17v4M4.5 12h4M15.5 12h4M6.5 6.5l2.5 2.5M15 15l2.5 2.5M17.5 6.5 15 9M9 15l-2.5 2.5" />
      <circle cx="12" cy="12" r="2.5" />
    </BaseIcon>
  );
}

export function IconChat(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 5.5h16v11H10l-4.5 3.8v-3.8H4Z" />
      <path d="M8 9.5h8M8 12.5h5" />
    </BaseIcon>
  );
}

export function IconArrowRight(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 12h16M14 6l6 6-6 6" />
    </BaseIcon>
  );
}

export function IconCompass(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m14.5 9.5-1.7 5-5 1.7 1.7-5 5-1.7Z" />
    </BaseIcon>
  );
}

export function IconBriefcase(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="3.5" y="7.5" width="17" height="11.5" rx="2" />
      <path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5M3.5 12.5h17" />
    </BaseIcon>
  );
}

export function IconSun(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
    </BaseIcon>
  );
}

export function IconEye(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" />
      <circle cx="12" cy="12" r="3" />
    </BaseIcon>
  );
}

export function IconHome(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M3.5 11 12 4l8.5 7" />
      <path d="M5.5 9.5V20h13V9.5" />
      <path d="M10 20v-5h4v5" />
    </BaseIcon>
  );
}

export function IconHelp(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9.6 9.6a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.6" />
      <path d="M12 16.9v.1" />
    </BaseIcon>
  );
}

export function IconBolt(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M13 3 5.5 13.5H12L11 21l7.5-10.5H12L13 3Z" />
    </BaseIcon>
  );
}

export function IconCrank(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="9" cy="9" r="4.5" />
      <circle cx="9" cy="9" r="1.2" />
      <path d="M12.2 12.2 18 18M18 18h2.5M18 18v2.5" />
    </BaseIcon>
  );
}

export function IconCoins(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <ellipse cx="9" cy="7" rx="5" ry="2.5" />
      <path d="M4 7v4c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5V7" />
      <path d="M10 15.6c.7 1.1 2.7 1.9 5 1.9 2.8 0 5-1.1 5-2.5v-4c0-1.2-1.6-2.2-3.8-2.4" />
    </BaseIcon>
  );
}

export function IconScale(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 4v16M7.5 20h9M4.5 7.5h15" />
      <path d="m6.5 7.5-2.8 6.2a2.8 2.8 0 0 0 5.6 0L6.5 7.5ZM17.5 7.5l-2.8 6.2a2.8 2.8 0 0 0 5.6 0l-2.8-6.2Z" />
    </BaseIcon>
  );
}

export function IconDiamond(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M6.5 4.5h11l3 4.5-8.5 10.5L3.5 9l3-4.5Z" />
      <path d="M3.5 9h17M9.5 4.5 8 9l4 10.5L16 9l-1.5-4.5" />
    </BaseIcon>
  );
}

export function IconHeart(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 19.5s-7.5-4.4-7.5-9.7A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6c0 5.3-7.5 9.7-7.5 9.7Z" />
    </BaseIcon>
  );
}

export function IconSlash(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m6 6 12 12" />
    </BaseIcon>
  );
}

export function IconArrowLeft(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M20 12H4M10 6l-6 6 6 6" />
    </BaseIcon>
  );
}

export function IconAward(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="9" r="5.5" />
      <path d="m8.8 13.5-1.8 7 5-2.5 5 2.5-1.8-7" />
      <path d="m10 9 1.5 1.5L14.5 7.5" />
    </BaseIcon>
  );
}

export function IconGarage(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M3 10.5 12 4l9 6.5V20H3v-9.5Z" />
      <path d="M7 20v-7.5h10V20M7 15h10M7 17.5h10" />
    </BaseIcon>
  );
}

export function IconCalendar(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="4" y="5.5" width="16" height="14.5" rx="2" />
      <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" />
    </BaseIcon>
  );
}

export function IconSnowflake(props: IconProps) {
  const arm = "M12 12V2.5M12 6.5 9.5 4M12 6.5 14.5 4M12 9.5 10 7.5M12 9.5l2-2";
  return (
    <BaseIcon {...props}>
      {[0, 60, 120, 180, 240, 300].map((angle) => (
        <path key={angle} d={arm} transform={`rotate(${angle} 12 12)`} />
      ))}
    </BaseIcon>
  );
}
