var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://www.google.cn/maps/vt?lyrs=s@189&gl=cn&x={x}&y={y}&z={z}'
            })
        });
var format_JumlahKasusPerceraianTiapProvinsidiIndonesiaTahun2025_1 = new ol.format.GeoJSON();
var features_JumlahKasusPerceraianTiapProvinsidiIndonesiaTahun2025_1 = format_JumlahKasusPerceraianTiapProvinsidiIndonesiaTahun2025_1.readFeatures(json_JumlahKasusPerceraianTiapProvinsidiIndonesiaTahun2025_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JumlahKasusPerceraianTiapProvinsidiIndonesiaTahun2025_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JumlahKasusPerceraianTiapProvinsidiIndonesiaTahun2025_1.addFeatures(features_JumlahKasusPerceraianTiapProvinsidiIndonesiaTahun2025_1);
var lyr_JumlahKasusPerceraianTiapProvinsidiIndonesiaTahun2025_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JumlahKasusPerceraianTiapProvinsidiIndonesiaTahun2025_1, 
                style: style_JumlahKasusPerceraianTiapProvinsidiIndonesiaTahun2025_1,
                popuplayertitle: 'Jumlah Kasus Perceraian Tiap Provinsi di Indonesia Tahun 2025',
                interactive: true,
    title: 'Jumlah Kasus Perceraian Tiap Provinsi di Indonesia Tahun 2025<br />\
    <img src="styles/legend/JumlahKasusPerceraianTiapProvinsidiIndonesiaTahun2025_1_0.png" /> Sangat Rendah (0 - 1121 perkara)<br />\
    <img src="styles/legend/JumlahKasusPerceraianTiapProvinsidiIndonesiaTahun2025_1_1.png" /> Rendah (1121 - 3310 perkara)<br />\
    <img src="styles/legend/JumlahKasusPerceraianTiapProvinsidiIndonesiaTahun2025_1_2.png" /> Sedang (3310 - 5730 perkara)<br />\
    <img src="styles/legend/JumlahKasusPerceraianTiapProvinsidiIndonesiaTahun2025_1_3.png" /> Tinggi (5730 - 12817 perkara)<br />\
    <img src="styles/legend/JumlahKasusPerceraianTiapProvinsidiIndonesiaTahun2025_1_4.png" /> Sangat Tinggi (12817 - 98903 perkara)<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_JumlahKasusPerceraianTiapProvinsidiIndonesiaTahun2025_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_JumlahKasusPerceraianTiapProvinsidiIndonesiaTahun2025_1];
lyr_JumlahKasusPerceraianTiapProvinsidiIndonesiaTahun2025_1.set('fieldAliases', {'Provinsi': 'Provinsi', 'Zina': 'Zina', 'Mabuk': 'Mabuk', 'Madat': 'Madat', 'Judi': 'Judi', 'Penelantar': 'Penelantar', 'Penjara': 'Penjara', 'Poligami': 'Poligami', 'KDRT': 'KDRT', 'Cacat': 'Cacat', 'Berselisih': 'Berselisih', 'Kawin Paks': 'Kawin Paks', 'Murtad': 'Murtad', 'Ekonomi': 'Ekonomi', 'Jumlah': 'Jumlah', });
lyr_JumlahKasusPerceraianTiapProvinsidiIndonesiaTahun2025_1.set('fieldImages', {'Provinsi': 'TextEdit', 'Zina': 'TextEdit', 'Mabuk': 'TextEdit', 'Madat': 'TextEdit', 'Judi': 'TextEdit', 'Penelantar': 'TextEdit', 'Penjara': 'TextEdit', 'Poligami': 'TextEdit', 'KDRT': 'TextEdit', 'Cacat': 'TextEdit', 'Berselisih': 'TextEdit', 'Kawin Paks': 'TextEdit', 'Murtad': 'TextEdit', 'Ekonomi': 'TextEdit', 'Jumlah': 'TextEdit', });
lyr_JumlahKasusPerceraianTiapProvinsidiIndonesiaTahun2025_1.set('fieldLabels', {'Provinsi': 'header label - visible with data', 'Zina': 'inline label - always visible', 'Mabuk': 'inline label - always visible', 'Madat': 'inline label - always visible', 'Judi': 'inline label - always visible', 'Penelantar': 'inline label - always visible', 'Penjara': 'inline label - always visible', 'Poligami': 'inline label - always visible', 'KDRT': 'inline label - always visible', 'Cacat': 'inline label - always visible', 'Berselisih': 'inline label - always visible', 'Kawin Paks': 'inline label - always visible', 'Murtad': 'inline label - always visible', 'Ekonomi': 'inline label - always visible', 'Jumlah': 'inline label - always visible', });
lyr_JumlahKasusPerceraianTiapProvinsidiIndonesiaTahun2025_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});