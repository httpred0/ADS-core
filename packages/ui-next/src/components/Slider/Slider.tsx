import React from "react";
import "./Slider.tokens.css";

export type SliderColor   = "primary" | "secondary";
export type SliderSize    = "small" | "medium";
export type SliderVariant = "continuous" | "marks" | "range";

type SliderBaseProps = {
  min?: number;
  max?: number;
  color?: SliderColor;
  size?: SliderSize;
  disabled?: boolean;
  hovered?: boolean;
  showTooltip?: boolean;
  showValues?: boolean;
};

type ContinuousProps = SliderBaseProps & {
  variant?: "continuous";
  value?: number;
  onChange?: (value: number) => void;
};

type MarksProps = SliderBaseProps & {
  variant: "marks";
  value?: number;
  marks?: number;   // number of tick marks, e.g. 5 → at 0 25 50 75 100
  onChange?: (value: number) => void;
};

type RangeProps = SliderBaseProps & {
  variant: "range";
  valueLow?: number;
  valueHigh?: number;
  onChange?: (value: [number, number]) => void;
};

export type SliderProps = ContinuousProps | MarksProps | RangeProps;

function pct(value: number, min: number, max: number) {
  return ((value - min) / (max - min)) * 100;
}

function Tooltip({ value }: { value: number }) {
  return (
    <div className="ui-slider__tooltip">
      <div className="ui-slider__tooltip-bubble">{Math.round(value)}</div>
      <div className="ui-slider__tooltip-arrow" />
    </div>
  );
}

export function Slider(props: SliderProps) {
  const {
    min = 0,
    max = 100,
    color = "primary",
    size = "medium",
    disabled = false,
    hovered = false,
    showTooltip = false,
    showValues = false,
    variant = "continuous",
  } = props;

  const isRange   = variant === "range";
  const hasMarks  = variant === "marks";

  const value     = !isRange && "value" in props ? (props.value ?? 30) : 30;
  const valueLow  = isRange && "valueLow"  in props ? (props.valueLow  ?? 20) : 20;
  const valueHigh = isRange && "valueHigh" in props ? (props.valueHigh ?? 70) : 70;
  const marksCount = hasMarks && "marks" in props ? (props.marks ?? 5) : 5;

  const trackLeft  = isRange ? `${pct(valueLow, min, max)}%` : "0";
  const trackWidth = isRange
    ? `${pct(valueHigh, min, max) - pct(valueLow, min, max)}%`
    : `${pct(value, min, max)}%`;

  const markPositions = hasMarks
    ? Array.from({ length: marksCount }, (_, i) => min + (i / (marksCount - 1)) * (max - min))
    : [];

  const cls = [
    "ui-slider",
    `ui-slider--${size}`,
    color !== "primary" ? `ui-slider--${color}` : "",
    disabled ? "ui-slider--disabled" : "",
    hovered  ? "ui-slider--hovered"  : "",
  ].filter(Boolean).join(" ");

  return (
    <div>
      <div className={cls}>
        {/* Rail */}
        <div className="ui-slider__rail" />

        {/* Track */}
        <div className="ui-slider__track" style={{ left: trackLeft, width: trackWidth }} />

        {/* Marks */}
        {markPositions.map((mv, i) => {
          const inTrack = mv <= value;
          return (
            <div
              key={i}
              className={`ui-slider__mark${inTrack ? " ui-slider__mark--in-track" : ""}`}
              style={{ left: `${pct(mv, min, max)}%` }}
            />
          );
        })}

        {/* Thumbs */}
        {isRange ? (
          <>
            <div className="ui-slider__thumb" style={{ left: `${pct(valueLow, min, max)}%` }}>
              {showTooltip && <Tooltip value={valueLow} />}
            </div>
            <div className="ui-slider__thumb" style={{ left: `${pct(valueHigh, min, max)}%` }}>
              {showTooltip && <Tooltip value={valueHigh} />}
            </div>
          </>
        ) : (
          <div className="ui-slider__thumb" style={{ left: `${pct(value, min, max)}%` }}>
            {showTooltip && <Tooltip value={value} />}
          </div>
        )}
      </div>

      {/* Values row */}
      {showValues && (
        <div className="ui-slider__values">
          <span className="ui-slider__value-label">{min}</span>
          <span className="ui-slider__value-label">{max}</span>
        </div>
      )}
    </div>
  );
}

export default Slider;
