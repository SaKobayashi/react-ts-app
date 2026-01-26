import React, { useState } from 'react';

interface InputFieldConfig {
  label: string;
  placeholder?: string;
}

interface MultiInputFunctionCardProps<TInput = string, TOutput = string> {
  title: string;
  inputFields: InputFieldConfig[];
  onExecute: (inputs: TInput[]) => TOutput;
  formatOutput?: (output: TOutput) => string;
}

export default function MultiInputFunctionCard<TInput = string, TOutput = string>({
  title,
  inputFields,
  onExecute,
  formatOutput,
}: MultiInputFunctionCardProps<TInput, TOutput>) {
  const [inputValues, setInputValues] = useState<string[]>(inputFields.map(() => ''));
  const [output, setOutput] = useState<TOutput | null>(null);

  const handleInputChange = (index: number, value: string) => {
    const newValues = [...inputValues];
    newValues[index] = value;
    setInputValues(newValues);
  };

  const handleExecute = () => {
    try {
      const parsedInputs = inputValues.map(val => val as unknown as TInput);
      const result = onExecute(parsedInputs);
      setOutput(result);
    } catch (error) {
      setOutput(
        (error instanceof Error
          ? error.message
          : '予期しないエラーが発生しました') as unknown as TOutput
      );
    }
  };

  return (
    <div
      style={{
        padding: '20px',
        marginBottom: '20px',
        backgroundColor: '#ffffff',
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
      }}
    >
      <h3 style={{ marginTop: 0, marginBottom: '15px', color: '#333' }}>{title}</h3>

      <div style={{ marginBottom: '15px' }}>
        {inputFields.map((field, index) => (
          <div
            key={index}
            style={{
              marginBottom: '10px',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <label
              htmlFor={`input-${title}-${index}`}
              style={{
                fontWeight: '500',
                minWidth: '10px',
                color: '#333',
              }}
            >
              {field.label}
            </label>
            <input
              id={`input-${title}-${index}`}
              type="text"
              value={inputValues[index]}
              onChange={e => handleInputChange(index, e.target.value)}
              placeholder={field.placeholder || '入力してください'}
              style={{
                padding: '8px',
                borderRadius: '4px',
                border: '1px solid #ccc',
                fontFamily: 'inherit',
                flex: 1,
                maxWidth: '300px',
              }}
            />
          </div>
        ))}
      </div>

      <button
        onClick={handleExecute}
        style={{
          padding: '8px 16px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
          fontWeight: '500',
          transition: 'background-color 0.2s',
        }}
        onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#0056b3')}
        onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#007bff')}
      >
        実行
      </button>

      {output !== null && (
        <div
          style={{
            marginTop: '15px',
            padding: '10px',
            backgroundColor: '#f0f0f0',
            borderRadius: '4px',
            borderLeft: '4px solid #007bff',
            color: '#000000',
          }}
        >
          <strong>結果：</strong>
          <pre
            style={{
              margin: '8px 0 0 0',
              fontFamily: 'monospace',
              whiteSpace: 'pre-wrap',
              wordWrap: 'break-word',
            }}
          >
            {formatOutput ? formatOutput(output) : String(output)}
          </pre>
        </div>
      )}
    </div>
  );
}
