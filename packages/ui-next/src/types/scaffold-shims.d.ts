declare module "*.css";

declare module "react" {
  export type ReactNode = any;
  export type CSSProperties = Record<string, string | number>;
  export type HTMLAttributes<T> = Record<string, any>;
  export type InputHTMLAttributes<T> = Record<string, any>;
  export type LabelHTMLAttributes<T> = Record<string, any>;
  export type ReactElement = any;
  export type MouseEventHandler<T = unknown> = (event: any) => void;
  export function useId(): string;
  export function useEffect(effect: () => void | (() => void), deps?: unknown[]): void;
  export function useRef<T>(value: T): { current: T };
  export function cloneElement(element: any, props?: Record<string, any>): any;
  export type ButtonHTMLAttributes<T> = {
    "aria-busy"?: boolean;
    className?: string;
    disabled?: boolean;
    type?: "button" | "submit" | "reset";
    onClick?: (event: unknown) => void;
    [key: string]: unknown;
  };
}

declare module "react/jsx-runtime" {
  export const Fragment: unknown;
  export function jsx(type: unknown, props: unknown, key?: unknown): unknown;
  export function jsxs(type: unknown, props: unknown, key?: unknown): unknown;
}

declare module "@storybook/react" {
  export type Meta<T> = Record<string, unknown> & { component?: T };
  export type StoryObj<T> = Record<string, unknown> & { args?: Record<string, unknown> };
}

declare namespace JSX {
  type Element = any;
  interface IntrinsicElements {
    [elemName: string]: Record<string, any>;
  }
}
