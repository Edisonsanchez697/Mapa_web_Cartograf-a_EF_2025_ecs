var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Departamento_1 = new ol.format.GeoJSON();
var features_Departamento_1 = format_Departamento_1.readFeatures(json_Departamento_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Departamento_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Departamento_1.addFeatures(features_Departamento_1);
var lyr_Departamento_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Departamento_1, 
                style: style_Departamento_1,
                popuplayertitle: ' Departamento',
                interactive: true,
                title: '<img src="styles/legend/Departamento_1.png" />  Departamento'
            });
var format_Provincia_2 = new ol.format.GeoJSON();
var features_Provincia_2 = format_Provincia_2.readFeatures(json_Provincia_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Provincia_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Provincia_2.addFeatures(features_Provincia_2);
var lyr_Provincia_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Provincia_2, 
                style: style_Provincia_2,
                popuplayertitle: 'Provincia',
                interactive: true,
                title: '<img src="styles/legend/Provincia_2.png" /> Provincia'
            });
var format_Distritos_de_caylloma_3 = new ol.format.GeoJSON();
var features_Distritos_de_caylloma_3 = format_Distritos_de_caylloma_3.readFeatures(json_Distritos_de_caylloma_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Distritos_de_caylloma_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Distritos_de_caylloma_3.addFeatures(features_Distritos_de_caylloma_3);
var lyr_Distritos_de_caylloma_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Distritos_de_caylloma_3, 
                style: style_Distritos_de_caylloma_3,
                popuplayertitle: 'Distritos_de_caylloma',
                interactive: true,
                title: '<img src="styles/legend/Distritos_de_caylloma_3.png" /> Distritos_de_caylloma'
            });
var format_IE_caylloma_4 = new ol.format.GeoJSON();
var features_IE_caylloma_4 = format_IE_caylloma_4.readFeatures(json_IE_caylloma_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IE_caylloma_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IE_caylloma_4.addFeatures(features_IE_caylloma_4);
var lyr_IE_caylloma_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IE_caylloma_4, 
                style: style_IE_caylloma_4,
                popuplayertitle: ' I.E_caylloma',
                interactive: true,
                title: '<img src="styles/legend/IE_caylloma_4.png" />  I.E_caylloma'
            });

lyr_OSMStandard_0.setVisible(true);lyr_Departamento_1.setVisible(true);lyr_Provincia_2.setVisible(true);lyr_Distritos_de_caylloma_3.setVisible(true);lyr_IE_caylloma_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Departamento_1,lyr_Provincia_2,lyr_Distritos_de_caylloma_3,lyr_IE_caylloma_4];
lyr_Departamento_1.set('fieldAliases', {'fid': 'fid', 'NOMBDEP': 'NOMBDEP', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', 'VIDEOS': 'VIDEOS', 'WIKIPEDIA': 'WIKIPEDIA', 'IMAGENES': 'IMAGENES', });
lyr_Provincia_2.set('fieldAliases', {'fid': 'fid', 'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'NOMBPROV', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', });
lyr_Distritos_de_caylloma_3.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'IDDIST': 'IDDIST', 'IDDPTO': 'IDDPTO', 'IDPROV': 'IDPROV', 'NOMBDIST': 'NOMBDIST', 'NOMBPROV': 'NOMBPROV', 'NOMBDEP': 'NOMBDEP', 'DCTO': 'DCTO', 'LEY': 'LEY', 'FECHA': 'FECHA', 'NOM_CAP': 'NOM_CAP', 'SHAPE_LENG': 'SHAPE_LENG', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LE_1': 'SHAPE_LE_1', 'SHAPE_AR_1': 'SHAPE_AR_1', 'AREA_MINAM': 'AREA_MINAM', 'VIDEO': 'VIDEO', 'IMAGEN': 'imagen ilustrativa', });
lyr_IE_caylloma_4.set('fieldAliases', {'fid': 'fid', 'CODLOCAL': 'CODLOCAL', 'NOMCPSIG': 'NOMCPSIG', 'FUENTE_LOC': 'FUENTE_LOC', 'FTE_LOCD': 'FTE_LOCD', 'X_LONGITUD': 'X_LONGITUD', 'Y_LATITUD': 'Y_LATITUD', 'CORD_YX': 'CORD_YX', 'NALT_LOCAL': 'NALT_LOCAL', 'CEN_EDU_L': 'CEN_EDU_L', 'CODCPSIG': 'CODCPSIG', });
lyr_Departamento_1.set('fieldImages', {'fid': 'TextEdit', 'NOMBDEP': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDDP': 'TextEdit', 'HECTARES': 'TextEdit', 'VIDEOS': 'TextEdit', 'WIKIPEDIA': 'TextEdit', 'IMAGENES': 'TextEdit', });
lyr_Provincia_2.set('fieldImages', {'fid': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDPR': 'TextEdit', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'TextEdit', 'LAST_DCTO': 'TextEdit', 'LAST_LEY': 'TextEdit', 'FIRST_FECH': 'TextEdit', 'LAST_FECHA': 'TextEdit', 'MIN_SHAPE_': 'TextEdit', 'ha': 'TextEdit', });
lyr_Distritos_de_caylloma_3.set('fieldImages', {'fid': 'TextEdit', 'OBJECTID': 'Range', 'IDDIST': 'TextEdit', 'IDDPTO': 'TextEdit', 'IDPROV': 'TextEdit', 'NOMBDIST': 'TextEdit', 'NOMBPROV': 'TextEdit', 'NOMBDEP': 'TextEdit', 'DCTO': 'TextEdit', 'LEY': 'TextEdit', 'FECHA': 'TextEdit', 'NOM_CAP': 'TextEdit', 'SHAPE_LENG': 'TextEdit', 'SHAPE_AREA': 'TextEdit', 'SHAPE_LE_1': 'TextEdit', 'SHAPE_AR_1': 'TextEdit', 'AREA_MINAM': 'TextEdit', 'VIDEO': 'TextEdit', 'IMAGEN': 'ExternalResource', });
lyr_IE_caylloma_4.set('fieldImages', {'fid': 'TextEdit', 'CODLOCAL': 'TextEdit', 'NOMCPSIG': 'TextEdit', 'FUENTE_LOC': 'TextEdit', 'FTE_LOCD': 'TextEdit', 'X_LONGITUD': 'TextEdit', 'Y_LATITUD': 'TextEdit', 'CORD_YX': 'TextEdit', 'NALT_LOCAL': 'TextEdit', 'CEN_EDU_L': 'TextEdit', 'CODCPSIG': 'TextEdit', });
lyr_Departamento_1.set('fieldLabels', {'fid': 'no label', 'NOMBDEP': 'no label', 'COUNT': 'no label', 'FIRST_IDDP': 'no label', 'HECTARES': 'no label', 'VIDEOS': 'no label', 'WIKIPEDIA': 'no label', 'IMAGENES': 'no label', });
lyr_Provincia_2.set('fieldLabels', {'fid': 'no label', 'COUNT': 'no label', 'FIRST_IDPR': 'no label', 'NOMBPROV': 'no label', 'FIRST_NOMB': 'no label', 'LAST_DCTO': 'no label', 'LAST_LEY': 'no label', 'FIRST_FECH': 'no label', 'LAST_FECHA': 'no label', 'MIN_SHAPE_': 'no label', 'ha': 'no label', });
lyr_Distritos_de_caylloma_3.set('fieldLabels', {'fid': 'no label', 'OBJECTID': 'no label', 'IDDIST': 'no label', 'IDDPTO': 'no label', 'IDPROV': 'no label', 'NOMBDIST': 'no label', 'NOMBPROV': 'no label', 'NOMBDEP': 'no label', 'DCTO': 'no label', 'LEY': 'no label', 'FECHA': 'no label', 'NOM_CAP': 'no label', 'SHAPE_LENG': 'no label', 'SHAPE_AREA': 'no label', 'SHAPE_LE_1': 'no label', 'SHAPE_AR_1': 'no label', 'AREA_MINAM': 'no label', 'VIDEO': 'no label', 'IMAGEN': 'no label', });
lyr_IE_caylloma_4.set('fieldLabels', {'fid': 'header label - always visible', 'CODLOCAL': 'header label - always visible', 'NOMCPSIG': 'header label - always visible', 'FUENTE_LOC': 'header label - always visible', 'FTE_LOCD': 'header label - always visible', 'X_LONGITUD': 'header label - always visible', 'Y_LATITUD': 'header label - always visible', 'CORD_YX': 'header label - always visible', 'NALT_LOCAL': 'header label - always visible', 'CEN_EDU_L': 'header label - always visible', 'CODCPSIG': 'header label - always visible', });
lyr_IE_caylloma_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});