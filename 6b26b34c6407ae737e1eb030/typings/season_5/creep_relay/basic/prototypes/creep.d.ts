declare module "game/prototypes/creep" {
    interface Creep {
        /**
         * Whether the creep was connected to the origin spawn of its owner at the end of the previous tick, directly or
         * through other creeps of the same owner. Works for your and enemy creeps.
         */
        readonly linked: boolean;
    }
}
