import React, { useState } from 'react';

export default function MeasureTime() {
  const [inputValue, setInputValue] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [remaining, setRemaining] = useState<number | null>(null);

  const handleStart = () => {
    const seconds = parseInt(inputValue, 10);

    if (isNaN(seconds)) {
      alert('数値を入力してください');
      return;
    }
    if (seconds <= 0) {
      alert('1以上の数値を入力してください');
      return;
    }

    setIsRunning(true);
    setRemaining(seconds);

    // タイマー処理
    const startTime = Date.now();
    const endTime = startTime + seconds * 1000;

    const timerInterval = setInterval(() => {
      const now = Date.now();
      const remainingTime = Math.ceil((endTime - now) / 1000);

      if (remainingTime <= 0) {
        clearInterval(timerInterval);
        setIsRunning(false);
        setRemaining(null);

        // 音を出す
        playSound();

        // アラート表示
        alert(`${seconds}秒経ちました！`);
      } else {
        setRemaining(remainingTime);
      }
    }, 100);
  };

  const playSound = () => {
    // Web Audio API で小さい音を生成
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 800; // 周波数 800Hz
    oscillator.type = 'sine';

    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime); // 音量
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
  };

  const handleStop = () => {
    setIsRunning(false);
    setRemaining(null);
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
      <h3 style={{ marginTop: 0, marginBottom: '15px', color: '#333' }}>時間を計測する関数</h3>

      <div style={{ marginBottom: '15px' }}>
        <label
          htmlFor="measure-time-input"
          style={{
            fontWeight: '500',
            display: 'block',
            marginBottom: '8px',
            color: '#333',
          }}
        >
          秒数を入力：
        </label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input
            id="measure-time-input"
            type="text"
            value={inputValue}
            onChange={e => setInputValue(e.target.value)}
            placeholder="秒数を入力してください（例：60）"
            disabled={isRunning}
            style={{
              padding: '8px',
              borderRadius: '4px',
              border: '1px solid #ccc',
              fontFamily: 'inherit',
              width: `${Math.max(300, Math.min(inputValue ? inputValue.length * 8 + 40 : 300, 600))}px`,
            }}
          />
          <div style={{ display: 'flex', gap: '10px' }}>
            <button
              onClick={handleStart}
              disabled={isRunning}
              style={{
                padding: '8px 16px',
                backgroundColor: isRunning ? '#ccc' : '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: isRunning ? 'not-allowed' : 'pointer',
                fontWeight: '500',
                transition: 'background-color 0.2s',
              }}
              onMouseEnter={e => {
                if (!isRunning) {
                  e.currentTarget.style.backgroundColor = '#0056b3';
                }
              }}
              onMouseLeave={e => {
                if (!isRunning) {
                  e.currentTarget.style.backgroundColor = '#007bff';
                }
              }}
            >
              開始
            </button>
            {isRunning && (
              <button
                onClick={handleStop}
                style={{
                  padding: '8px 16px',
                  backgroundColor: '#dc3545',
                  color: 'white',
                  border: 'none',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  fontWeight: '500',
                  transition: 'background-color 0.2s',
                }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#c82333')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#dc3545')}
              >
                停止
              </button>
            )}
          </div>
        </div>
      </div>

      {isRunning && remaining !== null && (
        <div
          style={{
            padding: '15px',
            backgroundColor: '#fff3cd',
            border: '1px solid #ffc107',
            borderRadius: '4px',
            textAlign: 'center',
            marginBottom: '15px',
          }}
        >
          <strong style={{ fontSize: '24px', color: '#856404' }}>残り時間: {remaining}秒</strong>
        </div>
      )}
    </div>
  );
}
