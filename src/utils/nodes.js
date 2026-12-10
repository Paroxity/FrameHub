import { produce } from "immer";
import PropTypes from "prop-types";
import nodes from "../resources/nodes.json";

export const flattenedNodes = Object.entries(nodes).reduce(
	(flattenedNodes, [planet, planetNodes]) => {
		Object.entries(planetNodes).reduce((flattenedNodes, [id, node]) => {
			flattenedNodes[id] = produce(node, draftNode => {
				draftNode.planet = planet;
			});
			return flattenedNodes;
		}, flattenedNodes);
		return flattenedNodes;
	},
	{}
);

export const planetJunctionsMap = {
	"Venus": "EarthToVenusJunction",
	"Mercury": "VenusToMercuryJunction",
	"Mars": "EarthToMarsJunction",
	"Phobos": "MarsToPhobosJunction",
	"Ceres": "MarsToCeresJunction",
	"Jupiter": "CeresToJupiterJunction",
	"Europa": "JupiterToEuropaJunction",
	"Saturn": "JupiterToSaturnJunction",
	"Uranus": "SaturnToUranusJunction",
	"Neptune": "UranusToNeptuneJunction",
	"Pluto": "NeptuneToPlutoJunction",
	"Eris": "PlutoToErisJunction",
	"Sedna": "ErisToSednaJunction"
};

export const missionIndexMap = [
	"Assasination",
	"Exterminate",
	"Survival",
	"Rescue",
	"Sabotage",
	"Capture",
	undefined,
	"Spy",
	"Defense",
	"Mobile Defense",
	undefined,
	undefined,
	undefined,
	"Interception",
	"Hijack",
	"Hive",
	undefined,
	"Excavation",
	undefined,
	undefined,
	undefined,
	"Infested Salvage",
	"Arena",
	undefined,
	"Pursuit (Archwing)",
	"Rush (Archwing)",
	"Assault",
	"Defection",
	"Free Roam",
	undefined,
	undefined,
	"The Circuit",
	undefined,
	"Disruption",
	"Void Flood",
	"Void Cascade",
	"Void Armageddon",
	undefined,
	"Alchemy",
	undefined,
	"Legacyte Harvest",
	"Shrine Defense",
	"Faceoff",
	"Descendia",
	"Perita Rebellion",
	"Follie's Hunt",
	undefined,
	"Racket",
	"Convoy",
	"Mayhem"

];

export const factionIndexMap = [
	"Grineer",
	"Corpus",
	"Infested",
	"Corrupted",
	undefined,
	"Sentient",
	undefined,
	"Murmur",
	"Scaldra",
	"Techrot",
	"Sump Dazannah",
	"Fornax Drowners",
	"Duviri",
	"Tenno"
];

export const nodeShape = {
	name: PropTypes.string.isRequired,
	type: PropTypes.number.isRequired,
	faction: PropTypes.number.isRequired,
	lvl: PropTypes.arrayOf(PropTypes.number).isRequired,
	xp: PropTypes.number
};
