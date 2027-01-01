declare module "arena/season_5/creep_relay/basic/constants" {
    /** The game ends after this number of ticks. */
    export const TICKS_LIMIT = 2000;
    /**
     * The maximum range of a link: between the origin spawn and a creep, between two creeps of the same player,
     * and between a linked creep and a {@link ScoreNode}.
     */
    export const LINK_RANGE = 5;
}
