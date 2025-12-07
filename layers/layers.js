var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var lyr_rasterpendiente_1 = new ol.layer.Image({
        opacity: 1,
        
    title: 'raster — pendiente<br />\
    <img src="styles/legend/rasterpendiente_1_0.png" /> <= 10.0000<br />\
    <img src="styles/legend/rasterpendiente_1_1.png" /> 10.0000 - 20.0000<br />\
    <img src="styles/legend/rasterpendiente_1_2.png" /> 20.0000 - 35.0000<br />\
    <img src="styles/legend/rasterpendiente_1_3.png" /> > 35.0000<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/rasterpendiente_1.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-7891099.062578, -1633710.467234, -7751347.097416, -1472462.744388]
        })
    });
var lyr_rasterdem_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'raster — dem<br />\
    <img src="styles/legend/rasterdem_2_0.png" /> -7.22605e-09<br />\
    <img src="styles/legend/rasterdem_2_1.png" /> 5138<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/rasterdem_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-7891099.062578, -1633710.467234, -7751347.097416, -1472462.744388]
        })
    });
var lyr_aspecto_3 = new ol.layer.Image({
        opacity: 1,
        
    title: 'aspecto<br />\
    <img src="styles/legend/aspecto_3_0.png" /> Norte<br />\
    <img src="styles/legend/aspecto_3_1.png" /> Este<br />\
    <img src="styles/legend/aspecto_3_2.png" /> Sur<br />\
    <img src="styles/legend/aspecto_3_3.png" /> Oeste<br />\
    <img src="styles/legend/aspecto_3_4.png" /> Norte<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/aspecto_3.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [-7891099.062578, -1633710.467234, -7751347.097416, -1472462.744388]
        })
    });
var format_Departamento_4 = new ol.format.GeoJSON();
var features_Departamento_4 = format_Departamento_4.readFeatures(json_Departamento_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Departamento_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Departamento_4.addFeatures(features_Departamento_4);
var lyr_Departamento_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Departamento_4, 
                style: style_Departamento_4,
                popuplayertitle: 'Departamento',
                interactive: true,
                title: '<img src="styles/legend/Departamento_4.png" /> Departamento'
            });
var format_rastercarabaya_dist_5 = new ol.format.GeoJSON();
var features_rastercarabaya_dist_5 = format_rastercarabaya_dist_5.readFeatures(json_rastercarabaya_dist_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_rastercarabaya_dist_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_rastercarabaya_dist_5.addFeatures(features_rastercarabaya_dist_5);
var lyr_rastercarabaya_dist_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_rastercarabaya_dist_5, 
                style: style_rastercarabaya_dist_5,
                popuplayertitle: 'raster — carabaya_dist',
                interactive: true,
    title: 'raster — carabaya_dist<br />\
    <img src="styles/legend/rastercarabaya_dist_5_0.png" /> AJOYANI<br />\
    <img src="styles/legend/rastercarabaya_dist_5_1.png" /> AYAPATA<br />\
    <img src="styles/legend/rastercarabaya_dist_5_2.png" /> COASA<br />\
    <img src="styles/legend/rastercarabaya_dist_5_3.png" /> CORANI<br />\
    <img src="styles/legend/rastercarabaya_dist_5_4.png" /> CRUCERO<br />\
    <img src="styles/legend/rastercarabaya_dist_5_5.png" /> ITUATA<br />\
    <img src="styles/legend/rastercarabaya_dist_5_6.png" /> MACUSANI<br />\
    <img src="styles/legend/rastercarabaya_dist_5_7.png" /> OLLACHEA<br />\
    <img src="styles/legend/rastercarabaya_dist_5_8.png" /> SAN GABAN<br />\
    <img src="styles/legend/rastercarabaya_dist_5_9.png" /> USICAYOS<br />\
    <img src="styles/legend/rastercarabaya_dist_5_10.png" /> <br />' });
var format_iiee_carabaya_6 = new ol.format.GeoJSON();
var features_iiee_carabaya_6 = format_iiee_carabaya_6.readFeatures(json_iiee_carabaya_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_iiee_carabaya_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_iiee_carabaya_6.addFeatures(features_iiee_carabaya_6);
var lyr_iiee_carabaya_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_iiee_carabaya_6, 
                style: style_iiee_carabaya_6,
                popuplayertitle: 'iiee_carabaya',
                interactive: true,
    title: 'iiee_carabaya<br />\
    <img src="styles/legend/iiee_carabaya_6_0.png" /> Básica Alternativa - Avanzado<br />\
    <img src="styles/legend/iiee_carabaya_6_1.png" /> Básica Alternativa - Inicial e Intermedio<br />\
    <img src="styles/legend/iiee_carabaya_6_2.png" /> Básica Especial - Inicial<br />\
    <img src="styles/legend/iiee_carabaya_6_3.png" /> Básica Especial - Primaria<br />\
    <img src="styles/legend/iiee_carabaya_6_4.png" /> Inicial - Cuna Jardín<br />\
    <img src="styles/legend/iiee_carabaya_6_5.png" /> Inicial - Jardín<br />\
    <img src="styles/legend/iiee_carabaya_6_6.png" /> Inicial No Escolarizado<br />\
    <img src="styles/legend/iiee_carabaya_6_7.png" /> Primaria<br />\
    <img src="styles/legend/iiee_carabaya_6_8.png" /> Secundaria<br />\
    <img src="styles/legend/iiee_carabaya_6_9.png" /> Superior Tecnológica<br />\
    <img src="styles/legend/iiee_carabaya_6_10.png" /> Técnico Productiva - CETPRO<br />\
    <img src="styles/legend/iiee_carabaya_6_11.png" /> <br />' });

lyr_OSMStandard_0.setVisible(true);lyr_rasterpendiente_1.setVisible(true);lyr_rasterdem_2.setVisible(true);lyr_aspecto_3.setVisible(true);lyr_Departamento_4.setVisible(true);lyr_rastercarabaya_dist_5.setVisible(true);lyr_iiee_carabaya_6.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_rasterpendiente_1,lyr_rasterdem_2,lyr_aspecto_3,lyr_Departamento_4,lyr_rastercarabaya_dist_5,lyr_iiee_carabaya_6];
lyr_Departamento_4.set('fieldAliases', {'NOMBDEP': 'NOMBDEP', 'COUNT': 'COUNT', 'FIRST_IDDP': 'FIRST_IDDP', 'HECTARES': 'HECTARES', });
lyr_rastercarabaya_dist_5.set('fieldAliases', {'fid': 'fid', 'OBJECTID': 'OBJECTID', 'IDDIST': 'IDDIST', 'IDDPTO': 'IDDPTO', 'IDPROV': 'IDPROV', 'NOMBDIST': 'Nombre distrito', 'NOMBPROV': 'NOMBPROV', 'NOMBDEP': 'NOMBDEP', 'DCTO': 'DCTO', 'LEY': 'LEY', 'FECHA': 'FECHA', 'NOM_CAP': 'NOM_CAP', 'SHAPE_LENG': 'SHAPE_LENG', 'SHAPE_AREA': 'SHAPE_AREA', 'SHAPE_LE_1': 'SHAPE_LE_1', 'SHAPE_AR_1': 'SHAPE_AR_1', 'AREA_MINAM': 'AREA_MINAM', 'Inf_Territorial': 'Pagina web Distrito', 'Lugar_Turistico': 'Lugar Turistico', 'Imagen': 'Ubicacion', });
lyr_iiee_carabaya_6.set('fieldAliases', {'fid': 'fid', 'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel / Modalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_Departamento_4.set('fieldImages', {'NOMBDEP': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDDP': 'TextEdit', 'HECTARES': 'TextEdit', });
lyr_rastercarabaya_dist_5.set('fieldImages', {'fid': 'Hidden', 'OBJECTID': 'Hidden', 'IDDIST': 'Hidden', 'IDDPTO': 'Hidden', 'IDPROV': 'Hidden', 'NOMBDIST': 'TextEdit', 'NOMBPROV': 'TextEdit', 'NOMBDEP': 'TextEdit', 'DCTO': 'Hidden', 'LEY': 'Hidden', 'FECHA': 'Hidden', 'NOM_CAP': 'Hidden', 'SHAPE_LENG': 'Hidden', 'SHAPE_AREA': 'Hidden', 'SHAPE_LE_1': 'Hidden', 'SHAPE_AR_1': 'Hidden', 'AREA_MINAM': 'Hidden', 'Inf_Territorial': 'TextEdit', 'Lugar_Turistico': 'TextEdit', 'Imagen': 'ExternalResource', });
lyr_iiee_carabaya_6.set('fieldImages', {'fid': '', 'Código Modular': '', 'Anexo': '', 'Nombre de SS.EE.': '', 'Ubigeo': '', 'Departamento': '', 'Provincia': '', 'Distrito': '', 'Código DRE/UGEL': '', 'DRE / UGEL': '', 'Centro Poblado': '', 'Código Centro Poblado': '', 'Código Local': '', 'Dirección': '', 'Nivel / Modalidad': '', 'Gestion / Dependencia': '', 'Altitud': '', 'Fuente de coordenadas': '', });
lyr_Departamento_4.set('fieldLabels', {'NOMBDEP': 'no label', 'COUNT': 'no label', 'FIRST_IDDP': 'no label', 'HECTARES': 'no label', });
lyr_rastercarabaya_dist_5.set('fieldLabels', {'NOMBDIST': 'header label - always visible', 'NOMBPROV': 'no label', 'NOMBDEP': 'no label', 'Inf_Territorial': 'header label - always visible', 'Lugar_Turistico': 'header label - visible with data', 'Imagen': 'header label - always visible', });
lyr_iiee_carabaya_6.set('fieldLabels', {'fid': 'no label', 'Código Modular': 'no label', 'Anexo': 'no label', 'Nombre de SS.EE.': 'no label', 'Ubigeo': 'no label', 'Departamento': 'no label', 'Provincia': 'no label', 'Distrito': 'no label', 'Código DRE/UGEL': 'no label', 'DRE / UGEL': 'no label', 'Centro Poblado': 'no label', 'Código Centro Poblado': 'no label', 'Código Local': 'no label', 'Dirección': 'no label', 'Nivel / Modalidad': 'no label', 'Gestion / Dependencia': 'no label', 'Altitud': 'no label', 'Fuente de coordenadas': 'no label', });
lyr_iiee_carabaya_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});