import type { Meta, StoryObj } from "@storybook/react";
import { Select } from "./Select";

const meta = {
  title: "UI Next/Select",
  component: Select,
  args: {
    variant: "outlined",
    size: "medium",
    state: "enabled",
    label: "Label",
    value: "10",
    options: [
      { label: "Ten", value: "10" },
      { label: "Twenty", value: "20" },
      { label: "Thirty", value: "30" },
    ],
  },
} satisfies Meta<typeof Select>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Outlined: Story = {};

export const Filled: Story = {
  args: {
    variant: "filled",
  },
};

export const Standard: Story = {
  args: {
    variant: "standard",
  },
};

export const Error: Story = {
  args: {
    state: "error",
    error: true,
    helperText: "Choose an option",
  },
};
