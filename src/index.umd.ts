import { Ajax } from "./ajax/Ajax";
import { AjaxError } from "./ajax/AjaxError";
import * as dom from "./common/dom";
import * as event from "./common/event";
import * as message from "./common/message";
import { Loading } from "./Loading";
import * as utils from "./utils";

declare global {
  interface Window {
    Daracl?: any;
  }
}

declare const APP_VERSION: string;

if (typeof window !== "undefined") {
  window.Daracl = window.Daracl || {};
  window.Daracl.VERSION = `${APP_VERSION}`;
  window.Daracl.ajax = Ajax;
  window.Daracl.AjaxError = AjaxError;
  window.Daracl.utils = utils;
  window.Daracl.loading = Loading;

  window.Daracl.core = {
    dom,
    event,
    messaage: message,
  };
}
