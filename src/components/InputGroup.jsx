import React from 'react';

const InputGroup = ({ label, value, onChange, type = 'text', prefix = '', suffix = '' }) => {
    return (
        <div className="input-group">
            <label className="input-label">{label}</label>
            <div className="input-wrapper">
                {prefix && <span className="input-prefix">{prefix}</span>}
                <input
                    type={type}
                    value={value}
                    onChange={(e) => onChange(e.target.value)}
                    className="input-field"
                />
                {suffix && <span className="input-suffix">{suffix}</span>}
            </div>
        </div>
    );
};

export default InputGroup;
