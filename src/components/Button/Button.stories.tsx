import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from './index';

const meta = {
  title: 'Components/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['solid', 'outline', 'ghost', 'link'],
      description: 'Визуальный стиль кнопки',
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
      description: 'Размер кнопки',
    },
    color: {
      control: 'select',
      options: ['default', 'primary', 'success', 'warning', 'danger'],
      description: 'Цветовая схема кнопки',
    },
    isLoading: {
      control: 'boolean',
      description: 'Состояние загрузки',
    },
    isDisabled: {
      control: 'boolean',
      description: 'Отключенное состояние',
    },
    fullWidth: {
      control: 'boolean',
      description: 'Растянуть на всю ширину',
    },
    children: {
      control: 'text',
      description: 'Содержимое кнопки',
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Button',
  },
};

export const Solid: Story = {
  args: {
    variant: 'solid',
    children: 'Solid Button',
  },
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    children: 'Outline Button',
  },
};

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    children: 'Ghost Button',
  },
};

export const Link: Story = {
  args: {
    variant: 'link',
    children: 'Link Button',
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
    children: 'Small',
  },
};

export const Medium: Story = {
  args: {
    size: 'md',
    children: 'Medium',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    children: 'Large',
  },
};

export const Primary: Story = {
  args: {
    color: 'primary',
    children: 'Primary',
  },
};

export const Success: Story = {
  args: {
    color: 'success',
    children: 'Success',
  },
};

export const Warning: Story = {
  args: {
    color: 'warning',
    children: 'Warning',
  },
};

export const Danger: Story = {
  args: {
    color: 'danger',
    children: 'Danger',
  },
};

export const Loading: Story = {
  args: {
    isLoading: true,
    children: 'Loading...',
  },
};

export const Disabled: Story = {
  args: {
    isDisabled: true,
    children: 'Disabled',
  },
};

export const FullWidth: Story = {
  args: {
    fullWidth: true,
    children: 'Full Width Button',
  },
  decorators: [
    (Story) => (
      <div style={{ width: '300px' }}>
        <Story />
      </div>
    ),
  ],
};

// Icons from library
import { IconPlus, IconArrowRight, IconTrash, IconDownload, IconHeart } from '../../icons';

export const WithLeftIcon: Story = {
  args: {
    leftIcon: <IconPlus size="sm" />,
    children: 'Add Item',
  },
};

export const WithRightIcon: Story = {
  args: {
    rightIcon: <IconArrowRight size="sm" />,
    children: 'Next',
  },
};

export const WithBothIcons: Story = {
  args: {
    leftIcon: <IconPlus size="sm" />,
    rightIcon: <IconArrowRight size="sm" />,
    children: 'Action',
  },
};

export const IconButtons: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3 items-center">
      <Button leftIcon={<IconPlus size="sm" />}>Add</Button>
      <Button leftIcon={<IconDownload size="sm" />} variant="outline">
        Download
      </Button>
      <Button leftIcon={<IconTrash size="sm" />} color="danger">
        Delete
      </Button>
      <Button leftIcon={<IconHeart size="sm" />} color="danger" variant="ghost">
        Like
      </Button>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap gap-3 items-center">
        <Button variant="solid" color="primary">
          Solid
        </Button>
        <Button variant="outline" color="primary">
          Outline
        </Button>
        <Button variant="ghost" color="primary">
          Ghost
        </Button>
        <Button variant="link" color="primary">
          Link
        </Button>
      </div>
      <div className="flex flex-wrap gap-3 items-center">
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </div>
      <div className="flex flex-wrap gap-3 items-center">
        <Button color="default">Default</Button>
        <Button color="primary">Primary</Button>
        <Button color="success">Success</Button>
        <Button color="warning">Warning</Button>
        <Button color="danger">Danger</Button>
      </div>
      <div className="flex flex-wrap gap-3 items-center">
        <Button isLoading>Loading</Button>
        <Button isDisabled>Disabled</Button>
      </div>
    </div>
  ),
};

export const ColorMatrix: Story = {
  render: () => {
    const colors = ['default', 'primary', 'success', 'warning', 'danger'] as const;
    const variants = ['solid', 'outline', 'ghost', 'link'] as const;

    return (
      <div className="flex flex-col gap-4">
        {variants.map((variant) => (
          <div key={variant} className="flex flex-wrap gap-3 items-center">
            <span className="w-16 text-sm text-gray-500 capitalize">{variant}</span>
            {colors.map((color) => (
              <Button key={`${variant}-${color}`} variant={variant} color={color}>
                {color}
              </Button>
            ))}
          </div>
        ))}
      </div>
    );
  },
};
