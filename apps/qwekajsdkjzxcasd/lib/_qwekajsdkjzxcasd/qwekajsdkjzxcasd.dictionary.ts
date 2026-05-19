
import { serviceDictionary } from "@akanjs/dictionary";

import type { QwekajsdkjzxcasdEndpoint } from "./qwekajsdkjzxcasd.signal";

export const dictionary = serviceDictionary(["en", "ko"])
  .endpoint<QwekajsdkjzxcasdEndpoint>((fn) => ({}))
  .translate({});
