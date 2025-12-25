"use client";

import { Field, Label, Radio, RadioGroup } from "@headlessui/react";
import { useState } from "react";

const plans = ["All", "Men's", "Women's"];

export default function GenderFilter() {
  const [selected, setSelected] = useState(plans[0]);

  return (
    <div className="flex flex-col gap-2.5">
      <div>
        <p>Gender</p>
        <hr />
      </div>
      <RadioGroup
        value={selected}
        onChange={setSelected}
        aria-label="Server size"
        className="flex flex-col gap-1"
      >
        {plans.map((plan) => (
          <Field key={plan} className="flex items-center gap-2">
            <Radio
              value={plan}
              className="group flex size-5 items-center justify-center rounded-full border bg-white data-checked:bg-blue-400"
            >
              <span className="invisible size-2 rounded-full bg-white group-data-checked:visible" />
            </Radio>
            <Label>{plan}</Label>
          </Field>
        ))}
      </RadioGroup>
    </div>
  );
}
