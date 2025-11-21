import type { Meta, StoryObj } from "@storybook/nextjs-vite"
import { useState } from "react"
import { Modal } from "./modal"
import ArchiveIcon from "@/shared/assets/icons/ArchiveIcon"
import DeleteIcon from "@/shared/assets/icons/DeleteIcon"

const meta: Meta<typeof Modal> = {
  title: "Shared/UI/Modal",
  component: Modal,
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "A modal dialog component for confirming actions like delete or archive.",
      },
    },
  },
  tags: ["autodocs"],
  argTypes: {
    isOpen: {
      control: { type: "boolean" },
    },
    variant: {
      control: { type: "select" },
      options: ["default", "destructive"],
    },
    cancelLabel: {
      control: { type: "text" },
    },
    actionLabel: {
      control: { type: "text" },
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

const ModalWrapper = (args: Parameters<typeof Modal>[0]) => {
  const [isOpen, setIsOpen] = useState(args.isOpen ?? false)

  return (
    <>
      <button onClick={() => setIsOpen(true)} className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600">
        Open Modal
      </button>
      <Modal
        {...args}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onAction={() => {
          console.log("Action clicked")
          setIsOpen(false)
        }}
      />
    </>
  )
}

export const DeleteNote: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    isOpen: false,
    title: "Delete Note",
    icon: <DeleteIcon />,
    message: "Are you sure you want to permanently delete this note? This action cannot be undone.",
    actionLabel: "Delete Note",
    variant: "destructive",
  },
}

export const ArchiveNote: Story = {
  render: (args) => <ModalWrapper {...args} />,
  args: {
    isOpen: false,
    title: "Archive Note",
    icon: <ArchiveIcon />,
    message:
      "Are you sure you want to archive this note? You can find it in the Archived Notes section and restore it anytime.",
    actionLabel: "Archive Note",
    variant: "default",
  },
}

export const DeleteNoteOpen: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(true)
    return <Modal {...args} isOpen={isOpen} onClose={() => setIsOpen(false)} onAction={() => setIsOpen(false)} />
  },
  args: {
    title: "Delete Note",
    icon: <DeleteIcon />,
    message: "Are you sure you want to permanently delete this note? This action cannot be undone.",
    actionLabel: "Delete Note",
    variant: "destructive",
  },
  parameters: {
    layout: "fullscreen",
  },
}

export const ArchiveNoteOpen: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(true)
    return <Modal {...args} isOpen={isOpen} onClose={() => setIsOpen(false)} onAction={() => setIsOpen(false)} />
  },
  args: {
    title: "Archive Note",
    icon: <ArchiveIcon />,
    message:
      "Are you sure you want to archive this note? You can find it in the Archived Notes section and restore it anytime.",
    actionLabel: "Archive Note",
    variant: "default",
  },
  parameters: {
    layout: "fullscreen",
  },
}

export const MobileDeleteNote: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(true)
    return (
      <div className="w-[375px] h-[667px] mx-auto relative overflow-hidden">
        <Modal {...args} isOpen={isOpen} onClose={() => setIsOpen(false)} onAction={() => setIsOpen(false)} />
      </div>
    )
  },
  args: {
    title: "Delete Note",
    icon: <DeleteIcon />,
    message: "Are you sure you want to permanently delete this note? This action cannot be undone.",
    actionLabel: "Delete Note",
    variant: "destructive",
  },
  parameters: {
    layout: "centered",
    viewport: {
      defaultViewport: "mobile1",
    },
  },
}

export const MobileArchiveNote: Story = {
  render: (args) => {
    const [isOpen, setIsOpen] = useState(true)
    return (
      <div className="w-[375px] h-[667px] mx-auto relative overflow-hidden">
        <Modal {...args} isOpen={isOpen} onClose={() => setIsOpen(false)} onAction={() => setIsOpen(false)} />
      </div>
    )
  },
  args: {
    title: "Archive Note",
    icon: <ArchiveIcon />,
    message:
      "Are you sure you want to archive this note? You can find it in the Archived Notes section and restore it anytime.",
    actionLabel: "Archive Note",
    variant: "default",
  },
  parameters: {
    layout: "centered",
    viewport: {
      defaultViewport: "mobile1",
    },
  },
}
