import { buttonMeta } from "./Button.meta";

function expect(condition: boolean, message: string) {
  if (!condition) {
    throw new Error(message);
  }
}

export function testButtonMetadataContract() {
  expect(buttonMeta.component.name === "Button", "Button metadata should name the component.");
  expect(
    buttonMeta.variants.axes.variant.includes("contained"),
    "Button metadata should include the contained variant.",
  );
  expect(
    buttonMeta.aiHints.usage.antiPatterns.every(
      (antiPattern) => antiPattern.scenario && antiPattern.reason && antiPattern.alternative,
    ),
    "Every anti-pattern should use the scenario/reason/alternative triple.",
  );
}
