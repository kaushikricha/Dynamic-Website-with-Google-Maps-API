

let map;
function initMap() {
   map = new google.maps.Map(document.getElementById("mainMap"), {
    zoom: 8,
    center: {lat: 40.7128, lng: -74.0060}
   });
}
console.log("Closing issue #4")