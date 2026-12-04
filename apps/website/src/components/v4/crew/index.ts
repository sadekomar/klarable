// The crew package (PAGE.md 10.2 and 10.3, CREW-LIFE.md). Sections import only these names.
// Foundation stub: CrewBody is the real static body; CrewStage draws the bodies with no engine; crewBus is a plain
// emitter. The crew package fills these in without changing the signatures.
export { CrewBody, type CrewBodyProps } from "./body";
export { CrewStage } from "./stage";
export { crewBus } from "./bus";
export { CREW_KINDS, type CrewKind, type CrewPose, type CrewEvent, type CrewStageProps } from "./types";
