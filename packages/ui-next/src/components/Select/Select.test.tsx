import { Select } from "./Select";

export function SelectSmokeTest() {
  return (
    <Select
      label="Status"
      value="10"
      options={[
        { label: "Ten", value: "10" },
        { label: "Twenty", value: "20" },
      ]}
    />
  );
}
