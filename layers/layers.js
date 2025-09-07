ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([9718860.870268, 2549398.018522, 9720246.225508, 2550146.238880]);
var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Building_1 = new ol.format.GeoJSON();
var features_Building_1 = format_Building_1.readFeatures(json_Building_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Building_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Building_1.addFeatures(features_Building_1);
var lyr_Building_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Building_1, 
                style: style_Building_1,
                popuplayertitle: 'Building',
                interactive: true,
                title: '<img src="styles/legend/Building_1.png" /> Building'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_Building_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Building_1];
lyr_Building_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', });
lyr_Building_1.set('fieldImages', {'id': '', 'Name': '', });
lyr_Building_1.set('fieldLabels', {'id': 'no label', 'Name': 'no label', });
lyr_Building_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});