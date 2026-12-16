import "../style/daracl.scss";

import "./global";

export * from "./ajax/Ajax";
export * from "./ajax/AjaxError";
export * from "./common/dom";
export * from "./common/event";
export * from "./common/message";
export * from "./Loading";
export type { LoadingOptions } from "./types/LoadingOptions";
export type { AjaxOptions, GlobalAjaxOptions } from "./types/web/AjaxOptions";
export type { AjaxResponse } from "./types/web/AjaxResponse";
// dist/utils.js(유틸 번들)와 dist/utils/(선언 폴더)의 이름이 겹쳐 "./utils" 는 선언 파일로 해석되지 않으므로 index 를 명시한다
export * from "./utils/index";

declare const APP_VERSION: string;

export const VERSION = `${APP_VERSION}`;
