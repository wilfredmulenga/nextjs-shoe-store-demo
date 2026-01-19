"use client";

import { useState, useContext } from "react";
import { Field, Label, Radio, RadioGroup } from "@headlessui/react";
import { Gender } from "@/types";
import { AppContext } from "@/providers";

const gender: Gender[] = ["all", "men", "women"];

export default function GenderFilter() {
  const { setGender } = useContext(AppContext);
  const [selected, setSelected] = useState(gender[0]);

  const onChange = (gender: Gender) => {
    setGender(gender);
    setSelected(gender);
  };

  const formatGender = (gender: Gender) => {
    switch (gender) {
      case "all":
        return "All";
      case "men":
        return "Men's";
      case "women":
        return "Women's";
      default:
        return "All";
    }
  };
  return (
    <div className="flex flex-col gap-2.5">
      <div>
        <p className="font-bold">Gender</p>
        <hr />
      </div>
      <RadioGroup
        value={selected}
        onChange={onChange}
        aria-label="Server size"
        className="flex flex-col gap-1"
      >
        {gender.map((type) => (
          <Field key={type} className="flex items-center gap-2">
            <Radio
              value={type}
              className="group flex size-5 items-center justify-center rounded-full border bg-white data-checked:bg-blue-400"
            >
              <span className="invisible size-2 rounded-full bg-white group-data-checked:visible" />
            </Radio>
            <Label>{formatGender(type)}</Label>
          </Field>
        ))}
      </RadioGroup>
    </div>
  );
}
