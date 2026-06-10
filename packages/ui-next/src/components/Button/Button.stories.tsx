import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta = {
  title: "Atoms/Button",
  component: Button,
  args: {
    color: "primary",
    children: "Button",
    density: "comfortable",
    size: "medium",
    variant: "contained",
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["contained", "outlined", "text"],
    },
    color: {
      control: "select",
      options: ["primary", "secondary", "error", "success", "warning", "info", "inherit", "inheritWhite"],
    },
    density: {
      control: "inline-radio",
      options: ["comfortable", "compact"],
    },
    size: {
      control: "inline-radio",
      options: ["small", "medium", "large"],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Secondary: Story = {
  args: {
    color: "secondary",
    variant: "outlined",
  },
};

export const Danger: Story = {
  args: {
    color: "error",
    children: "Delete",
    variant: "contained",
  },
};

export const Compact: Story = {
  args: {
    density: "compact",
    size: "small",
  },
};
