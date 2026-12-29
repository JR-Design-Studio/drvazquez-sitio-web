import { defineCliConfig } from "sanity/cli";
import { dataset, projectId } from "./project";

export default defineCliConfig({
  api: { projectId, dataset },
  studioHost: "drvazquez",
  deployment: { appId: "zxr98pz0qyyxh820ywlk876u" },
});
