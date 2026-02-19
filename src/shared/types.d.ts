// Shared
import atoms from "@shared/states/atoms";
import Configs from "./configs";
import Core from "@shared/core";

export type Atoms = typeof atoms;

declare namespace Types {
	export type { Atoms };

	export namespace PlayerData {
		type Static = {};
	}

	export namespace Core {
		type API = typeof Core;
	}

	export namespace Combat {
		namespace Card {
			type Names = keyof typeof Configs.Cards;

			type Data = {
				name: Names;
			};
		}
	}
}

export default Types;
