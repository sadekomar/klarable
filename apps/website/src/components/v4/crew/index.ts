// The crew package (PAGE.md 10.2 and 10.3, CREW-LIFE.md). Sections import only these names.
// CrewBody is the static body (server HTML). CrewStage stands members on a band and loads the living engine on
// demand. Sections never animate the crew; they emit page events on crewBus.
export { CrewBody, type CrewBodyProps } from "./body";
export { CrewStage } from "./stage";
export { crewBus } from "./bus";
export { CREW_KINDS, type CrewKind, type CrewPose, type CrewEvent, type CrewStageProps } from "./types";
