//apiinformacion
var urlApiIndi = 'llamado/API.svc/ValoresDesgloseIndicadorPeriodo/indicaMp/entMap/ln/1/null/null/tm/herramienta/json/tokenMap';
//apimetadatos
var urlApiMeta = 'llamado/API.svc/MetadatoIndicador/ln/indicaMp/0/periodoMp/periodoMp/oport/tm/json/tokenMap';

var mapaSvgOk = false;
var mapasTemObj = [];
var inicializa2D = false;
var dataEstraFija = new Array();
var tituloIndicadores = false;

var rangecolores = [];
var paramPeriodoVacio = false; //bandera para conocer si el parametro periodo viene vacio
var paramUndefined = false; //bandera para saber cuando no mandaron parametros

var coloresIniciales = new Array('#006C5A', '#00887C', '#32A79C', '#82C3BC', '#C2E1DD', '#CBD8D6', '#db290d', '#fc8d59', '#525252', '#3288bd', '#4f7d76', '#d419a5');
     

var paleta1 = new Array('#006C5A', '#00887C', '#32A79C', '#82C3BC', '#C2E1DD', '#CBD8D6');
var paleta2 = new Array('#55007C', '#773395', '#9866AF', '#BA98CA', '#C2A7E5', '#DCCBE4');
var paleta3 = new Array('#353535', '#5D5D5D', '#858585', '#929292', '#ADADAD', '#D6D6D6',);
var paleta4 = new Array('#EF6B93', '#FeAD8F', '#FF7039', '#518A83', '#0C6A5A', '#2EA9A6');

var dataAPIv2 = [];
const claveGA ='G-HTYKLS6QVJ';

function crearMapaTematicoD3(paramobj) {
    /* 
    id=id contenedor
    indica=indicador
    dato_f=datos fijos
    ageo=área geografica
    muv=mostrar último valor 
    mum= mostrar unidad de medida
    mum_f= mostrar unidad de medida fija
    pf=periodo final
    mup=mostrar el periodo definido
    mup_f=mostrar el periodo definido fijo
    mn=mostrar notas
    mn_f =fuentes  fijas
    mf=nostrar fuente
    mf_f =fuentes  fijas
    mimpr= mostrar boton imprimir 
    mxls=mostrar boton de descarga xls
    tituloxls=titulo para xls 
    estra=escala o estratificacion
    mestra=mostrar radio buttons de estratos
    estra_f=estratos fijos
    paleta=paleta de colores o colores fijos
    mpaleta=mostrar paletas de colores
    mcompara=mostrar comparación de países
    cobertura=est/mun/pais/reg
    etiqueta=fija/over
    tm
    herramienta
    indicadoresApi 
    dominio (parametro para el apiV2)
    */

     //validación para saber si la página ya llamo jquery 
     if (window.jQuery) {
        addGA(claveGA);
        if (paramobj.indicadoresApi != undefined) {
            if (paramobj.indicadoresApi === 'V2'){
                if (!getScript("/componentes/indicadores/INEGIComponentes.visualizador.min.js")){
                    loadScript("/componentes/indicadores/accesoDatos/jsonStat/inegicomponentes.accesodatos.min.js")
                    .then((data) => {
                        importarScriptsD3(paramobj);
                    });
                }
                else{
                    importarScriptsD3(paramobj);
                }
            }
            else{
                importarScriptsD3(paramobj);
            }
        }
        else{
            importarScriptsD3(paramobj);
        } 
    }
    else {
        loadScript("/v1/scripts/jquery-3.7.1.min.js")
        .then((data) => {
            addGA(claveGA);
            if (paramobj.indicadoresApi != undefined) {
                if (paramobj.indicadoresApi === 'V2'){
                    if (!getScript("/componentes/indicadores/INEGIComponentes.visualizador.min.js"))
                        loadScript("/componentes/indicadores/accesoDatos/jsonStat/inegicomponentes.accesodatos.min.js")
                        .then((data) => {
                            importarScriptsD3(paramobj);
                        });
                }
                else{
                    importarScriptsD3(paramobj);
                }
            }
            else{
                importarScriptsD3(paramobj);
            }         
      })
       .catch("cargarjquery"+ console.error)
    }
    //scripts para la api V2 

    //importarScript("/componentes/mapad3v2/js/sankey-d3.js");
    if (paramobj.cobertura === 'sankey' || paramobj.cobertura === 'san') {
        crearSankeyD3(paramobj);
    }
}

function addGA(claveGA) {
    if(getScript("https://www.googletagmanager.com/gtag/js?id="+ claveGA)){
        configGA(claveGA);
    }
    else{
        importarScript_Callback("https://www.googletagmanager.com/gtag/js?id="+ claveGA, configGA(claveGA));
    }
}
function configGA(claveGA) { 
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', claveGA);
}

function forteGA (claveGA){
    window.dataLayer = window.dataLayer || [];
    function gtag() { dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', claveGA);
    gtag('event','Eyd_ComponenteTematico_carga',{
        'event_category' : 'Mapa'
    });
}

function importarScriptsD3(paramobj){
    //se llaman los js que ocupa el componete de D3
    if(!getScript("/componentes/mapad3v2/js/d3.v4.min.js")){
        console.log("Importando SCRIPTS");
        const scriptTJ = loadScript("/componentes/mapad3v2/js/topojson.min.js");
        const scriptD3 = loadScript("/componentes/mapad3v2/js/d3.v4.min.js");
        loadScript("/componentes/mapaTematico/js/mapaimprimir.min.js");
        loadScript("https://cdnjs.cloudflare.com/ajax/libs/tinycolor/1.4.1/tinycolor.js");
        
        Promise.race([scriptD3, scriptTJ]).then(() => {
             if (typeof d3 !== "undefined") {
                console.log("D3 CARGADO")
             }
              cargaScriptD3(paramobj);
        });
    }
    else{
        console.log("Ya se cargo d3");
        cargaScriptD3(paramobj);
    }
              
}


function cargaScriptD3(paramobj) {
        if ( typeof iniciaMapD3 !== 'function') {
            loadScript("/componentes/mapad3v2/js/componenteD3.js")
            .then((data) => {
            verificaConfiguracion(paramobj);
        })
        .catch("cargaScriptD3"+ console.error);
        }
        else{
            verificaConfiguracion(paramobj);
        }
    
}

function verificaConfiguracion(paramobj) {
    if (typeof C_direccionServicio_V  === 'undefined') {
        importarScript_Callback("/componentes/biinegi/config.min.js", scriptCargado);
        function scriptCargado() {
            let div = cr_elem('div', '', { 'id': 'id_D3' }, '');
            document.getElementsByTagName('body')[0].appendChild(div);
            configura("#id_D3").init();
            verificaParametros(paramobj);
        }
    } else {
        verificaParametros(paramobj);
    }
}

function verificaParametros(paramobj) {
    let D3parametros = {}; //parametros que enviare a crearmapad3
    let parametrosOrig = {}; //parametros que recibo en la función crearmapaTematicoD3
    //validamos si se mando parámetros
    if (paramobj !== undefined) {
        paramUndefined = false;
        if (paramobj.etiqueta != undefined) {
            D3parametros.etiqueta = paramobj.etiqueta;
        }
        else
            D3parametros.etiqueta = 'over';

        if (paramobj.indicadoresApi != undefined) {
            D3parametros.indicadoresApi = paramobj.indicadoresApi;
        }
        else
            D3parametros.indicadoresApi = 'V1';

        //validamos si sera un mapa mundi
        if (paramobj.cobertura != undefined && paramobj.cobertura === 'pais') {
            try {

                parametrosOrig = paramobj;
                // revisar despues en ie no me dejo parametrosOrig={...paramobj};
                $('#' + paramobj.id).empty();
                //validacion para indefinidos de tipo boolean
                parametrosOrig.muv = paramobj.muv;
                parametrosOrig.mum = paramobj.mum;
                parametrosOrig.mup = paramobj.mup;
                parametrosOrig.mn = paramobj.mn;
                parametrosOrig.mf = paramobj.mf;
                parametrosOrig.mimpr = paramobj.mimpr;
                parametrosOrig.mxls = paramobj.mxls;
                parametrosOrig.mestra = paramobj.mestra;
                parametrosOrig.mpaleta = paramobj.mpaleta;
                parametrosOrig.mcompara = paramobj.mcompara;
                D3parametros.mcompara = paramobj.mcompara;               
                verificaUndefined(parametrosOrig);


                //validacion para undefined

                if (paramobj.tm != undefined)
                    parametrosOrig.tm = paramobj.tm;
                else
                    parametrosOrig.tm = "6";

                    
                if (paramobj.ageo !== undefined){
                    parametrosOrig.ageo = paramobj.ageo;
                }
                else
                    parametrosOrig.ageo = "00";

                if (paramobj.herramienta != undefined)
                    parametrosOrig.herramienta = paramobj.herramienta;
                else
                    parametrosOrig.herramienta = "151";

                if (paramobj.mf_f != undefined)
                    D3parametros.fuentesAdd = paramobj.mf_f;
                else
                    D3parametros.fuentesAdd = "";

                if (paramobj.mn_f != undefined)
                    D3parametros.notasAdd = paramobj.mn_f;
                else
                    D3parametros.notasAdd = "";

                if(paramobj.ordenEstrato ===undefined){
                    D3parametros.ordenEstrato = "desc";
                }
                else{
                    D3parametros.ordenEstrato = paramobj.ordenEstrato;
                }
                

                if(paramobj.estra !== undefined){
                    if(paramobj.estra.toString().indexOf("settings") !== -1)
                        paramobj.estra = paramobj.estra.toString().split("_")[0];
                    else if(paramobj.estra_f!== undefined)
                        paramobj.estra=undefined;  
                    else
                        paramobj.estra
                }

                if (paramobj.estra_f !== undefined && paramobj.estra===undefined || paramobj.estra==='fijos') {
                    D3parametros.estratoslim = paramobj.estra_f;
                    paramobj.estra = 'fijos';
                    parametrosOrig.estra = 'fijos';
                    D3parametros.estra = "1";
                } else {
                    if (paramobj.estra != undefined)
                         D3parametros.estra = paramobj.estra;
                    else {
                        paramobj.estra = "3";
                        D3parametros.estra = "3";
                        }
                }              

                if (paramobj.tituloxls === undefined) {
                    paramobj.tituloxls = '';
                }



                //validamos el parámetro paleta
                if (paramobj.paleta != undefined) {
                    D3parametros.colores = paramobj.paleta;
                }
                else {
                    D3parametros.colores = ['#24a55b'];
                }


                if (paramobj.pf === undefined) {
                    paramPeriodoVacio = false;
                    paramobj.pf = 0;
                }
                else if (paramobj.pf != 0 || paramobj.pf != '0') {
                    paramobj.pf;
                }
                else {
                    paramPeriodoVacio = false;
                    paramobj.pf = 0;
                }

                if (paramobj.mup_f != undefined) {
                    parametrosOrig.mup_f = paramobj.mup_f;
                }
                else {
                    parametrosOrig.mup_f = '';
                }

                if (paramobj.mum_f != undefined) {
                    parametrosOrig.mum_f = paramobj.mum_f;
                }
                else {
                    parametrosOrig.mum_f = '';
                }


                if (paramobj.cobertura != undefined) {
                    parametrosOrig.cobertura = paramobj.cobertura;
                    D3parametros.cobertura = paramobj.cobertura;
                }
                else {
                    parametrosOrig.cobertura = 'est';
                    D3parametros.cobertura = 'est';
                }
            
            
                
                } catch (error) {
                    console.log("mapamundi" +error);
                }
                let mapDemanda = document.getElementById(paramobj.id);
                removeAttributes(mapDemanda);
                mapDemanda.innerHTML = '';
                mapDemanda.innerHTML = '<div id="cargaMapa_' + paramobj.id + '" style="width:100%;height:100%;text-align: center;"><img alt="Cargando información..." title="Cargando información..." src="/img/cargando.gif" ></div>';

                $('#'+paramobj.id).data("informacion", paramobj.dato_f);
                mapDemanda.setAttribute('data-ageo', paramobj.ageo);
                mapDemanda.setAttribute('data-tipoestratos', paramobj.estra);
                mapDemanda.setAttribute('data-periodo', paramobj.pf);
                mapDemanda.setAttribute('data-mestra', paramobj.mestra);
                mapDemanda.setAttribute('data-mpaleta', paramobj.mpaleta);
                mapDemanda.setAttribute('data-mcompara', paramobj.mcompara);
                mapDemanda.setAttribute('data-mimpr', paramobj.mimpr);
                mapDemanda.setAttribute('data-mxls', paramobj.mxls);
                mapDemanda.setAttribute('data-txls', paramobj.tituloxls);
            
    
                $(mapDemanda).data('setMum_D3', paramobj.mum == undefined ? false : paramobj.mum);
                $(mapDemanda).data('setMuv_D3',paramobj.muv == undefined ? false : paramobj.muv);
                $(mapDemanda).data('notasM_D3', paramobj.mn == undefined ? false : paramobj.mn);
                $(mapDemanda).data('setFuentesM_D3', paramobj.mf == undefined ? false : paramobj.mf);
        //aqui empieza todo con la llamada a setMapasDocD3
                $(mapDemanda).each(function () { 
                    setMapasDocD3(this,parametrosOrig,D3parametros) 
                });
                if (paramobj.mcompara){
                    let textUM = paramobj.mum_f.split("-");
                    let spanT = document.getElementById('spanTotal_' + paramobj.id);
                    spanT.innerHTML = textUM[0];
                    spanT.setAttribute('title',textUM[2]);
                    spanT.setAttribute('style','cursor:help');
                    document.getElementById('spanUnidad_' + paramobj.id).innerHTML = " - " + textUM[1];
                    document.getElementById('spanUnidad_' + paramobj.id).setAttribute('style','font-weight:100');
                }
                else{
                    document.getElementById('spanUnidad_' + paramobj.id).innerHTML=paramobj.mum_f;
                }
                document.getElementById('divPer_' + paramobj.id).innerHTML =parametrosOrig.mup_f;
                iniciaMapD3(D3parametros,'normal');
                quitarloading(D3parametros.objeto);
        }
        else {
            if (paramobj.id !== undefined && paramobj.ageo !== undefined) {
                try {
                    if(paramobj.ageo > 32){
                        quitarloading(paramobj);
                        mensajeMapa(paramobj, "Mapa no disponible");
                        return;//para evitar que haga lo restante de esta función
                    }
                    else
                    parametrosOrig = paramobj;
                    // revisar despues en ie no me dejo parametrosOrig={...paramobj};
                    $('#' + paramobj.id).empty();
                    //validacion para indefinidos de tipo boolean
                    parametrosOrig.muv = paramobj.muv;
                    parametrosOrig.mum = paramobj.mum;
                    parametrosOrig.mup = paramobj.mup;
                    parametrosOrig.mn = paramobj.mn;
                    parametrosOrig.mf = paramobj.mf;
                    parametrosOrig.mimpr = paramobj.mimpr;
                    parametrosOrig.mxls = paramobj.mxls;
                    parametrosOrig.mestra = paramobj.mestra;
                    parametrosOrig.mpaleta = paramobj.mpaleta;
                    verificaUndefined(parametrosOrig);



                    //validacion para undefined
                    if (paramobj.paletaPersonalizada !== undefined) {
                        D3parametros.paletaPersonalizada = paramobj.paletaPersonalizada;
                    }

                    
                    if (paramobj.tm != undefined)
                        parametrosOrig.tm = paramobj.tm;
                    else
                        parametrosOrig.tm = "6";

                    if (paramobj.herramienta != undefined)
                        parametrosOrig.herramienta = paramobj.herramienta;
                    else
                        parametrosOrig.herramienta = "151";


                    //parametro solo para el contro del componente (paleta personalizada)
                    if (paramobj.dominio !== undefined) {
                        parametrosOrig.dominio = paramobj.dominio;
                    }
                    else
                        parametrosOrig.dominio = '';

                    if (paramobj.mf_f != undefined)
                        D3parametros.fuentesAdd = paramobj.mf_f;
                    else
                        D3parametros.fuentesAdd = "";

                    if (paramobj.mn_f != undefined)
                        D3parametros.notasAdd = paramobj.mn_f;
                    else
                        D3parametros.notasAdd = "";

                    if(paramobj.ordenEstrato ===undefined){
                        D3parametros.ordenEstrato = "desc";
                    }
                    else{
                         D3parametros.ordenEstrato = paramobj.ordenEstrato;
                    }
                    
                    if(paramobj.estra !== undefined){
                        if(paramobj.estra.toString().indexOf("settings") !== -1)
                         paramobj.estra = paramobj.estra.toString().split("_")[0];
                        else if(paramobj.estra_f!== undefined)
                            paramobj.estra=undefined;  
                        else
                            paramobj.estra 
                     }
     
                     if (paramobj.estra_f !== undefined && paramobj.estra===undefined || paramobj.estra==='fijos') {
                         D3parametros.estratoslim = paramobj.estra_f;
                         paramobj.estra = 'fijos';
                         parametrosOrig.estra = 'fijos';
                         D3parametros.estra = "1";
                     } else {
                         if (paramobj.estra != undefined)
                              D3parametros.estra = paramobj.estra;
                         else {
                             paramobj.estra = "3";
                             D3parametros.estra = "3";
                             }
                     }  

                    if (paramobj.tituloxls === undefined) {
                        paramobj.tituloxls = '';
                    }

                    if (paramobj.dato_f != undefined && paramobj.pf == undefined) {
                        paramobj.mn = false;
                        paramobj.mf = false;
                        paramobj.mum = false;
                    }

                    //validamos el parámetro paleta
                    if (paramobj.paleta != undefined) {
                        switch (paramobj.paleta) {
                            case '1':
                                parametrosOrig.colorfijo = false;
                                D3parametros.paleta = paleta1;
                                break;
                            case '2':
                                parametrosOrig.colorfijo = false;
                                D3parametros.paleta = paleta2;
                                break;
                            case '3':
                                parametrosOrig.colorfijo = false;
                                D3parametros.paleta = paleta3;
                                break;
                            case '4':
                                parametrosOrig.colorfijo = false;
                                D3parametros.paleta = paleta4;
                                break;
                            case '5':
                                parametrosOrig.colorfijo = false;
                                D3parametros.paleta = paleta5;
                                break;
                            default:
                                D3parametros.paleta = paramobj.paleta;
                                D3parametros.paletaPersonalizada = paramobj.paleta;
                                parametrosOrig.colorfijo = true;
                                break;
                        }
                    }
                    else {
                        parametrosOrig.colorfijo = false;
                        D3parametros.colorfijo = false;
                        D3parametros.paleta = "";
                    }


                    if (paramobj.pf == undefined) {
                        paramPeriodoVacio = false;
                        paramobj.pf = 0;
                    }
                    else if (paramobj.pf != 0 || paramobj.pf != '0') {
                        paramobj.pf;
                    }
                    else {
                        paramPeriodoVacio = false;
                        paramobj.pf = 0;
                    }

                    if (paramobj.mup_f != undefined) {
                        parametrosOrig.mup_f = paramobj.mup_f;
                    }
                    else {
                        parametrosOrig.mup_f = '';
                    }

                    if (paramobj.mum_f != undefined) {
                        parametrosOrig.mum_f = paramobj.mum_f;
                    }
                    else {
                        parametrosOrig.mum_f = '';
                    }


                    if (paramobj.cobertura != undefined) {
                        parametrosOrig.cobertura = paramobj.cobertura;
                        D3parametros.cobertura = paramobj.cobertura;
                    }
                    else {
                        parametrosOrig.cobertura = 'est';
                        D3parametros.cobertura = 'est';
                    }


                } catch (error) {
                    console.log("crearMapaTematicoD3undefinned" + error);
                }
                inicializa2D = false;
                //aquí hay un error porque busco el array pero no hago nada con el
                mapasTemObj = $.grep(mapasTemObj, function (value) {
                    return value.id != paramobj.id;
                });
                let mapDemanda = document.getElementById(paramobj.id);
                mapDemanda.innerHTML = '';
                mapDemanda.innerHTML = '<div id="cargaMapa_' + paramobj.id + '" style="width:100%;height:100%;text-align: center;"><img alt="Cargando información..." title="Cargando información..." src="/img/cargando.gif" ></div>';

                     $('#' + paramobj.id).data("informacion", paramobj.dato_f);      
                    mapDemanda.setAttribute('data-indicador', paramobj.indica);
                    mapDemanda.setAttribute('data-ageo', paramobj.ageo);
                    mapDemanda.setAttribute('data-tipoestratos', paramobj.estra);
                    mapDemanda.setAttribute('data-periodo', paramobj.pf);
                    mapDemanda.setAttribute('data-mestra', paramobj.mestra);
                    mapDemanda.setAttribute('data-mpaleta', paramobj.mpaleta);
                    mapDemanda.setAttribute('data-mimpr', paramobj.mimpr);
                    mapDemanda.setAttribute('data-mxls', paramobj.mxls);
                    mapDemanda.setAttribute('data-txls', paramobj.tituloxls);

            
                    $(mapDemanda).data('setMum_D3', paramobj.mum == undefined ? false : paramobj.mum);
                    $(mapDemanda).data('setMuv_D3',paramobj.muv == undefined ? false : paramobj.muv);
                    $(mapDemanda).data('setPeriodoM_D3', paramobj.mup == undefined ? false : paramobj.mup);
                    $(mapDemanda).data('notasM_D3', paramobj.mn == undefined ? false : paramobj.mn);
                    $(mapDemanda).data('setFuentesM_D3', paramobj.mf == undefined ? false : paramobj.mf);
            //aqui empieza todo con la llamada a setMapasDocD3
                    $(mapDemanda).each(function () { 
                        setMapasDocD3(this,parametrosOrig,D3parametros) 
                    });
            }
            else {
                //caso de Directorio pero con parámetros
                contm = "<div class='col-md-12 text-right'>";
                contm += "<div class='row'>";
                contm += "</div>";
                contm += "</div>";
                contm += "<div id='mapaTematico'" + " class='mapTem'  data-ageo='" + paramobj.ageo + "' data-tipoEstratos='" + paramobj.estra + "' >";
                document.getElementById(paramobj.id).innerHTML = contm;
                document.getElementById("mapaTematico").setAttribute("data-informacion", paramobj.dato_f);
                paramobj.id = 'mapaTematico';
                let objTematico;
                if ($('div.mapTem').length > 0) {
                    $('div.mapTem').each(function () { objTematico = this; });
                }

                try {
                    parametrosOrig = paramobj;
                    //validacion para indefinidos de tipo boolean
                    parametrosOrig.muv = paramobj.muv;
                    parametrosOrig.mum = paramobj.mum;
                    parametrosOrig.mup = paramobj.mup;
                    parametrosOrig.mn = paramobj.mn;
                    parametrosOrig.mf = paramobj.mf;
                    parametrosOrig.mimpr = paramobj.mimpr;
                    parametrosOrig.mxls = paramobj.mxls;
                    parametrosOrig.mestra = paramobj.mestra;
                    parametrosOrig.mpaleta = paramobj.mpaleta;
                    verificaUndefined(parametrosOrig);

                    if (paramobj.tituloxls === undefined) {
                        paramobj.tituloxls = '';
                    }


                    //validacion para undefined

                    if (paramobj.tm != undefined)
                        parametrosOrig.tm = paramobj.tm;
                    else
                        parametrosOrig.tm = "6";

                    if (paramobj.herramienta != undefined)
                        parametrosOrig.herramienta = paramobj.herramienta;
                    else
                        parametrosOrig.herramienta = "151";

                    if (paramobj.mf_f != undefined)
                        D3parametros.fuentesAdd = paramobj.mf_f;
                    else
                        D3parametros.fuentesAdd = "";

                    if (paramobj.mn_f != undefined)
                        D3parametros.notasAdd = paramobj.mn_f;
                    else
                        D3parametros.notasAdd = "";

                    
                    if(paramobj.estra !== undefined){
                        if(paramobj.estra.toString().indexOf("settings") !== -1)
                         paramobj.estra = paramobj.estra.toString().split("_")[0];
                        else if(paramobj.estra_f!== undefined)
                            paramobj.estra=undefined;  
                        else
                            paramobj.estra
                     }
     
                     if (paramobj.estra_f !== undefined && paramobj.estra===undefined || paramobj.estra==='fijos') {
                         D3parametros.estratoslim = paramobj.estra_f;
                         paramobj.estra = 'fijos';
                         parametrosOrig.estra = 'fijos';
                         D3parametros.estra = "1";
                     } else {
                         if (paramobj.estra != undefined)
                              D3parametros.estra = paramobj.estra;
                         else {
                             paramobj.estra = "3";
                             D3parametros.estra = "3";
                             }
                     } 

                    if (paramobj.paleta != undefined) {
                        switch (paramobj.paleta) {
                            case '1':
                                parametrosOrig.colorfijo = false;
                                D3parametros.paleta = paleta1;
                                break;
                            case '2':
                                parametrosOrig.colorfijo = false;
                                D3parametros.paleta = paleta2;
                                break;
                            case '3':
                                parametrosOrig.colorfijo = false;
                                D3parametros.paleta = paleta3;
                                break;
                            case '4':
                                parametrosOrig.colorfijo = false;
                                D3parametros.paleta = paleta4;
                                break;
                            case '5':
                                parametrosOrig.colorfijo = false;
                                D3parametros.paleta = paleta5;
                                break;
                            default:
                                D3parametros.paleta = paramobj.paleta;
                                parametrosOrig.colorfijo = true;
                                parametrosOrig.mpaleta = false;
                                paramobj.mpaleta = false;
                                break;
                        }

                    }
                    else {
                        D3parametros.paleta = "";
                    }



                    //validamos si nos mandan dato pero no periodo final, no se mostraria notas, fuentes y unidad de medida porque no se podria consultar el api de metadatos
                    if (paramobj.dato_f != undefined && paramobj.pf == undefined) {
                        paramobj.mn = false;
                        paramobj.mf = false;
                        paramobj.mum = false;
                    }

                    if (paramobj.pf == undefined) {
                        paramPeriodoVacio = true;
                        paramobj.pf = 0;
                    }
                    else if (paramobj.pf != 0 || paramobj.pf != '0') {
                        paramobj.pf;
                    }
                    else {
                        paramPeriodoVacio = true;
                        paramobj.pf = 0;
                    }

                    if (paramobj.mup_f != undefined) {
                        parametrosOrig.mup_f = paramobj.mup_f;
                    }
                    else {
                        parametrosOrig.mup_f = '';
                    }

                    if (paramobj.mum_f != undefined) {
                        parametrosOrig.mum_f = paramobj.mum_f;
                    }
                    else {
                        parametrosOrig.mum_f = '';
                    }

                    if (paramobj.cobertura != undefined) {
                        parametrosOrig.cobertura = paramobj.cobertura;
                        D3parametros.cobertura = paramobj.cobertura;
                    }
                    else {
                        parametrosOrig.cobertura = 'est';
                        D3parametros.cobertura = 'est';
                    }


                } catch (error) {
                    console.log("crearMapaTematicoD3undefinned" + error);
                }
                inicializa2D = false;

                let mapDemanda = document.getElementById(objTematico.id);
                mapDemanda.innerHTML = '';
                mapDemanda.innerHTML = '<div id="cargaMapa_' + objTematico.id + '" style="width:100%;height:100%;text-align: center;"><img alt="Cargando información..." title="Cargando información..." src="/img/cargando.gif" style="top: 50%;left:50%;position: absolute;"></div>';

                    $('#'+paramobj.id).data("informacion", paramobj.dato_f);
                    mapDemanda.setAttribute('data-tipoestratos', paramobj.estra);
                    mapDemanda.setAttribute('data-periodo', paramobj.pf);
                    mapDemanda.setAttribute('data-mimpr', paramobj.mimpr);
                    mapDemanda.setAttribute('data-mxls', paramobj.mxls);
                    if(paramobj.mestra!=undefined)
                        document.getElementById("mapaTematico").setAttribute('data-mestra', paramobj.mestra);
                    if(paramobj.mpaleta!=undefined)
                        document.getElementById("mapaTematico").setAttribute('data-mpaleta', paramobj.mpaleta);
                    mapDemanda.setAttribute('data-txls', paramobj.tituloxls);



                $(mapDemanda).data('setMum_D3', paramobj.mum == undefined ? true : paramobj.mum);
                $(mapDemanda).data('setMuv_D3', paramobj.muv == undefined ? true : paramobj.muv);
                $(mapDemanda).data('setPeriodoM_D3', paramobj.mup == undefined ? true : paramobj.mup);
                $(mapDemanda).data('notasM_D3', paramobj.mn == undefined ? true : paramobj.mn);
                $(mapDemanda).data('setFuentesM_D3', paramobj.mf == undefined ? true : paramobj.mf);
                if ($('div.mapTem').length > 0) {
                    $('div.mapTem').each(function () { setMapasDocD3(this, parametrosOrig, D3parametros) });
                }
            }
        }
    }
    else {
        //caso de Directorio sin parámetros
        paramUndefined = true;
        D3parametros.estra = "3";
        D3parametros.fuentesAdd = "";
        if ($('div.mapTem').length > 0) {
            $('div.mapTem').each(function () { setMapasDocD3(this, parametrosOrig, D3parametros) });
        }
    }

    if(typeof gtag === "function"){
        gtag('event','Eyd_ComponenteTematico_carga',{
            'event_category' : 'Mapa'
        });
    }
    else
        forteGA (claveGA); //caso especial
}



function removeAttributes (element)  {
    for (let i = 0; i < element.attributes.length; i++) {
        if(element.attributes[i].name!=="id")
            element.removeAttribute(element.attributes[i].name);
    }
}

function verificaUndefined (parametros)  {
    for (let property in parametros) {
        parametros[property] = (parametros[property] != undefined) ? parametros[property] : false;
        // console.log(`${property}: ${parametros[property]}`);
    }
}

function cambiollamaApi() {
    let api = '';
    if (typeof C_direccionServicio_V  === 'undefined') {
        importarScript_Callback("/componentes/biinegi/config.min.js", scriptCargado);
        function scriptCargado() {
            let div = cr_elem('div', '', { 'id': 'id_D3', 'style': 'display:none' }, '');
            document.getElementsByTagName('body')[0].appendChild(div);
            configura("#id_D3").init();
            api = C_direccionServicio_V + "_" + API_V;
        }
    }
    else {
        if (C_direccionServicio_V === '') {
            let div = cr_elem('div', '', { 'id': 'id_D3' }, '');
            document.getElementsByTagName('body')[0].appendChild(div);
            configura("#id_D3").init();
            api = C_direccionServicio_V + "_" + API_V;
        }
        else {
            api = C_direccionServicio_V + "_" + API_V;
        }
    }
    //Añadii esta validación para el caso de que en la url no manden  el www 
    if(api.indexOf("www") === -1) {
        api = api.split('//')[0] + '//www.' + api.split('//')[1]
    }
    return api;
}

function getScript(src) {
    if ($('script[src="' + src + '"]').length > 0) {
        return true;
    } else {
        return false;
    }
}

//constructores
function mapTematico(id, idAgeo) {
    this.id = id;
    this.titulo = '';
    this.total = '';
    this.periodo = '';
    this.idEntidad = idAgeo.substring(0, 2);
    this.nombre = '';
    this.municipios = new Array();
    this.indicador = '';
    this.oportuno = 1;
    this.anio = '';
    this.tipoEstratifica = '1';
    this.unidadMedida = '';
    this.unidadMedidaM = true;
    this.valorM = true;
    this.periodoM = true;
    this.cobertura = 'est';

    //parámetros que ocupo del API, aún no están disponibles
    this.fuentesM_D3 = false;
    this.notasM_D3 = false;
    this.fuentes = '';
    this.notas = '';
}
function paises(nombre, valor, color) {
    this.nombre = nombre;
    this.valor = valor;
    this.coordenadas = new Array();
    this.color = color;
    this.mapa;
}
function regiones(nombre, valor, color) {
    this.nombre = nombre;
    this.valor = valor;
    this.coordenadas = new Array();
    this.estrato = '';
    this.color = color;
    this.mapa;
}
function municpio(idMunicipio, nombre, valor, color) {
    this.municipio = idMunicipio;
    this.nombre = nombre;
    this.valor = valor;
    this.coordenadas = new Array();
    this.estrato = '';
    this.color = color;
    this.mapa;
}
function munEnt(idMunicipio, nombre, valor, color, periodoApi) {
    this.id = idMunicipio;
    this.nombre = nombre;
    this.valor = valor;
    this.estrato = '';
    this.color = color;
    this.periodo = periodoApi;
}
function arrayfuente(nombrefuente, urlproyecto) {
    this.nombreFuente = nombrefuente;
    this.urlProyecto = urlproyecto;
}

//Prototype mapas
mapTematico.prototype = {
    constructor: mapTematico,
    crearMapaSvg: function (obj) {
        let divMapaTem = document.getElementById(obj.id);
        let divPadre = cr_elem('div', '', { 'class': 'row' }, '');
        let divTitulo = cr_elem('div', '', { 'class': 'col' }, obj.titulo);
        let h6 = cr_elem('h6', '', { 'class': 'text-primary' }, obj.titulo);
        h6.appendChild(cr_elem('span', obj.total, { 'id': 'spanTotal_' + obj.id, 'class': 'pe-2;' }, ''));
        h6.appendChild(cr_elem('span', obj.total, { 'id': 'spanUnidad_' + obj.id }, ''));
        divTitulo.appendChild(h6);
        let divSpPer = cr_elem('div', '', { 'id': 'divPer_' + obj.id }, '');
        divTitulo.appendChild(divSpPer);
        divPadre.appendChild(divTitulo);
        divSpMapE = cr_elem('div', '', { 'id': 'divobj_' + obj.id, 'class': 'col-md-12' }, '');
        let elmObja = cr_elem('a', '', { 'id': 'link', 'href': '#', 'style': 'display:none' }, '');
        divMapaTem.appendChild(divPadre);
        divMapaTem.appendChild(divSpMapE);
        divMapaTem.appendChild(elmObja);


        let cont = document.getElementById(obj.id);
        let mimp = cont.getAttribute('data-mimpr');
        let mxls = cont.getAttribute('data-mxls');
        if (mimp === 'true')
            cr_btnImp(obj.id, divSpMapE);
        if (mxls === 'true')
            cr_btnExcel(obj.id, divSpMapE, obj.cobertura);


        let tipoVis = divMapaTem.getAttribute('data-tipovisual');
        if (tipoVis == '2') {
            elmObj.style.display = 'none';
            divTitulo.style.display = 'none';
            divSpPer.style.display = 'none';
        }

        tipoVis = divMapaTem.getAttribute('data-tipovisual');
        if (tipoVis == '2') {
            //divMapaTem.appendChild(cr_elem('div', '', { 'id': 'pantwhi_' + obj.id, 'style': 'width: 100%;height: ' + divMapaTem.style.height + ';position: absolute;background-color: #fff;' }, ''));
            divMapaTem.appendChild(cr_elem('div', '', { 'id': 'pantwhi_' + obj.id, 'style': 'width: 100%;height: ' + divMapaTem.style.height + ';position: absolute;' }, ''));

        }
        //divMapaTem.appendChild(elmObj);




    },
    setValoresD3: function (obj, elm, parametrosOrig, D3parametros) {
        let elmObjmapa; //guardo la informacion de cada mapa
        let tkm = '9f161bde-19af-31b0-e4fe-aee373b1df89';
        let tenti = '';
        let v;
        if($(obj).data('informacion')!=='undefined' && $(obj).data('informacion')!==undefined) 
            v = JSON.parse($(obj).data('informacion'));
        else
            v='undefined';
        elmObjmapa= v;
        if (v !== 'undefined') {
            D3parametros.informacion = elmObjmapa;
            if (D3parametros.cobertura === 'est' || D3parametros.cobertura === 'hex' || D3parametros.cobertura === 'com') {
                let munMap = 'null';
                if (elm.idEntidad == 0) {
                    tenti = 'null';
                }
                else {
                    tenti = elm.idEntidad;
                }
                consultaJson('/componentes/mapad3v2/data/estados.json')
                .then(function (dataEnti){
                   elm.datosfijos = true;
                   setDatosFijos(parametrosOrig, dataEnti, elm, v, D3parametros);
                });
                $.support.cors = true;
            }

            else if (D3parametros.cobertura === 'reg') {
                elm.datosfijos = true;
                for (let i = 0; i < elmObjmapa.valores.length; i++) {
                    elm.municipios.push(new regiones(elmObjmapa.valores[i].id, elmObjmapa.valores[i].val, ''));
                }
            }
            else {
                for (let i = 0; i < elmObjmapa.valores.length; i++) {

                    elm.municipios.push(new paises(elmObjmapa.valores[i].id, elmObjmapa.valores[i].val, ''));
                }
                D3parametros.idioma = encDomIng;

            }

        }
        else {

            if (parametrosOrig.estra === 'fijos') {
                fetchingDataInfo(parametrosOrig, parametrosOrig.estra, fetchingDataMeta, elm, D3parametros);
            }
            else {
                //validacion para saber si se usara la estratificacion 3 que corresponden a las del componente, y si no es necesario mandar un 1
                if (parametrosOrig.estra != '3') {

                    fetchingDataInfo(parametrosOrig, parametrosOrig.estra, fetchingDataMeta, elm, D3parametros);

                }
                else {
                    fetchingDataInfo(parametrosOrig, '1', fetchingDataMeta, elm, D3parametros);

                }
            }

        }
        elm.colorfijo = parametrosOrig.colorfijo;
    }
};

function setMapasDocD3(obj, parametrosOrig, D3parametros) {

    if ($(obj).height() < 100) {
        let divMapaTem = document.getElementById(obj.id);
        $(obj).css('min-height', '500px');
    }

    let elm = new mapTematico(obj.id, getAgeo_D3(obj));
    elm.titulo = getTitulo_D3(obj);
    elm.total = getTotal_D3(obj);
    elm.indicador = getIndicador_D3(obj);
    elm.tm = parametrosOrig.tm;
    elm.herramienta = parametrosOrig.herramienta;
    elm.periodo = getPeriodo_D3(obj);
    elm.oportuno = getOportuno_D3(obj);
    elm.unidadMedidaM = setMum_D3(obj);
    elm.valorM = setMuv_D3(obj);
    elm.periodoM = setPeriodoM_D3(obj);
    elm.cobertura = parametrosOrig.cobertura;
    elm.fuentesM_D3 = setFuentesM_D3(obj);
    elm.fuentes_f = D3parametros.fuentesAdd;
    elm.notas_f = D3parametros.notasAdd;
    elm.notasM_D3 = setNotasM_D3(obj);
    elm.tituloxls = setTituloxls(obj)
    elm.tipoEstratifica = getTipoEstrato_D3(obj);
    elm.datosfijos = false;
    elm.colorfijo = false;
    elm.anio = getAnio_D3(obj);
    elm.setValoresD3(obj, elm, parametrosOrig, D3parametros);
    D3parametros.objeto = elm;
    elm.crearMapaSvg(elm);
    mapasTemObj.push(elm);

    if (D3parametros.cobertura === 'pais') {
        if (parametrosOrig.mcompara) {            
            let divobj = document.getElementById('divobj_' + elm.id);
            let divContenedor = cr_btnGear(elm, divobj);
            cr_divcompara(divContenedor);
            fillSelect();
        }
    }
    if (D3parametros.cobertura === 'reg')
        getEstratificarDatosFijos(parametrosOrig, elm, D3parametros);
}

function setDatosFijos(parametrosOrig, dataEnti, elm, valM, D3parametros) {
    try {
        elm.nombre = dataEnti.objects.salida.geometries[0].properties.NOMGEO;
        elm.titulo = dataEnti.objects.salida.geometries[0].properties.Nombre_Indicador;

        if (elm.valorM) {
            let dtot = document.getElementById('spanTotal_' + elm.id);
            dtot.innerHTML = valM.valores[0].val;
        } else {
            document.getElementById('spanTotal_' + elm.id).style.display = 'none';
        }

        if (elm.idEntidad != 0) {
            for (let i = 0; i < dataEnti[0].Municipio.length; i++) {
                let valMun = $.grep(valM.valores, function (ex) { return pad(ex.id, 3) == dataEnti[0].Municipio[i].Municipio; });
                let valo = '0';
                if (valMun[0]) {
                    valo = valMun[0].val
                }
                elm.municipios.push(new munEnt(dataEnti[0].Municipio[i].Municipio, dataEnti[0].Municipio[i].Nombre, valo, ''));
            }
        }
        else {
            for (let i = 0; i < dataEnti.objects.salida.geometries.length+1; i++) {
                if(i===0){
                    elm.municipios.push(new munEnt("00", "Estados Unidos Mexicanos", "00", ''));
                }
                else{
                    let valMun = $.grep(valM.valores, function (ex) { return pad(ex.id, 2) == dataEnti.objects.salida.geometries[i-1].properties.CVEGEO; });
                    elm.municipios.push(new munEnt(dataEnti.objects.salida.geometries[i-1].properties.CVEGEO, dataEnti.objects.salida.geometries[i-1].properties.NOMGEO, valMun[0].val, ''));
                }
               
            }
        }
        getEstratificarDatosFijos(parametrosOrig, elm, D3parametros);
    } catch (error) {
        console.log("setDatosFijos" + error);
        iniciaMapD3(D3parametros, 'simplegris'); //crea un mapa gris al haber un error
        quitarloading(D3parametros.objeto);
    }

}

//consulta el JSON 
async function consultaJson (url){
    try {
        const response = await fetch(url);
        if(response.ok){
         const respuesta = await response.json();
         return respuesta;
        }
    } catch (error) {
        console.log("consultaJson:"+error)
    }     
}

function pad(n, width, z) {
    z = z || '0';
    n = n + '';
    return n.length >= width ? n : new Array(width - n.length + 1).join(z) + n;
}

function getEstratificarDatosFijos(parametrosOrig, elm, D3parametros) {
    try {
        let decimales = 0;
        let vctKD = new Array();
        for (let i = 1; i < elm.municipios.length; i++) {
            if (elm.municipios[i].valor !== undefined && elm.municipios[i].valor !== '')
                if (!isNaN((elm.municipios[i].valor).replace(/,/g, ''))) {
                    decimales = getDecimales(elm.municipios[i].valor, decimales);
                    vctKD.push(parseFloat((elm.municipios[i].valor).replace(/,/g, '')));
                }
        }
        webApiEstratificaDatosFijos(parametrosOrig, elm, vctKD, decimales, D3parametros);
    } catch (error) {
        console.log("getEstratificarDatosFijos" + error);
        iniciaMapD3(D3parametros, 'simplegris'); //crea un mapa gris al haber un error
    }

}

async function webApiEstratificaDatosFijos(parametrosOrig, elm, vctKD, decimales, D3parametros) {

    let siestra = $.grep(dataEstraFija, function (ex) { return ex.id == elm.id; });

    try {
        if (siestra[0].tipo == 1) {

            if (elm.municipios[0].valor < 0) {
                //Estrato uno
                siestra[0].estratos[0].limInferior = '?';
                siestra[0].estratos[0].limSuperior = 'V{00}';
                //Estrato dos
                siestra[0].estratos[1].limInferior = 'V{00}';
                siestra[0].estratos[1].limSuperior = '0';
                //Estrato tres
                siestra[0].estratos[2].limInferior = '0';
                siestra[0].estratos[2].limSuperior = '?';
            } else {
                //Estrato uno
                siestra[0].estratos[0].limInferior = 'V{00}';
                siestra[0].estratos[0].limSuperior = '?';
                //Estrato dos
                siestra[0].estratos[1].limInferior = '0';
                siestra[0].estratos[1].limSuperior = 'V{00}';
                //Estrato tres
                siestra[0].estratos[2].limInferior = '?';
                siestra[0].estratos[2].limSuperior = '0';
            }


        }
    }
    catch (x) {
        // console.log('No se ha definido el tipo de mapa');
    }



    if (siestra.length > 0) {
        //coloresIniciales = ('#fff,' + siestra[0].colores).split(',');

        for (let z = 0; z < siestra[0].estratos.length; z++) {
            if (siestra[0].estratos[z].limInferior == '?') {
                //siestra[0].estratos[z].limInferior = Math.min.apply(null, vctKD);
                siestra[0].estratos[z].limInferior = (/[$]/i.test(siestra[0].estratos[z].limInferior.toString())) ? '$' + Math.min.apply(null, vctKD) : Math.min.apply(null, vctKD);
            }

            if (siestra[0].estratos[z].limSuperior == '?') {
                //siestra[0].estratos[z].limSuperior = Math.max.apply(null, vctKD);
                siestra[0].estratos[z].limSuperior = (/[$]/i.test(siestra[0].estratos[z].limSuperior.toString())) ? '$' + Math.max.apply(null, vctKD) : Math.max.apply(null, vctKD);
            }

        }

        for (let x = 0; x < siestra[0].estratos.length; x++) {
            siestra[0].estratos[x].limInferior = formatear(siestra[0].estratos[x].limInferior.toString(), elm);
            siestra[0].estratos[x].limSuperior = formatear(siestra[0].estratos[x].limSuperior.toString(), elm);
        }


        webApiClasificaDatosFijos(parametrosOrig, siestra[0].estratos, elm, decimales, siestra[0].colores, D3parametros);
    }
    else {

        if (parametrosOrig.estra != 'fijos') {
            const dataEstra = await getJsonEstratoD3(elm.tipoEstratifica, vctKD);
            if (dataEstra.length > 0) {
                if (elm.periodo != '')
                    registraApiMeta(elm, parametrosOrig);
                webApiClasificaDatosFijos(parametrosOrig, dataEstra, elm, decimales, '', D3parametros);
                iniciaMapD3(D3parametros, 'normal');//llama al camponente d3
                quitarloading(elm);
            }
            else {
                iniciaMapD3(D3parametros, 'simplect');////CREARA UN MAPA GRIS AL NO HABER INFORMACION pero con tooltips
                quitarloading(elm);
            }

        }
        else {
            registraApiMeta(elm, parametrosOrig);
            webApiClasificaDatosFijos(parametrosOrig, D3parametros.estratoslim, elm, decimales, '', D3parametros);
            iniciaMapD3(D3parametros, 'normal');//llama al camponente d3
            quitarloading(elm);
        }

    }
}

function webApiClasificaDatosFijos(parametrosOrig, dataEstra, elm, decimales, colores, D3parametros) {
    try {
        let txt_periodof = '';
        if (elm.periodoM) {
            if (elm.periodo !== '' && elm.periodo !== '0') {
                txt_periodof = elm.periodo;
            } else {
                document.getElementById('divPer_' + elm.id).style.display = 'none';
            }
        } else {
            document.getElementById('divPer_' + elm.id).style.display = 'none';
        }

        if (parametrosOrig.mup_f !== '') {
            txt_periodof = txt_periodof + ' ' + parametrosOrig.mup_f;
            document.getElementById('divPer_' + elm.id).innerHTML = txt_periodof;
            document.getElementById('divPer_' + elm.id).style.display = 'block';
        } else {
            document.getElementById('divPer_' + elm.id).innerHTML = txt_periodof;
        }

        generaColoresD3(dataEstra, D3parametros);
         //lo agregue para poder dibujar en la exportacion los estratos junto con el color
        let coloresInicialesInt = coloresIniciales;
        // validation for fixed colors (colores parameter added)
        if (colores) {
            coloresInicialesInt = ('#fff,' + colores).split(',');
        }

        let coloInit;
        for (let j = 1; j < elm.municipios.length; j++) {
            for (let i = 0; i < dataEstra.length; i++) {
                if (elm.tipoEstratifica == 'fijos') {
                    if (elm.municipios[j].valor && condicionPersonalizada(dataEstra[i].limSuperior, dataEstra[i].limInferior, elm.municipios[j].valor.replace(/,/g, ''), dataEstra[i].operadorS, dataEstra[i].operadorI)) {
                        elm.municipios[j].estrato = dataEstra[i].nestrato;
                        try {
                            coloInit = coloresInicialesInt[dataEstra[i].nestrato];
                        } catch (error) {
                            coloInit = '#fff';
                        }

                        if (dataEstra[i].nestrato == 'extremosar') {
                            coloInit = coloresInicialesInt[11];
                        }
                        if (dataEstra[i].nestrato == 'extremosab') {
                            coloInit = coloresInicialesInt[10];
                        }
                        if (dataEstra[i].nestrato == 'ceros') {
                            coloInit = coloresInicialesInt[9];
                        }
                        elm.municipios[j].color = coloInit;
                        break;
                    }
                } else {
                    if (elm.municipios[j].valor && entre(dataEstra[i].limSuperior, dataEstra[i].limInferior, elm.municipios[j].valor.replace(/,/g, ''))) {
                        elm.municipios[j].estrato = dataEstra[i].nestrato;
                        let coloInit = coloresInicialesInt[dataEstra[i].nestrato];
                        if (dataEstra[i].nestrato == 'extremosar') {
                            coloInit = coloresInicialesInt[11];
                        }
                        if (dataEstra[i].nestrato == 'extremosab') {
                            coloInit = coloresInicialesInt[10];
                        }
                        if (dataEstra[i].nestrato == 'ceros') {
                            coloInit = coloresInicialesInt[9];
                        }
                        elm.municipios[j].color = coloInit;
                        break;
                    }
                }
            }
        }
        let cont = document.getElementById(elm.id);
        let mesc = cont.getAttribute('data-mestra');
        let mpal = cont.getAttribute('data-mpaleta');
        let divobj = document.getElementById('divobj_' + elm.id);
        let fielSet = document.createElement('fieldset');
        fielSet.setAttribute('id', 'fieldsetRB'+ elm.id );
        let fielSetPC = document.createElement('fieldset');
        fielSetPC.setAttribute('id', 'fieldsetPC'+ elm.id );
        if (mesc === 'true' || mpal === 'true') {
            let divContenedor = cr_btnGear(elm, divobj, fielSet);
            // validate the parameter to show the strata options and also validate that fixed strata are not sent
            if (mesc === 'true')
                cr_radiobtn(fielSet, parametrosOrig);
            divContenedor.appendChild(fielSet);
            if (mpal === 'true') {
                cr_paletacolores(fielSetPC, parametrosOrig);
                divContenedor.appendChild(fielSetPC);
            }
        }
    } catch (error) {
        console.log("webApiClasificaDatosFijos" + error);
        iniciaMapD3(D3parametros, 'simplegris'); // create a gray map when there is an error
        quitarloading(D3parametros.objeto);
    }
}


function getDecimales(valor, anterior) {
    try {
        let decimales = 0;
        if (valor.indexOf('.') > 0) {
            decimales = (valor.substring(valor.indexOf('.') + 1, valor.length)).length;
        }

        if (decimales > anterior) {
            return decimales;
        }
        else {
            return anterior;
        }

    } catch (error) {
        console.log("getDecimales" + error);
    }

}

function formatear(texto, elm) {
    let txtf = texto;

    for (let j = 0; j < elm.municipios.length; j++) {

        let vvalor = 'V\\{' + elm.municipios[j].municipio + '\\}';
        let nnombre = 'N\\{' + elm.municipios[j].municipio + '\\}';

        let reg1 = new RegExp(vvalor, 'gi');
        let reg2 = new RegExp(nnombre, 'gi');

        txtf = txtf.replace(reg1, elm.municipios[j].valor);
        txtf = txtf.replace(reg2, elm.municipios[j].nombre);
    }
    return txtf;
}

async function fetchingDataMeta(dataAll, elm, parametrosOrig, D3parametros, elmObjmapa) {
    
    try {
        if(D3parametros.indicadoresApi==="V2"){
            organizaDatosv2(elm,parametrosOrig);
        }
        else{
            const resp = await callMetadatos_D3(elm);
            organizaDatosv1 (resp,elm,parametrosOrig );
        }
        RevisaInfo(dataAll, elm, parametrosOrig, D3parametros, elmObjmapa);
    } catch (error) {
        console.log("fetchingDataMeta" + error);
        iniciaMapD3(D3parametros, 'simplegris'); //crea un mapa gris al haber un error
        quitarloading(D3parametros.objeto);
    }
}

function organizaDatosv1 (resp,elm,parametrosOrig ) {
    try {
        let dataFuentes = [];
        let txt_unidadMedida = '';
        if (resp["NOTAS"] != null) {
            if (resp["NOTAS"].length != 0) {
                if (resp["NOTAS"].length > 1) {
                    for (let n = 0; n < resp["NOTAS"].length; n++) {
                        elm.notas = elm.notas + resp["NOTAS"][n].NOTA + '</br>';
                    }
                }
                else
                    elm.notas = resp["NOTAS"][0].NOTA;
            }
        }
        if (elm.unidadMedidaM) {
            if (resp.NOMBRE_UNIDAD != null) {
                if (resp.NOMBRE_UNIDAD != "Es nulo") {
                    if (resp.NOMBRE_UNIDAD != "") {
                        if (resp.FACTOR != null) {
                            elm.unidadMedida = resp.FACTOR + ' de ' + resp.NOMBRE_UNIDAD;
                            txt_unidadMedida = ' ' + resp.FACTOR + ' de ' + resp.NOMBRE_UNIDAD;
                        } else {
                            elm.unidadMedida = resp.NOMBRE_UNIDAD;
                            txt_unidadMedida = ' ' + resp.NOMBRE_UNIDAD;
                        }
                    }
                }
            }
        }

        if (resp["FUENTES"] != '' && resp["FUENTES"] != null) {
            if (resp["FUENTES"].length > 1) {
                for (let f = 0; f < resp["FUENTES"].length; f++) {
                    dataFuentes.push(new arrayfuente(resp["FUENTES"][f].NOMBRE_FUENTE, resp["FUENTES"][f].URL_PROYECTO));
                }
            }
            else {
                dataFuentes.push(new arrayfuente(resp["FUENTES"][0].NOMBRE_FUENTE, resp["FUENTES"][0].URL_PROYECTO));
            }
            elm.fuentes = dataFuentes;
        }
        if (parametrosOrig.mum_f != '') {
            txt_unidadMedida = txt_unidadMedida + ' ' + parametrosOrig.mum_f;
            elm.unidadMedida = txt_unidadMedida;
            document.getElementById('spanUnidad_' + elm.id).innerHTML = txt_unidadMedida;
            document.getElementById('spanUnidad_' + elm.id).style.display = 'block';
        }
        else {
            document.getElementById('spanUnidad_' + elm.id).innerHTML = txt_unidadMedida;
        }

    } catch (error) {
        console.log("organizaDatosv1" + error);
    }
}

function organizaDatosv2 (elm,parametrosOrig) {
    try {
        let dataFuentes = [];
        let txt_unidadMedida = '';
        dataAPIv2
        if (dataAPIv2.notas != null) {
            if (dataAPIv2.notas.length != 0) {
                if (dataAPIv2.notas.length > 1) {
                    for (let n = 0; n < dataAPIv2.notas.length; n++) {
                        elm.notas = elm.notas + dataAPIv2.notas[n] + '</br>';
                    }
                }
                else
                    elm.notas = dataAPIv2.notas[0];
            }
        }
        if (dataAPIv2.fuentes != '' && dataAPIv2.fuentes != null) {
            if (dataAPIv2.fuentes.length > 1) {
                for (let f = 0; f < dataAPIv2.fuentes.length; f++) {
                    dataFuentes.push(new arrayfuente(dataAPIv2.fuentes[f].fuente, dataAPIv2.fuentes[f].url));
                }
            }
            else {
                dataFuentes.push(new arrayfuente(dataAPIv2.fuentes[0].fuente, dataAPIv2.fuentes[0].url));
            }
            elm.fuentes = dataFuentes;
        }

        if (parametrosOrig.mum_f != '') {
            txt_unidadMedida = txt_unidadMedida + ' ' + parametrosOrig.mum_f;
            elm.unidadMedida = txt_unidadMedida;
            document.getElementById('spanUnidad_' + elm.id).innerHTML = txt_unidadMedida;
            document.getElementById('spanUnidad_' + elm.id).style.display = 'block';
        }
        else {
            document.getElementById('spanUnidad_' + elm.id).innerHTML = elm.unidadMedida;
        }
        
    } catch (error) {
        cpnsole.log ("organizaDatosv2" + error);
    }
}

function setMunicipiosAllD3(dataAll, elm, parametrosOrig, D3parametros, elmObjmapa) {
    try {
        let txt_periodof = '';
        generaColoresD3(dataAll.estratos, D3parametros);
        //lo agregue para poder dibujar en la exportacion los estratos junto con el color
        elm.municipios = dataAll.elementos;
        elm.nombre = dataAll.elementos[0].Nombre_Entidad;

        for (let i = 0; i < dataAll.elementos.length; i++) {
            let valOp = '';
            if (elm.oportuno === 1) {
                valOp = dataAll.elementos[i].valor;
                if (i == 0) {
                    if (elm.periodoM) {
                        txt_periodof = dataAll.elementos[0].periodo;
                    }
                    else {
                        document.getElementById('divPer_' + elm.id).style.display = 'none';
                    }
                    if (elm.valorM) {
                        let dtot = document.getElementById('spanTotal_' + elm.id);
                        dtot.innerHTML = dataAll.elementos[0].valor;
                    } else {
                        document.getElementById('spanTotal_' + elm.id).style.display = 'none';
                    }
                    if (elm.unidadMedidaM || parametrosOrig.mum_f != '') {
                        document.getElementById('spanUnidad_' + elm.id).style.display = 'inline';
                    } else {
                        document.getElementById('spanUnidad_' + elm.id).style.display = 'none';
                    }

                }
            }
            else {
                let objOp = $.grep(dataEnti[i].Valores, function (ex) { return ex.Periodo == elm.anio; });

                if (objOp.length > 0) {
                    valOp = objOp[0].Valor;
                }
                else {
                    valOp = 'No existe información para mostrar';
                }
            }

        }
        if (parametrosOrig.mup_f != '') {
            txt_periodof = txt_periodof + ' ' + parametrosOrig.mup_f;
            document.getElementById('divPer_' + elm.id).innerHTML = txt_periodof;
            document.getElementById('divPer_' + elm.id).style.display = 'block';
        }
        else {
            document.getElementById('divPer_' + elm.id).innerHTML = txt_periodof;
        }

        D3parametros.informacion = elmObjmapa;
        let cont = document.getElementById(elm.id);
        let mesc = cont.getAttribute('data-mestra');
        let mpal = cont.getAttribute('data-mpaleta');
        let divobj = document.getElementById('divobj_' + elm.id);
        let fielSetRB = document.createElement('fieldset');
        fielSetRB.setAttribute('id', 'fieldsetRB'+ elm.id );
        let fielSetPC = document.createElement('fieldset');
        fielSetPC.setAttribute('id', 'fieldsetPC'+ elm.id );
        if (mesc === 'true' || mpal === 'true') {
            let divContenedor = cr_btnGear(elm, divobj, fielSetRB);
            if (mesc === 'true' )
                cr_radiobtn(fielSetRB, parametrosOrig);
            divContenedor.appendChild(fielSetRB);
            if (mpal === 'true') {
                cr_paletacolores(fielSetPC, parametrosOrig);
                divContenedor.appendChild(fielSetPC);
            }

        }
        iniciaMapD3(D3parametros, 'normal');//llama al camponente d3
        quitarloading(elm);

    } catch (error) {
        console.log("setMunicipiosAllD3" + error);
        iniciaMapD3(D3parametros, 'simplegris'); //crea un mapa gris al haber un error
        quitarloading(D3parametros.objeto);
    }

}

function RevisaInfo(dataAll, elm, parametrosOrig, D3parametros, elmObjmapa) {
    try {
        if (dataAll.elementos.length == undefined) {
            iniciaMapD3(D3parametros, 'simplegris');//CREARA UN MAPA GRIS AL NO HABER INFORMACION
            quitarloading(elm);
        }
        else {
            if (paramPeriodoVacio)
                setMunicipiosAllD3(dataAll, elm, parametrosOrig, D3parametros, elmObjmapa);
            else {
                //Validamos que la informacion sea del Periodo solicitado
                let objValores = $.grep(dataAll.elementos, function (ex) {
                    return ex.periodo == parametrosOrig.pf.toString();
                });
                if (objValores.length > 0) {
                    setMunicipiosAllD3(dataAll, elm, parametrosOrig, D3parametros, elmObjmapa);
                }
                else {
                    if (elm.periodo == '')
                        elm.periodo = dataAll.elementos[0].periodo;
                    console.log("NO hubo informacion del periodo que solicitaste");
                    iniciaMapD3(D3parametros, 'simplegris');//CREARA UN MAPA GRIS AL NO HABER INFORMACION DEL PERIODO
                    quitarloading(elm);
                }
            }

        }
    } catch (error) {
        console.log("RevisaInfo" + error);
        iniciaMapD3(D3parametros, 'simplegris'); //crea un mapa gris al haber un error
    }
}

async function registraApiMeta(elm, parametrosOrig) {
    let dataFuentes = [];
    let txt_unidadMedida = '';
    try {

        if (parametrosOrig.indica != undefined) {
            const resp = await callMetadatos_D3(elm);
            if (resp["NOTAS"] != null) {
                if (resp["NOTAS"].length != 0) {
                    if (resp["NOTAS"].length > 1) {
                        for (let n = 0; n < resp["NOTAS"].length; n++) {
                            elm.notas = elm.notas + resp["NOTAS"][n].NOTA + '</br>';
                        }
                    }
                    else
                        elm.notas = resp["NOTAS"][0].NOTA;
                }
            }
            if (elm.unidadMedidaM) {
                if (resp.NOMBRE_UNIDAD != null) {
                    if (resp.NOMBRE_UNIDAD != "Es nulo") {
                        if (resp.NOMBRE_UNIDAD != "") {
                            if (resp.FACTOR != null) {
                                elm.unidadMedida = resp.FACTOR + ' de ' + resp.NOMBRE_UNIDAD;
                                txt_unidadMedida = ' ' + resp.FACTOR + ' de ' + resp.NOMBRE_UNIDAD;
                            }
                            else {
                                elm.unidadMedida = resp.NOMBRE_UNIDAD;
                                txt_unidadMedida = ' ' + resp.NOMBRE_UNIDAD;
                            }

                        }
                    }
                }
            }

            if (resp["FUENTES"] != null) {
                if (resp["FUENTES"].length > 1) {
                    for (let f = 0; f < resp["FUENTES"].length; f++) {
                        dataFuentes.push(new arrayfuente(resp["FUENTES"][f].NOMBRE_FUENTE, resp["FUENTES"][f].URL_PROYECTO));
                    }
                }
                else {
                    dataFuentes.push(new arrayfuente(resp["FUENTES"][0].NOMBRE_FUENTE, resp["FUENTES"][0].URL_PROYECTO));
                }
                elm.fuentes = dataFuentes;
            }
        }


        if (parametrosOrig.mum_f != '') {
            txt_unidadMedida = txt_unidadMedida + ' ' + parametrosOrig.mum_f;
            elm.unidadMedida = txt_unidadMedida;
            document.getElementById('spanUnidad_' + elm.id).innerHTML = txt_unidadMedida;
            document.getElementById('spanUnidad_' + elm.id).style.display = 'inline';
        }
        else {
            document.getElementById('spanUnidad_' + elm.id).innerHTML = txt_unidadMedida;
        }
        mapasTemObj.push(elm);

    } catch (error) {
        console.log("registraApiMeta" + error);
        iniciaMapD3(D3parametros, 'simplegris'); //crea un mapa gris al haber un error
        quitarloading(D3parametros.objeto);
    }

}

async function fetchingDataInfo(parametrosOrig, estrato, callback, elm, D3parametros) {
    let elmObjmapa;
    let dataEnti = [];
    let dataMun = [];
    let resultData = [];
    try {
        if (D3parametros.cobertura === 'mun') {
            if(parametrosOrig.ageo!=='00'){
                resultData = await getApiIndicadores(parametrosOrig);
                if(resultData.length > 0){
                    if(resultData.length === 1 && resultData[0].Nombre_Municipio === "Estatal"){
                        quitarloading(D3parametros.objeto);
                        drawMunicipioGris(D3parametros);
                        return;//para evitar que haga lo restante de esta función
                    }
                    else
                        dataMun.push(resultData);
                }
            }
            else{
                for (let i = 1; i < 33; i++) {
                    if (i < 10) {
                        parametrosOrig.ageo = '0' + i;
                        resultData = await getApiIndicadores(parametrosOrig);
                    }
                    else {
                        parametrosOrig.ageo = i;
                        resultData = await getApiIndicadores(parametrosOrig);
                    }
                    for (let x = 0; x < resultData.length; x++) {
                        if (resultData[x].Municipio != '0')
                            dataMun.push(resultData[x]);
                    }
                }
                parametrosOrig.ageo = "00";
            }
        }
        D3parametros.dataMun = dataMun;
        
 
        if(D3parametros.indicadoresApi==="V2"){
            dataEnti = await getApiIndicadoresV2(parametrosOrig);
            if(dataEnti.datos.length !== 0)
                elm.titulo = dataEnti.datos[0].Nombre_Indicador;
            else
            console.log("EL API V2, no esta arrojando datos");
        }  
        else{
            dataEnti = await getApiIndicadores(parametrosOrig);                    
        }
            


        if(dataEnti.ErrorInfo === undefined){
            if(D3parametros.indicadoresApi==="V2"){
                dataAPIv2 = dataEnti;
                dataEnti  = dataEnti.datos;
                elm.unidadMedida = dataEnti[0].Unidad_Medida;
            }
            else{
                elm.titulo = dataEnti[0].Nombre_Indicador;
                elm.tituloxls = dataEnti[0].Nombre_Indicador;
            }
            //validamos si se mando el parámetro pf, al no mandarse se le asigna el último periodo 
            if (elm.periodo == '0' || elm.periodo == 0 || elm.periodo == '') {
                let ultperiodo;
                    
                if (dataEnti[0].Valores.length > 1) {
                    for (let p = 0; p < dataEnti[0].Valores.length; p++) {
                        if (p == 0) {
                            ultperiodo = dataEnti[0].Valores[p].Periodo;
                        }
                        else {
                            if (ultperiodo < dataEnti[0].Valores[p].Periodo) {
                                ultperiodo = dataEnti[0].Valores[p].Periodo;
                            }
                        }

                    }
                    parametrosOrig.pf = ultperiodo;
                    elm.periodo = ultperiodo;
                }
                else {
                    parametrosOrig.pf = dataEnti[0].Valores[0].Periodo;
                    elm.periodo = dataEnti[0].Valores[0].Periodo;
                }

            }
            elmObjmapa = dataEnti;
            acomodo(parametrosOrig, estrato, dataEnti, callback, elm, D3parametros, elmObjmapa);
        }
        else{
            console.log("El api mando: " + dataEnti.ErrorInfo);
            iniciaMapD3(D3parametros, 'simplegris'); //crea un mapa gris al haber un error
            quitarloading(D3parametros.objeto);
        }

        
    }
    catch (error) {
        console.log("fetchingDataInfo" + error)
        iniciaMapD3(D3parametros, 'simplegris'); //crea un mapa gris al haber un error
        quitarloading(D3parametros.objeto);

    }
}


function mensajeMapa(obj, mensaje){
    let divMensaje = document.createElement("div");
    divMensaje.setAttribute("style","text-align: center;")
    divMensaje.innerHTML = mensaje;
    document.getElementById(obj.id).appendChild(divMensaje);
}

//LLAMADO API INDICADORES
function getApiIndicadores(parametrosOrig) {
        let entidad = parametrosOrig.ageo;
        let indicador = parametrosOrig.indica;
        let oportuno = 1;
        let tkm = '9f161bde-19af-31b0-e4fe-aee373b1df89';

        sitioIng = window.location.host.match(/en.\w+[inegi.org.mx]+/gi);
        tituloIndicadores = true;
        let urlApiIndix;
            urlApiIndix = urlApiIndi.replace('entMap', entidad).replace('indicaMp', indicador).replace('oport', oportuno).replace('ln', (sitioIng) ? 'en' : 'es').replace('tm', parametrosOrig.tm).replace('herramienta', parametrosOrig.herramienta).replace('tokenMap', tkm).replace('llamado', cambiollamaApi().replace('ln', (sitioIng) ? 'en' : 'es'));

        $.support.cors = true;
        return new Promise((resolve, reject) => {
            $.ajax({
                dataType: "jsonp",
                url: urlApiIndix,
                data: "",
                cache: false,
                success(datosEnti) {
                    resolve(datosEnti);
                },
                error(err) {
                    console.log("getApiIndicadores: "+ err.statusText);
                    iniciaMapD3(parametrosOrig, 'simplegris'); //crea un mapa gris al haber un error
                    quitarloading(parametrosOrig);
                }
            })
        })

}


function getApiIndicadoresV2(parametrosOrig) {
    let desglose;
    let sitioIng = window.location.host.match(/en.\w+[inegi.org.mx]+/gi);
    if(parametrosOrig.muv)
        desglose = "1,2";
    else
        desglose = "2";

        let parametros ={
            indicadores: [
                {
                    indicador: parametrosOrig.indica.toString(),                         
                    dominio: parametrosOrig.dominio,                                
                    areaGeografica: null,                       
                    desgloseGeografico: desglose,                   
                    periodoInicial: null,                       
                    periodoFinal: null,                         
                    idioma:  (sitioIng) ? 'en' : 'es',                               
                    ultimoPeriodo: true,                                                                                                
                    orden: null
                }
            ],
            estructura:1
        }
      return new Promise((resolve, reject) => {
        INEGIComponentes.AccesoDatos(parametros).then(result => {
            console.log(result);
            resolve (result);
            
        })
    });

}
function acomodo(parametrosOrig, estrato, dataEnti, callback, elm, D3parametros, elmObjmapa) {
    let vctKD = new Array();
    if(parametrosOrig.ageo ==='00'){
        if (dataEnti[0].Nombre_Entidad === "Estados Unidos Mexicanos") {
            for (let i = 1; i < dataEnti.length; i++) {
                if(D3parametros.indicadoresApi==="V2"){
                    if (!isNaN((dataEnti[i].Valores[0].Valor))) {
                        vctKD.push((dataEnti[i].Valores[0].Valor));
                    }
                }
                else{
                    if (!isNaN((dataEnti[i].Valores[0].Valor).replace(/,/g, ''))) {
                        vctKD.push(parseFloat((dataEnti[i].Valores[0].Valor).replace(/,/g, '')));
                    }
                }
            }
        } else if (dataEnti[0].Nombre_Entidad === "Aguascalientes") {
            for (let i = 0; i < Math.min(dataEnti.length, 32); i++) {
                if(D3parametros.indicadoresApi==="V2"){
                    if (!isNaN((dataEnti[i].Valores[0].Valor))) {
                        vctKD.push((dataEnti[i].Valores[0].Valor));
                    }
                }
                else{
                    if (!isNaN((dataEnti[i].Valores[0].Valor).replace(/,/g, ''))) {
                        vctKD.push(parseFloat((dataEnti[i].Valores[0].Valor).replace(/,/g, '')));
                    }
                }
            }        
        }
    }
    else{
        for (let i = 0; i < dataEnti.length; i++) {
            if(D3parametros.indicadoresApi==="V2"){
                if (!isNaN((dataEnti[i].Valores[0].Valor))) {
                    vctKD.push((dataEnti[i].Valores[0].Valor));
                }
            }
            else{
                if (!isNaN((dataEnti[i].Valores[0].Valor).replace(/,/g, ''))) {
                    vctKD.push(parseFloat((dataEnti[i].Valores[0].Valor).replace(/,/g, '')));
                }
            }
        }
    }

    fetchingDataEstrato(parametrosOrig, estrato, dataEnti, vctKD, callback, elm, D3parametros, elmObjmapa);
}

async function fetchingDataEstrato(parametrosOrig, estrato, dataEnti, vctKD, callback, elm, D3parametros, elmObjmapa) {
    try {
        if (elm.tipoEstratifica === 'fijos') {
            const dataEstra = parametrosOrig.estra_f;
            generaJson(parametrosOrig, dataEnti, dataEstra, callback, elm, D3parametros, elmObjmapa);
        } else {
            const dataEstra = await getJsonEstratoD3(estrato, vctKD);
            generaJson(parametrosOrig, dataEnti, dataEstra, callback, elm, D3parametros, elmObjmapa);
        }

    } catch (error) {
        console.log("fetchingDataEstrato" + error);
        iniciaMapD3(D3parametros, 'simplegris'); //crea un mapa gris al haber un error
        quitarloading(D3parametros.objeto);
    }
}


function generaJson(parametrosOrig, dataEnti, dataEstra, callback, elm, D3parametros, elmObjmapa) {
    try {
        let entidad = parametrosOrig.ageo;
        let lstMunEnt = new Array();

        if(parametrosOrig.ageo==='00'){
        //validación para los casos donde no hay dato Nacional
        if (dataEnti[0].Entidad.toString().replace(/\//g, "") != '00' && dataEnti[0].Entidad.toString().replace(/\//g, "") != '0')
            lstMunEnt.push(new munEnt('', '', '', '', ''));
        }
        else{
            let estatal = dataEnti.filter(d=>d.Nombre_Municipio==='Estatal');
            lstMunEnt.push(new munEnt(estatal[0].Entidad.toString().replace(/\//g, ""), estatal[0].Nombre_Entidad, estatal[0].Valores[0].Valor, '', estatal[0].Valores[0].Periodo));
        }


        for (let x = 0; x < dataEnti.length; x++) {
            if (entidad === "00") {
                if(dataEnti[x].Valores.length > 1){
                    const valores = dataEnti[x].Valores;
                    const valorP = valores.filter(valores => valores.Periodo ===elm.periodo);
                    lstMunEnt.push(new munEnt(dataEnti[x].Entidad.toString().replace(/\//g, ""), dataEnti[x].Nombre_Entidad, valorP[0].Valor, '', valorP[0].Periodo));
                }else{
                    lstMunEnt.push(new munEnt(dataEnti[x].Entidad.toString().replace(/\//g, ""), dataEnti[x].Nombre_Entidad, dataEnti[x].Valores[0].Valor, '', dataEnti[x].Valores[0].Periodo));
                }
            }
            else {
                lstMunEnt.push(new munEnt(dataEnti[x].Municipio, dataEnti[x].Nombre_Municipio, dataEnti[x].Valores[0].Valor, '', dataEnti[x].Valores[0].Periodo));
            }
        }
        for (let j = 1; j < lstMunEnt.length; j++) {
            for (let i = 0; i < dataEstra.length; i++) {
                if (elm.tipoEstratifica == 'fijos') {
                    if (condicionPersonalizada(dataEstra[i].limSuperior, dataEstra[i].limInferior, (lstMunEnt[j].valor).replace(/,/g, ''), dataEstra[i].operadorS, dataEstra[i].operadorI)) {
                        lstMunEnt[j].estrato = dataEstra[i].nestrato;
                        let coloInit = coloresIniciales[dataEstra[i].nestrato];
                        if (dataEstra[i].nestrato == 'extremosar') {
                            coloInit = coloresIniciales[(11)];
                        }
                        if (dataEstra[i].nestrato == 'extremosab') {
                            coloInit = coloresIniciales[(10)];
                        }
                        if (dataEstra[i].nestrato == 'ceros') {
                            coloInit = coloresIniciales[(9)];
                        }
                        lstMunEnt[j].color = coloInit;
                        break;
                    }
                }
                else {
                    if(D3parametros.indicadoresApi!=="V2")
                        lstMunEnt[j].valor = (lstMunEnt[j].valor).replace(/,/g, '');

                    if (entre(dataEstra[i].limSuperior, dataEstra[i].limInferior,lstMunEnt[j].valor )) {
                        lstMunEnt[j].estrato = dataEstra[i].nestrato;
                        let coloInit = coloresIniciales[dataEstra[i].nestrato];
                        if (dataEstra[i].nestrato == 'extremosar') {
                            coloInit = coloresIniciales[(11)];
                        }
                        if (dataEstra[i].nestrato == 'extremosab') {
                            coloInit = coloresIniciales[(10)];
                        }
                        if (dataEstra[i].nestrato == 'ceros') {
                            coloInit = coloresIniciales[9];
                        }
                        lstMunEnt[j].color = coloInit;
                        break;
                    }
                }

            }
        }
       /* length = lstMunEnt.length - 1;
        if (lstMunEnt.length != 33) {
            lstMunEnt[length + 1] = { 'Entidad': '9' };
        }*/
        let jsonRes = {
            estratos: dataEstra,
            elementos: lstMunEnt
        };
        callback(jsonRes, elm, parametrosOrig, D3parametros, elmObjmapa);
    } catch (error) {
        console.log("generaJson" + error);
        iniciaMapD3(D3parametros, 'simplegris'); //crea un mapa gris al haber un error
        quitarloading(D3parametros.objeto);
    }

}

function getJsonEstratoD3(estrato, vctKD) {
    let tipo = estrato;

    let valorEstra = {
        valores: vctKD,
        tipoEstra: tipo
    };
    return new Promise((resolve, reject) => {
        $.ajax({
            contentType: "application/json",
            dataType: "json",
            method: "POST",
            url: "/app/api/mapaTematico/mapaTem/obtenerEstratos",
            data: JSON.stringify(valorEstra),
            cache: false,
            success: function (datosEstra) {
                if(datosEstra.length > 0) {
                    console.log("EstratosApi pido el tipo: " +tipo+ " y recibo:"+ JSON.stringify(datosEstra[0].tipoEstratificacion));
                }
                resolve(datosEstra.sort((x, y) => x.nestrato - y.nestrato));
            },
            error: function (e) {
                console.log("getJsonEstratoD3" + e);
                throw e;
            }
        });
    });

}

//LLAMADO AL API DE METADATOINDICADOR
function callMetadatos_D3(elm) {
    let periodo_v = elm.periodo;
    let tkm = '9f161bde-19af-31b0-e4fe-aee373b1df89';
    let t = '1';
    sitioIng = window.location.host.match(/en.\w+[inegi.org.mx]+/gi);
    let urlApiIndix;
    //VALIDAMOS SI PERIODO TRAE TRIMESTRES
    if (periodo_v.search('T') !== -1) {
        t = periodo_v.slice(5, 6);
        periodo_v = periodo_v.slice(0, 4) + "_0" + t;
    }
    else if(periodo_v.search('/') !== -1){
        periodo_v = periodo_v.replace(/\//g, "_");
    }
    urlApiIndix = urlApiMeta.replace('indicaMp', elm.indicador).replace('oport', elm.oportuno).replace('tm', elm.tm).replace('periodoMp', periodo_v).replace('periodoMp', periodo_v).replace('tokenMap', tkm).replace('llamado', cambiollamaApi()).replace('ln', (sitioIng) ? 'en' : 'es');
    
    return new Promise((resolve, reject) => {
        $.getJSON(urlApiIndix, function (respuesta) {
            resolve(respuesta);
        })
        .fail(function (err) {
            console.log("callMetadatos_D3: "+ err.statusText);
            iniciaMapD3(elm, 'simplegris'); //crea un mapa gris al haber un error
            quitarloading(elm);
        });
        
    });
}

function generaColoresD3(dataEstra, D3parametros) {
    try {
        let coloInit = [];
        let ulInfo = cr_elem('ul', '', '', '');
        rangecolores = [];
        let extremos = '';
        let coloresInicialesInt = coloresIniciales;


        if (dataEstra[0].etiqueta !== undefined && dataEstra[0].etiqueta !== '') {

            for (let i = 0; i < dataEstra.length; i++) {
                let coloInit = coloresInicialesInt[dataEstra[i].nestrato];
                rangecolores.push(coloInit);
            }

        }
        else {

            for (let i = 0; i < dataEstra.length; i++) {
                if (dataEstra[i].nestrato == 'ceros') {
                    dataEstra[i].nestrato = 0;
                    coloInit = coloresInicialesInt[(9)];
                    rangecolores.push(coloInit);
                }
                else if (dataEstra[i].nestrato == 'extremosar') {
                    coloInit = coloresInicialesInt[(11)];
                    extremos = '*';
                    rangecolores.push(coloInit);
                }
                else if (dataEstra[i].nestrato == 'extremosab') {
                    coloInit = coloresInicialesInt[(10)];
                    extremos = '*';
                    rangecolores.push(coloInit);
                } else {
                    coloInit = coloresInicialesInt[dataEstra[i].nestrato];
                    rangecolores.push(coloInit);
                }

            }
        }
        if (extremos == '*') {
            let txin;
            if (encDomIng) {
                txin = ['', 'See more']
            } else {
                txin = ['*Unidades geográficas con valores que se alejan del resto.', 'Ver más']
            }

            ulInfo.appendChild(cr_elem('div', '', { 'class': 'clearfix' }, ''));
            ulInfo.appendChild(cr_elem('div', '', { 'style': 'text-align: left;', 'class': 'col-md-12' }, '' + txin[0] + ' <a href="/componentes/mapaTematico/doc/nota_cug.pdf" target="_blank">' + txin[1] + '</a>'));
        }
        D3parametros.idioma = encDomIng;
        D3parametros.estratoslim = dataEstra;
        if (paramUndefined)
            D3parametros.colores = rangecolores;
        else {
            if (D3parametros.paleta.length != 0 || D3parametros.paleta != '')
                D3parametros.colores = D3parametros.paleta;
            else
                D3parametros.colores = rangecolores;
        }

    } catch (error) {
        console.log("setMunicipiosAllD3" + error);
        iniciaMapD3(D3parametros, 'simplegris'); //crea un mapa gris al haber un error
        quitarloading(D3parametros.objeto);
    }
}

function quitarloading(elm) {
    try {
        let elesperar = document.getElementById('cargaMapa_' + elm.id);
        if (elesperar) {
            elesperar.style.display = 'none';
        }

    } catch (error) {
        console.log(error);
    }
}

function importarScript_Callback(nombre, callback) {
    let s = document.createElement("script");
    s.onload = callback;
    s.src = nombre;
    document.querySelector("head").appendChild(s);
}
function importarScript(nombre) {
    let s = document.createElement("script");
    s.src = nombre;
    document.querySelector("head").appendChild(s);
}
const loadScript = (src, async = true, type = "text/javascript") => {
    return new Promise((resolve, reject) => {
        try {
          const tag = document.createElement("script");
          const container = document.head || document.body;
    
          tag.type = type;
          tag.async = async;
          tag.src = src;
    
          tag.addEventListener("load", () => {
            resolve({ loaded: true, error: false });
          });
    
          tag.addEventListener("error", () => {
            reject({
              loaded: false,
              error: true,
              message: `Failed to load script with src ${src}`,
            });
          });
    
          container.appendChild(tag);
        } catch (error) {
          reject(error);
        }
      });
};


//recibe limSup, limInf,Valor, OperadorSup,OperadorInf
function condicionPersonalizada(a, b, x, w, z) {
    //console.log(x+z+b+'&&'+x+w+a);
    if (x == '') { return false; }
    else {
        let CS = true, CI = true;
        let infS = false, infI = false;

        //revisamos si el limSup trae el signo ?, que significa infinito
        if (/[?]/i.test(a.toString())) {
            a = a.toString().replace(/[?]/i, '');
            infS = true;
        }

        //revisamos si el limInf trae el signo ?, que significa infinito
        if (/[?]/i.test(b.toString())) {
            b = b.toString().replace(/[?]/i, '');
            infI = true;
        }

        let min = Math.min(a, b),
            max = Math.max(a, b);

        if (!infI) {
            switch (z) {
                case '>':
                    CI = parseFloat(x) > min;

                    break;
                case '>=':
                    CI = parseFloat(x) >= min;
                    break;
                case '<':
                    CI = parseFloat(x) < min;

                    break;
                case '<=':
                    CI = parseFloat(x) <= min;
                    break;
                case '==':
                    CI = min == parseFloat(x);
                    break;
                default:
                    break;
            }
        }
        if (!infS) {
            switch (w) {
                case '<':
                    CS = parseFloat(x) < max;
                    break;
                case '<=':
                    CS = parseFloat(x) <= max;
                    break;
                case '>':
                    CS = parseFloat(x) > max;
                    break;
                case '>=':
                    CS = parseFloat(x) >= max;
                    break;
                case '==':
                    if (parseFloat(x) == max)
                        CS = true;
                    else
                        CS = false;
                    break;
                default:
                    break;
            }
        }

        let t = CI && CS;
        return t;
    }
}

function entre(a, b, x) {
    if (x == '') { return false; }

    let CS = true, CI = true;

    if (/[$]/i.test(a.toString())) {
        a = a.toString().replace(/[$]/i, '');
        CS = !CS;
    }

    if (/[$]/i.test(b.toString())) {
        b = b.toString().replace(/[$]/i, '');
        CI = !CI;
    }

    let min = Math.min(a, b),
        max = Math.max(a, b);

    let decimin = 0;
    let decimax = 0;

    if (min.toString().indexOf('.') > -1) {
        decimin = min.toString().split('.')[1].length;
    }

    if (max.toString().indexOf('.') > -1) {
        decimax = max.toString().split('.')[1].length;
    }

    if (x.toString().indexOf('.') > -1) {
        if (decimax == 0)
            decimax = x.toString().split('.')[1].length;
        if (decimin == 0)
            decimin = x.toString().split('.')[1].length;
    }

    if (CS && CI) {
        //return parseFloat(x).toFixed(decimin) >= min && parseFloat(x).toFixed(decimax) <= max;
        return parseFloat(x) >= min && parseFloat(x) <= max;
    }

    if (CS && !CI) {
        //return parseFloat(x).toFixed(decimin) > min && parseFloat(x).toFixed(decimax) <= max;
        return parseFloat(x) > min && parseFloat(x) <= max;
    }

    if (!CS && CI) {
        //return parseFloat(x).toFixed(decimin) >= min && parseFloat(x).toFixed(decimax) < max;
        return parseFloat(x) >= min && parseFloat(x) < max;
    }

    if (!CS && !CI) {
        //return parseFloat(x).toFixed(decimin) > min && parseFloat(x).toFixed(decimax) < max;
        return parseFloat(x) > min && parseFloat(x) < max;
    }
}

function cr_elem(a, b, e, z) {
    let elem = document.createElement(a);
    if (e != '') {
        for (x in e) {
            elem.setAttribute(x, e[x]);
        }
    }
    elem.innerHTML = z;
    let textnode = document.createTextNode(b);
    elem.appendChild(textnode);
    return elem;
}

//creacion de elementos para configurar el mapa
function cr_btnGear(elm, row, fieldSet) {
    try {
        if (elm == 'mapaTematico') {
            elm.id = 'mapaTematico';
        }
        let objelm = JSON.stringify(elm);
        let sitioIng = window.location.host.match(/en.\w+[inegi.org.mx]+/gi);
        let gp = document.createElement("div");
        let cont = document.getElementById(elm.id);
        let mesc = cont.getAttribute('data-mestra');
        let mpal = cont.getAttribute('data-mpaleta');

        gp.setAttribute('id', 'divGear' + elm.id);
        gp.setAttribute('style', 'display:inline-flex;');
        gp.setAttribute('class', 'menubuttons');

        let inputs = document.createElement("button");
        inputs.setAttribute('id', 'btnGearMap' + elm.id);
        inputs.setAttribute('class', 'btn fs-5 btn-light btnGearMap');
        inputs.setAttribute('title', (sitioIng) ? 'Setting' : 'Configuración del mapa');
        inputs.setAttribute('aria-expanded', 'false');
        inputs.setAttribute('aria-controls', 'contentP');
        inputs.setAttribute('aria-label', 'Ver configuración del mapa');
        inputs.setAttribute('data-target', '#contentP' + elm.id);
        inputs.setAttribute('onclick', 'configOpen(' + objelm + ')');

        let sp = document.createElement("span");
        sp.setAttribute('class', 'inegi-ajustes');
        sp.setAttribute('aria-hidden', 'true');
        sp.setAttribute('style', 'color:black !important');

        gp.appendChild(inputs);
        inputs.appendChild(sp);
        row.appendChild(gp);

        // $('#btnGearMap'+elm.id).tooltip();

        let divCon = document.createElement("div");
        divCon.setAttribute('id', 'contentP' + elm.id);
        divCon.setAttribute('style', 'text-align:left');
        divCon.setAttribute('class', 'sidepanel contentP');
        let divP = document.createElement("div");
        divP.setAttribute('id', 'contentConfig' + elm.id);

        divP.setAttribute('style', 'opacity:0;height:100%');

       
        if (mesc === 'true' && !mpal === 'true')
            divP.setAttribute('style', 'opacity:0;height:100%;margin-top:10px');
        if (mpal === 'true' && !mesc === 'true')
            divP.setAttribute('style', 'opacity:0;height:100%;margin-top:10px');

        if (mesc === 'true') {

            let legendR = document.createElement("legend");
            legendR.setAttribute('style', 'height:25px;');
            //legendR.setAttribute('id','legend1');
            legendR.setAttribute('class', 'h6 fw-bold');
            if (encDomIng)
                legendR.innerHTML = "Select a stratification method:";
            else
                legendR.innerHTML = "Selecciona un método de estratificación:";
            //legendR.setAttribute('style', 'display:block !important;margin-left: 8px;');
            fieldSet.appendChild(legendR);
        }


        divCon.appendChild(divP);

        row.appendChild(divCon);
        return divP;

    } catch (error) {
        console.log("cr_btnGear: " + error)

    }

}
function cr_radiobtn(row, parametrosOrig) {
    let objparam = JSON.stringify(parametrosOrig);


    if(parametrosOrig.estra_f !== undefined ){
        let div1 = document.createElement("div");
            div1.setAttribute("class", "form-check");
        let input1 = document.createElement("input");
        input1.setAttribute('type', 'radio');
        input1.setAttribute('id', 'rbscalePersonalice'+ parametrosOrig.id);
        input1.setAttribute('class', 'form-check-input');
        input1.setAttribute('name', 'scaleradio'+ parametrosOrig.id);
        if(parametrosOrig.estra ==='fijos')
            input1.setAttribute('checked', 'true');
        input1.setAttribute('style', 'margin: 3px 3px 0px 5px;');
        input1.setAttribute('value', 'fijos');
        input1.setAttribute('onclick', 'clickRadio(' + objparam + ')');
        
        let sp1 = document.createElement("label");
        sp1.setAttribute('for', 'rbscalePersonalice'+parametrosOrig.id);
        sp1.setAttribute('class', 'form-check-label');
        sp1.setAttribute('style', 'font-weight: normal;');
        sp1.innerHTML="Personalizado";
    
        div1.appendChild(input1);
        div1.appendChild(sp1);
        row.appendChild(div1);
    }

    let div2 = document.createElement("div");
    div2.setAttribute("class", "form-check");
    let input2 = document.createElement("input");
    input2.setAttribute('type', 'radio');
    input2.setAttribute('id', 'rbscaleQuantile' + parametrosOrig.id);
    input2.setAttribute('class', 'form-check-input');
    input2.setAttribute('name', 'scaleradio' + parametrosOrig.id);
    if (parametrosOrig.estra == undefined || parametrosOrig.estra == '3')
        input2.setAttribute('checked', 'true');
    input2.setAttribute('style', 'margin: 3px 3px 0px 5px;');
    input2.setAttribute('value', '3');
    input2.setAttribute('onclick', 'clickRadio(' + objparam + ')');


    let sp2 = document.createElement("label");
    sp2.setAttribute('for', 'rbscaleQuantile' + parametrosOrig.id);
    sp2.setAttribute('class', 'form-check-label');
    sp2.setAttribute('style', 'font-weight: normal;');
    sp2.innerHTML = "Cuantil";
    div2.appendChild(input2);
    div2.appendChild(sp2);
    row.appendChild(div2);


    let div3 = document.createElement("div");
    div3.setAttribute("class", "form-check");
    let input3 = document.createElement("input");
    input3.setAttribute('type', 'radio');
    input3.setAttribute('id', 'rbscalekmedias' + parametrosOrig.id);
    input3.setAttribute('class', 'form-check-input');
    input3.setAttribute('name', 'scaleradio' + parametrosOrig.id);
    if (parametrosOrig.estra == '1')
        input3.setAttribute('checked', 'true');
    input3.setAttribute('style', 'margin: 3px 3px 0px 5px;');
    input3.setAttribute('value', '1');
    input3.setAttribute('onclick', 'clickRadio(' + objparam + ')');

    let sp3 = document.createElement("label");
    sp3.setAttribute('for', 'rbscalekmedias' + parametrosOrig.id);
    sp3.setAttribute('class', 'form-check-label');
    sp3.setAttribute('style', 'font-weight: normal;');
    sp3.innerHTML = "K-medias";
    div3.appendChild(input3);
    div3.appendChild(sp3);
    row.appendChild(div3);


    let div4 = document.createElement("div");
    div4.setAttribute("class", "form-check");
    let input4 = document.createElement("input");
    input4.setAttribute('type', 'radio');
    input4.setAttribute('id', 'rbscaleDalenius' + parametrosOrig.id);
    input4.setAttribute('class', 'form-check-input');
    input4.setAttribute('name', 'scaleradio' + parametrosOrig.id);
    if (parametrosOrig.estra == '2')
        input4.setAttribute('checked', 'true');
    input4.setAttribute('style', 'margin: 3px 3px 0px 5px;');
    input4.setAttribute('value', '2');
    input4.setAttribute('onclick', 'clickRadio(' + objparam + ')');

    let sp4 = document.createElement("label");
    sp4.setAttribute('for', 'rbscaleDalenius' + parametrosOrig.id);
    sp4.setAttribute('class', 'form-check-label');
    sp4.setAttribute('style', 'font-weight: normal;');
    sp4.innerHTML = "Dalenius";
    div4.appendChild(input4);
    div4.appendChild(sp4);
    row.appendChild(div4);

}
function cr_paletacolores(row, parametrosOrig) {
    let rb = document.createElement("div");
    let idp = parametrosOrig.id;
    rb.setAttribute('id', 'paletas' + idp);
    rb.setAttribute('class', 'paletas');
    rb.setAttribute('style', 'margin-left: 8px;margin-top: 7px;');
    let label = document.createElement("legend");
    label.setAttribute('style', 'height:25px;');
    //label.setAttribute('id','legend1');
    label.setAttribute('class', 'h6 fw-bold');
    if (encDomIng)
        label.innerHTML = "Select a color palette:";
    else
        label.innerHTML = "Selecciona una paleta de colores:";
    rb.appendChild(label);
    row.appendChild(rb);
}
function cr_divcompara(row) {
    let divP = document.createElement("div");
    let sitioIng = window.location.host.match(/en.\w+[inegi.org.mx]+/gi);
    divP.setAttribute("class", "row");
    if(!sitioIng){
        divP.innerHTML = '<div class="form-group"> <div class="col-md-12" style="text-align: center;"><br /> <select id="select-pais-base" name="select" class="form-select"><option value="0">-- ★ Selecciona el pais base --</option> </select></div></div>' +
        '<div class="form-group"><div class="col-md-12" style="text-align: center;"><br /><select id="select-pais" name="select" class="form-select" multiple=""><option value="0">--  ● Selecciona el pais o los paises --</option></select></div></div>' +
        '<div class="form-group" style="margin-top: 20px;"><div class="col-md-12" style="text-align: center;"><button id="btnCompara" type="button" class="btn  btn-primary">Comparar</button></div></div>'
        ;
    }else{
        divP.innerHTML = '<div class="form-group"> <div class="col-md-12" style="text-align: center;"><br /> <select id="select-pais-base" name="select" class="form-select"><option value="0">-- ★ Select the base country --</option> </select></div></div>' +
        '<div class="form-group"><div class="col-md-12" style="text-align: center;"><br /><select id="select-pais" name="select" class="form-select" multiple=""><option value="0">--  ● Select the country or countries --</option></select></div></div>' +
        '<div class="form-group" style="margin-top: 20px;"><div class="col-md-12" style="text-align: center;"><button id="btnCompara" type="button" class="btn  btn-primary">Compare</button></div></div>'
        ;
    }

    row.appendChild(divP);
    
}
function cr_btnExcel(id, row, cobertura) {
    let excelPr;
    let sitioIng = window.location.host.match(/en.\w+[inegi.org.mx]+/gi);

    if (document.getElementById("btnIm_Ex" + id) === null) {
        excelPr = document.createElement("div");
        excelPr.setAttribute('id', 'btnIm_Ex' + id);
        excelPr.setAttribute('class', 'btn-group float-end fs-5');
        excelPr.setAttribute('role', 'group');
        excelPr.setAttribute('aria-label', (sitioIng) ? 'Buttons' : 'Botones');
    }
    else {
        excelPr = document.getElementById("btnIm_Ex" + id);
    }

    let input = document.createElement("button");
    input.setAttribute('id', 'map_descarga' + id);
    input.setAttribute('class', 'btn fs-5 btn-light');
    input.setAttribute('title', (sitioIng) ? 'Download xls' : 'Descarga xls');
    input.setAttribute('data-toggle', 'tooltip');
    input.setAttribute('style', 'float:right;');
    input.setAttribute('onclick', 'genTabled3("' + id + '",true,"' + cobertura + '")');
    //input.setAttribute('style','top:10px;'); 

    let excelMap = document.createElement("span");
    excelMap.setAttribute('aria-hidden', 'true');
    excelMap.setAttribute('class', 'inegi-descarga');


    excelPr.appendChild(input);
    input.appendChild(excelMap);
    row.appendChild(excelPr);
}
function cr_btnImp(id, row) {
    let inputs, sitioIng = window.location.host.match(/en.\w+[inegi.org.mx]+/gi);
    let gp = document.createElement("div");
    gp.setAttribute('id', 'btnIm_Ex' + id);
    gp.setAttribute('class', 'btn-group float-end fs-5');
    gp.setAttribute('role', 'group');
    gp.setAttribute('aria-label', (sitioIng) ? 'Buttons' : 'Botones');

    inputs = document.createElement("button");
    inputs.setAttribute('id', 'btnImpMap' + id);
    inputs.setAttribute('class', 'btn fs-5 btn-light');
    inputs.setAttribute('title', (sitioIng) ? 'Print map' : 'Imprimir mapa');
    inputs.setAttribute('data-toggle', 'tooltip');
    inputs.setAttribute('style', 'float:right;');
    inputs.setAttribute('onclick', 'clonDuplicado_D3("' + id + '")');
    //inputs.setAttribute('style', 'top:35px;');

    let sp = document.createElement("span");
    sp.setAttribute('class', 'inegi-imprimir');
    sp.setAttribute('aria-hidden', 'true');

    gp.appendChild(inputs);
    inputs.appendChild(sp);
    row.appendChild(gp);

    //$('#btnImpMap').tooltip();

}
function clickRadio(parametrosOrig) {
    let rtipo = $('input:radio[name=scaleradio' + parametrosOrig.id + ']:checked').val();
    let cont = document.getElementById(parametrosOrig.id);
    let colorSelect = cont.getAttribute('data-colorchange');
    parametrosOrig.estra = rtipo+"_settings";
    if (colorSelect != '' && colorSelect != null){
        if(parametrosOrig.paleta !==undefined){
            if(isNaN(parseInt(parametrosOrig.paleta)))
                parametrosOrig.paletaPersonalizada = parametrosOrig.paleta;
        }
        if(colorSelect === '0')
            parametrosOrig.paleta = parametrosOrig.paletaPersonalizada;
        else
            parametrosOrig.paleta = colorSelect;
    }
       
    $('#Capa_1' + parametrosOrig.id).empty();
    $('#estMapa_' + parametrosOrig.id).empty();
    $('#legTitle' + parametrosOrig.id).empty();
    crearMapaTematicoD3(parametrosOrig);

    setTimeout(function () {
        paletaSelect(colorSelect, parametrosOrig);
    }, 1000);

}

function configOpen(elm) {
    let objelm = JSON.stringify(elm);
   
    let widthP = contentPWidth(elm);
    document.getElementById("contentP" + elm.id).style.width = widthP + '%';
  


    document.getElementById("contentP" + elm.id).style.height = contentPHeight(elm) + 'px';
    document.getElementById("contentP" + elm.id).style.border = "1px solid #ddd";
    document.getElementById("contentP" + elm.id).style.boxShadow = "rgb(245 245 245) 4px 5px";
    document.getElementById("contentConfig" + elm.id).style.opacity = "1";
    let btn = document.getElementById('btnGearMap' + elm.id);
    btn.setAttribute('onclick', 'configClose(' + objelm + ')');
    btn.setAttribute('aria-expanded', 'true');

}
function configClose(elm) {
    let objelm = JSON.stringify(elm);
    document.getElementById("contentP" + elm.id).style.width = "0";
    let btn = document.getElementById('btnGearMap' + elm.id);
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('onclick', 'configOpen(' + objelm + ')');

    setTimeout(function () {
        document.getElementById("contentP" + elm.id).style.border = "1px solid transparent";
        document.getElementById("contentP" + elm.id).style.boxShadow = "transparent 4px 5px";
        document.getElementById("contentConfig" + elm.id).style.opacity = "0";
        document.getElementById("contentP" + elm.id).style.height = '10px';
    }, 200);

    if (elm.cobertura === 'pais')
        document.getElementById('estMapa_' + elm.id).style.top = calcularTopLegendPCI(elm) - parseInt(document.getElementById("contentP" + elm.id).style.height) + 10;
}

function contentPWidth(elm) {
    let cont = document.getElementById(elm.id);
    let mesc = cont.getAttribute('data-mestra');
    let mpal = cont.getAttribute('data-mpaleta');
    let mimp = cont.getAttribute('data-mimpr');
    let mxls = cont.getAttribute('data-mxls');


    const totalWidth = $('#' + elm.id).width();
    let espaciobtn = 0;
    let calculoPor = 0;

    if (mxls === 'true' || mimp === 'true')
        espaciobtn = espaciobtn + $('#btnIm_Ex' + elm.id).width();
    if (mesc === 'true' || mpal === 'true')
        espaciobtn = espaciobtn + $('#divGear' + elm.id).width();

    if (elm.cobertura === 'pais')
        calculoPor = 4;
    else
        calculoPor = (espaciobtn * 100) / totalWidth;

    return (100 - calculoPor) - 1;
}
function contentPHeight (elm){
    const cont = document.getElementById(elm.id);
    const mesc = cont.getAttribute('data-mestra');
    const mpal = cont.getAttribute('data-mpaleta');
    const mcom = cont.getAttribute('data-mcompara');
    const mimp = cont.getAttribute('data-mimpr');
    const mxls = cont.getAttribute('data-mxls');

    let heightdiv = ($('#fieldsetRB' + elm.id ).innerHeight() + $('#fieldsetPC' + elm.id ).innerHeight())*1.1;

    if(heightdiv > 350){
        if (mesc === 'true' && mpal === 'true'){
            heightdiv = 235;
        }
        else {
            if (mesc === 'true')
                heightdiv = 120;
            if (mpal === 'true')
                heightdiv = 120;
        }
    }
    else{
        if (mimp === 'true' && mxls === 'true'){
            if (screen.width < 1200) 
                heightdiv = 245;
            else 
                heightdiv = 220;
        }
        else 
            heightdiv = 215;
        
    }
    if(mcom === 'true')
        heightdiv = 240;

    if(elm.tipoEstratifica === 'fijos')
        heightdiv+=25;

    return heightdiv;
   
}

function updateMun(dataMun, dataEstra, elm) {
    try {
        let lstMunEnt = new Array();
        let coloInit = '';
        let coloresDef = new Array();
        let paletaColores;
        let paletSelect = document.getElementById(elm.id).getAttribute('data-colorchange');
        if (paletSelect != null) {
            switch (paletSelect) {
                case "1":
                    paletaColores = paleta1;
                    break;
                case "2":
                    paletaColores = paleta2;
                    break;
                case "3":
                    paletaColores = paleta3;
                    break;
                case "4":
                    paletaColores = paleta4;
                    break;
   
            }
        }
        else {
            paletaColores = coloresIniciales;
        }
        for (let x = 0; x < dataMun.length; x++) {
            lstMunEnt.push(new municpio(dataMun[x].Municipio, dataMun[x].Nombre_Municipio, dataMun[x].Valores[0].Valor, '', dataMun[x].Valores[0].Periodo));
        }

        for (let i = 0; i < dataEstra.length; i++) {
            if (dataEstra[i].nestrato == 'extremosar') {
                coloresDef.push(coloresIniciales[11]);
            }
            else if (dataEstra[i].nestrato == 'extremosab') {
                coloresDef.push(coloresIniciales[10]);
            }
            else if (dataEstra[i].nestrato == 'ceros') {
                coloresDef.push(coloresIniciales[9]);
            }
            else {
                if (elm.tipoEstratifica === 'fijos')
                    coloresDef.push(paletaColores[dataEstra[i].nestrato - 1]);
                else
                    coloresDef.push(paletaColores[dataEstra[i].nestrato]);
            }

        }
        for (let j = 0; j < lstMunEnt.length; j++) {
            for (let i = 0; i < dataEstra.length; i++) {
                if (entre(dataEstra[i].limSuperior, dataEstra[i].limInferior, (lstMunEnt[j].valor).replace(/,/g, ''))) {
                    lstMunEnt[j].estrato = dataEstra[i].nestrato;
                    if (elm.tipoEstratifica === 'fijos') {
                        coloInit = paletaColores[dataEstra[i].nestrato - 1];
                    }
                    else {
                        coloInit = paletaColores[dataEstra[i].nestrato];
                    }
                    if (dataEstra[i].nestrato == 'extremosar') {
                        coloInit = coloresIniciales[(11)];
                    }
                    if (dataEstra[i].nestrato == 'extremosab') {
                        coloInit = coloresIniciales[(10)];
                    }
                    if (dataEstra[i].nestrato == 'ceros') {
                        coloInit = coloresIniciales[9];
                    }
                    lstMunEnt[j].color = coloInit;
                    break;
                }

            }
        }

        let jsonRes = {
            estratos: dataEstra,
            elementos: lstMunEnt,
            coloresMun: coloresDef
        }
        elm.municipiosR = jsonRes.elementos;
        return jsonRes;
    } catch (error) {
        console.log("updateMun" + error);
    }

}

//para imprimir mapa y descargar xls
function clonDuplicado_D3(e) {
    // let conCss = cr_elem('link', '', { 'href': '/componentes/mapaTematico/css/mapaTematico.css', 'rel': 'stylesheet' }, '');
    // document.getElementsByTagName('head')[0].appendChild(conCss);
    let t = document.getElementById("contenedorMapaPrint");
    t && document.body.removeChild(t);
    let a = document.createElement("div");
    a.setAttribute("id", "contenedorMapaPrint"), document.body.appendChild(a), mostrarHora(a), imagendiv(a), textodiv(a), nomTituloTem(e);

    document.getElementById("mapitaClon");
    if (document.getElementById("objMapa_" + e)) {
        let n = document.querySelector("#objMapa_" + e + " >#Capa_1" + e).cloneNode("true");
        n.setAttribute("id", "mapitaClon"), document.createElement("div").innerHTML = "duplicado", n.classList.add("mapClonado"), a.appendChild(n);

        let i = window.location.host.match(/en.\w+[inegi.org.mx]+/gi),
            o = document.getElementById((i ? "cont_K-means_" : "cont_K-medias_") + e);
        if (o) o.classList.contains("active") || (o = document.getElementById("cont_Dalenius_" + e));
        else o = document.getElementById("estMapa_" + e);
        let d = o.cloneNode("true");
        d.setAttribute("id", d.id + "2"), 
        d.classList.add("tablitaClonada"), 
        $(d).find("table").attr("id", "tblEstra_" + e + "_dalTable"), 
        a.appendChild(d), 
        genTabled3(e, false), setTimeout(function () {
            let e = window.navigator.userAgent;
            /Edge/.test(e) ? impIE() : window.print();
        });
    } else alert("Solo se puede imprimir el mapa Temático, favor de seleccionarlo.");
}

function genTabled3(e, isExport, cobertura) {
    let conCss = cr_elem('link', '', { 'href': '/componentes/mapaTematico/css/mapaTematico.css', 'rel': 'stylesheet' }, '');
    document.getElementsByTagName('head')[0].appendChild(conCss);

    let filen;
    let t = document.getElementById("contenedorMapaPrint");
    if (t == undefined) {
        t = document.createElement("div");
        t.setAttribute("id", "contenedorMapaPrint");
        document.body.appendChild(t);
    }
    mapasTemObjImp = $.grep(mapasTemObj, function (j) {
        return j.id == e;
    });
    if (document.querySelector('#tblTemTbl')) {
        t.removeChild(t.querySelector('#tblTemTbl'));
    }
    let a3 = document.createElement("table");
    a3.setAttribute("id", "tblTemTbl", e);

    if (isExport) {
        let a = new Date,
            n = a.getDate(),
            i = a.getMonth() + 1,
            o = a.getFullYear(),
            d = a.getHours(),
            m = a.getMinutes(),
            s = a.getSeconds();

        if(d.toString().length===1)
            d = "0"+d;
        if(m.toString().length===1)
            m ="0"+ m;

        let trExcelPr = document.createElement("tr");
        trExcelPr.className = "tr-excel-tr";
        let textExcel = document.createElement("td");
        textExcel.className = "td-excel-text";
        textExcel.setAttribute('colspan', '3');
        textExcel.setAttribute('style', 'font-weight: bold;font-size:12pt; font-family: Arial;');
        textExcel.innerHTML = "Instituto Nacional de Estadística y Geografía";
        trExcelPr.appendChild(textExcel);
        a3.appendChild(trExcelPr);

        let trExcelsub = document.createElement("tr");
        trExcelsub.className = "tr-excel-tr";
        let textExcelsub = document.createElement("td");
        textExcelsub.className = "td-excel-text";
        textExcelsub.setAttribute('colspan', '3');
        textExcelsub.setAttribute('style', 'font-weight: bold;font-size:11pt;font-family: Arial;');
        let nExcelsub = window.location.host.match(/en.\w+[inegi.org.mx]+/gi);
        if(mapasTemObjImp[0].tituloxls!=='')
            textExcelsub.innerHTML = mapasTemObjImp[0].tituloxls;
        else{
            if(dataAPIv2.toString() !== '')
                textExcelsub.innerHTML = dataAPIv2.datos[0].Nombre_Indicador;
        }

        if(mapasTemObjImp[0].periodo !=='' && mapasTemObjImp[0].periodo !== "0")
            textExcelsub.innerHTML =  textExcelsub.innerHTML + ", " + mapasTemObjImp[0].periodo;

        trExcelsub.appendChild(textExcelsub);

        let textNac = document.createElement("tr");
        textNac.className = "tr-excel-Nac";
        let textNacEx = document.createElement("td");
        if (textNacEx.className = "td-excel-nac", "00" == mapasTemObjImp[0].idEntidad) {
            let nExcel = window.location.host.match(/en.\w+[inegi.org.mx]+/gi);
            textNacEx.innerHTML = nExcel ? "United Mexican States" : "Estados Unidos Mexicanos";
            textNacEx.setAttribute('style', 'font-weight: bold;')
        } else
            textNacEx.innerHTML = mapasTemObjImp[0].nombre;
        textNacEx.setAttribute('colspan', '3');
        textNac.appendChild(textNacEx);
        //a3.appendChild(textNac);

        let titlExcel = document.createElement("tr");
        titlExcel.className = "tr-title-ex";
        let tiExceltd = document.createElement("td");
        tiExceltd.className = "nom-Tit-Med";
        let oMed = "";
        null != mapasTemObjImp[0].unidadMedida && "" != mapasTemObjImp[0].unidadMedida && (oMed = " (" + mapasTemObjImp[0].unidadMedida + "), ");

        let mUni = "";
        '0' != mapasTemObjImp[0].periodo && (mUni = " " + mapasTemObjImp[0].periodo), tiExceltd.innerHTML = textExcelsub + oMed + mUni;
        tiExceltd.setAttribute('colspan', '3'),
            tiExceltd.setAttribute('style', 'font-weight: bold;');
        titlExcel.appendChild(tiExceltd);
        a3.appendChild(textExcelsub);

        let trExcelPr2 = document.createElement("tr");
        trExcelPr2.className = "tr-excel-tr";
        let horsExcel = document.createElement("td");
        let nExcelhors = window.location.host.match(/en.\w+[inegi.org.mx]+/gi);
        horsExcel.className = "td-excel-text";
        horsExcel.setAttribute('colspan', '3');
        horsExcel.setAttribute('style', 'font-size:9pt;font-family: Arial;');
        if (nExcelhors)
            horsExcel.innerHTML = "Date: " + n + "/" + i + "/" + o + " - " + d + ":" + m;
        else
            horsExcel.innerHTML = "Fecha de consulta: " + n + "/" + i + "/" + o + " - " + d + ":" + m;
        filen = 'INEGI_mapa' + o + i + n + d + m + s;
        trExcelPr2.appendChild(horsExcel);
        a3.appendChild(trExcelPr2);

    }
    let n = document.createElement("thead");
    n.className = "tTemTbl", a3.appendChild(n);
    let i = document.createElement("tr");
    i.className = "tr-color-tr";
    let o = document.createElement("td");
    o.className = "td-Nombre-td";
    o.setAttribute('style', 'font-weight: bold;background-color:#c8c8c8;border: 1px solid black;font-size:10pt;font-family: Arial;');
    o.innerText = "Estrato";
    let d = document.createElement("td");
    d.setAttribute('style', 'font-weight: bold;background-color:#c8c8c8;border: 1px solid black;font-size:10pt;font-family: Arial;');
    if (d.className = "td-Nombre-td", "00" == mapasTemObjImp[0].idEntidad) {
        let m = window.location.host.match(/en.\w+[inegi.org.mx]+/gi);
        if (cobertura == 'est' || cobertura == 'hex') {
            d.innerText = m ? "Geographic Region" : "Entidad federativa";
        }
        else if (cobertura === 'mun') {
            d.innerText = m ? "Geographic Region" : "Región geográfica";
        }
        else if (cobertura === 'reg') {
            d.innerText = m ? "Regions" : "Regiones";
        }
        else {
            d.innerText = m ? "Country" : "País";
        }
    } else {
        m = window.location.host.match(/en.\w+[inegi.org.mx]+/gi);
        d.innerText = m ? "Geographic Region" : "Municipios"
    }
    let r = document.createElement("td");
    r.className = "td-Valor-td";
    r.setAttribute('style', 'font-weight: bold;background-color:#c8c8c8;border: 1px solid black;font-size:10pt;font-family: Arial;');
    m = window.location.host.match(/en.\w+[inegi.org.mx]+/gi);
    r.innerText = mapasTemObjImp[0].unidadMedida !== '' ? mapasTemObjImp[0].unidadMedida : m ? "Value"  : "Valor" , i.appendChild(o), i.appendChild(d), i.appendChild(r), n.appendChild(i);
    let l = document.createElement("tbody");
    a3.appendChild(l);
    for (let c = 0; c < mapasTemObjImp[0].municipios.length; c++) {
        if(mapasTemObjImp[0].municipios[c].nombre!==''){
            let p = document.createElement("tr"),
            s = document.createElement("td"),
            u = document.createElement("td"),
            g = document.createElement("td");
            if(mapasTemObjImp[0].municipios[c].nombre==='Extranjero')
                s.setAttribute("style", "border: 1px solid black; backgroundcolor: #fff !important;"), u.className = "mt-txt-align-l", u.innerText = mapasTemObjImp[0].municipios[c].nombre, u.setAttribute("style", "padding-left: 1em !important;border: 1px solid black;"), g.setAttribute('style', 'border: 1px solid black;'), g.className = "mt-txt-align-r", g.innerText = mapasTemObjImp[0].municipios[c].valor, l.appendChild(p), p.appendChild(s), p.appendChild(u), p.appendChild(g);
            else
                s.setAttribute("style", "border: 1px solid black; background-color: " + mapasTemObjImp[0].municipios[c].color + " !important;"), u.className = "mt-txt-align-l", u.innerText = mapasTemObjImp[0].municipios[c].nombre, u.setAttribute("style", "padding-left: 1em !important;border: 1px solid black;"), g.setAttribute('style', 'border: 1px solid black;'), g.className = "mt-txt-align-r", g.innerText = mapasTemObjImp[0].municipios[c].valor, l.appendChild(p), p.appendChild(s), p.appendChild(u), p.appendChild(g);
        } 
    }
    if (mapasTemObjImp[0].municipiosR !== undefined) {
        for (let c = 0; c < mapasTemObjImp[0].municipiosR.length; c++) {
            let p = document.createElement("tr"),
                s = document.createElement("td"),
                u = document.createElement("td"),
                g = document.createElement("td");
            s.setAttribute("style", "border: 1px solid black; background-color:" + mapasTemObjImp[0].municipiosR[c].color + " !important;"), u.className = "mt-txt-align-l", u.innerText = mapasTemObjImp[0].municipiosR[c].nombre, u.setAttribute("style", "padding-left: 1em !important;border: 1px solid black;"), g.setAttribute('style', 'border: 1px solid black;'), g.className = "mt-txt-align-r", g.innerText = mapasTemObjImp[0].municipiosR[c].valor, l.appendChild(p), p.appendChild(s), p.appendChild(u), p.appendChild(g);
        }
    }

    if(mapasTemObjImp[0].estratos !== undefined){
        let padreEstrato = document.createElement("tr");
        let colorEstrato = document.createElement("td");
        let rangosEstrato = document.createElement("td");
        for(let i in mapasTemObjImp[0].estratos){
            colorEstrato.setAttribute("style", "border: 1px solid black; background-color: " + mapasTemObjImp[0].paleta[i] + " !important;");
            rangosEstrato.className = "mt-txt-align-l", u.innerText = mapasTemObjImp[0].estratos[i]; 
        }
    }

    if (isExport) {
        if($('#estMapa_'+e).children().length > 0){
            a3.appendChild(document.createElement("tr"));
            let estratos;
            let trTitle = document.createElement("tr");
            let tdTitle = document.createElement("td");
            tdTitle.innerText = mapasTemObjImp[0].unidadMedida; 
            trTitle.appendChild(tdTitle);
            a3.appendChild(trTitle);
            if( mapasTemObjImp[0].cobertura === 'hex')
                estratos = getHexEstratosSVG(e);
            else
                estratos = getEstratosSVG(e);
            for (estrato in estratos ) {
                let estratoTr = document.createElement("tr");
                let colorTd = document.createElement("td");
                let rangoTd = document.createElement("td");
                colorTd.setAttribute("style", "border: 1px solid black; background-color: " + estratos[estrato].color + " !important;"); 
                rangoTd.className = "mt-txt-align-l", rangoTd.innerText = estratos[estrato].rango; 
                estratoTr.appendChild(colorTd);
                estratoTr.appendChild(rangoTd);
                a3.appendChild(estratoTr);
                
            }
            a3.appendChild(document.createElement("tr"));
        }
    }
    //dibuja los estratos en caso que existan
  

    let trExceln = document.createElement("tr");
    let textoNotas = "Notas: ";
    if (mapasTemObjImp[0].notas.length != 0 && $(document.getElementById(e)).data('notasM_D3') === true) {
        textoNotas = textoNotas + mapasTemObjImp[0].notas;      
    }
    else if (mapasTemObjImp[0].notas_f.length != 0) {
        textoNotas = textoNotas + mapasTemObjImp[0].notas_f;     
    }
    else {
            textoNotas = "";
    }
    trExcelfclassName = "tr-excel-tr";
    let nExcel = document.createElement("td");
    nExcel.className = "td-excel-hors";
    nExcel.setAttribute('colspan', '3');
    nExcel.innerHTML = textoNotas;
    trExceln.appendChild(nExcel);
    a3.appendChild(trExceln);

    let nExcelfue = window.location.host.match(/en.\w+[inegi.org.mx]+/gi);
    let trExcelf = document.createElement("tr");
    let textoFuente = "Fuente: ";
    if (mapasTemObjImp[0].fuentes.length != 0) {
        for (let fs = 0; fs < mapasTemObjImp[0].fuentes.length; fs++) {
            if (fs == 0)
                textoFuente = textoFuente + mapasTemObjImp[0].fuentes[fs].nombreFuente;
            else {
                if (mapasTemObjImp[0].fuentes[fs].nombreFuente != mapasTemObjImp[0].fuentes[fs - 1].nombreFuente)
                    textoFuente = textoFuente + '</br>' + mapasTemObjImp[0].fuentes[fs].nombreFuente;
            }
        }
    }
    else if (mapasTemObjImp[0].fuentes_f.length != 0) {
        for (let fs = 0; fs < mapasTemObjImp[0].fuentes_f.length; fs++) {
            if (fs == 0)
                textoFuente = textoFuente + mapasTemObjImp[0].fuentes_f[fs].nombreF;
            else {
                if (mapasTemObjImp[0].fuentes_f[fs].nombreFuente != mapasTemObjImp[0].fuentes_f[fs - 1].nombreF)
                    textoFuente = textoFuente + '</br>' + mapasTemObjImp[0].fuentes_f[fs].nombreF;
            }
        }
    }
    else {
        if (nExcelfue)
            textoFuente = "INEGI. Directorio Estadístico Nacional de Unidades Económicas";
        else
            textoFuente = "INEGI. Directorio Estadístico Nacional de Unidades Económicas";

    }
    trExcelfclassName = "tr-excel-tr";
    let fExcel = document.createElement("td");
    fExcel.className = "td-excel-hors";
    fExcel.setAttribute('colspan', '3');
    fExcel.innerHTML = textoFuente;
    trExcelf.appendChild(fExcel);
    a3.appendChild(trExcelf);

    // Detectar cuando se cierra la ventana de impresión
    window.addEventListener('afterprint', function() {                
        if (conCss && conCss.parentNode) { 
            conCss.parentNode.removeChild(conCss);
        }
        let t = document.getElementById("contenedorMapaPrint");
        if (t) {
            document.body.removeChild(t);
        }
        console.log('La ventana de impresión se ha cerrado');
    });    

    t.appendChild(a3);
    if (isExport) {
        tablesToExceld3('tblTemTbl', filen, e, cobertura);
        document.getElementsByTagName('head')[0].removeChild(conCss);
        document.body.removeChild(t);
    }
}
function tablesToExceld3(idtb, e, id, cobertura) {
    esperaExcel_D3(idtb, e);
    document.querySelector("#objMapa_" + id + ">#Capa_1" + id).style.height = '500px';
    if (cobertura != 'pais')
        $("#estMapa_" + id).height(150);
}
function esperaExcel_D3(idtb, e) {
    let exportador = {
        _fallbacktoCSV: true,
        toXLS: function toExcel(tableId, filename) {
            this._filename = (typeof filename == 'undefined') ? tableId : filename;
            //let ieVersion = this._getMsieVersion();
            //Fallback to CSV for IE & Edge
            if ((this._getMsieVersion() || this._isFirefox()) && this._fallbacktoCSV) {
                //console.log('Explorer o Mozilla');
                return this.toCSV(tableId);
            } else if (this._getMsieVersion() || this._isFirefox()) {
                alert("Not supported browser");
            }
            //Other Browser can download xls
            let htmltable = document.getElementById(tableId);
            let html = htmltable.outerHTML;
        },
        toCSV: function (tableId, filename) {
            this._filename = (typeof filename === 'undefined') ? tableId : filename;
            // Generate our CSV string from out HTML Table
            let csv = html;
            // Create a CSV Blob
            let blob = new Blob([csv], { type: "data:application/vnd.ms-excel" });
            // Determine which approach to take for the download
            // Works for Internet Explorer and Microsoft Edge
            if (navigator.msSaveOrOpenBlob) {
                navigator.msSaveOrOpenBlob(blob, this._filename + ".xls");
            } else {
                this._downloadAnchor(URL.createObjectURL(blob), 'xls');
            }
        },
        _getMsieVersion: function () {
            let ua = window.navigator.userAgent;
            let msie = ua.indexOf("MSIE ");
            if (msie > 0) {
                // IE 10 or older => return version number
                return parseInt(ua.substring(msie + 5, ua.indexOf(".", msie)), 10);
            }
            let trident = ua.indexOf("Trident/");
            if (trident > 0) {
                // IE 11 => return version number
                let rv = ua.indexOf("rv:");
                return parseInt(ua.substring(rv + 3, ua.indexOf(".", rv)), 10);
            }
            let edge = ua.indexOf("Edge/");
            if (edge > 0) {
                // Edge (IE 12+) => return version number
                return parseInt(ua.substring(edge + 5, ua.indexOf(".", edge)), 10);
            }
            // other browser
            return false;
        },
        _isFirefox: function () {
            if (navigator.userAgent.indexOf("Firefox") > 0) {
                return 1;
            }
            return 0;
        },
        _downloadAnchor: function (content, ext) {
            let anchor = document.createElement("a");
            anchor.style = "display:none !important";
            anchor.id = "downloadanchor";
            document.body.appendChild(anchor);
            // If the [download] attribute is supported, try to use it
            if ("download" in anchor) {
                anchor.download = this._filename + "." + ext;
            }
            anchor.href = content;
            anchor.click();
            anchor.remove();
        },
        _tableToCSV: function (table) {
            // We'll be co-opting `slice` to create arrays
            let slice = Array.prototype.slice;
            return table;
        }
    };

    let tab_text = document.getElementById(idtb);
    let ua = window.navigator.userAgent;
    let msie = ua.indexOf("MSIE ");
    //console.log('tab_text');

    let html = tab_text.outerHTML;
    while (html.indexOf('á') != -1) html = html.replace('á', '&aacute;');
    while (html.indexOf('Á') != -1) html = html.replace('Á', '&Aacute;');
    while (html.indexOf('é') != -1) html = html.replace('é', '&eacute;');
    while (html.indexOf('É') != -1) html = html.replace('É', '&Eacute;');
    while (html.indexOf('í') != -1) html = html.replace('í', '&iacute;');
    while (html.indexOf('Í') != -1) html = html.replace('Í', '&Iacute;');
    while (html.indexOf('ó') != -1) html = html.replace('ó', '&oacute;');
    while (html.indexOf('Ó') != -1) html = html.replace('Ó', '&Oacute;');
    while (html.indexOf('ú') != -1) html = html.replace('ú', '&uacute;');
    while (html.indexOf('Ú') != -1) html = html.replace('Ú', '&Uacute;');
    while (html.indexOf('º') != -1) html = html.replace('º', '&ordm;');
    while (html.indexOf('ñ') != -1) html = html.replace('ñ', '&ntilde;');
    while (html.indexOf('Ñ') != -1) html = html.replace('Ñ', '&Ntilde;');
    tab_text.innerHTML = html;

    let link = document.getElementById('link');

    link.href = 'data:application/vnd.ms-excel,' + encodeURIComponent(html);
    link.download = e;
    link.click();
    if ((exportador._getMsieVersion() || exportador._isFirefox()) && exportador._fallbacktoCSV) {

        //exportador.toCSV(html, 'SVG');

    }
    else                 //other browser not tested on IE 11
    {
        // window.open('data:application/vnd.ms-excel,' + encodeURIComponent(html));

    }

}
function getEstratosSVG(id){
    try {
        const elemsSVG = $('#estMapa_' + id).children();
        const estratos = [];
        let estrato = {};
        for(let i= 0; i < elemsSVG.length; i++){
            estrato = { color:elemsSVG[i].childNodes[0].__data__,rango:elemsSVG[i].childNodes[1].innerHTML };
            estratos.push(estrato);
        }
        return estratos;
    } catch (error) {
        console.log("getEstratosSVG: "+error.message);
    }
}

function getHexEstratosSVG(id){
    try {
        const elemsSVG = $('#estMapa_' + id).children();
        const estratos = [];
        let estrato = {};
        for(let i= 0; i < elemsSVG.length/2; i++){
            estrato = { color:elemsSVG[i].__data__.color,rango:elemsSVG[i].__data__.etiqueta };
            estratos.push(estrato);
        }
        return estratos;
    } catch (error) {
        console.log("getEstratosSVG: "+error.message);
    }
}


//get y set
function getAgeo_D3(obj) {
    let ag = obj.getAttribute('data-ageo');
    //let ag = $(obj).data('ageo');//$(obj).attr('data-ageo');
    if (ag !== undefined)
        return ag;
    else
        return '00';
}
function getOportuno_D3(obj) {
    let op = obj.getAttribute('data-oportuno');
    if (op !== undefined && op !== null)
        return op;
    else
        return 1;
}
function getTipoEstrato_D3(obj) {
    let op = obj.getAttribute('data-tipoestratos');
    if (op !== undefined)
        return op;
    else
        return 1;
}
function getIndicador_D3(obj) {
    let ind = obj.getAttribute('data-indicador');
    if (ind !== undefined)
        return ind;
    else
        return '';
}
function getTitulo_D3(obj) {
    let tit = obj.getAttribute('data-titulo');
    if (tit !== undefined && tit !== null)
        return tit;
    else
        return '';
}
function getTotal_D3(obj) {
    let tot = obj.getAttribute('data-total');
    if (tot !== undefined && tot !== null)
        return tot;
    else
        return '';
}
function getPeriodo_D3(obj) {
    let per = obj.getAttribute('data-periodo');
    if (per !== undefined && per !== null)
        return per;
    else
        return '';
}
function getAnio_D3(obj) {
    let anio = obj.getAttribute('data-anio');
    if (anio !== undefined)
        return anio;
    else
        return '';
}
function setMum_D3(obj) {
    let UnidadM = $(obj).data('setMum_D3');
    if (UnidadM !== undefined)
        return UnidadM;
    else
        return true;
}
function setMuv_D3(obj) {
    let ValorM = $(obj).data('setMuv_D3');
    if (ValorM !== undefined)
        return ValorM;
    else
        return true;
}
function setPeriodoM_D3(obj) {
    let PeriodoM = $(obj).data('setPeriodoM_D3');
    if (PeriodoM !== undefined)
        return PeriodoM;
    else
        return true;
}
function setFuentesM_D3(obj) {
    let FuentesM = $(obj).data('setFuentesM_D3');
    if (FuentesM !== undefined)
        return FuentesM;
    else
        return true;
}
function setNotasM_D3(obj) {
    let notasM_D3 = $(obj).data('notasM_D3');
    if (notasM_D3 !== undefined)
        return notasM_D3;
    else
        return true;
}
function setTituloxls(obj) {
    let tituloxls = $(obj).data('txls');
    if (tituloxls !== undefined)
        return tituloxls;
    else
        return '';
}

 function fillSelect ()  {
    let a = [];
      for (let t in infoPaises )
               a[a.length] = [infoPaises[t][0], t];
       a.sort();
   addOptions("select-pais-base","select-pais",a);
  
  }
  
  function addOptions  (idselect,idselect2, array)  {
      let select1 = document.getElementById(idselect);
      let select2 = document.getElementById(idselect2);
      $.each(array, function(array, t) {
              let option = document.createElement("option");
              option.text = t[0];
              option.value = t[0];
              select1.add(option);
              let option2 = document.createElement("option");
              option2.text = t[0];
              option2.value = t[0];
              select2.add(option2);
              
      });
  }