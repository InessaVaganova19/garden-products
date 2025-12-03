// import { Minus, Plus } from "lucide-react"; // Optional: install lucide-react for icons
import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import styles from "./index.module.css";

// interface NumberPickerProps {
//     name: string;
//     label?: string;
//     min?: number;
//     max?: number;
//     step?: number;
//     defaultValue?: number;
//     disabled?: boolean;
//     required?: boolean;
//     className?: string;
// }

export default function NumberPicker({
    name,
    min = 1,
    max = 100,
    step = 1,
    defaultValue = 0,
    disabled = false,
    required = false,
    className = "",
    control,
}) {
    // const { control } = useFormContext();

    const handleIncrement = (currentValue, onChange) => {
        const newValue = currentValue + step;
        if (newValue <= max) {
            onChange(newValue);
        }
    };

    const handleDecrement = (currentValue, onChange) => {
        const newValue = currentValue - step;
        if (newValue >= min) {
            onChange(newValue);
        }
    };

    const handleInputChange = (e, onChange) => {
        const value = e.target.value;

        // Allow empty input for better UX
        if (value === "") {
            onChange(min);
            return;
        }

        // Only allow numbers
        if (!/^\d*$/.test(value)) {
            return;
        }

        const numValue = parseInt(value, 10);

        // Handle NaN (if input is just "-" or other invalid)
        if (isNaN(numValue)) {
            onChange(min);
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
        // Ensure value is an integer and within bounds on blur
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
            rules={{
                required: required ? "This field is required" : false,
                min: {
                    value: min,
                    message: `Value must be at least ${min}`,
                },
                max: {
                    value: max,
                    message: `Value must be at most ${max}`,
                },
                validate: (value) => {
                    // Ensure it's an integer
                    if (!Number.isInteger(value)) {
                        return "Value must be an integer";
                    }
                    return true;
                },
            }}
            render={({ field, fieldState }) => {
                const { value, onChange } = field;
                const currentValue = Number(value) || min;

                return (
                    <div className={styles.wrapper + " " + className}>
                        {/* Minus Button */}
                        <button
                            type="button"
                            onClick={() =>
                                handleDecrement(currentValue, onChange)
                            }
                            disabled={disabled || currentValue <= min}
                            className={styles.minus}
                            aria-label="Decrease value"
                        >
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M5 12H19"
                                    stroke="#8B8B8B"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </button>

                        <input
                            type="text"
                            inputMode="numeric"
                            className={styles.input}
                            value={currentValue}
                            onChange={(e) => handleInputChange(e, onChange)}
                            onBlur={() => handleBlur(currentValue, onChange)}
                        />

                        <button
                            type="button"
                            onClick={() =>
                                handleIncrement(currentValue, onChange)
                            }
                            disabled={disabled || currentValue >= max}
                            className={styles.plus}
                            aria-label="Increase value"
                        >
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M5 12H19"
                                    stroke="#8B8B8B"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                                <path
                                    d="M12 5V19"
                                    stroke="#8B8B8B"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </button>
                    </div>
                );
            }}
        />
    );
}
