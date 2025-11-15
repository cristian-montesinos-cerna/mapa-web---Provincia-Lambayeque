var size = 0;
var placement = 'point';
function categories_Vias_4(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement) {
                var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
                switch(valueStr) {case 'Afirmado':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(220,25,214,1.0)', lineDash: [6.08,3.04], lineCap: 'square', lineJoin: 'bevel', width: 1.52}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Pavimento Asfaltico':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(239,26,15,1.0)', lineDash: [6.08,3.04], lineCap: 'square', lineJoin: 'bevel', width: 1.52}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Pavimento de Concreto':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(59,54,209,1.0)', lineDash: [6.08,3.04], lineCap: 'square', lineJoin: 'bevel', width: 1.52}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Sin Afirmar':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(50,203,211,1.0)', lineDash: [6.08,3.04], lineCap: 'square', lineJoin: 'bevel', width: 1.52}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
case 'Trocha Carrozable':
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(216,225,54,1.0)', lineDash: [6.08,3.04], lineCap: 'square', lineJoin: 'bevel', width: 1.52}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;
default:
                    return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(19,217,29,1.0)', lineDash: [6.08,3.04], lineCap: 'square', lineJoin: 'bevel', width: 1.52}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth)
    })];
                    break;}};

var style_Vias_4 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("RODADURA");
    var labelFont = "13.0px \'Open Sans\', sans-serif";
    var labelFill = "#323232";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = "left";
    var offsetX = 0;
    var offsetY = 0;
    var placement = 'line';
    if (feature.get("COD_DS11") !== null) {
        labelText = String(feature.get("COD_DS11"));
    }
    
    var style = categories_Vias_4(feature, value, size, resolution, labelText,
                            labelFont, labelFill, bufferColor,
                            bufferWidth, placement);

    return style;
};
