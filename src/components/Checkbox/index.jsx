import React from "react";
import { Controller } from "react-hook-form";
import styles from "./index.module.css";

export default function Checkbox({ name, defaultValue = false, control }) {
    function toggleCheckbox(value, onChange) {
        onChange(!value);
    }

    return (
        <Controller
            name={name}
            control={control}
            defaultValue={defaultValue}
            render={({ field, fieldState }) => {
                const { value, onChange } = field;

                return (
                    <div
                        className={styles.inputWrapper}
                        onClick={() => toggleCheckbox(value, onChange)}
                    >
                        <div
                            className={
                                styles.checkbox +
                                " " +
                                (value ? styles.active : styles.inactive)
                            }
                        >
                            <svg
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M20 6L9 17L4 12"
                                    stroke="white"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>
                    </div>
                );
            }}
        />
    );
}
