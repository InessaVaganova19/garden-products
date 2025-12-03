import React, { useState, useEffect, useRef } from "react";
import styles from "./index.module.css";
import { Controller } from "react-hook-form";

export default function Select({
    options = [],
    name,
    control,
    defaultValue,
    className = "",
}) {
    const [isOpen, setIsOpen] = useState(false);
    const selectRef = useRef(null);

    // Закрытие при клике вне компонента
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                selectRef.current &&
                !selectRef.current.contains(event.target)
            ) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const handleSelect = (option, onChange) => {
        onChange(option.value);
        setIsOpen(false);
    };

    const handleToggle = () => {
        setIsOpen(!isOpen);
    };

    return (
        <Controller
            name={name}
            control={control}
            defaultValue={defaultValue}
            render={({ field, fieldState }) => {
                const value = field.value;
                const selectedOption = options.find(
                    (option) => option.value === value
                );

                return (
                    <div
                        className={`${styles.container} ${className}`}
                        ref={selectRef}
                    >
                        <div className="select-wrapper">
                            <div onClick={handleToggle} className={styles.selected}>
                                <div className="select-selected">
                                    {selectedOption.label}
                                </div>
                                <div className="select-arrow">
                                    <svg
                                        className={`arrow-icon ${
                                            isOpen ? "open" : ""
                                        }`}
                                        width="20"
                                        height="20"
                                        viewBox="0 0 20 20"
                                    >
                                        <path
                                            d="M5 7l5 5 5-5"
                                            stroke="currentColor"
                                            fill="none"
                                            strokeWidth="2"
                                        />
                                    </svg>
                                </div>
                            </div>

                            {isOpen && (
                                <div className={styles.dropdown}>
                                    {options.map((option) => (
                                        <div
                                            key={option.value}
                                            className={`${styles.option} ${
                                                value === option.value
                                                    ? styles.optionActive
                                                    : ""
                                            }`}
                                            onClick={() =>
                                                handleSelect(
                                                    option,
                                                    field.onChange
                                                )
                                            }
                                        >
                                            {option.label}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                );
            }}
        />
    );
}
