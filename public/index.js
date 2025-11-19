

let map;
function initMap() {
   map = new google.maps.Map(document.getElementById("mainMap"), {
    zoom: 8,
    center: {lat: 40.7128, lng: -74.0060}
   });


map.addListener("click", function(event) {
    const lat = event.latLng.lat();
    const lng = event.latLng.lng();

    document.getElementById("latitude").value = lat;
    document.getElementById("longitude").value = lng;

});

}
