declare module "arena/season_4/pain_and_gain/advanced/prototypes" {
    import { Flag } from "game/prototypes";
    import { Effect } from "game/prototypes/game-object";

    /** An instantly captured flag that scores points at the cost of a global debuff. */
    export class ScoreFlag extends Flag {
        /** This flag's contribution to the owner's global debuff. */
        readonly modifiers: Effect[];
        /** Score awarded to the owner each tick. */
        readonly scorePerTick: number;
    }
}
