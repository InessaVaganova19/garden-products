import React from "react";
import { Controller } from "react-hook-form";
import styles from "./index.module.css";

export default function NumberInput({
    name,
    min = 0,
    max = 100000,
    step = 0.01,
    defaultValue = null,
    disabled = false,
    required = false,
    className = "",
    control,
    placeholder,
}) {
    const handleInputChange = (e, onChange) => {
        const value = e.target.value;

        if (value === "") {
            onChange("");
            return true;
        }

        if (!/^\d*$/.test(value)) {
            return true;
        }

        const numValue = parseInt(value, 10);

        if (isNaN(numValue)) {
            onChange(null);
            return;
        }

        // Enforce min and max
        if (numValue < min) {
            onChange(min);
        } else if (numValue > max) {
            onChange(max);
        } else {
            onChange(numValue);
        }
    };

    const handleBlur = (currentValue, onChange) => {
        const intValue = Math.floor(currentValue);
        if (intValue < min) {
            onChange(min);
        } else if (intValue > max) {
            onChange(max);
        } else if (intValue !== currentValue) {
            onChange(intValue);
        }
    };

    return (
        <Controller
            name={name}
            control={control}
            defaultValue={defaultValue}
            render={({ field, fieldState }) => {
                const { value, onChange } = field;
                const currentValue = Number(value) || min;

                return (
                    <input
                        type="text"
                        // inputMode="numeric"
                        className={styles.input}
                        value={currentValue}
                        placeholder={placeholder}
                        onChange={(e) => handleInputChange(e, onChange)}
                        onBlur={() => handleBlur(currentValue, onChange)}
                    />
                );
            }}
        />
    );
}
