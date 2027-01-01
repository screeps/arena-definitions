declare module "arena/season_5/creep_relay/advanced/constants" {
    /** The game ends after this number of ticks. */
    export const TICKS_LIMIT = 5000;
    /**
     * The maximum range of a link: between the origin spawn and a creep, between two creeps of the same player,
     * and between a linked creep and a {@link ScoreNode}.
     */
    export const LINK_RANGE = 5;
    /** A new pair of score nodes appears every this number of ticks, starting from tick 50. */
    export const NODE_SPAWN_INTERVAL = 200;
    /** A score node disappears this number of ticks after it appears. */
    export const NODE_LIFETIME = 500;
}
