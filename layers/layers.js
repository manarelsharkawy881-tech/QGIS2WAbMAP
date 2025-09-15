ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:4326").setExtent([38.796837, 28.986952, 48.568558, 37.378040]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_IRQ_adm0shp_1 = new ol.format.GeoJSON();
var features_IRQ_adm0shp_1 = format_IRQ_adm0shp_1.readFeatures(json_IRQ_adm0shp_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_IRQ_adm0shp_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IRQ_adm0shp_1.addFeatures(features_IRQ_adm0shp_1);
var lyr_IRQ_adm0shp_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IRQ_adm0shp_1, 
                style: style_IRQ_adm0shp_1,
                popuplayertitle: 'IRQ_adm0.shp',
                interactive: true,
                title: '<img src="styles/legend/IRQ_adm0shp_1.png" /> IRQ_adm0.shp'
            });
var format_IRQ_adm1shp_2 = new ol.format.GeoJSON();
var features_IRQ_adm1shp_2 = format_IRQ_adm1shp_2.readFeatures(json_IRQ_adm1shp_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_IRQ_adm1shp_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IRQ_adm1shp_2.addFeatures(features_IRQ_adm1shp_2);
var lyr_IRQ_adm1shp_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IRQ_adm1shp_2, 
                style: style_IRQ_adm1shp_2,
                popuplayertitle: 'IRQ_adm1.shp',
                interactive: true,
                title: '<img src="styles/legend/IRQ_adm1shp_2.png" /> IRQ_adm1.shp'
            });
var format_IRQ_adm2shp_3 = new ol.format.GeoJSON();
var features_IRQ_adm2shp_3 = format_IRQ_adm2shp_3.readFeatures(json_IRQ_adm2shp_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_IRQ_adm2shp_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IRQ_adm2shp_3.addFeatures(features_IRQ_adm2shp_3);
var lyr_IRQ_adm2shp_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IRQ_adm2shp_3, 
                style: style_IRQ_adm2shp_3,
                popuplayertitle: 'IRQ_adm2.shp',
                interactive: true,
                title: '<img src="styles/legend/IRQ_adm2shp_3.png" /> IRQ_adm2.shp'
            });
var format_4_4 = new ol.format.GeoJSON();
var features_4_4 = format_4_4.readFeatures(json_4_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:4326'});
var jsonSource_4_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_4_4.addFeatures(features_4_4);
var lyr_4_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_4_4, 
                style: style_4_4,
                popuplayertitle: 'العراق4',
                interactive: true,
    title: 'العراق4<br />\
    <img src="styles/legend/4_4_0.png" /> 12 - 26.3<br />\
    <img src="styles/legend/4_4_1.png" /> 26.3 - 30<br />\
    <img src="styles/legend/4_4_2.png" /> 30 - 34.5<br />\
    <img src="styles/legend/4_4_3.png" /> 34.5 - 42<br />' });

lyr_OpenStreetMap_0.setVisible(false);lyr_IRQ_adm0shp_1.setVisible(true);lyr_IRQ_adm1shp_2.setVisible(true);lyr_IRQ_adm2shp_3.setVisible(true);lyr_4_4.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_IRQ_adm0shp_1,lyr_IRQ_adm1shp_2,lyr_IRQ_adm2shp_3,lyr_4_4];
lyr_IRQ_adm0shp_1.set('fieldAliases', {'ID_0': 'ID_0', 'ISO': 'ISO', 'NAME_0': 'NAME_0', 'OBJECTID_1': 'OBJECTID_1', 'ISO3': 'ISO3', 'NAME_ENGLI': 'NAME_ENGLI', 'NAME_ISO': 'NAME_ISO', 'NAME_FAO': 'NAME_FAO', 'NAME_LOCAL': 'NAME_LOCAL', 'NAME_OBSOL': 'NAME_OBSOL', 'NAME_VARIA': 'NAME_VARIA', 'NAME_NONLA': 'NAME_NONLA', 'NAME_FRENC': 'NAME_FRENC', 'NAME_SPANI': 'NAME_SPANI', 'NAME_RUSSI': 'NAME_RUSSI', 'NAME_ARABI': 'NAME_ARABI', 'NAME_CHINE': 'NAME_CHINE', 'WASPARTOF': 'WASPARTOF', 'CONTAINS': 'CONTAINS', 'SOVEREIGN': 'SOVEREIGN', 'ISO2': 'ISO2', 'WWW': 'WWW', 'FIPS': 'FIPS', 'ISON': 'ISON', 'VALIDFR': 'VALIDFR', 'VALIDTO': 'VALIDTO', 'POP2000': 'POP2000', 'SQKM': 'SQKM', 'POPSQKM': 'POPSQKM', 'UNREGION1': 'UNREGION1', 'UNREGION2': 'UNREGION2', 'DEVELOPING': 'DEVELOPING', 'CIS': 'CIS', 'Transition': 'Transition', 'OECD': 'OECD', 'WBREGION': 'WBREGION', 'WBINCOME': 'WBINCOME', 'WBDEBT': 'WBDEBT', 'WBOTHER': 'WBOTHER', 'CEEAC': 'CEEAC', 'CEMAC': 'CEMAC', 'CEPLG': 'CEPLG', 'COMESA': 'COMESA', 'EAC': 'EAC', 'ECOWAS': 'ECOWAS', 'IGAD': 'IGAD', 'IOC': 'IOC', 'MRU': 'MRU', 'SACU': 'SACU', 'UEMOA': 'UEMOA', 'UMA': 'UMA', 'PALOP': 'PALOP', 'PARTA': 'PARTA', 'CACM': 'CACM', 'EurAsEC': 'EurAsEC', 'Agadir': 'Agadir', 'SAARC': 'SAARC', 'ASEAN': 'ASEAN', 'NAFTA': 'NAFTA', 'GCC': 'GCC', 'CSN': 'CSN', 'CARICOM': 'CARICOM', 'EU': 'EU', 'CAN': 'CAN', 'ACP': 'ACP', 'Landlocked': 'Landlocked', 'AOSIS': 'AOSIS', 'SIDS': 'SIDS', 'Islands': 'Islands', 'LDC': 'LDC', });
lyr_IRQ_adm1shp_2.set('fieldAliases', {'ID_0': 'ID_0', 'ISO': 'ISO', 'NAME_0': 'NAME_0', 'ID_1': 'ID_1', 'NAME_1': 'NAME_1', 'TYPE_1': 'TYPE_1', 'ENGTYPE_1': 'ENGTYPE_1', 'NL_NAME_1': 'NL_NAME_1', 'VARNAME_1': 'VARNAME_1', });
lyr_IRQ_adm2shp_3.set('fieldAliases', {'ID_0': 'ID_0', 'ISO': 'ISO', 'NAME_0': 'NAME_0', 'ID_1': 'ID_1', 'NAME_1': 'NAME_1', 'ID_2': 'ID_2', 'NAME_2': 'NAME_2', 'TYPE_2': 'TYPE_2', 'ENGTYPE_2': 'ENGTYPE_2', 'NL_NAME_2': 'NL_NAME_2', 'VARNAME_2': 'VARNAME_2', });
lyr_4_4.set('fieldAliases', {'The station': 'The station', 'X': 'X', 'y': 'y', 'rainfull': 'rainfull', 'Humidity': 'Humidity', 'Evaporation': 'Evaporation', 'temprture': 'temprture', 'speed': 'speed', 'dirction': 'dirction', });
lyr_IRQ_adm0shp_1.set('fieldImages', {'ID_0': '', 'ISO': '', 'NAME_0': '', 'OBJECTID_1': '', 'ISO3': '', 'NAME_ENGLI': '', 'NAME_ISO': '', 'NAME_FAO': '', 'NAME_LOCAL': '', 'NAME_OBSOL': '', 'NAME_VARIA': '', 'NAME_NONLA': '', 'NAME_FRENC': '', 'NAME_SPANI': '', 'NAME_RUSSI': '', 'NAME_ARABI': '', 'NAME_CHINE': '', 'WASPARTOF': '', 'CONTAINS': '', 'SOVEREIGN': '', 'ISO2': '', 'WWW': '', 'FIPS': '', 'ISON': '', 'VALIDFR': '', 'VALIDTO': '', 'POP2000': '', 'SQKM': '', 'POPSQKM': '', 'UNREGION1': '', 'UNREGION2': '', 'DEVELOPING': '', 'CIS': '', 'Transition': '', 'OECD': '', 'WBREGION': '', 'WBINCOME': '', 'WBDEBT': '', 'WBOTHER': '', 'CEEAC': '', 'CEMAC': '', 'CEPLG': '', 'COMESA': '', 'EAC': '', 'ECOWAS': '', 'IGAD': '', 'IOC': '', 'MRU': '', 'SACU': '', 'UEMOA': '', 'UMA': '', 'PALOP': '', 'PARTA': '', 'CACM': '', 'EurAsEC': '', 'Agadir': '', 'SAARC': '', 'ASEAN': '', 'NAFTA': '', 'GCC': '', 'CSN': '', 'CARICOM': '', 'EU': '', 'CAN': '', 'ACP': '', 'Landlocked': '', 'AOSIS': '', 'SIDS': '', 'Islands': '', 'LDC': '', });
lyr_IRQ_adm1shp_2.set('fieldImages', {'ID_0': '', 'ISO': '', 'NAME_0': '', 'ID_1': '', 'NAME_1': '', 'TYPE_1': '', 'ENGTYPE_1': '', 'NL_NAME_1': '', 'VARNAME_1': '', });
lyr_IRQ_adm2shp_3.set('fieldImages', {'ID_0': 'TextEdit', 'ISO': 'TextEdit', 'NAME_0': 'TextEdit', 'ID_1': 'TextEdit', 'NAME_1': 'TextEdit', 'ID_2': 'TextEdit', 'NAME_2': 'TextEdit', 'TYPE_2': 'TextEdit', 'ENGTYPE_2': 'TextEdit', 'NL_NAME_2': 'TextEdit', 'VARNAME_2': 'TextEdit', });
lyr_4_4.set('fieldImages', {'The station': 'TextEdit', 'X': 'TextEdit', 'y': 'TextEdit', 'rainfull': 'Range', 'Humidity': 'Range', 'Evaporation': 'Range', 'temprture': 'Range', 'speed': 'TextEdit', 'dirction': 'Range', });
lyr_IRQ_adm0shp_1.set('fieldLabels', {'ID_0': 'no label', 'ISO': 'no label', 'NAME_0': 'no label', 'OBJECTID_1': 'no label', 'ISO3': 'no label', 'NAME_ENGLI': 'no label', 'NAME_ISO': 'no label', 'NAME_FAO': 'no label', 'NAME_LOCAL': 'no label', 'NAME_OBSOL': 'no label', 'NAME_VARIA': 'no label', 'NAME_NONLA': 'no label', 'NAME_FRENC': 'no label', 'NAME_SPANI': 'no label', 'NAME_RUSSI': 'no label', 'NAME_ARABI': 'no label', 'NAME_CHINE': 'no label', 'WASPARTOF': 'no label', 'CONTAINS': 'no label', 'SOVEREIGN': 'no label', 'ISO2': 'no label', 'WWW': 'no label', 'FIPS': 'no label', 'ISON': 'no label', 'VALIDFR': 'no label', 'VALIDTO': 'no label', 'POP2000': 'no label', 'SQKM': 'no label', 'POPSQKM': 'no label', 'UNREGION1': 'no label', 'UNREGION2': 'no label', 'DEVELOPING': 'no label', 'CIS': 'no label', 'Transition': 'no label', 'OECD': 'no label', 'WBREGION': 'no label', 'WBINCOME': 'no label', 'WBDEBT': 'no label', 'WBOTHER': 'no label', 'CEEAC': 'no label', 'CEMAC': 'no label', 'CEPLG': 'no label', 'COMESA': 'no label', 'EAC': 'no label', 'ECOWAS': 'no label', 'IGAD': 'no label', 'IOC': 'no label', 'MRU': 'no label', 'SACU': 'no label', 'UEMOA': 'no label', 'UMA': 'no label', 'PALOP': 'no label', 'PARTA': 'no label', 'CACM': 'no label', 'EurAsEC': 'no label', 'Agadir': 'no label', 'SAARC': 'no label', 'ASEAN': 'no label', 'NAFTA': 'no label', 'GCC': 'no label', 'CSN': 'no label', 'CARICOM': 'no label', 'EU': 'no label', 'CAN': 'no label', 'ACP': 'no label', 'Landlocked': 'no label', 'AOSIS': 'no label', 'SIDS': 'no label', 'Islands': 'no label', 'LDC': 'no label', });
lyr_IRQ_adm1shp_2.set('fieldLabels', {'ID_0': 'no label', 'ISO': 'no label', 'NAME_0': 'no label', 'ID_1': 'no label', 'NAME_1': 'no label', 'TYPE_1': 'no label', 'ENGTYPE_1': 'no label', 'NL_NAME_1': 'no label', 'VARNAME_1': 'no label', });
lyr_IRQ_adm2shp_3.set('fieldLabels', {'ID_0': 'hidden field', 'ISO': 'hidden field', 'NAME_0': 'hidden field', 'ID_1': 'hidden field', 'NAME_1': 'hidden field', 'ID_2': 'hidden field', 'NAME_2': 'hidden field', 'TYPE_2': 'hidden field', 'ENGTYPE_2': 'hidden field', 'NL_NAME_2': 'hidden field', 'VARNAME_2': 'hidden field', });
lyr_4_4.set('fieldLabels', {'The station': 'inline label - always visible', 'X': 'inline label - always visible', 'y': 'inline label - always visible', 'rainfull': 'inline label - always visible', 'Humidity': 'inline label - always visible', 'Evaporation': 'inline label - always visible', 'temprture': 'inline label - always visible', 'speed': 'inline label - always visible', 'dirction': 'inline label - always visible', });
lyr_4_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});