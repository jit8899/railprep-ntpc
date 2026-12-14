import type { Data } from "./course";

export type RecordVersion = { data: Data | null; version: number };
export type CommitResult = { version: number; conflict?: false } | { conflict: true };

type ScriptRunner<TResult> = {
  withSuccessHandler: (handler: (result: TResult) => void) => ScriptRunner<TResult>;
  withFailureHandler: (handler: (error: Error) => void) => ScriptRunner<TResult>;
  readStudy(): void;
  saveStudy(input: RecordVersion): void;
};
type GoogleFrame<T> = Window & { google: { script: { run: ScriptRunner<T> } } };
function run<T>(call: (service: ScriptRunner<T>) => void) {
  return new Promise<T>((resolve, reject) => {
    const runner = (window as unknown as GoogleFrame<T>).google.script.run;
    call(runner.withSuccessHandler(resolve).withFailureHandler(reject));
  });
}
export function readRemote() {
  return run<RecordVersion>((service) => service.readStudy());
}
export function writeRemote(input: RecordVersion) {
  return run<CommitResult>((service) => service.saveStudy(input));
}
