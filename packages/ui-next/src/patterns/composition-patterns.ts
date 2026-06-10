export const compositionPatterns = [
  {
    name: "Dialog Actions",
    intent: "Let users either abandon or commit a dialog decision.",
    components: ["Button"],
    composition: "<Button variant=\"text\">Cancel</Button><Button variant=\"contained\" color=\"primary\">Save</Button>",
    selectionRules: [
      "Use exactly one contained primary action.",
      "Place destructive confirmation last and use color='error'.",
    ],
  },
  {
    name: "Form Footer",
    intent: "Provide persistent form submission and reset/cancel actions.",
    components: ["Button"],
    composition: "<Button variant=\"outlined\">Cancel</Button><Button variant=\"contained\" color=\"primary\" type=\"submit\">Submit</Button>",
    selectionRules: [
      "Use contained primary for submit.",
      "Use loading=true while async submission is pending.",
    ],
  },
  {
    name: "Table Row Actions",
    intent: "Expose low-emphasis repeated actions inside dense records.",
    components: ["Button"],
    composition: "<Button variant=\"text\" size=\"small\" density=\"compact\">Edit</Button>",
    selectionRules: [
      "Prefer text variant for repeated row-level actions.",
      "Escalate to color='error' only for destructive row actions.",
    ],
  },
  {
    name: "Empty State Action",
    intent: "Offer a clear next step from a zero-data state.",
    components: ["Button"],
    composition: "<Button variant=\"contained\" color=\"primary\" size=\"large\">Create item</Button>",
    selectionRules: [
      "Use contained primary when the action resolves the empty state.",
      "Use outlined for optional import, learn-more, or dismiss actions.",
    ],
  },
] as const;
