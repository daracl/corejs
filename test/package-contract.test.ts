import { readFileSync } from "fs";

const pkg = JSON.parse(readFileSync("package.json", "utf8"));

describe("패키지 계약", () => {
  it("전역 등록 파일(src/global.ts, src/index.umd.ts 외)은 sideEffects 에 포함하지 않는다", () => {
    // src/index.ts 의 import "./global" 이 배포 ESM 번들에서 제거되는 것은 sideEffects 에서 제외되기 때문이다
    const effects: string[] = pkg.sideEffects;
    expect(Array.isArray(effects)).toBe(true);
    expect(effects.some((pattern) => /(^|\/)global(\.ts|\.js)?$/.test(pattern))).toBe(false);
    expect(effects).toEqual(expect.arrayContaining(["./dist/*.umd.js", "./dist/*.css"]));
    expect(effects).not.toContain("./dist/*.js");
    expect(effects).not.toContain("./dist/index.js");
  });

  it("브라우저 라이브러리는 런타임 dependencies 가 없다", () => {
    expect(Object.keys(pkg.dependencies ?? {})).toEqual([]);
    expect(pkg.devDependencies.tslib).toBeDefined();
  });

  it("pnpm-lock.yaml 이 package.json 의 의존성 구분 · 버전 범위와 일치한다", () => {
    // 마지막 YAML 문서(프로젝트 lockfile)에서 루트 importer(".") 구역만 읽는다
    const lock = readFileSync("pnpm-lock.yaml", "utf8").replace(/\r\n/g, "\n").split(/^---$/m).pop() as string;
    const root = /\nimporters:\n\n {2}\.:\n([\s\S]*?)\n\n(?=\S)/.exec(lock)?.[1] ?? "";
    expect(root).not.toBe("");
    expect(/^ {4}dependencies:/m.test(root)).toBe(false);
    const specifier = (name: string) => new RegExp(`\\n {6}${name}:\\n {8}specifier: (.+)\\n`).exec(`\n${root}\n`)?.[1];
    expect(specifier("tslib")).toBe(pkg.devDependencies.tslib);
    expect(specifier("typescript")).toBe(pkg.devDependencies.typescript);
    // package.json 에만 추가하고 lockfile 을 갱신하지 않은 의존성이 없어야 한다
    for (const name of Object.keys(pkg.devDependencies)) {
      expect(root).toContain(`\n      ${/^@/.test(name) ? `'${name}'` : name}:\n`);
    }
  });
});
