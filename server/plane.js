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
        this.owner = "[OWNER]";
        this.registration = "[REGISTRATION]";
        this.origin = "[ORIGIN]";
        this.destination = "[DESTINATION]";
        this.empty = false;
        this.error = "[NO ERROR]";

    // set values from adsbdb.com
        this.callApi()
    }

    callApi = async function() {
        // call adsblol
        const url = `https://api.adsbdb.com/v0/aircraft/${this.icao}?callsign=${this.callsign}`
        let adsblolRes = await fetch(url);
        adsblolRes = await adsblolRes.json();

        let aircraftInfo = adsblolRes.response.aircraft;
        let flightInfo = adsblolRes.response.flightroute;

        console.log(aircraftInfo);
        console.log(flightInfo);

        // fill in aircraft info
        this.type = `${aircraftInfo.manufacturer} ${aircraftInfo.type}`;
        this.owner = aircraftInfo.registered_owner;
        this.registration = aircraftInfo.registration;

        // fill in flight ingo
        //self.origin = self.get_airport_info(flightInfo["origin"])
        //self.destination = self.get_airport_info(flightInfo["destination"]);
    /* else {
        self.empty = True
        self.error = "ERROR: " + str.upper(response.text[13:-2])
*/

    }
    toString = function() {
        let str = (`${Plane.type}\n${Plane.owner}\n(${Plane.longitude}, ${Plane.latitude})\n${Plane.altitude} km\n`)
        if (Plane) {
            //str += `${Plane.origin.iata}-${Plane.destination.iata}\n`;
        } else {
            // str += `${self.error}\n`
        }
        return str;
    }
} export default Plane;
/*
def call_api(self):
url = f""
response = requests.get(url)

if response.status_code == 200:
aircraft_info = response.json()["response"]["aircraft"]
self.type = aircraft_info["manufacturer"] + " " + aircraft_info["type"]
self.owner = aircraft_info["registered_owner"]
self.registration = aircraft_info["registration"]

flight_info = response.json()["response"]["flightroute"]
self.origin = self.get_airport_info(flight_info["origin"])
self.destination = self.get_airport_info(flight_info["destination"])
else:
self.empty = True
self.error = "ERROR: " + str.upper(response.text[13:-2])
*/