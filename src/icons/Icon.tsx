import { type SVGProps } from 'react';

type IconSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | number;

interface IconProps extends SVGProps<SVGSVGElement> {
  size?: IconSize;
  color?: string;
}

const sizeMap: Record<Exclude<IconSize, number>, number> = {
  xs: 12,
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
};

function getSize(size: IconSize): number {
  return typeof size === 'number' ? size : sizeMap[size];
}

function createIcon(name: string, path: React.ReactNode): React.FC<IconProps> {
  const IconComponent: React.FC<IconProps> = ({
    size = 'md',
    color = 'currentColor',
    className = '',
    ...props
  }) => {
    const pixelSize = getSize(size);

    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={pixelSize}
        height={pixelSize}
        viewBox="0 0 24 24"
        fill="none"
        stroke={color}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
        aria-hidden="true"
        {...props}
      >
        {path}
      </svg>
    );
  };

  IconComponent.displayName = name;
  return IconComponent;
}

export { createIcon, getSize, sizeMap };
export type { IconProps, IconSize };
