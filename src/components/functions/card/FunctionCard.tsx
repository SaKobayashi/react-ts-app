import React, { useState } from 'react';

interface FunctionCardProps<TInput = string, TOutput = string> {
  title: string;
  inputLabel: string;
  onExecute: (input: TInput) => TOutput;
  placeholder?: string;
  formatOutput?: (output: TOutput) => string;
}

export default function FunctionCard<TInput = string, TOutput = string>({
  title,
  inputLabel,
  onExecute,
  placeholder = '入力してください',
  formatOutput,
}: FunctionCardProps<TInput, TOutput>) {
  const [inputValue, setInputValue] = useState('');
  const [output, setOutput] = useState<TOutput | null>(null);

  const handleExecute = () => {
    try {
      const parsedInput = (typeof inputValue === 'string'
        ? inputValue
        : inputValue) as unknown as TInput;
      const result = onExecute(parsedInput);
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
        <label
          htmlFor={`input-${title}`}
          style={{
            marginRight: '10px',
            fontWeight: '500',
            display: 'block',
            marginBottom: '8px',
            color: '#333',
          }}
        >
          {inputLabel}
        </label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input
            id={`input-${title}`}
            type="text"
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            placeholder={placeholder}
            style={{
              padding: '8px',
              borderRadius: '4px',
              border: '1px solid #ccc',
              fontFamily: 'inherit',
              width: `${Math.max(300, Math.min(placeholder ? placeholder.length * 8 + 40 : 300, 600))}px`,
            }}
          />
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
              whiteSpace: 'nowrap',
              alignSelf: 'flex-start',
            }}
            onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#0056b3')}
            onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#007bff')}
          >
            実行
          </button>
        </div>
      </div>

      {output !== null && (
        <div
          style={{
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
