// Types
import type Types from "@shared/types";

declare global {
	type AppGroups = "";
	type AppNames = "";
	type AppProps = {
		player: Player;

		core: Types.Core.API;
	};
}

export {};
