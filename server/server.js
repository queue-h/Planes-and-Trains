import express from "express";
import "dotenv/config"

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static("public"))
app.use(express.json());

// starting point (pass in address and radius)
app.post("/api/planes", async (req, res) => {
    let address = req.body.address;
    let radius = Number(req.body.radius);

    let coords = await fetch("/api/geo/" + address);
    coords = await coords.json();

    let bbox = await fetch("/api/bbox/" + coords);
    bbox = await bbox.json();

    let planes = await fetch("/api/opensky/", {
        method: "POST",
        contentType: "application/json",
        body: JSON.stringify(bbox)
    });
})

app.get("/api/geo/?address", async (req, res) => {
    let address = req.query.address;

    // nominatim base url
    const url = new URL("https://nominatim.openstreetmap.org/search");
    url.searchParams.set("q", address);
    url.searchParams.set("format", "json");
    url.searchParams.set("limit", 1);

    let result = await fetch(url, {
        headers: {"User-Agent": "PlaneRadar"}
    });
    return await result.json();
})

app.get("/api/bbox/?radius"), async(req, res) => {
    const NORTH = 0;
    const EAST = 90;
    const SOUTH = 180;
    const WEST = 270;

    let radius = Number(req.query.radius);
    let latlng = req.body.latlng;

    let north = geolib.computeDestinationPoint(latlng, radius * 1000, NORTH).latitude;
    let east = geolib.computeDestinationPoint(latlng, radius * 1000, EAST).longitude;
    let south = geolib.computeDestinationPoint(latlng, radius * 1000, SOUTH).latitude;
    let west = geolib.computeDestinationPoint(latlng, radius * 1000, WEST).longitude;

    // determine relative values
    let maxLon = Math.max(east, west);
    let minLon = Math.min(east, west);
    let maxLat = Math.max(north, south);
    let minLat = Math.min(north, south);

    return {minLat: minLat, minLon: minLon, maxLat: maxLat};
}

// proxy endpoint for opensky
app.get(`/api/opensky`, async (req, res) => {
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
});


app.listen(port);
console.log(`Server started on port 3000`);