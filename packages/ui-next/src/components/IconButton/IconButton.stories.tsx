import type { Meta, StoryObj } from "@storybook/react";
import { IconButton } from "./IconButton";

const meta = {
  title: "Atoms/IconButton",
  component: IconButton,
  args: {
    color: "primary",
    size: "medium",
    variant: "standard",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["contained", "outlined", "standard"],
    },
    color: {
      control: "select",
      options: ["primary", "secondary", "error", "success", "warning", "info", "inherit", "inheritWhite"],
    },
    size: {
      control: "inline-radio",
      options: ["small", "medium", "large"],
    },
    edge: {
      control: "select",
      options: [false, "start", "end"],
    },
  },
} satisfies Meta<typeof IconButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Contained: Story = {
  args: {
    variant: "contained",
    color: "primary",
  },
};

export const Outlined: Story = {
  args: {
    variant: "outlined",
    color: "primary",
  },
};

export const Danger: Story = {
  args: {
    color: "error",
    variant: "standard",
  },
};

export const Small: Story = {
  args: {
    size: "small",
  },
};
