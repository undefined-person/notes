import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { TextInput } from "./text-input"

const meta: Meta<typeof TextInput> = {
  title: "Shared/UI/Text Input",
  component: TextInput,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    label: {
      control: { type: "text" },
    },
    hint: {
      control: { type: "text" },
    },
    error: {
      control: { type: "text" },
    },
    disabled: {
      control: { type: "boolean" },
    },
    placeholder: {
      control: { type: "text" },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

const EyeIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="text-neutral-500"
  >
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)

export const Default: Story = {
  args: {
    label: "Change Label",
    placeholder: "Placeholder text",
    hint: "This is a hint text to help user.",
    leftIcon: <EyeIcon />,
    rightIcon: <EyeIcon />,
  },
}

export const Focused: Story = {
  args: {
    label: "Change Label",
    placeholder: "Placeholder text",
    hint: "This is a hint text to help user.",
    leftIcon: <EyeIcon />,
    rightIcon: <EyeIcon />,
    autoFocus: true,
  },
}

export const Disabled: Story = {
  args: {
    label: "Change Label",
    placeholder: "Placeholder text",
    hint: "This is a hint text to help user.",
    leftIcon: <EyeIcon />,
    rightIcon: <EyeIcon />,
    disabled: true,
  },
}

export const Error: Story = {
  args: {
    label: "Change Label",
    placeholder: "Placeholder text",
    hint: "This is a hint text to help user.",
    leftIcon: <EyeIcon />,
    rightIcon: <EyeIcon />,
    error: true,
  },
}

export const ErrorWithMessage: Story = {
  args: {
    label: "Change Label",
    placeholder: "Placeholder text",
    hint: "This is a hint text to help user.",
    leftIcon: <EyeIcon />,
    rightIcon: <EyeIcon />,
    error: "This is an error message",
  },
}

export const WithoutIcons: Story = {
  args: {
    label: "Change Label",
    placeholder: "Placeholder text",
    hint: "This is a hint text to help user.",
  },
}

export const WithoutLabel: Story = {
  args: {
    placeholder: "Placeholder text",
    hint: "This is a hint text to help user.",
    leftIcon: <EyeIcon />,
    rightIcon: <EyeIcon />,
  },
}

export const WithoutHint: Story = {
  args: {
    label: "Change Label",
    placeholder: "Placeholder text",
    leftIcon: <EyeIcon />,
    rightIcon: <EyeIcon />,
  },
}
