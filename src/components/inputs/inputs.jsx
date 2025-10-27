
import React from "react";

const InputField = ({
  type = "text",
  name,
  placeholder,
  required = false,
  value,
  onChange,
}) => {
  return (
    <input
      type={type}
      name={name}
      className="form-input"
      placeholder={placeholder}
      required={required}
      value={value}
      onChange={onChange}
      data-form-input
    />
  );
};

export default InputField;
