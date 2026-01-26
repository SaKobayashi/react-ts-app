import FunctionCard from './card/FunctionCard';

function displayConsoleLog(input: string): string {
  console.log(input);
  return 'Consoleを確認してください。';
}

export default function DisplayConsoleLog() {
  return (
    <FunctionCard
      title="Console.logを出力する"
      inputLabel="出力内容"
      onExecute={displayConsoleLog}
      placeholder="出力したい内容を入力してください（任意）"
    />
  );
}
