import StarRoundedIcon from "@mui/icons-material/StarRounded";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "../Button/Button";
import { ButtonGroup, type ButtonGroupProps } from "./ButtonGroup";

const LABELS = ["One", "Two", "Three", "Four", "Five"];

type StoryArgs = ButtonGroupProps & {
  itemCount: number;
  showLeadingIcon: boolean;
  showTrailingIcon: boolean;
};

function ButtonGroupStory({
  itemCount = 3,
  showLeadingIcon = false,
  showTrailingIcon = false,
  variant = "outlined",
  color = "primary",
  size = "medium",
  orientation = "horizontal",
  disabled = false,
  ...rest
}: StoryArgs) {
  const icon = <StarRoundedIcon fontSize="inherit" />;
  return (
    <ButtonGroup
      variant={variant}
      color={color}
      size={size}
      orientation={orientation}
      disabled={disabled}
      {...rest}
    >
      {Array.from({ length: itemCount }, (_, i) => (
        <Button
          key={i}
          variant={variant}
          color={color}
          size={size}
          disabled={disabled}
          leadingIcon={showLeadingIcon ? icon : undefined}
          trailingIcon={showTrailingIcon ? icon : undefined}
        >
          {LABELS[i] ?? `Item ${i + 1}`}
        </Button>
      ))}
    </ButtonGroup>
  );
}

const meta = {
  title: "Atoms/ButtonGroup",
  component: ButtonGroupStory,
  args: {
    variant: "outlined",
    color: "primary",
    size: "medium",
    orientation: "horizontal",
    disabled: false,
    itemCount: 3,
    showLeadingIcon: false,
    showTrailingIcon: false,
  },
  argTypes: {
    variant: {
      control: "select",
      options: ["contained", "outlined", "text"],
    },
    color: {
      control: "select",
      options: ["primary", "secondary", "error", "success", "warning", "info", "inherit"],
    },
    size: {
      control: "inline-radio",
      options: ["small", "medium", "large"],
    },
    orientation: {
      control: "inline-radio",
      options: ["horizontal", "vertical"],
    },
    itemCount: {
      control: { type: "number", min: 2, max: 5, step: 1 },
    },
    showLeadingIcon: {
      control: "boolean",
    },
    showTrailingIcon: {
      control: "boolean",
    },
    children: { table: { disable: true } },
  },
} satisfies Meta<typeof ButtonGroupStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithLeadingIcons: Story = {
  args: {
    showLeadingIcon: true,
  },
};

export const WithTrailingIcons: Story = {
  args: {
    showTrailingIcon: true,
  },
};

export const Contained: Story = {
  args: {
    variant: "contained",
  },
};

export const Vertical: Story = {
  args: {
    orientation: "vertical",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};

export const FiveItems: Story = {
  args: {
    itemCount: 5,
    showLeadingIcon: true,
  },
};
