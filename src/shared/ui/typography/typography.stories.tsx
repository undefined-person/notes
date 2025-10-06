import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { Typography } from "./typography"

const meta: Meta<typeof Typography> = {
  title: "Shared/UI/Typography",
  component: Typography,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    preset: {
      control: { type: "select" },
      options: [1, 2, 3, 4, 5, 6],
    },
    fontFamily: {
      control: { type: "select" },
      options: ["sans", "serif", "mono"],
    },
    weight: {
      control: { type: "select" },
      options: ["regular", "medium", "semibold", "bold"],
    },
    align: {
      control: { type: "select" },
      options: ["left", "center", "right", "justify"],
    },
    as: {
      control: { type: "select" },
      options: ["p", "h1", "h2", "h3", "h4", "h5", "h6", "span", "div"],
    },
  },
}

export default meta
type Story = StoryObj<typeof Typography>

export const Default: Story = {
  args: {
    children: "The quick brown fox jumps over the lazy dog",
    preset: 3,
    fontFamily: "sans",
  },
}

export const AllPresets: Story = {
  render: () => (
    <div className="space-y-4">
      <Typography preset={1} fontFamily="sans">
        Preset 1 - Sans Bold
      </Typography>
      <Typography preset={2} fontFamily="sans">
        Preset 2 - Sans Bold
      </Typography>
      <Typography preset={3} fontFamily="sans">
        Preset 3 - Sans Semibold
      </Typography>
      <Typography preset={4} fontFamily="sans">
        Preset 4 - Sans Medium
      </Typography>
      <Typography preset={5} fontFamily="sans">
        Preset 5 - Sans Regular
      </Typography>
      <Typography preset={6} fontFamily="sans">
        Preset 6 - Sans Regular
      </Typography>
    </div>
  ),
}

export const FontFamilies: Story = {
  render: () => (
    <div className="space-y-4">
      <Typography preset={3} fontFamily="sans">
        Sans Serif - Inter Font
      </Typography>
      <Typography preset={3} fontFamily="serif">
        Serif - Noto Serif Font
      </Typography>
      <Typography preset={3} fontFamily="mono">
        Monospace - Source Code Pro Font
      </Typography>
    </div>
  ),
}

export const FontWeights: Story = {
  render: () => (
    <div className="space-y-4">
      <Typography preset={3} fontFamily="sans" weight="regular">
        Regular Weight
      </Typography>
      <Typography preset={3} fontFamily="sans" weight="medium">
        Medium Weight
      </Typography>
      <Typography preset={3} fontFamily="sans" weight="semibold">
        Semibold Weight
      </Typography>
      <Typography preset={3} fontFamily="sans" weight="bold">
        Bold Weight
      </Typography>
    </div>
  ),
}

export const TextAlignment: Story = {
  render: () => (
    <div className="space-y-4">
      <Typography preset={3} fontFamily="sans" align="left">
        Left Aligned Text
      </Typography>
      <Typography preset={3} fontFamily="sans" align="center">
        Center Aligned Text
      </Typography>
      <Typography preset={3} fontFamily="sans" align="right">
        Right Aligned Text
      </Typography>
      <Typography preset={3} fontFamily="sans" align="justify">
        Justified text that spreads across the full width of the container. This demonstrates how the text flows and
        fills the available space evenly.
      </Typography>
    </div>
  ),
}

export const CustomStyling: Story = {
  render: () => (
    <div className="space-y-4">
      <Typography preset={3} fontFamily="sans" color="var(--color-blue-500)">
        Custom Blue Color
      </Typography>
      <Typography preset={3} fontFamily="sans" size="18px" lineHeight="140%">
        Custom Size and Line Height
      </Typography>
      <Typography preset={3} fontFamily="sans" letterSpacing="0.5px">
        Custom Letter Spacing
      </Typography>
      <Typography
        preset={3}
        fontFamily="sans"
        style={{
          background: "var(--color-blue-50)",
          padding: "8px 12px",
          borderRadius: "4px",
        }}
      >
        Custom Background and Padding
      </Typography>
    </div>
  ),
}

export const SemanticElements: Story = {
  render: () => (
    <div className="space-y-4">
      <Typography preset={1} fontFamily="sans" as="h1">
        Heading 1
      </Typography>
      <Typography preset={2} fontFamily="sans" as="h2">
        Heading 2
      </Typography>
      <Typography preset={3} fontFamily="sans" as="h3">
        Heading 3
      </Typography>
      <Typography preset={4} fontFamily="sans" as="h4">
        Heading 4
      </Typography>
      <Typography preset={5} fontFamily="sans" as="p">
        Paragraph text
      </Typography>
      <Typography preset={6} fontFamily="sans" as="span">
        Inline text
      </Typography>
    </div>
  ),
}

export const LongText: Story = {
  render: () => (
    <div className="max-w-2xl space-y-4">
      <Typography preset={3} fontFamily="sans">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat.
      </Typography>
      <Typography preset={4} fontFamily="serif">
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur
        sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </Typography>
      <Typography preset={5} fontFamily="mono">
        {`const example = () => {
  return "This is code in monospace font";
};`}
      </Typography>
    </div>
  ),
}
