import arrowRight from '../assets/icons/arrow-right.svg?raw';
import arrowUpRight from '../assets/icons/arrow-up-right.svg?raw';
import arrowLeft from '../assets/icons/arrow-left.svg?raw';
import mail from '../assets/icons/mail.svg?raw';
import messageCircle from '../assets/icons/message-circle.svg?raw';
import download from '../assets/icons/download.svg?raw';
import fileText from '../assets/icons/file-text.svg?raw';
import globe from '../assets/icons/globe.svg?raw';
import code from '../assets/icons/code.svg?raw';
import layoutGrid from '../assets/icons/layout-grid.svg?raw';
import sparkles from '../assets/icons/sparkles.svg?raw';
import graduationCap from '../assets/icons/graduation-cap.svg?raw';
import briefcase from '../assets/icons/briefcase.svg?raw';
import users from '../assets/icons/users.svg?raw';
import menu from '../assets/icons/menu.svg?raw';
import close from '../assets/icons/close.svg?raw';
import check from '../assets/icons/check.svg?raw';
import externalLink from '../assets/icons/external-link.svg?raw';
import phone from '../assets/icons/phone.svg?raw';
import chevronRight from '../assets/icons/chevron-right.svg?raw';
import database from '../assets/icons/database.svg?raw';
import layers from '../assets/icons/layers.svg?raw';
import smartphone from '../assets/icons/smartphone.svg?raw';
import monitor from '../assets/icons/monitor.svg?raw';
import terminal from '../assets/icons/terminal.svg?raw';
import compass from '../assets/icons/compass.svg?raw';
import play from '../assets/icons/play.svg?raw';
import pin from '../assets/icons/pin.svg?raw';
import link from '../assets/icons/link.svg?raw';
import user from '../assets/icons/user.svg?raw';
import target from '../assets/icons/target.svg?raw';
import brain from '../assets/icons/brain.svg?raw';

const icons: Record<string, string> = {
  'arrow-right': arrowRight,
  'arrow-up-right': arrowUpRight,
  'arrow-left': arrowLeft,
  mail,
  'message-circle': messageCircle,
  download,
  'file-text': fileText,
  globe,
  code,
  'layout-grid': layoutGrid,
  sparkles,
  'graduation-cap': graduationCap,
  briefcase,
  users,
  menu,
  close,
  check,
  'external-link': externalLink,
  phone,
  'chevron-right': chevronRight,
  database,
  layers,
  smartphone,
  monitor,
  terminal,
  compass,
  play,
  pin,
  link,
  user,
  target,
  brain,
};

type IconProps = {
  name: keyof typeof icons | string;
  className?: string;
};

export function Icon({ name, className = 'h-4 w-4' }: IconProps) {
  const svg = icons[name];
  if (!svg) return null;
  return (
    <span
      aria-hidden="true"
      className={`icon inline-block shrink-0 ${className}`}
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}
