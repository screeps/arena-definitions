declare module "arena/season_5/creep_relay/advanced/prototypes/index" {
    import { GameObject } from "game/prototypes";

    /**
     * A node that gives score every tick to each player whose network reaches it: at least one linked creep of the
     * player is within `LINK_RANGE` of the node. If both networks reach the node, both players get the full score.
     */
    export class ScoreNode extends GameObject {
        /** The score that the node gives per tick to each player who reaches it. */
        readonly scorePerTick: number;
        /** Whether your network reached the node at the end of the previous tick. */
        readonly linkedByMe: boolean;
        /** Whether your opponent's network reached the node at the end of the previous tick. */
        readonly linkedByEnemy: boolean;
    }
}
