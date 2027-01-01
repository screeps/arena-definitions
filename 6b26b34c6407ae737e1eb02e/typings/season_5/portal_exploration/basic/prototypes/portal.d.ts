declare module "arena/season_5/portal_exploration/basic/prototypes" {
    import { GameObject } from "game/prototypes";

    /** An object that teleports a creep on the same tile to the paired portal. */
    export class Portal extends GameObject {
        /**
         * The coordinates of the paired portal. Undefined until a creep of any player enters this portal or its pair.
         */
        readonly destination?: { x: number, y: number };
    }
}
