import Plane from './plane.js';
import express from "express";
import "dotenv/config"
import {computeDestinationPoint} from "geolib"

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static("public"))
app.use(express.json());

// starting point (pass in address and radius)
app.post("/api/planes", async (req, res) => {

    // extract params
    let address = req.body.address.replaceAll(" ", "+");
    let radius = Number(req.body.radius);


    // get coordinates
    let coords = await getCoords(address);
    let latlng = {"lat": coords[0].lat, "lon": coords[0].lon}

    let bbox = getBbox(latlng, radius);
    let planes = await getPlanes(bbox);



})

async function getCoords(address) {
    // nominatim base url
    let url = new URL("https://nominatim.openstreetmap.org/search");
    url.searchParams.set("q", address);
    url.searchParams.set("format", "json");
    url.searchParams.set("limit", 1);

    let result = await fetch(url, {
        headers: {"User-Agent": "PlaneRadar"}
    });
    return await result.json();
}

function getBbox(latlng, radius) {
    const NORTH = 0;
    const EAST = 90;
    const SOUTH = 180;
    const WEST = 270;


    let north = computeDestinationPoint(latlng, radius * 1000, NORTH).latitude;
    let east = computeDestinationPoint(latlng, radius * 1000, EAST).longitude;
    let south = computeDestinationPoint(latlng, radius * 1000, SOUTH).latitude;
    let west = computeDestinationPoint(latlng, radius * 1000, WEST).longitude;

    // determine relative values
    let maxLon = Math.max(east, west);
    let minLon = Math.min(east, west);
    let maxLat = Math.max(north, south);
    let minLat = Math.min(north, south);

    return {minLat: minLat, minLon: minLon, maxLat: maxLat, maxLon: maxLon};
}

async function getPlanes(latlng) {
    let url = new URL("https://opensky-network.org/api/states/all?");
    url.searchParams.set("lamin", latlng.minLat);
    url.searchParams.set("lomin", latlng.minLon);
    url.searchParams.set("lamax", latlng.maxLat);
    url.searchParams.set("lomax", latlng.maxLon);

    // fetch from opensky
    let openskyRes = await fetch(url);
    openskyRes = await openskyRes.json();
    let planes = openskyRes.states;
    console.log(planes);
    planes.forEach((s) => { console.log(new Plane(s)) });
}

// proxy endpoint for opensky
/* app.get(`/api/opensky`, async (req, res) => {
    try {
        let coords = req.body;
        console.log(coords);
        // if coords out of bounds
        // return res.status(400).json( {'error: Invalid Location Parameters'});

        let response = await fetch(`https://opensky-network.org/api/states/all?lamin=${coords.minLat}&lomin=${coords.minLon}&lamax=${coords.maxLat}&lomax=${coords.maxLon}`);

        return res.status(200).json(response.body);

    } catch (err) {
        res.status(500).json({error: 'Failed to fetch OpenSky data.'});
    }
});*/


app.listen(port);
console.log(`Server started on port 3000`);