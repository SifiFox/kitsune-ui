import type { Meta, StoryObj } from '@storybook/react-vite';
import * as Icons from './icons';
import type { IconProps } from './Icon';

const iconEntries = Object.entries(Icons) as [string, React.FC<IconProps>][];

const meta = {
  title: 'Components/Icons',
  component: Icons.IconStar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
      description: 'Размер иконки',
    },
    color: {
      control: 'color',
      description: 'Цвет иконки',
    },
  },
} satisfies Meta<typeof Icons.IconStar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    size: 'md',
    color: 'currentColor',
  },
  render: (args) => <Icons.IconStar {...args} />,
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <div className="flex flex-col items-center gap-1">
        <Icons.IconStar size="xs" />
        <span className="text-xs text-gray-500">xs (12px)</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <Icons.IconStar size="sm" />
        <span className="text-xs text-gray-500">sm (16px)</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <Icons.IconStar size="md" />
        <span className="text-xs text-gray-500">md (20px)</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <Icons.IconStar size="lg" />
        <span className="text-xs text-gray-500">lg (24px)</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <Icons.IconStar size="xl" />
        <span className="text-xs text-gray-500">xl (32px)</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <Icons.IconStar size={48} />
        <span className="text-xs text-gray-500">48px</span>
      </div>
    </div>
  ),
};

export const Colors: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Icons.IconHeart size="lg" color="#ef4444" />
      <Icons.IconStar size="lg" color="#eab308" />
      <Icons.IconCheckCircle size="lg" color="#22c55e" />
      <Icons.IconInfo size="lg" color="#3b82f6" />
      <Icons.IconAlertTriangle size="lg" color="#f97316" />
    </div>
  ),
};

export const AllIcons: Story = {
  render: () => (
    <div className="grid grid-cols-6 gap-4 p-4 max-w-4xl">
      {iconEntries.map(([name, IconComponent]) => (
        <div
          key={name}
          className="flex flex-col items-center gap-2 p-3 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <IconComponent size="lg" />
          <span className="text-xs text-gray-600 text-center break-all">
            {name.replace('Icon', '')}
          </span>
        </div>
      ))}
    </div>
  ),
};

export const Navigation: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Icons.IconArrowUp size="lg" />
      <Icons.IconArrowDown size="lg" />
      <Icons.IconArrowLeft size="lg" />
      <Icons.IconArrowRight size="lg" />
      <Icons.IconChevronUp size="lg" />
      <Icons.IconChevronDown size="lg" />
      <Icons.IconChevronLeft size="lg" />
      <Icons.IconChevronRight size="lg" />
    </div>
  ),
};

export const Actions: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Icons.IconPlus size="lg" />
      <Icons.IconMinus size="lg" />
      <Icons.IconX size="lg" />
      <Icons.IconCheck size="lg" />
      <Icons.IconEdit size="lg" />
      <Icons.IconTrash size="lg" />
      <Icons.IconCopy size="lg" />
      <Icons.IconDownload size="lg" />
      <Icons.IconUpload size="lg" />
      <Icons.IconRefresh size="lg" />
    </div>
  ),
};

export const Status: Story = {
  render: () => (
    <div className="flex flex-wrap gap-4">
      <Icons.IconCheckCircle size="lg" color="#22c55e" />
      <Icons.IconXCircle size="lg" color="#ef4444" />
      <Icons.IconAlertCircle size="lg" color="#f97316" />
      <Icons.IconAlertTriangle size="lg" color="#eab308" />
      <Icons.IconInfo size="lg" color="#3b82f6" />
      <Icons.IconHelpCircle size="lg" color="#6b7280" />
    </div>
  ),
};

export const AnimatedLoader: Story = {
  args: {
    color: '#ca0c0c',
    size: 'xl',
  },

  render: () => (
    <div className="flex items-center gap-4">
      <Icons.IconLoader size="lg" className="animate-spin" />
      <Icons.IconRefresh size="lg" className="animate-spin" />
    </div>
  ),
};
