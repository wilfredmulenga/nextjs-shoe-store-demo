"use client";

import { useState, useContext } from "react";
import { Field, Label, Radio, RadioGroup } from "@headlessui/react";
import { AppContext } from "@/providers";
import { Brand } from "@/types";
const brands: Brand[] = ["all", "asics", "nike"];

export default function BrandFilter() {
  const { setBrand } = useContext(AppContext);
  const [selected, setSelected] = useState(brands[0]);

  const onChange = (value: Brand) => {
    setBrand(value);
    setSelected(value);
  };

  const formatBrand = (brand: Brand): string => {
    switch (brand) {
      case "all":
        return "All";
      case "asics":
        return "ASICS";
      case "nike":
        return "Nike";
      default:
        return "All";
    }
  };
  return (
    <div className="flex flex-col gap-2.5">
      <div>
        <p className="font-bold">Brand</p>
        <hr />
      </div>
      <RadioGroup
        value={selected}
        onChange={onChange}
        aria-label="Server size"
        className="flex flex-col gap-1"
      >
        {brands.map((brand) => (
          <Field key={brand} className="flex items-center gap-2">
            <Radio
              value={brand}
              className="group flex size-5 items-center justify-center rounded-full border bg-white data-checked:bg-blue-400"
            >
              <span className="invisible size-2 rounded-full bg-white group-data-checked:visible" />
            </Radio>
            <Label>{formatBrand(brand)}</Label>
          </Field>
        ))}
      </RadioGroup>
    </div>
  );
}
