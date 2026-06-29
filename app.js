// Buttons
const policeBtn = document.getElementById("policeBtn");
const hospitalBtn = document.getElementById("hospitalBtn");
const pharmacyBtn = document.getElementById("pharmacyBtn");
const sosButton = document.getElementById("sos");

// ==================== SOS BUTTON ====================

sosButton.addEventListener("click", function () {

    navigator.geolocation.getCurrentPosition(function (position) {

        let latitude = position.coords.latitude;
        let longitude = position.coords.longitude;

        let locationLink =
            `https://maps.google.com/?q=${latitude},${longitude}`;

        let message =
            `🚨 Emergency! I need help.\nMy location:\n${locationLink}`;

        window.open(
            `https://wa.me/?text=${encodeURIComponent(message)}`
        );

    });

});

// ==================== HOSPITALS ====================

hospitalBtn.addEventListener("click", function () {

    navigator.geolocation.getCurrentPosition(function (position) {

        let lat = position.coords.latitude;
        let lon = position.coords.longitude;

        // Remove old map
        if (window.currentMap) {
            window.currentMap.remove();
        }

        // Create new map
        window.currentMap = L.map('map').setView([lat, lon], 13);
        let map = window.currentMap;

        L.tileLayer(
            'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
        ).addTo(map);

        // User location
        L.marker([lat, lon])
            .addTo(map)
            .bindPopup("You are here")
            .openPopup();

        // Search hospitals
        const query = `
        [out:json];
        (
          node["amenity"="hospital"](around:5000, ${lat}, ${lon});
        );
        out;
        `;

        fetch(
            "https://overpass-api.de/api/interpreter",
            {
                method: "POST",
                body: query
            }
        )
            .then(response => response.json())
            .then(data => {

                data.elements.forEach(function (hospital) {

                    L.marker([hospital.lat, hospital.lon])
                        .addTo(map)
                        .bindPopup(
                            hospital.tags.name || "Hospital"
                        );

                });

            });

    });

});

// ==================== PHARMACIES ====================

pharmacyBtn.addEventListener("click", function () {

    navigator.geolocation.getCurrentPosition(function (position) {

        let lat = position.coords.latitude;
        let lon = position.coords.longitude;

        // Remove old map
        if (window.currentMap) {
            window.currentMap.remove();
        }

        // Create new map
        window.currentMap = L.map('map').setView([lat, lon], 13);
        let map = window.currentMap;

        L.tileLayer(
            'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
        ).addTo(map);

        // User location
        L.marker([lat, lon])
            .addTo(map)
            .bindPopup("You are here")
            .openPopup();

        // Search pharmacies
        const query = `
        [out:json];
        (
          node["amenity"="pharmacy"](around:5000, ${lat}, ${lon});
        );
        out;
        `;

        fetch(
            "https://overpass-api.de/api/interpreter",
            {
                method: "POST",
                body: query
            }
        )
            .then(response => response.json())
            .then(data => {

                data.elements.forEach(function (pharmacy) {

                    L.marker([pharmacy.lat, pharmacy.lon])
                        .addTo(map)
                        .bindPopup(
                            pharmacy.tags.name || "Pharmacy"
                        );

                });

            });

    });

});
const darkBtn = document.getElementById("darkBtn");

darkBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }

});

// Load saved theme when page opens
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
}
policeBtn.addEventListener("click", function () {

    navigator.geolocation.getCurrentPosition(
        function (position) {

            let lat =
            position.coords.latitude;

            let lon =
            position.coords.longitude;

            if (window.currentMap) {
                window.currentMap.remove();
            }

            window.currentMap =
            L.map('map').setView(
                [lat, lon],
                13
            );

            let map =
            window.currentMap;

            L.tileLayer(
                'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            ).addTo(map);

            L.marker([lat, lon])
                .addTo(map)
                .bindPopup("You are here")
                .openPopup();

            const query = `
            [out:json];
            (
              node["amenity"="police"](around:5000, ${lat}, ${lon});
            );
            out;
            `;

            fetch(
                "https://overpass-api.de/api/interpreter",
                {
                    method: "POST",
                    body: query
                }
            )
            .then(response => response.json())
            .then(data => {

                data.elements.forEach(
                    function (station) {

                        L.marker([
                            station.lat,
                            station.lon
                        ])
                        .addTo(map)
                        .bindPopup(
                            station.tags.name ||
                            "Police Station"
                        );

                    }
                );

            });

        }
    );

});