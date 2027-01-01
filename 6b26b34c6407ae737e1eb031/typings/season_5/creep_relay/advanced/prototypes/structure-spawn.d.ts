declare module "game/prototypes/spawn" {
    interface StructureSpawn {
        /**
         * Whether this is the spawn that its owner had at the start of the game. It is the root of the owner's network,
         * and its loss ends the game. Spawns built later are not origins.
         */
        readonly origin: boolean;
    }
}
