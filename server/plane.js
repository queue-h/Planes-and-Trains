const Categories = {
    0: "NO_INFO",
    1: "NO_ADS_INFO",
    2: "LIGHT",
    3: "SMALL",
    4: "LARGE",
    5: "HIGH VORTEX LARGE",
    6: "HEAVY",
    7: "HIGH PERFORMANCE",
    8: "ROTORCRAFT",
    9: "GLIDER",
    10: "LIGHTER_THAN_AIR",
    11: "PARACHUTE",
    12: "ULTRALIGHT",
    13: "RESERVED",
    14: "UAV",
    15: "TRANS_ATMOSPHERIC",
    16: "SURFACE_EMERGENCY",
    17: "SURFACE_SERVICE",
    18: "POINT OBSTACLE",
    19: "CLUSTER_OBSTACLE",
    20: "LINE_OBSTACLE"
}

class Plane {
    /**
     * Create a plane
     * @param state - array of state vectors from opensky
     */
    constructor(state) {
        /**
         * @property {string} icao - Unique ICAO 24-bit address of the transponder in hex string representation.
         */
        this.icao = state[0];
        /**
         * @property {string} callsign - Callsign of the vehicle (8 chars). Can be null if no callsign has been received.
         */
        this.callsign = state[1];
        /**
         * @property {string} originCountry - Country name inferred from the ICAO 24-bit address.
         */
        this.originCountry = state[2];
        /**
         * @property {float} lon - WGS-84 longitude in decimal degrees. Can be null.
         */
        this.lon = state[5];
        /**
         * @property {float} lat - WGS-84 latitude in decimal degrees. Can be null.
         */
        this.lat = state[6];
        /**
         * @property {float} velocity - Velocity over ground in m/s. Can be null.
         */
        this.velocity = state[9];
        /**
         * @property {float} track - True track in decimal degrees clockwise from north (north=0°). Can be null.
         */
        this.track = state[10];
        /**
         * @property {float} asc - Vertical rate in m/s. A positive value indicates that the airplane is climbing, a negative value indicates that it descends. Can be null.
         */
        this.asc = state[11];
        /**
         * @property {float} alt - Geometric altitude in meters. Can be null.
         */
        this.alt = state[13];
        /**
         * @property {int} cat - aircraft category
         */
       //  this.cat = Categories.state[17];

        this.type = "[TYPE]";
        this.manufacturer = "[MANUFACTURER]";
        this.owner = "[OWNER]";
        this.registration = "[REGISTRATION]";
        this.country = "[COUNTRY]";
        this.country_iso = "";
        this.airline = "[AIRLINE]";
        this.photo = "";
        this.origin = "[ORIGIN]";
        this.destination = "[DESTINATION]";
    }

    static async init(state) {
        // init immediate object
        let plane = new Plane(state);

        // call adsblol
        const url = `https://api.adsbdb.com/v0/aircraft/${plane.icao}?callsign=${plane.callsign}`
        let adsblolRes = await fetch(url);
        adsblolRes = await adsblolRes.json();

        let aircraftInfo = adsblolRes.response.aircraft;
        let flightInfo = adsblolRes.response.flightroute;

        // console.log("aircraftInfo", aircraftInfo);
        // console.log("flightInfo", flightInfo);

        // fill in aircraft info
        if (aircraftInfo) {
            if (aircraftInfo.type) {
                plane.type = aircraftInfo.type;
            }
            if (aircraftInfo.manufacturer) {
                plane.manufacturer = aircraftInfo.manufacturer;
            }
            if (aircraftInfo.registered_owner) {
                plane.owner = aircraftInfo.registered_owner;
            }
            if (aircraftInfo.url_photo) {
                plane.photo = aircraftInfo.url_photo;
            }
            if (aircraftInfo.registration) {
                plane.registration = aircraftInfo.registration;
            }
            if (aircraftInfo.registered_owner_country_name) {
                plane.country = aircraftInfo.registered_owner_country_name;
            }
            if (aircraftInfo.registered_owner_country_iso_name) {
                plane.country_iso = aircraftInfo.registered_owner_country_iso_name;
            }
        }

        // fill in flightInfo
        if (flightInfo) {
            if (flightInfo.origin) {
                plane.origin = flightInfo.origin;
            }
            if (flightInfo.destination) {
                plane.destination = flightInfo.destination;
            }
            if (flightInfo.airline) {
                plane.airline = flightInfo.airline;
            }
        }

        return plane;
    }
    toString = function() {
        let str = (`${this.type}\n${this.owner}\n(${this.lon}, ${this.lat})\n${this.altitude} km\n`)
        if (this) {
            str += `${this.origin.iata_code}-${this.iata_code}\n`;
        }
        return str;
    }
} export default Plane;