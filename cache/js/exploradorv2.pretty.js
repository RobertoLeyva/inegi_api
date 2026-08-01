/// <summary>   Idioma del componente. </summary>

var expl_idioma = "";

/// <summary>   Clave de indicador. </summary>

var expl_indicador = "";

/// <summary>   Clave de area geografica. </summary>

var expl_ageo = "";

var expl_ageomult = "";

/// <summary>   Clave de area geografica convertida al nuevo formato. </summary>

var expl_tratageo = "";

/// <summary>   Año desplegado. </summary>

var expl_uanio = "";

/// <summary>   Bandera que indica que se ha terminado de cargar el componente. </summary>

var expl_itbl = false;

/// <summary>   Bandera que indica que es un indicador de BIE. </summary>

var expl_bie = false;

/// <summary>   Clave de tema padre. </summary>

var expl_temaPadre = "";

/// <summary>   Vista inicial del componente. </summary>

var expl_vistaInicial = "grafica";

/// <summary>   Permite mostrar mapa. </summary>

var expl_permiteMapa = true;

/// <summary>   Desglose geografico. </summary>

var expl_desglose = "1";



var expl_colorGlobal = "";

var expl_selecAgeo = false;

var expl_valor = "";

var expl_nombre = "";

var expl_verMetadato = false;

var expl_inicia = true;

var expl_tematica = "";



var expl_precision = "false";

var expl_esMunicipal = false;

var expl_ageoCmb = "";

var checaPerdiodoBusq = "";

var expl_config = "v1_1";

var expl_pais = false;

var array_pais = [];

var municipios = [];

var expl_escala;





var alterno_;

(function() {

    var version = "";

    var fecha = "";

    var autor = "";

    var modified = "";

    /// <summary>   Version y fecha de modificacion. </summary>

    var about = function() {

        this.version = 'INEGI';

        this.version = '1.1.0';

        this.ultima_modificacion = '02.07.2019';

    };

    /// <summary>   Genera instancia de la clase. </summary>

    var exploradorDatos = function(params) {

        return new Library(params);

    };

    /// <summary>   Inicializa variables de configuracion. </summary>

    var Library = function(params) {

        if (params) {

            configura(params).init();

            var selector = document.querySelectorAll(params),

                i = 0;

            this.length = selector.length;

            this.id = selector[this.length - 1].id;

            this.dominio = C_dominio;

            this.tk = C_token;

            if (document.domain === "localhost") {

                this.imagen = C_libreriasAlpha;

            } else {

                this.imagen = "/componentes/biinegi";

            }

            this.container = params;



            this.servicio = C_direccionServicio_V + "_" + API_V;

            this.dirGrafica = C_direccionServicio_V + "_" + API_V;

            expl_config = API_V;



            for (; i < this.length; i++) {

                this[i] = selector[i];

            }

            return this;

        } else {

            return about();

        }

    };





    /// <summary>   Cuerpo de la clase. </summary>

    exploradorDatos.fn = Library.prototype =

        {

            /// <summary>   Inicia variables de la clase y la plantilla. </summary>

            /// <param name="idioma">       Idioma de la plantilla. </param>

            /// <param name="indicador">    Clave de indicador. </param>

            /// <param name="ageo">         Clave de area geografica. </param>

            /// <param name="nombre">       Nombre del indicador. </param>

            /// <param name="desglose">     Desglose geografico. </param>

            /// <param name="periodo">      Periodo mostrado. </param>

            /// <param name="periodoCorto"> Nombre de periodo corto. </param>

            /// <param name="valor">        Valor del indicador. </param>

            /// <param name="verMetadato">  Mostrar metadato. </param>

            /// <param name="esBie">        Consultar en BIE. </param>

            /// <param name="temaPadre">    Clave de tema padre. </param>

            /// <returns>   . </returns>

            init: function(idioma, indicador, ageo, nombre, desglose, periodo, periodoCorto, valor, verMetadato, esBie, temaPadre, vistaInicial, color, selecAgeo, tematica) {

                var _this = this;

                _this.cargaLibrerias();

                checaPerdiodoBusq = periodo;

                document.getElementById(_this.id).className = "classCarga";



                if (desglose === "1" && tematica !== "3") {

                    selecAgeo = false;

                }

                //if (desglose === "1" && ageo === "0700" && tematica === "3" || desglose === "1" && ageo === "0" && tematica === "3") {

                //    selecAgeo = false;

                //}





                setTimeout(function() {

                    expl_tematica = tematica !== undefined ? tematica : "6";

                    _this.dirGrafica = tematica !== undefined ? tematica : "6";



                    if (_this.servicio.toUpperCase().indexOf("V1_2") !== -1) {

                        expl_tematica = expl_tematica === "0" ? "3" : expl_tematica;

                    }



                    if (_this.servicio.toUpperCase().indexOf("V1_1") !== -1) {

                        expl_tematica = expl_tematica === "3" ? "0" : expl_tematica;

                    }



                    expl_idioma = idioma;

                    expl_colorGlobal = color === undefined ? "" : color;

                    expl_selecAgeo = selecAgeo === undefined || selecAgeo === "" ? false : JSON.parse(selecAgeo);

                    expl_indicador = indicador.toString();

                    expl_ageo = ageo;

                    expl_ageomult = ageo;

                    /*                expl_ageo_mapa = ageo;*/

                    expl_tratageo = _this.trataAg([ageo]);



                    //Valida si es un municipio

                    //expl_ageoCmb = desglose === "99" || desglose === "26" || desglose === "9"  ? ageo :( convertidorAreasGeo(_this.container).init(ageo));

                    expl_ageoCmb = desglose === "99" || desglose === "26" || desglose === "9" ? ageo : (ageo);



                    //expl_esMunicipal = expl_ageoCmb.length === 12 ? true : false;

                    expl_esMunicipal = expl_ageoCmb.length === 5 ? true : false;

                    //



                    expl_uanio = periodo;

                    expl_uaniocorto = periodoCorto;

                    expl_bie = (esBie === undefined) ? false : esBie;

                    expl_temaPadre = temaPadre;

                    expl_vistaInicial = vistaInicial || "grafica";

                    expl_desglose = desglose.toString();

                    expl_valor = valor.trim();

                    expl_nombre = nombre.indexOf("|") !== -1 ? nombre.replace("|", ", ") : nombre;

                    expl_verMetadato = verMetadato;



                    if (expl_desglose === "1" && vistaInicial === "comparativo")

                        expl_vistaInicial = "grafica";

                    if (expl_desglose === "3" && vistaInicial === "comparativo")

                        expl_vistaInicial = "grafica";

                    _this.consultaTienePrecision(expl_indicador, expl_tematica, expl_ageoCmb);

                }, 1500);

            },



            /// <summary>   Obtiene frecuencia para calcular escala. </summary>

            /// <param name="indicador">    The indicador. </param>

            /// <param name="ageo">         The ageo. </param>

            /// <returns>   . </returns>

            consultaTienePrecision: function(indicador, tematica, agr) {

                var _this = this;

                var ruta = _this.servicio + "/API.svc/indicadorPrecision/" + indicador + "/" + expl_tematica + "/json/" + _this.tk + "?callback=?";

                $.getJSON(ruta, null, function(precision) {

                    _this.evento();

                    _this.goEstructura(expl_vistaInicial, indicador, precision, tematica, agr);

                    var content = "selecAgeoMultiple_" + _this.id;



                    var params;



                    if (precision) {

                        //19092024

                        if (expl_desglose === "1") {



                            if (agr === "0" && tematica === "3" || agr === "0" && tematica === "3") {

                                _this.cargaInicial(expl_vistaInicial, indicador);

                                expl_selecAgeo = false;

                            } else {

                                expl_selecAgeo = true;

                            }

                        }



                        if (expl_selecAgeo) {

                            _this.construyeCombosAgeo(expl_ageo, indicador);

                        }



                    } else {



                        if (expl_selecAgeo && tematica === "3") {

                            _this.construyeCombosAgeo(expl_ageo, indicador);



                            if (expl_desglose !== "4") {

                                if (expl_vistaInicial === "grafica") {

                                    //if (expl_desglose === "1") {

                                    //    expl_selecAgeo = false;

                                    //    _this.cargaInicial(expl_vistaInicial, indicador);

                                    //}

                                    //else {

                                    $("#selecAgeo_" + _this.id).hide();



                                    content = "selecAgeoMultiple_" + _this.id;





                                    //params = {

                                    //    tematica: expl_tematica,

                                    //    lang: expl_idioma,

                                    //    ageo: expl_ageo,

                                    //    ind: indicador,

                                    //    alterno: _this.id,

                                    //    desglose: expl_desglose

                                    //};

                                    //cmbMultiCheck("#" + content).init(params);



                                    //14082024

                                    alterno_ = _this.id;

                                    params = {

                                        "lang": expl_idioma,

                                        "ageo": agr,

                                        "principales": "1",

                                        "tematica": expl_tematica,

                                        "localidades": false,

                                        "indicador": indicador,

                                        "desglose": parseInt(expl_desglose),

                                        "dobleUso": true,

                                        "container": "#" + content

                                    };



                                    SitioINEGI_TreeAgeoCheck("#" + content).init(params);



                                    /*                       }*/

                                }

                            }

                        } else if (expl_selecAgeo && expl_desglose !== "1") {



                            if (expl_desglose === "2" || expl_desglose === "3") {

                                _this.construyeCombosAgeo(expl_ageo, indicador);



                                if (expl_vistaInicial === "grafica") {

                                    $("#selecAgeo_" + _this.id).hide();



                                    //content = "selecAgeoMultiple_" + _this.id;

                                    //params = {

                                    //    tematica: expl_tematica,

                                    //    lang: expl_idioma,

                                    //    ageo: expl_ageo,

                                    //    ind: indicador,

                                    //    alterno: _this.id,

                                    //    desglose: expl_desglose

                                    //};

                                    //cmbMultiCheck("#" + content).init(params);



                                    alterno_ = _this.id;

                                    params = {

                                        lang: expl_idioma,

                                        ageo: agr,

                                        principales: "1",

                                        tematica: expl_tematica,

                                        localidades: false,

                                        indicador: indicador,

                                        desglose: parseInt(expl_desglose),

                                        dobleUso: true,

                                        container: "#" + content

                                    };



                                    SitioINEGI_TreeAgeoCheck("#" + content).init(params);



                                }



                            } else {

                                expl_selecAgeo = false;

                                _this.cargaInicial(expl_vistaInicial, indicador);

                            }

                        } else {

                            if (expl_selecAgeo) {

                                _this.construyeCombosAgeo(expl_ageo, indicador);

                            } else {

                                _this.cargaInicial(expl_vistaInicial, indicador);

                            }

                        }

                    }

                });

            },



            /// <summary>   Dibuja plantilla de botones. </summary>

            /// <returns>   . </returns>

            goEstructura: function(vistaInicial, indicador, precision, tematica, agr) {

                var _this = this;

                var html = "";

                var iconstext = expl_idioma === "es" ? "Exportar como " : "Export as ";

                var menutext = expl_idioma === "es" ? "Opciones" : "Options";

                var anchoTabla = precision === true ? "auto" : "280px;";

                var contenedor = _this.container;

                var visibleComparativo = "";



                var txtAgeo_ = expl_idioma === "es" ? "Área geográfica" : "Geographic area";

                //if (expl_desglose === "1" || expl_desglose==="3")



                //12072024

                if (expl_desglose === "1" || expl_desglose === "4" || expl_desglose === "9" || expl_desglose === "99" || expl_desglose === "26")

                    visibleComparativo = " style=\"display:none;\"";





                var botonesExportaDatos = "";



                //botonesExportaDatos = "<div class=\"col-xs-12\" style='padding:0px!important;'><div id=\"divExportarExpl" + _this.id + "\" class=\" text-right\" style=\"display: none;\"><img alt=\"xls\" id=\"btn_exportaXLSdivComponente\" style=\"cursor: pointer; margin-right:5px;\" onclick=\"javascript:exploradorDatos(\'' + contenedor + '\').trataExportacion('xls','" + indicador + "','" + contenedor + "'," + precision + ");\" src=\"/img/ico/ico_xls.png\"><img id=\"btn_exportaCSVdivComponente\" style=\"cursor: pointer;margin-right:5px;\" onclick=\"javascript:exploradorDatos(\'' + contenedor + '\').trataExportacion('csv','" + indicador + "','" + contenedor + "'," + precision + "); \" src=\"/img/ico/ico_CSV.png\" alt=\"CSV\"><img alt=\"pdf\" id=\"btn_exportaPDFdivComponente\" style=\"cursor: pointer; margin-right:5px; display:none;\" onclick=\"javascript:exploradorDatos(\'' + contenedor + '\').trataExportacion('pdf','" + indicador + "','" + contenedor + "'," + precision + ");\" src=\"/img/ico/ico_pdf.png\"><div id=\"divExportarExpl" + _this.id + "\" class=\" text-right\" style=\"display: none;\"></div></div>";

                //html += "<div class=\"classCarga\" id=\"gralDivExpl_" + _this.id + "\">";

                //html += "<div class=\"fluid topExpl\" id=\"divgral_" + indicador + "\" style=\"display:none\"><div role=\"main\">";



                botonesExportaDatos += "<div class=\"col-xs-12\" style='padding:0px!important;'><div class=\"pull-right btn-group\" style=\"margin-top:25px; margin-right:15px;\" id=\"divExportarExpl" + _this.id + "\" class=\" text-right\" style=\"display: none;\">";

                botonesExportaDatos += "<button type=\"button\" class=\"btn dropdown-toggle btnMenuOpcionesChart cls-tooltip\" aria-haspopup=\"true\" data-original-title=\"" + menutext + "\" data-placement=\"top\" data-toggle=\"dropdown\"><span class=\"inegi-icono inegi-menu\" aria-hidden=\"true\"></span></button>";





                //botonesExportaDatos += "<ul class=\"dropdown-menu\" role=\"menu\" style=\"min-width: 100px\"><li><a data-toggle=\"tooltip\" data-placement=\"top\" data-original-title=\"" + iconstext + "XLS\"><img id=\"btn_exportaXLSdivComponente\" style=\"cursor: pointer; margin-right:5px;\" onclick=\"javascript:exploradorDatos(\'' + contenedor + '\').trataExportacion('xls','" + indicador + "','" + contenedor + "'," + precision + ");\" src=\"/img/ico/ico_xls.png\"></a></li>";



                botonesExportaDatos += "<ul class=\"dropdown-menu\" role=\"menu\" style=\"min-width: 100px\"><li><a data-toggle=\"tooltip\" data-placement=\"top\" data-original-title=\"" + iconstext + "XLS\"><img id=\"btn_exportaXLSdivComponente\" style=\"cursor: pointer; margin-right:5px;\" onclick=\"javascript:exploradorDatos('" + contenedor + "').trataExportacion('xls','" + indicador + "','" + contenedor + "'," + precision + ");\" src=\"/img/ico/ico_xls.png\"></a></li>";

                //botonesExportaDatos += "<li><a data-toggle=\"tooltip\" data-placement=\"top\" data-original-title=\"" + iconstext + "CSV\"><img id=\"btn_exportaCSVdivComponente\" style=\"cursor: pointer;margin-right:5px;\" onclick=\"javascript:exploradorDatos(\'' + contenedor + '\').trataExportacion('csv','" + indicador + "','" + contenedor + "'," + precision + "); \" src=\"/img/ico/ico_CSV.png\"></a></li>";

                botonesExportaDatos += "<li><a data-toggle=\"tooltip\" data-placement=\"top\" data-original-title=\"" + iconstext + "CSV\"><img id=\"btn_exportaCSVdivComponente\" style=\"cursor: pointer;margin-right:5px;\" onclick=\"javascript:exploradorDatos('" + contenedor + "').trataExportacion('csv','" + indicador + "','" + contenedor + "'," + precision + "); \" src=\"/img/ico/ico_CSV.png\"></a></li>";

                //botonesExportaDatos += "<li style='display:none;'><a><img id=\"btn_exportaPDFdivComponente\" style=\"cursor: pointer; margin-right:5px; display:none;\" onclick=\"javascript:exploradorDatos(\'' + contenedor + '\').trataExportacion('pdf','" + indicador + "','" + contenedor + "'," + precision + ");\" src=\"/img/ico/ico_pdf.png\"></a></li>";



                botonesExportaDatos += "<li style='display:none;'><a><img id=\"btn_exportaPDFdivComponente\" style=\"cursor: pointer; margin-right:5px; display:none;\" onclick=\"javascript:exploradorDatos('" + contenedor + "').trataExportacion('pdf','" + indicador + "','" + contenedor + "'," + precision + ");\" src=\"/img/ico/ico_pdf.png\"></a></li>";

                botonesExportaDatos += "</ul >";

                botonesExportaDatos += "<div id=\"divExportarExpl" + _this.id + "\" class=\" text-right\" style=\"display: none;\">";

                botonesExportaDatos += "</div></div>";





                html += "<div class=\"classCarga\" id=\"gralDivExpl_" + _this.id + "\">";

                html += "<div class=\"fluid topExpl\" id=\"divgral_" + indicador + "\" style=\"display:none\"><div role=\"main\">";



                if (expl_selecAgeo !== true || expl_desglose !== "2" && expl_desglose !== "3") {

                    if (expl_nombre !== "") {

                        html += "<div class=\"col-xs-12\"><label class=\"titulo_indExpl notranslate\" id=\"titulo_ind" + _this.id + "\"></label><label class=\"titulo_indExpl\" id=\"titulo_per" + _this.id + "\" style=\"display:none;\"></label></div>";

                    }

                }



                html += "<div><div><div class=\"panel panel-default noBorde\"><div>";

                html += "<div ><div >";



                //Combos área geográfica

                if (expl_selecAgeo) {

                    //AMCR-17092019

                    html += "<div id=\"selecAgeo_" + _this.id + "\"></div>";



                    //14082024

                    /*html += "<div id=\"selecAgeoMultiple_" + _this.id + "\"></div>";*/

                    //html += "<div id=\"selecAgeoMultiple_" + _this.id + "\">";



                    //v1

                    //html += "<div>";



                    //html += "<div class=\"_filterBox\">";

                    //html += "<div class=\"_box\">";

                    //html += "<div class=\"_boxhead\" id=\"drop_ageo\" data-toggle=\"collapse\" aria-expanded=\"false\" data-target=\"#bodyAgeo\" onclick=\"appCode.filterAgeo(this.id);\">";

                    //html += "<div class=\"_boxtitle\">Área geográfica</div>";

                    //html += "<div>";

                    //html += "<span id=\"spanageo\" class=\"inegi-flecha-abajo\" style=\"margin-left: 5px;\"></span>";

                    //html += "</div>";

                    //html += "</div>";

                    //html += "<div class=\"_boxbody collapse\" id=\"bodyAgeo\">";

                    //html += "<div class=\"_bdy _load\" id=\"selecAgeoMultiple_" + _this.id +"\"></div>";

                    //html += "</div>";

                    //html += "</div>";

                    //html += "</div>";



                    //html += "</div>";



                    //////

                    //v2

                    html += "<div class=\"btn-group anch\" id=\"treeageo_" + _this.id + "\">";

                    html += "<button id=\"cmp_ageo_\" class=\"btn btn-gray dropdown-toggle combos_multi\" type=\"button\" data-toggle=\"dropdown\" aria-haspopup=\"true\" aria-expanded=\"false\">";

                    html += "<span>" + txtAgeo_ + "</span>";

                    html += "<span class=\"inegi-flecha-abajo spandrop dchaa\"></span>";

                    html += "</button>";

                    html += "<div aria-labelledby=\"cmp_ageo_\" class=\"dropdown-menu pull-left menudrop dmenu_multi\" onclick=\"exploradorDatos('" + contenedor + "').onclickAgeo(event);\">";

                    html += "<div class=\"_bdy _load\" id=\"selecAgeoMultiple_" + _this.id + "\"></div>";

                    html += "</div>";

                    html += "</div>";

                }

                //end combos 'area geográfica



                html += "<div class=\"btn-group derechaExpl menubuttons\" id=\"botonesExpl" + _this.id + "\">";

                html += "<button id=\"btn_metadatoinfo" + _this.id + "\" type=\"button\" onclick=\"javascript:exploradorDatos('" + contenedor + "').btnGo('btn_metadatoinfo" + _this.id + "','" + indicador + "',event);\" class=\"btn btn-default btn-md\" aria-label=\"Botón metadato\"  data-toggle=\"tooltip\" data-original-title=\"" + (expl_idioma === "es" ? "Metadato" : "Metadata") + "\">";

                html += "<span class=\"inegi-info\" aria-hidden=\"true\" style=\"font-size:18pt !important;\"></span></button>";

                html += "<button id=\"btn_grafica" + _this.id + "\" type=\"button\" onclick=\"javascript:exploradorDatos('" + contenedor + "').btnGo('btn_grafica" + _this.id + "','" + indicador + "',event);\" class=\"btn btn-default btn-md\" aria-label=\"Gráfica\"  data-toggle=\"tooltip\" data-original-title=\"" + (expl_idioma === "es" ? "Gráfica" : "Chart") + "\">";

                html += "<span class=\"inegi-grafica-linea\" aria-hidden=\"true\" style=\"font-size:18pt !important;\"></span></button>";

                html += "<button id=\"btn_tabla" + _this.id + "\" type=\"button\" onclick=\"javascript:exploradorDatos('" + contenedor + "').btnGo('btn_tabla" + _this.id + "','" + indicador + "',event);\" class=\"btn btn-default btn-md\" aria-label=\"Tabla\"  data-toggle=\"tooltip\" data-original-title=\"" + (expl_idioma === "es" ? "Tabla" : "Table") + "\">";

                html += "<span class=\"inegi-tabla\" aria-hidden=\"true\" style=\"font-size:18pt !important;\"></span></button>";

                html += "<button id=\"btn_comparativo" + _this.id + "\" " + visibleComparativo + " type=\"button\" onclick=\"javascript:exploradorDatos('" + contenedor + "').btnGo('btn_comparativo" + _this.id + "','" + indicador + "',event);\" class=\"btn btn-default btn-md\" aria-label=\"Comparativo\"  data-toggle=\"tooltip\" data-original-title=\"" + (expl_idioma === "es" ? "Comparativo" : "Comparative") + "\">";

                html += "<span class=\"inegi-top\" aria-hidden=\"true\" style=\"font-size:18pt !important;\"></span></button>";

                var displayCalc = "display:none;";

                if (expl_temaPadre !== undefined)

                    if (expl_temaPadre.substring(0, 4) === "1120") {

                        displayCalc = "";

                    }

                html += "<button id=\"btn_calc" + _this.id + "\" type=\"button\" onclick=\"javascript:exploradorDatos('" + contenedor + "').btnGo('btn_calc" + _this.id + "','" + indicador + "',event);\" class=\"btn btn-default btn-md\" style=\"" + displayCalc + "padding-left:10px !important; padding-right:10px; !important\" aria-label=\"Cálculos\"  data-toggle=\"tooltip\" data-original-title=\"" + (expl_idioma === "es" ? "Mapa" : "Map") + "\">";

                html += "<span class=\"glyphicon_site inegi-calcest-act\" aria-hidden=\"true\" style=\"font-size:19pt !important; line-height:0.9 !important;\"></span></button>";



                html += "<button id=\"btn_mapa" + _this.id + "\" type=\"button\" onclick=\"javascript:exploradorDatos('" + contenedor + "').btnGo('btn_mapa" + _this.id + "','" + indicador + "',event);\" class=\"btn btn-default btn-md\" style=\"padding-left:10px !important; padding-right:10px; !important\" aria-label=\"Mapa\"  data-toggle=\"tooltip\" data-original-title=\"" + (expl_idioma === "es" ? "Mapa" : "Map") + "\">";

                html += "<span class=\"glyphicon_site inegi-mapa\" aria-hidden=\"true\" style=\"font-size:19pt !important; line-height:0.9 !important;\"></span></button>";



                html += "<button id=\"btn_tablero" + _this.id + "\" type=\"button\" onclick=\"javascript:exploradorDatos('" + contenedor + "').btnTablero('btn_tablero" + _this.id + "','" + indicador + "',event);\" class=\"btn btn-default btn-md\" style=\"padding-left:10px !important; padding-right:10px; !important\" aria-label=\"Tablero\"  data-toggle=\"tooltip\" data-original-title=\"" + (expl_idioma === "es" ? "Tablero" : "Board") + "\">";

                html += "<span class=\"glyphicon_site inegi-tablero\" aria-hidden=\"true\" style=\"font-size:19pt !important; line-height:0.9 !important;\"></span></button>";





                html += "</div></div>";

                html += botonesExportaDatos + "<div id=\"nombreInd" + _this.id + "\" style='display:none;'></div>";

                html += "</div>";

                html += "</div>";



                html += "<div class=\"panel-bodyExpl siBorde\" >";

                html += "<div class=\"row topExpl\">";

                html += "<div class=\"col-xs-12\">";

                html += "<div id=\"divTablaExpl" + _this.id + "\" style=\"display:block;\"><div class=\"row\"><div></div><div class=\"col-xs-12\"><div id=\"divT" + _this.id + "\" style=\"height:auto; overflow-y:hidden; width:" + anchoTabla + " display: block;\"></div>";

                html += "</div><div class=\"col-xs-3\"></div></div></div>";

                html += "<div id=\"divGraficaExpl" + _this.id + "\" style=\"padding-left:10px; padding-right:10px;\"></div>";

                html += "<div id=\"divComparativoExpl" + _this.id + "\" style=\"padding-left:10px; padding-right:10px;\"><div id=\"divGrafComp" + _this.id + "\"></div></div>";

                html += "<div id=\"divTableroExpl" + _this.id + "\" style=\"padding-left:10px; padding-right:10px;display:none;\"><div id=\"divTableroComp" + _this.id + "\"></div></div>";



                //Para llamar al compoente de beta

                html += "<div id=\"divCalcExpl" + _this.id + "\"></div>";



                html += "<div id=\"divMapaExpl" + _this.id + "\" class=\"divdemapa\">";

                //html += "<div id=\"mapaTematico" + _this.id + "\" data-maptem=\"1\" class=\"mapTem\" style=\"width:100%\"></div> ";

                html += "<div id=\"componenteMapa" + _this.id + "\" data-maptem=\"1\" class=\"mapTem container\" style=\"width:100%; heigth:524px;\"></div> ";

                html += "</div>";



                html += "<div>";

                html += "<div  id=\"r_metadatoExpl" + _this.id + "\" style=\"display:none\"><div id=\"divMetadatoExpl" + _this.id + "\"></div></div>";

                html += "</div>";



                html += "<div id=\"divCalInpExpl" + _this.id + "\" ></div> ";



                html += "</div>";



                html += "</div></div>";



                html += "</div></div></div></div></div></div></div></div>";



                //IFRAME exporta

                html += "<iframe id=\"ifExportaMC\" style='display:none'></iframe>";

                html += "<div style='display:none' id=\"precision_" + _this.id + "\">" + precision + "</div>";

                html += "<div style='display:none' id=\"up_" + _this.id + "\"></div>";

                html += "<div style='display:none' id=\"exp_" + _this.id + "\"></div>";

                html += "<div style='display:none' id=\"agr_" + _this.id + "\">" + agr + "</div>";

                html += "<div style='display:none' id=\"titletablero_" + _this.id + "\"></div>";

                html += "<div style='display:none' id=\"help_" + _this.id + "\">" + indicador + "_" + tematica + "</div>";

                html += "<div style='display:none' id=\"haynacional_" + _this.id + "\">true</div>";

                html += "<div style='display:none' id=\"uno_" + _this.id + "\">null</div>"; //29012026





                if (document.getElementById(_this.id) !== null) {

                    document.getElementById(_this.id).innerHTML = html;

                    document.getElementById(_this.id).className = "";

                }



                setTimeout(function() {

                    function callbackMapa(mutationList) {

                        mutationList.forEach(function(mutation) {

                            if (mutation.type === "attributes") {

                                /*  if (mutation.target.id.startsWith('svg_mapa')) {*/

                                /*  if (mutation.target.id.startsWith('svg_')) {*/

                                if (mutation.target.id.startsWith('Capa_1')) {

                                    if (document.getElementById("btn_mapa" + _this.id).disabled !== "false") {

                                        $("#btn_mapa" + _this.id).attr("disabled", false);

                                    }

                                }

                            }

                        });



                    }

                    // instancia Observador

                    let observer = new MutationObserver(callbackMapa);

                    //var config = { attributes: true, childList: true, subtree: true };

                    var config = {
                        attributes: true,
                        childList: false,
                        subtree: true
                    };

                    // elemento objetivo

                    var divContenido = document.getElementById("componenteMapa" + _this.id);

                    //ejecuta



                    if (divContenido !== null) {

                        observer.observe(divContenido, config);

                    }

                }, 3000);







                var display = _this.validaComparativo();

                if (document.getElementById("btn_comparativo" + _this.id) !== null) {

                    document.getElementById("btn_comparativo" + _this.id).style.display = display;

                }

            },

            onclickAgeo: function(e) {

                e.stopPropagation();

            },

            validaComparativo: function() {

                var _this = this;

                //29012026

                var unDato = document.getElementById("uno_" + _this.id).innerText.trim();



                var ver = "block";



                if (expl_desglose === "4" || expl_desglose === "1" || expl_desglose === "9" || expl_desglose === "99" || expl_desglose === "26") {

                    ver = "none";

                }

                if (expl_pais === true && expl_desglose === "1") {

                    ver = "block";

                }

                //29012026

                if (unDato !== "null") {

                    if (unDato === "true") {

                        ver = "none";

                    }

                }



                return ver;

            },

            cargaInicial: function(vista, indicador) {

                var _this = this;

                _this.checaMapa(expl_ageo, expl_valor, expl_desglose);

                _this.traePeriodos(expl_valor, expl_ageo, indicador, vista);



                if (expl_selecAgeo !== true) {

                    if (expl_nombre !== "") {

                        document.getElementById("titulo_ind" + _this.id).innerText = expl_nombre;

                        document.getElementById("titulo_per" + _this.id).innerHTML = ", " + expl_uanio;

                        document.getElementById("titulo_per" + _this.id).innerText = ", " + expl_uanio;

                    }

                }





                if (expl_verMetadato) {

                    var element = document.getElementsByName("tabMCcollapse-Indicadores");

                    if (element !== null) {

                        document.location.href = "#tabMCcollapse-Indicadores";

                    } else {

                        document.location.href = "#divMapaExpl" + _this.id;

                    }

                }

            },



            construyeCombosAgeo: function(entidad, indicador) {



                var _this = this;

                var content = "";

                var filtrosAdicionales = "";

                if (_this.servicio.toUpperCase().indexOf("V1_3") !== -1) {

                    if (expl_selecAgeo) {

                        if (expl_desglose != "1" && expl_desglose != "9" && expl_desglose != "99" && expl_desglose != "26" || expl_tematica === "3") {

                            content = "selecAgeo_" + _this.id;

                            filtrosAdicionales = "1";

                            areaGeo_Component(_this.container).init(entidad, indicador, expl_desglose, filtrosAdicionales, expl_tematica, "combos", content, expl_ageo);

                        } else {

                            _this.cargaInicial(expl_vistaInicial, indicador);

                        }

                    }

                } else {

                    if (expl_desglose != "1") {

                        content = "selecAgeo_" + _this.id;

                        filtrosAdicionales = "1";

                        areaGeo_Component(_this.container).init(entidad, indicador, expl_desglose, filtrosAdicionales, expl_tematica, "combos", content, expl_ageo);

                    } else {

                        _this.cargaInicial(expl_vistaInicial, indicador);

                    }

                }

            },

            /// <summary>   Agrega ceros a claves de entidades. </summary>

            /// <param name="ageo"> Clave de area geografica. </param>

            /// <returns>   . </returns>

            rellenaAgeo: function(ageo) {

                var cobertura = ageo;

                if (ageo.length === 2) {

                    cobertura = ageo + "000";

                }

                return cobertura;

            },



            /// <summary>   Cambia el formato de area geografica al nuevo formato de 2 digitos por entidad mas 3 por municipio. </summary>

            /// <param name="ageo"> Clave de area geografica. </param>

            /// <returns>   . </returns>

            trataAg: function(ageo) {

                var cobertura = [];

                for (var ag = 0; ag < ageo.length; ag++) {

                    //Nacional

                    //if (ageo[ag].length == 4) {

                    //cobertura.push(parseInt(ageo[ag]) + "|0");

                    cobertura.push(ageo[ag] + "|0");

                    //}



                    //Entidad

                    //if (ageo[ag].length == 8) {

                    //cobertura.push(parseInt(ageo[ag]) + "|0");

                    //   cobertura.push(ageo[ag] + "|0");

                    //}

                    //Municipio

                    //if (ageo[ag].length == 12) {

                    //cobertura.push(parseInt(ageo[ag].substring(0, 2)) + "|" + parseInt(ageo[ag].substring(2, 5)));

                    //    cobertura.push(ageo[ag].substring(0, 2)) + "|" + parseInt(ageo[ag].substring(2, 5)));

                    //}

                    //Localidad

                    //if (ageo[ag].length == 9) {

                    //    cobertura.push(parseInt(ageo[ag].substring(0, 2)) + "|" + parseInt(ageo[ag].substring(2, 5)) + "-" + parseInt(ageo[ag].substring(5, 9)));

                    //}

                }

                return cobertura;

            },



            /// <summary>   Muestra u oculta el boton de ver mapa. </summary>

            /// <param name="areageo">  Clave de area geografica. </param>

            /// <param name="valor">    Valor del indicador. </param>

            /// <param name="desglose"> Desglose geografico. </param>

            /// <returns>   . </returns>

            checaMapa: function(areageo, valor, desglose) {

                var _this = this;

                var pinta = false;

                //validación para tm=3

                var esBIEE = JSON.parse(expl_bie) === true ? (expl_tematica === "3" ? false : JSON.parse(expl_bie)) : JSON.parse(expl_bie);

                var tempAgeo = _this.obtieneClaveAgeo("municipal");

                var hayNacional = document.getElementById("haynacional_" + _this.id).innerText.trim();

                //29012026

                var unDato = document.getElementById("uno_" + _this.id).innerText.trim();



                //24112025

                /*if (hayNacional === "true") {*/

                if (desglose === "4" || desglose === "9" || desglose === "99" || desglose === "26") {

                    pinta = false;

                } else {

                    if (tempAgeo.length === 9 || esBIEE === true) {

                        //Es localidad            

                        pinta = false;

                    } else {

                        if (valor !== "") {

                            if (tempAgeo === "00") {

                                //Es Nacional            

                                if (parseInt(desglose) > 1) {

                                    pinta = true;

                                } else {

                                    pinta = false;

                                }

                            } else {

                                if (parseInt(desglose) >= 2) {

                                    if (unDato !== "null") {

                                        if (unDato === "true") {

                                            pinta = false;

                                        } else {

                                            pinta = true;

                                        }

                                    } else {

                                        pinta = true;

                                    }



                                } else {

                                    pinta = false;

                                }

                            }

                        } else {

                            pinta = false;

                        }

                    }

                }

                /* }*/

                //else {

                //    pinta = false;

                //}



                expl_permiteMapa = pinta;

                if (pinta) {

                    document.getElementById("btn_mapa" + _this.id).style.display = "inline";

                } else {

                    document.getElementById("btn_mapa" + _this.id).style.display = "none";

                }

            },



            /// <summary>   Invoca componente del metadato y cambia la vista desplegada. </summary>

            /// <param name="indicador">    Clave de indicador. </param>

            /// <param name="ageo">         Clave de area geografica. </param>

            /// <returns>   . </returns>

            goMetadato: function(indicador, ageo) {

                if (document.getElementById("divMetadatoExpl" + _this.id).innerHTML === "") {









                    if (indicador.length > 0 && ageo.length > 0) {

                        muestraInfo = true;

                        //metadatoControlV3("#divMetadatoExpl"+_this.id).init(ageo.toString(), indicador, 0, expl_idioma, false, expl_bie);

                        metadatoControlV3("#divMetadatoExpl" + _this.id).init(ageo.toString(), indicador, 0, expl_idioma, false, expl_bie, expl_tematica);

                        setTimeout(function() {
                            document.getElementById("r_metadatoExpl" + _this.id).style.display = "block";
                        }, 2000);

                    } else {

                        muestraInfo = false;

                        document.getElementById("r_metadatoExpl" + _this.id).style.display = "none";

                    }

                }

            },



            /// <summary>   Consulta lista de periodos del indicador. </summary>

            /// <param name="valor">        Valor del indicador. </param>

            /// <param name="ageo">         Clave de area geografica. </param>

            /// <param name="indicador">    Clave de indicador. </param>

            /// <returns>   . </returns>

            traePeriodos: function(valor, ageo, indicador, vista) {

                var _this = this;

                //var dirGSA = _this.servicio.toUpperCase().indexOf("V1_2") !== -1 ? (this.servicio + "/API.svc/Periodo/" + ageo + "/null/null/null/null/null/" + indicador + "/null/null/null/" + expl_tematica + "/json/" + _this.tk + "?callback=?") : (this.servicio + "/API.svc/Periodo/" + ageo + "/null/null/null/null/null/" + indicador + "/null/null/null/json/" + _this.tk + "?callback=?");

                var tematica = (document.getElementById("help_" + _this.id).innerHTML.trim()).split("_")[1];

                var tempAgeo = _this.servicio.toUpperCase().indexOf("V1_3") !== -1 && tematica === "3" ? "null" : ageo;



                var dirGSA = _this.servicio.toUpperCase().indexOf("V1_2") !== -1 || _this.servicio.toUpperCase().indexOf("V1_3") !== -1 ? (_this.servicio + '/API.svc/PeriodoA/' + tempAgeo + '/null/null/es/0/0/' + indicador + '/null/null/null/' + tematica + '/json/' + _this.tk + '?callback=?') : (_this.servicio + '/API.svc/PeriodoA/' + ageo + '/null/null/es/0/0/' + indicador + '/null/null/null/json/' + _this.tk + '?callback=?');



                if (dirGSA.length > 250) {

                    var parametrosPeriodo = {

                        areaGeografica: _this.servicio.toUpperCase().indexOf("V1_2") !== -1 || _this.servicio.toUpperCase().indexOf("V1_3") !== -1 ? tempAgeo : ageo,

                        tema: "null",

                        indicadoresPrincipales: "null",

                        idioma: "es",

                        programa_ciclo: "0",

                        ambito_Sec: "0",

                        indicadoresSeleccionados: indicador,

                        letra: "null",

                        busqueda: "null",

                        frecuencia: "null",

                        tematica: tematica,

                        formato: "json",

                        token: _this.tk

                    };



                    var paramPer = JSON.stringify(parametrosPeriodo);

                    $.ajax({

                        method: "POST",

                        url: _this.servicio + '/API.svc/PeriodoA',

                        contentType: "application/json; charset=utf-8",

                        dataType: "json",

                        data: paramPer,

                        processData: true,

                        success: function(data) {

                            _this.callbackPeriodos(data, valor, vista, indicador);

                        },

                        error: function(jqXHR, textStatus, errorThrown) {

                            console.log(textStatus, errorThrown);

                        }

                    });

                } else {

                    $.getJSON(dirGSA, null, function(data) {

                        _this.callbackPeriodos(data, valor, vista, indicador);

                    });

                }

            },



            /// <summary>   Obtiene primer y ultimo periodo del indicador. </summary>

            /// <param name="data">     Datos de los periodos en JSON. </param>

            /// <param name="ultimo">   Ultimo valor del indicador. </param>

            /// <returns>   . </returns>

            callbackPeriodos: function(data, ultimo, vista, indicador) {

                var _this = this;

                var muestra = true;

                var numero = _this.remueve(ultimo);

                var excepcion = isNaN(numero.toString());

                if (data.ErrorCode === undefined) {

                    var ultimoP = data[data.length - 1];

                    document.getElementById("up_" + _this.id).innerText = ultimoP;



                    if (data.length === 1) {

                        if (excepcion || ultimo === "0" || ultimo === "0.0" || ultimo === "") {

                            muestra = false;

                        }

                    }

                    //var espacioEscala = 1;

                    //if (!expl_selecAgeo) {

                    _this.explora(muestra, vista, indicador);

                    //}

                } else {

                    var contenedor = _this.container;

                    muestra = false;

                    if (document.getElementById("divMetadatoExpl" + _this.id) !== null) {

                        $("#divMetadatoExpl" + _this.id)[0].innerHTML = "";

                    }

                    $(contenedor)[0].innerHTML = "Ocurrió un error inesperado, favor de intentar más tarde";

                    _this.registraEvento();

                }

                // _this.explora(muestra);

            },



            /// <summary>   Quita un valor de una cadena separada por coma. </summary>

            /// <param name="cadena">   Valores separados por coma. </param>

            /// <returns>   . </returns>

            remueve: function(cadena) {

                var _this = this;

                var resultado = _this.replaceAll(cadena, ",", "");

                var resultado2 = _this.replaceAll(resultado, " ", "");

                resultado2 = _this.replaceAll(resultado2, ".", "");

                return resultado2;

            },



            replaceAll: function(str, find, replace) {

                var _this = this;

                return str.replace(new RegExp(_this.escapeRegExp(find), 'g'), replace);

            },



            /// <summary>   Despliega la grafica o tabla. </summary>

            /// <param name="pintaGrafica"> Mostrar grafica. </param>

            /// <returns>   . </returns>

            explora: function(pintaGrafica, vista, indicador) {

                var _this = this;

                if (pintaGrafica === false) {

                    $("#btn_tabla" + _this.id).addClass("active");

                }

                //var queVista = (expl_inicia === false ? $("#botonesExpl" + _this.id + " button.active").attr("id") : vista) + _this.id;

                var queVista = vista + _this.id;

                switch (queVista) {

                    case "grafica" + _this.id:

                    {

                        _this.validaGrafica(pintaGrafica, indicador);

                    }

                    break;

                    case "tabla" + _this.id:

                    {

                        _this.btnGo("btn_tabla" + _this.id, indicador, event);

                        _this.registraEvento();

                    }
                    break;

                    case "metadato" + _this.id:

                    {

                        _this.btnGo("btn_metadatoinfo" + _this.id, indicador, event);

                        _this.registraEvento();

                    }
                    break;

                    case "comparativo" + _this.id:

                    {

                        _this.btnGo("btn_comparativo" + _this.id, indicador, event);

                        _this.registraEvento();

                    }
                    break;

                    case "mapa" + _this.id:

                    {

                        if (expl_permiteMapa) {

                            _this.btnGo("btn_mapa" + _this.id, indicador, event);

                            _this.registraEvento();

                        } else

                            _this.validaGrafica(pintaGrafica, indicador);

                    }
                    break;

                    default:

                    {

                        _this.validaGrafica(pintaGrafica, indicador);

                    }

                    break;

                }



            },

            validaGrafica: function(pintaGrafica, indicador) {

                var _this = this;

                if (pintaGrafica) {

                    _this.btnGo("btn_grafica" + _this.id, indicador, event);

                } else {

                    expl_itbl = true;

                    document.getElementById("btn_grafica" + _this.id).style.display = "none";

                    $("#btn_tabla" + _this.id).trigger("click");



                    document.getElementById("gralDivExpl_" + _this.id).className = "classDiv";

                    document.getElementById("divgral_" + indicador).style.display = "block";

                }

            },

            /// <summary>   Colapsar metadato. </summary>

            /// <param name="id">   Id del control. </param>

            /// <returns>   . </returns>

            collapseMetadato: function(id) {

                var _this = this;

                var contenedor = _this.container;

                var txtMas = (expl_idioma === "es") ? 'Ver más información' : 'Show more information';

                var txtMenos = (expl_idioma === "es") ? 'Ver menos información' : 'Show less information';



                $('.clp_metadato').slideUp();

                $('.expandirMD').find('span').removeClass('glyphicon-triangle-top');

                $('.expandirMD').find('span').addClass('glyphicon-triangle-bottom');

                $('.expandirMD').find('p').html('<span class="glyphicon glyphicon-triangle-bottom" aria-hidden="true" style="margin-right: 5px;"></span>' + txtMas);

                if (!$('.clp_metadato').is(":visible")) {

                    $('.clp_metadato').slideDown();

                    $('.expandirMD').find('span').removeClass('glyphicon-triangle-bottom');

                    $('.expandirMD').find('span').addClass('glyphicon-triangle-top');

                    $('.expandirMD').find('p').html('<span class="glyphicon glyphicon-triangle-top" aria-hidden="true" style="margin-right: 5px;"></span>' + txtMenos);

                    //exploradorDatos(contenedor).openMetadato('');

                }



            },



            /// <summary>   Mostrar metadato. </summary>

            /// <param name="id">   Id del componente. </param>

            /// <returns>   . </returns>

            openMetadato: function(id) {

                //var _this = this;

                //var contenedor = _this.container;

            },



            /// <summary>   Cambia la vista principal entre grafica, tabla y metadato </summary>

            /// <param name="id">   Tipo de vista mostrada. </param>

            /// <returns>   . </returns>

            //btnGo: function (id, indicador, event) {

            //    var _this = this;

            //    $("#btn_mapa" + _this.id).attr("disabled", false);

            //    if (id === "btn_grafica" + _this.id) {

            //        $("#selecAgeoMultiple_" + _this.id).hide();

            //        $("#selecAgeo_" + _this.id).hide();

            //    }

            //    else {

            //        $("#selecAgeo_" + _this.id).show();

            //        $("#selecAgeoMultiple_" + _this.id).hide();

            //    }



            //    //cuando está el combo de multiselección geográfica en la gráfica.

            //    if (id.indexOf("btn_grafica") !== -1 && expl_selecAgeo) {

            //        var content = "selecAgeoMultiple_" + _this.id;

            //        _this.centraTabla(false);

            //        expl_vistaInicial = "grafica";

            //        document.getElementById("divTablaExpl" + _this.id) !== null ? document.getElementById("divTablaExpl" + _this.id).style.display = "none" : "";

            //        document.getElementById("divGraficaExpl" + _this.id).style.display = "inline";

            //        document.getElementById("divComparativoExpl" + _this.id).style.display = "none";

            //        document.getElementById("divMapaExpl" + _this.id).style.display = "none";

            //        document.getElementById("r_metadatoExpl" + _this.id).style.display = "none";

            //        document.getElementById("botonesExpl" + _this.id).style.display = "inline";

            //        document.getElementById("divExportarExpl" + _this.id).style.display = "none";

            //        document.getElementById("divCalcExpl" + _this.id).style.display = "none";



            //        document.getElementById("btn_tabla" + _this.id).className = "btn btn-default btn-md";

            //        document.getElementById("btn_grafica" + _this.id).className = "btn btn-default btn-md menubuttons active";

            //        document.getElementById("btn_mapa" + _this.id).className = "btn btn-default btn-md";

            //        document.getElementById("btn_comparativo" + _this.id).className = "btn btn-default btn-md";

            //        document.getElementById("btn_metadatoinfo" + _this.id).className = "btn btn-default btn-md";



            //        $("#selecAgeoMultiple_" + _this.id).show();



            //        var seleccion = cmbMultiCheck("#" + content).traeIDseleccion(expl_desglose, expl_indicador);

            //        if (seleccion !== expl_ageo) {

            //            cmbMultiCheck("#" + content).checaCombo(expl_ageo, expl_desglose);

            //        }

            //        else {

            //            _this.goGraficaMultiple(indicador);

            //        }





            //        document.getElementById("gralDivExpl_" + _this.id).className = "classDiv";

            //        document.getElementById("divgral_" + indicador).style.display = "block";

            //    }

            //    else {

            //        //cuando esta el combo select

            //        if (document.getElementById("selecAgeo_" + _this.id).innerHTML === '') {

            //            //cuando aún no se pinta el combo select.

            //            switch (id) {

            //                case "btn_metadatoinfo" + _this.id:

            //                    expl_vistaInicial = "metadato";

            //                    break;

            //                case "btn_tabla" + _this.id:

            //                    expl_vistaInicial = "tabla";

            //                    break;

            //                case "btn_grafica" + _this.id:

            //                    expl_vistaInicial = "grafica";

            //                    break;

            //                case "btn_comparativo" + _this.id:

            //                    expl_vistaInicial = "comparativo";

            //                    break;

            //                case "btn_mapa" + _this.id:

            //                    expl_vistaInicial = "mapa";

            //                    break;

            //            }



            //            _this.construyeCombosAgeo(expl_ageo, indicador);

            //        }

            //        else {

            //            //checar si ya cambio el valor del área geográfica

            //            var ageo_select = document.getElementById("combo_enti_" + _this.id).value;

            //            var trata = expl_ageo.length > 8 ? expl_ageo.substring(0, 8) : expl_ageo;

            //            if (ageo_select !== trata) {

            //                //cuando aún no se pinta el combo select.

            //                switch (id) {

            //                    case "btn_metadatoinfo" + _this.id:

            //                        expl_vistaInicial = "metadato";

            //                        break;

            //                    case "btn_tabla" + _this.id:

            //                        expl_vistaInicial = "tabla";

            //                        break;

            //                    case "btn_grafica" + _this.id:

            //                        expl_vistaInicial = "grafica";

            //                        break;

            //                    case "btn_comparativo" + _this.id:

            //                        expl_vistaInicial = "comparativo";

            //                        break;

            //                    case "btn_mapa" + _this.id:

            //                        expl_vistaInicial = "mapa";

            //                        break;

            //                }



            //                _this.construyeCombosAgeo(expl_ageo, indicador);



            //            }

            //            else {

            //                switch (id) {

            //                    case "btn_metadatoinfo" + _this.id:

            //                        expl_vistaInicial = "metadato";

            //                        _this.centraTabla(false);



            //                        if (expl_selecAgeo) {

            //                            $("#selecAgeo_" + _this.id).show();

            //                        }



            //                        document.getElementById("divTablaExpl" + _this.id).style.display = "none";

            //                        document.getElementById("divGraficaExpl" + _this.id).style.display = "none";

            //                        document.getElementById("divComparativoExpl" + _this.id).style.display = "none";

            //                        document.getElementById("divMapaExpl" + _this.id).style.display = "none";

            //                        document.getElementById("r_metadatoExpl" + _this.id).style.display = "inline";

            //                        document.getElementById("botonesExpl" + _this.id).style.display = "inline";

            //                        document.getElementById("divExportarExpl" + _this.id).style.display = "none";

            //                        document.getElementById("divCalcExpl" + _this.id).style.display = "none";

            //                        //metadatoControlV3("#divMetadatoExpl" + _this.id).init(expl_ageo.toString(), indicador, 0, expl_idioma, false, expl_bie);

            //                        metadatoControlV3("#divMetadatoExpl" + _this.id).init(expl_ageo.toString(), indicador, 0, expl_idioma, false, expl_bie, expl_tematica);



            //                        document.getElementById("btn_tabla" + _this.id).className = "btn btn-default btn-md menubuttons";

            //                        document.getElementById("btn_grafica" + _this.id).className = "btn btn-default btn-md ";

            //                        document.getElementById("btn_mapa" + _this.id).className = "btn btn-default btn-md";

            //                        document.getElementById("btn_comparativo" + _this.id).className = "btn btn-default btn-md";

            //                        document.getElementById("btn_metadatoinfo" + _this.id).className = "btn btn-default btn-md menubuttons active";

            //                        // _this.goTabla();

            //                        break;

            //                    case "btn_tabla" + _this.id:

            //                        _this.centraTabla(true);

            //                        expl_vistaInicial = "tabla";

            //                        document.getElementById("divTablaExpl" + _this.id).style.display = "inline";

            //                        document.getElementById("divGraficaExpl" + _this.id).style.display = "none";

            //                        document.getElementById("divComparativoExpl" + _this.id).style.display = "none";

            //                        document.getElementById("divMapaExpl" + _this.id).style.display = "none";

            //                        document.getElementById("botonesExpl" + _this.id).style.display = "inline";

            //                        //07-04-2020

            //                        document.getElementById("divExportarExpl" + _this.id).style.display = "block";

            //                        document.getElementById("r_metadatoExpl" + _this.id).style.display = "none";

            //                        document.getElementById("divCalcExpl" + _this.id).style.display = "none";

            //                        // metadato de exportacion

            //                        //metadatoControlV3("#divMetadatoExpl" + _this.id).init(expl_ageo.toString(), indicador, 0, expl_idioma, false, expl_bie);

            //                        metadatoControlV3("#divMetadatoExpl" + _this.id).init(expl_ageo.toString(), indicador, 0, expl_idioma, false, expl_bie, expl_tematica);



            //                        document.getElementById("btn_tabla" + _this.id).className = "btn btn-default btn-md menubuttons active";

            //                        document.getElementById("btn_grafica" + _this.id).className = "btn btn-default btn-md";

            //                        document.getElementById("btn_mapa" + _this.id).className = "btn btn-default btn-md";

            //                        document.getElementById("btn_comparativo" + _this.id).className = "btn btn-default btn-md";

            //                        document.getElementById("btn_metadatoinfo" + _this.id).className = "btn btn-default btn-md";

            //                        _this.goTabla(indicador);

            //                        break;

            //                    case "btn_grafica" + _this.id:

            //                        _this.centraTabla(false);

            //                        expl_vistaInicial = "grafica";

            //                        document.getElementById("divTablaExpl" + _this.id) !== null ? document.getElementById("divTablaExpl" + _this.id).style.display = "none" : "";

            //                        document.getElementById("divGraficaExpl" + _this.id).style.display = "inline";

            //                        document.getElementById("divComparativoExpl" + _this.id).style.display = "none";

            //                        document.getElementById("divMapaExpl" + _this.id).style.display = "none";

            //                        document.getElementById("r_metadatoExpl" + _this.id).style.display = "none";

            //                        document.getElementById("botonesExpl" + _this.id).style.display = "inline";

            //                        document.getElementById("divExportarExpl" + _this.id).style.display = "none";

            //                        document.getElementById("divCalcExpl" + _this.id).style.display = "none";



            //                        document.getElementById("btn_tabla" + _this.id).className = "btn btn-default btn-md";

            //                        document.getElementById("btn_grafica" + _this.id).className = "btn btn-default btn-md menubuttons active";

            //                        document.getElementById("btn_mapa" + _this.id).className = "btn btn-default btn-md";

            //                        document.getElementById("btn_comparativo" + _this.id).className = "btn btn-default btn-md";

            //                        document.getElementById("btn_metadatoinfo" + _this.id).className = "btn btn-default btn-md";



            //                        if (expl_selecAgeo) {

            //                            $("#selecAgeoMultiple_" + _this.id).show();

            //                            _this.goGraficaMultiple(indicador);

            //                        }

            //                        else {

            //                            _this.goGrafica(indicador);

            //                        }



            //                        break;

            //                    case "btn_comparativo" + _this.id:

            //                        _this.centraTabla(false);

            //                        expl_vistaInicial = "comparativo";

            //                        document.getElementById("divTablaExpl" + _this.id).style.display = "none";

            //                        document.getElementById("divGraficaExpl" + _this.id).style.display = "none";

            //                        document.getElementById("divComparativoExpl" + _this.id).style.display = "inline";

            //                        document.getElementById("divMapaExpl" + _this.id).style.display = "none";

            //                        document.getElementById("r_metadatoExpl" + _this.id).style.display = "none";

            //                        document.getElementById("botonesExpl" + _this.id).style.display = "inline";

            //                        document.getElementById("divExportarExpl" + _this.id).style.display = "none";

            //                        document.getElementById("divCalcExpl" + _this.id).style.display = "none";



            //                        document.getElementById("btn_tabla" + _this.id).className = "btn btn-default btn-md";

            //                        document.getElementById("btn_grafica" + _this.id).className = "btn btn-default btn-md menubuttons";

            //                        document.getElementById("btn_mapa" + _this.id).className = "btn btn-default btn-md";

            //                        document.getElementById("btn_comparativo" + _this.id).className = "btn btn-default btn-md menubuttons active";

            //                        document.getElementById("btn_metadatoinfo" + _this.id).className = "btn btn-default btn-md";



            //                        if (expl_esMunicipal) {

            //                            _this.pintaGraficaComparativoMunicipal(indicador);

            //                        } else {

            //                            _this.pintaGraficaComparativo(indicador);

            //                        }



            //                        break;

            //                    case "btn_mapa" + _this.id:

            //                        _this.centraTabla(false);

            //                        expl_vistaInicial = "mapa";

            //                        document.getElementById("r_metadatoExpl" + _this.id).style.display = "none";

            //                        document.getElementById("divTablaExpl" + _this.id).style.display = "none";

            //                        document.getElementById("divComparativoExpl" + _this.id).style.display = "none";

            //                        document.getElementById("divGraficaExpl" + _this.id).style.display = "none";

            //                        document.getElementById("divMapaExpl" + _this.id).style.display = "inline";

            //                        document.getElementById("botonesExpl" + _this.id).style.display = "inline";

            //                        document.getElementById("divExportarExpl" + _this.id).style.display = "none";

            //                        document.getElementById("divCalcExpl" + _this.id).style.display = "none";



            //                        document.getElementById("btn_comparativo" + _this.id).className = "btn btn-default btn-md";

            //                        document.getElementById("btn_tabla" + _this.id).className = "btn btn-default btn-md";

            //                        document.getElementById("btn_grafica" + _this.id).className = "btn btn-default btn-md";

            //                        document.getElementById("btn_mapa" + _this.id).className = "btn btn-default btn-md menubuttons active";

            //                        document.getElementById("btn_metadatoinfo" + _this.id).className = "btn btn-default btn-md";

            //                        _this.goMapa(indicador, event);

            //                        break;

            //                    case "btn_calc" + _this.id:

            //                        _this.centraTabla(false);

            //                        document.getElementById("r_metadatoExpl" + _this.id).style.display = "none";

            //                        document.getElementById("divTablaExpl" + _this.id).style.display = "none";

            //                        document.getElementById("divComparativoExpl" + _this.id).style.display = "none";

            //                        document.getElementById("divGraficaExpl" + _this.id).style.display = "none";

            //                        document.getElementById("divMapaExpl" + _this.id).style.display = "none";

            //                        document.getElementById("botonesExpl" + _this.id).style.display = "inline";

            //                        document.getElementById("divExportarExpl" + _this.id).style.display = "none";

            //                        document.getElementById("divCalcExpl" + _this.id).style.display = "inline";



            //                        document.getElementById("btn_tabla" + _this.id).className = "btn btn-default btn-md";

            //                        document.getElementById("btn_grafica" + _this.id).className = "btn btn-default btn-md";

            //                        document.getElementById("btn_mapa" + _this.id).className = "btn btn-default btn-md menubuttons";

            //                        BIINEGICalculadoraINP("#divCalcExp" + _this.id).init(indicador, 'ccc', 'ccc', '', '', '', '', 'Mensual', expl_temaPadre);

            //                        break;





            //                }



            //                document.getElementById("gralDivExpl_" + _this.id).className = "classDiv";

            //                document.getElementById("divgral_" + indicador).style.display = "block";

            //            }

            //        }

            //    }



            //},

            traeCheck: function(ageos) {

                var areaGeo = ageos.split(",");

                var ultimo = areaGeo[areaGeo.length - 1];

                /*    return ultimo.length > 8 ? ultimo.substring(0, 8) : ultimo;*/

                return ultimo;

            },

            checaGrafica: function(id, indicador, event) {

                var _this = this;

                var content = "selecAgeoMultiple_" + _this.id;

                var hayPrecision = JSON.parse(document.getElementById("precision_" + _this.id).innerHTML.trim());

                var seleccion = "";

                if (document.getElementById(content) !== undefined && document.getElementById(content) !== null) {

                    //seleccion = expl_desglose === "2" ? _this.traeCheck(expl_ageomult) : cmbMultiCheck("#" + content).traeIDseleccion(expl_desglose, expl_indicador);

                    seleccion = _this.traeCheck(expl_ageomult);

                }



                /*seleccion = cmbMultiCheck("#" + content).traeIDseleccion(expl_desglose, expl_indicador);*/



                //Cuando tiene un desglose diferente de 1, 2 o 3, o cuando no se llamo el componente multiselección

                seleccion = seleccion === undefined || seleccion === "" ? (expl_pais === true ? _this.traeCheck(expl_ageomult) : expl_ageo) : seleccion;

                expl_vistaInicial = "grafica";



                _this.centraTabla(false);



                document.getElementById("btn_tabla" + _this.id).className = "btn btn-default btn-md";

                document.getElementById("btn_grafica" + _this.id).className = "btn btn-default btn-md menubuttons active";

                document.getElementById("btn_mapa" + _this.id).className = "btn btn-default btn-md";

                document.getElementById("btn_comparativo" + _this.id).className = "btn btn-default btn-md";

                document.getElementById("btn_metadatoinfo" + _this.id).className = "btn btn-default btn-md";



                document.getElementById("divTablaExpl" + _this.id) !== null ? document.getElementById("divTablaExpl" + _this.id).style.display = "none" : "";

                document.getElementById("divComparativoExpl" + _this.id).style.display = "none";

                document.getElementById("divMapaExpl" + _this.id).style.display = "none";

                document.getElementById("r_metadatoExpl" + _this.id).style.display = "none";

                document.getElementById("divExportarExpl" + _this.id).style.display = "none";

                document.getElementById("divCalcExpl" + _this.id).style.display = "none";

                //document.getElementById("divGraficaExpl" + _this.id).style.display = "inline";

                //document.getElementById("botonesExpl" + _this.id).style.display = "inline";









                if (seleccion !== expl_ageo) {

                    if (expl_selecAgeo) {

                        if (expl_desglose === "2") {

                            expl_ageomult = expl_ageo;

                        }



                        //12/072024

                        if (expl_desglose !== "4") {

                            //cmbMultiCheck("#" + content).checaCombo(expl_ageo, expl_desglose, content, expl_indicador);



                            //14082024

                            alterno_ = _this.id;

                            params = {

                                "lang": expl_idioma,

                                "ageo": expl_ageo,

                                "principales": "1",

                                "tematica": expl_tematica,

                                "localidades": false,

                                "indicador": expl_indicador,

                                "desglose": parseInt(expl_desglose),

                                "dobleUso": true,

                                "container": "#" + content

                            };



                            SitioINEGI_TreeAgeoCheck("#" + content).init(params);



                        } else {

                            _this.goGrafica(indicador);

                            document.getElementById("gralDivExpl_" + _this.id).className = "classDiv";

                            document.getElementById("divgral_" + indicador).style.display = "block";



                            document.getElementById("divGraficaExpl" + _this.id).style.display = "inline";

                            document.getElementById("botonesExpl" + _this.id).style.display = "inline";

                        }

                    } else {

                        _this.goGrafica(indicador);

                        document.getElementById("gralDivExpl_" + _this.id).className = "classDiv";

                        document.getElementById("divgral_" + indicador).style.display = "block";

                    }

                    //var params = {

                    //    tematica: expl_tematica,

                    //    lang: expl_idioma,

                    //    ageo: expl_ageo,

                    //    ind: indicador,

                    //    alterno: _this.id,

                    //    desglose: expl_desglose

                    //};

                    //cmbMultiCheck("#" + content).init(params);

                } else {

                    document.getElementById("divGraficaExpl" + _this.id).style.display = "inline";

                    document.getElementById("botonesExpl" + _this.id).style.display = "inline";



                    //_this.centraTabla(false);

                    //document.getElementById("divTablaExpl" + _this.id) !== null ? document.getElementById("divTablaExpl" + _this.id).style.display = "none" : "";

                    //document.getElementById("divGraficaExpl" + _this.id).style.display = "inline";

                    //document.getElementById("divComparativoExpl" + _this.id).style.display = "none";

                    //document.getElementById("divMapaExpl" + _this.id).style.display = "none";

                    //document.getElementById("r_metadatoExpl" + _this.id).style.display = "none";

                    //document.getElementById("botonesExpl" + _this.id).style.display = "inline";

                    //document.getElementById("divExportarExpl" + _this.id).style.display = "none";

                    //document.getElementById("divCalcExpl" + _this.id).style.display = "none";



                    //document.getElementById("btn_tabla" + _this.id).className = "btn btn-default btn-md";

                    //document.getElementById("btn_grafica" + _this.id).className = "btn btn-default btn-md menubuttons active";

                    //document.getElementById("btn_mapa" + _this.id).className = "btn btn-default btn-md";

                    //document.getElementById("btn_comparativo" + _this.id).className = "btn btn-default btn-md";

                    //document.getElementById("btn_metadatoinfo" + _this.id).className = "btn btn-default btn-md";



                    if (expl_selecAgeo) {

                        if (hayPrecision) {

                            _this.goGrafica(indicador);

                        } else {

                            if (expl_desglose !== "4") {

                                $("#treeageo_" + _this.id).show();

                                _this.goGraficaMultiple(indicador);

                            } else {

                                _this.goGrafica(indicador);

                            }

                        }

                    } else {

                        _this.goGrafica(indicador);

                    }



                    document.getElementById("gralDivExpl_" + _this.id).className = "classDiv";

                    document.getElementById("divgral_" + indicador).style.display = "block";

                }





            },

            generaEstructuraTablero: function(id, indicador) {

                var _this = this;

                var id4 = false;

                var id5 = false;

                var id6 = false;

                //Genera estructuras:

                var contenedor = document.createElement("div");

                contenedor.id = "contenedor-tablero_" + _this.id;

                contenedor.className = "container-fluid";



                var row1 = document.createElement("div");

                row1.className = "row";



                var columna1 = document.createElement("div");

                columna1.className = "col-xs-12";



                var title = document.createElement("label");

                title.style.textAlign = "left";

                title.style.display = "none";

                title.id = "tituloTablero-" + _this.id;

                columna1.appendChild(title);



                var button = document.createElement("button");

                button.type = "button";

                button.className = "close";

                button.style.opacity = "initial";

                button.style.float = "right";

                button.id = "btn_zoom-" + _this.id;

                button.setAttribute("data-toggle", "tooltip");

                button.setAttribute("data-original-title", expl_idioma === "es" ? "Expandir" : "Expand");

                //button.setAttribute("onclick", "javascript:exploradorDatos('" + _this.container + "').tableroCierra()");

                button.setAttribute("onclick", "javascript:exploradorDatos('" + _this.container + "').tableroDisplay()");



                var spancol1 = document.createElement("span");

                spancol1.className = "inegi-extender";

                spancol1.id = "spancol1-" + _this.id;

                button.appendChild(spancol1);

                columna1.appendChild(button);





                row1.appendChild(columna1);

                contenedor.appendChild(row1);



                var row2 = document.createElement("div");

                row2.className = "row";

                contenedor.appendChild(row2);



                //Tabla

                var col2 = document.createElement("div");

                col2.className = "col-md-6 col-xs-12 espcolumna";

                col2.id = "colTabla-" + _this.id;

                //col2.style.height = "710px";



                var caja2 = document.createElement("div");

                caja2.className = "card info-card sales-card";

                caja2.id = "tabl_tabla_" + id;



                var herr2 = document.createElement("div");

                herr2.className = "filter";



                var bdy2 = document.createElement("div");

                bdy2.className = "card-body";

                //bdy2.style.height = "710px";

                bdy2.style.maxHeight = "max-content";



                var h52 = document.createElement("label");

                h52.className = "texto";

                h52.style.fontWeight = "bold";

                h52.innerText = expl_idioma === "es" ? "Tabla" : "Table";

                bdy2.appendChild(h52);



                var content2 = document.createElement("div");

                content2.className = "classCarga";

                content2.id = "tabl_tbl-bdy-" + _this.id;

                bdy2.appendChild(content2);



                caja2.appendChild(herr2);

                caja2.appendChild(bdy2);

                col2.appendChild(caja2);

                row2.appendChild(col2);



                //Mapa

                if (expl_permiteMapa) {

                    id5 = true;



                    var col5 = document.createElement("div");

                    col5.className = "col-xs-12 espcolumna";

                    col5.id = "colMapa-" + _this.id;

                    col5.style.height = "995px";

                    col5.style.padding = "0px";



                    var caja5 = document.createElement("div");

                    caja5.className = "card info-card sales-card";

                    caja5.id = "tabl_mapa_" + id;



                    var herr5 = document.createElement("div");

                    herr5.className = "filter";



                    var bdy5 = document.createElement("div");

                    bdy5.className = "card-body";

                    bdy5.style.height = "995px";

                    bdy5.style.maxHeight = "max-content";



                    /* bdy5.style.overflowY = "auto";*/

                    bdy5.style.overflowY = "auto";

                    bdy5.style.padding = "0px";







                    var h55 = document.createElement("label");

                    h55.className = "texto";

                    h55.style.fontWeight = "bold";

                    h55.innerText = expl_idioma === "es" ? "Mapa" : "Map";

                    bdy5.appendChild(h55);



                    var content5 = document.createElement("div");

                    content5.className = "classCarga";

                    content5.id = "tabl_mapa-bdy-" + _this.id;

                    content5.style.margin = "15px";

                    bdy5.appendChild(content5);



                    caja5.appendChild(herr5);

                    caja5.appendChild(bdy5);

                    col5.appendChild(caja5);

                    row2.appendChild(col5);

                }



                ////Metadato

                //var col1 = document.createElement("div");

                //col1.className = "col-md-6 col-xs-12 espcolumna";



                //var caja1 = document.createElement("div");

                //caja1.className = "card info-card sales-card";

                //caja1.id = "tabl_metadato_" + id;



                //var herr1 = document.createElement("div");

                //herr1.className = "filter";



                //var bdy1 = document.createElement("div");

                //bdy1.className = "card-body";

                //bdy1.style.height = "100%";

                //bdy1.style.maxHeight = "max-content";



                //var h51 = document.createElement("label");

                //h51.className = "texto";

                //h51.innerText = expl_idioma==="es" ? "Metadato": "Metadata";

                //bdy1.appendChild(h51);



                //var content1 = document.createElement("div");

                ////content1.className = "d-flex";

                //content1.id = "tabl_met-bdy";

                //bdy1.appendChild(content1);



                //caja1.appendChild(herr1);

                //caja1.appendChild(bdy1);

                //col1.appendChild(caja1);

                //row2.appendChild(col1);



                //Gráfica

                var col3 = document.createElement("div");

                col3.className = "col-md-6 col-xs-12 espcolumna";

                col3.id = "colGrafica-" + _this.id;



                var caja3 = document.createElement("div");

                caja3.className = "card info-card sales-card";

                caja3.id = "tabl_grafica_" + id;



                var herr3 = document.createElement("div");

                herr3.className = "filter";



                var bdy3 = document.createElement("div");

                bdy3.className = "card-body";



                var h53 = document.createElement("label");

                h53.className = "texto";

                h53.style.fontWeight = "bold";

                h53.innerText = expl_idioma === "es" ? "Gráfica" : "Chart";

                bdy3.appendChild(h53);



                var content3 = document.createElement("div");

                content3.className = "classCarga";

                content3.id = "tabl_gra-bdy-" + _this.id;

                bdy3.appendChild(content3);



                caja3.appendChild(herr3);

                caja3.appendChild(bdy3);

                col3.appendChild(caja3);

                row2.appendChild(col3);



                //Comparativo

                var display = _this.validaComparativo();

                if (display !== "none") {

                    id4 = true;

                    var col4 = document.createElement("div");

                    col4.className = "col-md-6 col-xs-12 espcolumna";



                    var caja4 = document.createElement("div");

                    caja4.className = "card info-card sales-card";

                    caja4.id = "tabl_compara_" + id;



                    var herr4 = document.createElement("div");

                    herr4.className = "filter";



                    var bdy4 = document.createElement("div");

                    bdy4.className = "card-body";



                    var h54 = document.createElement("label");

                    h54.className = "texto";

                    h54.style.fontWeight = "bold";

                    h54.innerText = expl_idioma === "es" ? "Comparativo" : "Comparative";

                    bdy4.appendChild(h54);



                    var content4 = document.createElement("div");

                    content4.className = "classCarga";

                    content4.id = "tabl_comp-bdy-" + _this.id;

                    bdy4.appendChild(content4);



                    caja4.appendChild(herr4);

                    caja4.appendChild(bdy4);

                    col4.appendChild(caja4);

                    row2.appendChild(col4);

                }



                //Calculadora

                //if (expl_temaPadre !== undefined)

                //    if (expl_temaPadre.substring(0, 4) === "1120") {

                //        id6 = true;



                //        var col6 = document.createElement("div");

                //        col6.className = "col-lg-6 col-md-6 col-xs-12";



                //        var caja6 = document.createElement("div");

                //        caja6.className = "card info-card sales-card";

                //        caja6.id = "tabl_calculadora_" + id;



                //        var herr6 = document.createElement("div");

                //        herr6.className = "filter";



                //        var bdy6 = document.createElement("div");

                //        bdy6.className = "card-body";



                //        var h56 = document.createElement("label");

                //        h56.className = "texto";

                //        h56.innerText = expl_idioma === "es" ? "Calculadora": "Calculator";

                //        bdy6.appendChild(h56);



                //        var content6 = document.createElement("div");

                //        //content6.className = "d-flex";

                //        content6.id = "tabl_calc-bdy";

                //        bdy6.appendChild(content6);



                //        caja6.appendChild(herr6);

                //        caja6.appendChild(bdy6);

                //        col6.appendChild(caja6);

                //        row2.appendChild(col6);



                //    }



                document.getElementById("divTableroComp" + _this.id).appendChild(contenedor);

                setTimeout(function() {

                    //LLamaComponentes:

                    _this.llamaComponentes(id, indicador, id4, id5, id6);

                }, 1500);

            },

            btnTablero: function(id, indicador, event) {

                var _this = this;

                /*  _this.tableroGo();*/

                if (document.getElementById("divTableroComp" + _this.id).innerHTML !== "") {

                    $("#divTableroComp" + _this.id).contents().remove();

                }

                $("#treeageo_" + _this.id).hide();

                $("#selecAgeo_" + _this.id).hide();



                _this.btnsTablero();

                _this.generaEstructuraTablero(id, indicador);

            },

            llamaComponentes: function(id, indicador, id4, id5, id6) {

                var _this = this;

                var title = document.getElementById("titletablero_" + _this.id).innerText;

                var hayPrecision = JSON.parse(document.getElementById("precision_" + _this.id).innerHTML.trim());



                expl_ageo = expl_ageo === "0" ? "00" : expl_ageo;

                expl_ageomult = this.trataCvesMulti(expl_ageomult);



                //Metadato

                //metadatoControlV3("#tabl_met-bdy").init(expl_ageo.toString(), indicador, 0, expl_idioma, false, expl_bie, expl_tematica);



                //Tabla

                var cobertura = expl_ageo.toString();

                var tabla = new CuadroComponente();

                var datos =

                    {

                        ind: indicador.toString(),

                        ag: cobertura.toString() === "0" ? "00" : cobertura.toString(),

                        tc: "8",

                        mf: "false",

                        mn: "false",

                        mu: "true",

                        ec: "2",

                        ord: "pd",

                        mse: "true",

                        lang: expl_idioma,

                        mce: "true",

                        tematica: expl_tematica,

                        callback: function() {

                            $("#tabl_tbl-bdy-" + _this.id).removeClass("classCarga");

                            setTimeout(function() {

                                //Resize contenedores

                                var altoTabla = $("#colTabla-" + _this.id).height();

                                if (altoTabla < 710) {

                                    //$("#colMapa-" + _this.id).height(950);

                                    $("#colMapa-" + _this.id).height(995);

                                } else {

                                    /*   $("#colMapa-" + _this.id).height(altoTabla);*/

                                }



                                //Mapa

                                if (id5) {

                                    $("#colMapa-" + _this.id).height("auto");

                                    var url = _this.servicio + '/API.svc/MetadatoIndicador/' + expl_idioma + '/' + indicador.toString() + '/0/null/null/null/' + expl_tematica + '/json/' + _this.tk + '?callback=?';

                                    $.getJSON(url, null, function(data) {

                                        if (title === "") {

                                            title = data.NOMBRE_INDICADOR + (data.NOMBRE_UNIDAD !== "" && data.NOMBRE_UNIDAD !== null ? " (" + data.NOMBRE_UNIDAD + ")" : "");

                                        }

                                        var listaTodasLasCifras = data.CIFRAS_ESTATUS;

                                        var ultPeriodo = listaTodasLasCifras.length > 0 ? listaTodasLasCifras[listaTodasLasCifras.length - 1].periodos : document.getElementById("up_" + _this.id).innerText;



                                        var parametrosD3 = {};

                                        var fuenteAdicional = [{
                                            "nombreF": "Fuente adicional",
                                            url: "https://www.inegi.org.mx"
                                        }];

                                        parametrosD3.id = 'tabl_mapa-bdy-' + _this.id;

                                        parametrosD3.indica = indicador;



                                        if (expl_desglose === "3") {

                                            parametrosD3.ageo = expl_ageo === "00" || expl_ageo === "0" ? "00" : _this.obtieneClaveAgeo("municipal");

                                            parametrosD3.cobertura = "mun";

                                        } else {

                                            //área geográfica nacional para desplegar el mapa.

                                            parametrosD3.ageo = "00";

                                        }



                                        //parametrosD3.ageo = "00";

                                        parametrosD3.pf = ultPeriodo

                                        parametrosD3.muv = true;

                                        parametrosD3.mum = true;

                                        parametrosD3.mf = true;

                                        parametrosD3.fadd = fuenteAdicional;

                                        parametrosD3.tm = expl_tematica;

                                        parametrosD3.herramienta = _this.takeHerramienta(expl_tematica);

                                        parametrosD3.mestra = true

                                        parametrosD3.estra = "1";

                                        parametrosD3.ordenEstrato = "asc";

                                        parametrosD3.mup = true;

                                        parametrosD3.mpaleta = true;

                                        crearMapaTematicoD3(parametrosD3);

                                    });

                                }

                                $("#tabl_mapa-bdy-" + _this.id).removeClass("classCarga");

                                setTimeout(function() {

                                    //Gráfica

                                    if (id4 === false) {

                                        //si no hay comparativo, poner en todo el ancho la gráfica

                                        $("#colGrafica-" + _this.id).removeClass().addClass("col-xs-12 espcolumna");

                                    }



                                    var datosG = {};

                                    var grafica = new GeneraGrafica();



                                    datosG.ind = indicador;

                                    datosG.mn = "false";

                                    datosG.mf = "false";

                                    datosG.cbs = "false";

                                    datosG.mu = "true";

                                    datosG.dop = 1;

                                    datosG.mfpu = "rango";

                                    datosG.lang = expl_idioma;

                                    datosG.tematica = expl_tematica;

                                    if (expl_colorGlobal !== "") {

                                        datosG.cls = expl_colorGlobal;

                                    }



                                    //Multiárea geográfica

                                    if (expl_selecAgeo) {

                                        if (hayPrecision === true) {

                                            datosG.tg = "Barra.B";

                                            datosG.eb = "true";

                                            datosG.tc = "precision";

                                        } else {

                                            if (window.location.href.indexOf("/app/indicesdeprecios/Estructura.aspx") !== -1) {

                                                datosG.export = false;

                                            } else {

                                                datosG.export = true;

                                            }



                                            datosG.ag = expl_ageomult;

                                            datosG.tg = "Linea.L";



                                            if (expl_ageomult.split(',').length >= 2) {

                                                datosG.switch = false;

                                            } else {

                                                datosG.switch = true;

                                            }

                                        }

                                    } else {

                                        datosG.tg = _this.buscaTipoGrafica(indicador, expl_ageo, "Linea");

                                        datosG.ix = expl_escala.toString();

                                        var areaFormateada = "";

                                        if (expl_ageo === "*" || expl_ageo === "'")

                                            areaFormateada = expl_ageo.substring(1, expl_ageo.length - 1);

                                        else

                                            areaFormateada = expl_ageo;



                                        datosG.ag = areaFormateada;



                                        if (hayPrecision === true) {

                                            datosG.tg = "Barra.B";

                                            datosG.eb = "true";

                                            datosG.tc = "precision";

                                        } else {

                                            if (window.location.href.indexOf("/app/indicesdeprecios/Estructura.aspx") !== -1) {

                                                datosG.export = false;

                                            } else {

                                                datosG.export = true;

                                            }

                                            datosG.switch = true;

                                        }

                                    }





                                    datosG.callback = function() {

                                        $("#tabl_gra-bdy-" + _this.id).removeClass("classCarga");

                                        //Comparativo

                                        if (id4) {

                                            if (expl_esMunicipal) {

                                                if (municipios.length === 0) {

                                                    var ageotemp = expl_ageo;

                                                    //if (expl_ageo.length > 8) {

                                                    //ageotemp = ageoinicial.substring(6, 8)};





                                                    //var ageotemp = expl_ageoCmb.substring(6, 8);

                                                    var ruta = _this.servicio + '/API.svc/CatalogoAreaGeograficaV3/' + ageotemp + '/' + indicador + '/null/null/' + expl_tematica + '/1/json/' + _this.tk + '?callback=?';

                                                    $.getJSON(ruta, null, function(data) {

                                                        var Lmunicipios = data[0].AREAS_GEOGRAFICAS_DEPENDIENTES;

                                                        for (var ag = 0; ag < Lmunicipios.length; ag++) {

                                                            municipios.push(Lmunicipios[ag].AREA_GEOGRAFICA);

                                                            /*_this.tableroComparativo(municipios, indicador);*/

                                                        }

                                                        _this.tableroComparativo(municipios, indicador);

                                                    });

                                                } else {

                                                    _this.tableroComparativo(municipios, indicador);

                                                }

                                            } else {

                                                _this.tableroComparativo(municipios, indicador);

                                            }

                                        }

                                    };



                                    grafica.CargaParametros("tabl_gra-bdy-" + _this.id, datosG);

                                }, 1500);



                            }, 1500);

                        }

                    };

                if (hayPrecision === true) {

                    datos.tc = "precision";

                    datos.eb = "true";

                    datos.idtema = 12;

                }

                tabla.GeneraCuadro(datos, "tabl_tbl-bdy-" + _this.id);



                if (title === "") {

                    var urltitle = _this.servicio + '/API.svc/MetadatoIndicador/' + expl_idioma + '/' + indicador + '/null/null/null/null/' + expl_tematica + '/json/' + _this.tk + '?callback=?';

                    $.getJSON(urltitle, null, function(data) {

                        title = data.NOMBRE_INDICADOR + (data.NOMBRE_UNIDAD !== "" && data.NOMBRE_UNIDAD !== null ? " (" + data.NOMBRE_UNIDAD + ")" : "");

                        document.getElementById("tituloTablero-" + _this.id).innerText = title;

                    });

                } else {

                    document.getElementById("tituloTablero-" + _this.id).innerText = title;

                }

            },

            tableroComparativo: function(Lmunicipios, indicador) {

                var _this = this;

                var graficaComparativo = new GeneraGrafica();

                var datosComparativo = {};

                datosComparativo.tg = "Barra.A";

                datosComparativo.mn = "false";

                datosComparativo.mf = "false";

                datosComparativo.cbs = "false";

                datosComparativo.mu = "true";

                datosComparativo.dop = 1;

                datosComparativo.ord = "n";

                datosComparativo.ox = "h";

                datosComparativo.o = "h";

                datosComparativo.lang = expl_idioma;

                datosComparativo.tematica = expl_tematica;

                datosComparativo.ind = indicador.toString();



                if (expl_colorGlobal !== "") {

                    datosComparativo.cls = expl_colorGlobal;

                }



                if (expl_esMunicipal) {

                    datosComparativo.pagcat = "true";

                    datosComparativo.ag = Lmunicipios.join(",");

                } else {



                    if (datosComparativo.ind.length < 10)

                        //datosComparativo.ag = "00";

                        datosComparativo.ag = "0";

                    else

                        datosComparativo.ag = "entidades";





                    if (expl_pais === true) {

                        if (array_pais.length > 0) {

                            datosComparativo.ag = array_pais.join(",");

                        } else {

                            datosComparativo.ag = "entidades";

                        }

                    }

                }

                graficaComparativo.CargaParametros("tabl_comp-bdy-" + _this.id, datosComparativo);

                $("#tabl_comp-bdy-" + _this.id).removeClass("classCarga");

            },

            btnsTablero: function() {

                var _this = this;

                document.getElementById("divTablaExpl" + _this.id).style.display = "none";

                document.getElementById("divGraficaExpl" + _this.id).style.display = "none";

                document.getElementById("divComparativoExpl" + _this.id).style.display = "none";

                document.getElementById("divMapaExpl" + _this.id).style.display = "none";

                document.getElementById("r_metadatoExpl" + _this.id).style.display = "none";

                document.getElementById("botonesExpl" + _this.id).style.display = "inline";

                document.getElementById("divExportarExpl" + _this.id).style.display = "none";

                document.getElementById("divCalcExpl" + _this.id).style.display = "none";

                document.getElementById("divTableroExpl" + _this.id).style.display = "inline";



                document.getElementById("btn_tabla" + _this.id).className = "btn btn-default btn-md menubuttons";

                document.getElementById("btn_grafica" + _this.id).className = "btn btn-default btn-md ";

                document.getElementById("btn_mapa" + _this.id).className = "btn btn-default btn-md";

                document.getElementById("btn_comparativo" + _this.id).className = "btn btn-default btn-md";

                document.getElementById("btn_metadatoinfo" + _this.id).className = "btn btn-default btn-md";

                document.getElementById("btn_tablero" + _this.id).className = "btn btn-default btn-md menubuttons active";



            },

            tableroDisplay: function() {

                var _this = this;

                var span = document.getElementById("spancol1-" + _this.id).className;

                if (span === "inegi-extender") {

                    _this.tableroGo();



                } else {

                    _this.tableroCierra();

                }

            },

            tableroCierra: function() {

                var _this = this;

                var tablero = document.getElementById("spancol1-" + _this.id).className;



                if (tablero === "inegi-estrechar") {

                    $("body").removeClass("quitaScroll");

                    $("#divTableroComp" + _this.id).removeClass();

                    $("#spancol1-" + _this.id).removeClass("inegi-estrechar").addClass("inegi-extender");

                    $("#btn_zoom-" + _this.id).attr("data-original-title", expl_idioma === "es" ? "Expandir" : "Expand");

                    $("#tituloTablero-" + _this.id).hide();



                    setTimeout(function() {

                        //Resize contenedores

                        var altoTabla = $("#colTabla-" + _this.id).height();

                        if (altoTabla < 710) {

                            //$("#colMapa-" + _this.id).height(950);

                            $("#colMapa-" + _this.id).height(995);

                        } else {

                            /*  $("#colMapa-"+_this.id).height(altoTabla);*/

                        }

                    }, 1500);



                } else {

                    _this.tableroGo();

                }



            },

            tableroGo_respaldo: function() {

                var _this = this;

                $("#divTableroComp" + _this.id).addClass("allPantalla");

                $("body").addClass("quitaScroll");

                $("#spancol1-" + _this.id).removeClass("inegi-extender").addClass("inegi-estrechar");

                $("#btn_zoom-" + _this.id).attr("data-original-title", expl_idioma === "es" ? "Reducir" : "Reduce");

                $("#tituloTablero-" + _this.id).show();



                setTimeout(function() {

                    //Resize contenedores

                    var altoTabla = $("#colTabla-" + _this.id).height();

                    if (altoTabla < 710) {

                        //$("#colMapa-" + _this.id).height(950);

                        $("#colMapa-" + _this.id).height(995);

                    } else {

                        /*   $("#colMapa-"+_this.id).height(altoTabla);*/

                    }

                }, 1500);

            },

            tableroGo: function() {

                var _this = this;

                $("#divTableroComp" + _this.id).addClass("allPantalla");

                $("body").addClass("quitaScroll");

                $("#spancol1-" + _this.id).removeClass("inegi-extender").addClass("inegi-estrechar");

                $("#btn_zoom-" + _this.id).attr("data-original-title", expl_idioma === "es" ? "Reducir" : "Reduce");

                $("#tituloTablero-" + _this.id).show();



                setTimeout(function() {

                    //Resize contenedores

                    var altoTabla = $("#colTabla-" + _this.id).height();

                    if (altoTabla < 710) {

                        //$("#colMapa-" + _this.id).height(950);

                        $("#colMapa-" + _this.id).height(995);

                    } else {

                        /*     $("#colMapa-"+_this.id).height(altoTabla);*/

                    }

                }, 1500);

            },

            btnGo: function(id, indicador, event) {

                var _this = this;

                var hayPrecision = JSON.parse(document.getElementById("precision_" + _this.id).innerHTML.trim());



                $("#btn_mapa" + _this.id).attr("disabled", false);

                if (id === "btn_grafica" + _this.id) {

                    document.getElementById("divTableroExpl" + _this.id).style.display = "none";

                    $("#treeageo_" + _this.id).hide();



                    //12072024

                    if (expl_desglose !== "4") {

                        if (!hayPrecision) {

                            $("#selecAgeo_" + _this.id).hide();

                        }

                    }



                    _this.checaGrafica(id, indicador, event);

                } else {

                    $("#selecAgeo_" + _this.id).show();

                    $("#treeageo_" + _this.id).hide();



                    switch (id) {

                        case "btn_metadatoinfo" + _this.id:

                            expl_vistaInicial = "metadato";

                            _this.centraTabla(false);



                            if (expl_selecAgeo) {

                                $("#selecAgeo_" + _this.id).show();

                            }



                            document.getElementById("divTablaExpl" + _this.id).style.display = "none";

                            document.getElementById("divGraficaExpl" + _this.id).style.display = "none";

                            document.getElementById("divComparativoExpl" + _this.id).style.display = "none";

                            document.getElementById("divMapaExpl" + _this.id).style.display = "none";

                            document.getElementById("r_metadatoExpl" + _this.id).style.display = "inline";

                            document.getElementById("botonesExpl" + _this.id).style.display = "inline";

                            document.getElementById("divExportarExpl" + _this.id).style.display = "none";

                            document.getElementById("divCalcExpl" + _this.id).style.display = "none";

                            document.getElementById("divTableroExpl" + _this.id).style.display = "none";

                            //metadatoControlV3("#divMetadatoExpl" + _this.id).init(expl_ageo.toString(), indicador, 0, expl_idioma, false, expl_bie);

                            metadatoControlV3("#divMetadatoExpl" + _this.id).init(expl_ageo.toString(), indicador, 0, expl_idioma, false, expl_bie, expl_tematica);



                            document.getElementById("btn_tabla" + _this.id).className = "btn btn-default btn-md menubuttons";

                            document.getElementById("btn_grafica" + _this.id).className = "btn btn-default btn-md ";

                            document.getElementById("btn_mapa" + _this.id).className = "btn btn-default btn-md";

                            document.getElementById("btn_comparativo" + _this.id).className = "btn btn-default btn-md";

                            document.getElementById("btn_metadatoinfo" + _this.id).className = "btn btn-default btn-md menubuttons active";

                            document.getElementById("btn_tablero" + _this.id).className = "btn btn-default btn-md";

                            // _this.goTabla();

                            break;

                        case "btn_tabla" + _this.id:

                            _this.centraTabla(true);

                            expl_vistaInicial = "tabla";

                            document.getElementById("divTablaExpl" + _this.id).style.display = "inline";

                            document.getElementById("divGraficaExpl" + _this.id).style.display = "none";

                            document.getElementById("divComparativoExpl" + _this.id).style.display = "none";

                            document.getElementById("divMapaExpl" + _this.id).style.display = "none";

                            document.getElementById("botonesExpl" + _this.id).style.display = "inline";

                            //07-04-2020

                            document.getElementById("divExportarExpl" + _this.id).style.display = "block";

                            document.getElementById("r_metadatoExpl" + _this.id).style.display = "none";

                            document.getElementById("divCalcExpl" + _this.id).style.display = "none";

                            document.getElementById("divTableroExpl" + _this.id).style.display = "none";

                            // metadato de exportacion

                            //metadatoControlV3("#divMetadatoExpl" + _this.id).init(expl_ageo.toString(), indicador, 0, expl_idioma, false, expl_bie);

                            metadatoControlV3("#divMetadatoExpl" + _this.id).init(expl_ageo.toString(), indicador, 0, expl_idioma, false, expl_bie, expl_tematica);



                            document.getElementById("btn_tabla" + _this.id).className = "btn btn-default btn-md menubuttons active";

                            document.getElementById("btn_grafica" + _this.id).className = "btn btn-default btn-md";

                            document.getElementById("btn_mapa" + _this.id).className = "btn btn-default btn-md";

                            document.getElementById("btn_comparativo" + _this.id).className = "btn btn-default btn-md";

                            document.getElementById("btn_metadatoinfo" + _this.id).className = "btn btn-default btn-md";

                            document.getElementById("btn_tablero" + _this.id).className = "btn btn-default btn-md";



                            _this.goTabla(indicador);

                            break;

                        case "btn_comparativo" + _this.id:

                            _this.centraTabla(false);

                            expl_vistaInicial = "comparativo";

                            document.getElementById("divTablaExpl" + _this.id).style.display = "none";

                            document.getElementById("divGraficaExpl" + _this.id).style.display = "none";

                            document.getElementById("divComparativoExpl" + _this.id).style.display = "inline";

                            document.getElementById("divMapaExpl" + _this.id).style.display = "none";

                            document.getElementById("r_metadatoExpl" + _this.id).style.display = "none";

                            document.getElementById("botonesExpl" + _this.id).style.display = "inline";

                            document.getElementById("divExportarExpl" + _this.id).style.display = "none";

                            document.getElementById("divCalcExpl" + _this.id).style.display = "none";

                            document.getElementById("divTableroExpl" + _this.id).style.display = "none";



                            document.getElementById("btn_tabla" + _this.id).className = "btn btn-default btn-md";

                            document.getElementById("btn_grafica" + _this.id).className = "btn btn-default btn-md menubuttons";

                            document.getElementById("btn_mapa" + _this.id).className = "btn btn-default btn-md";

                            document.getElementById("btn_comparativo" + _this.id).className = "btn btn-default btn-md menubuttons active";

                            document.getElementById("btn_metadatoinfo" + _this.id).className = "btn btn-default btn-md";

                            document.getElementById("btn_tablero" + _this.id).className = "btn btn-default btn-md";



                            if (expl_esMunicipal) {

                                _this.pintaGraficaComparativoMunicipal(indicador);

                            } else {

                                _this.pintaGraficaComparativo(indicador);

                            }



                            break;

                        case "btn_mapa" + _this.id:

                            _this.centraTabla(false);

                            expl_vistaInicial = "mapa";

                            document.getElementById("r_metadatoExpl" + _this.id).style.display = "none";

                            document.getElementById("divTablaExpl" + _this.id).style.display = "none";

                            document.getElementById("divComparativoExpl" + _this.id).style.display = "none";

                            document.getElementById("divGraficaExpl" + _this.id).style.display = "none";

                            document.getElementById("divMapaExpl" + _this.id).style.display = "inline";

                            document.getElementById("botonesExpl" + _this.id).style.display = "inline";

                            document.getElementById("divExportarExpl" + _this.id).style.display = "none";

                            document.getElementById("divCalcExpl" + _this.id).style.display = "none";

                            document.getElementById("divTableroExpl" + _this.id).style.display = "none";



                            document.getElementById("btn_comparativo" + _this.id).className = "btn btn-default btn-md";

                            document.getElementById("btn_tabla" + _this.id).className = "btn btn-default btn-md";

                            document.getElementById("btn_grafica" + _this.id).className = "btn btn-default btn-md";

                            document.getElementById("btn_mapa" + _this.id).className = "btn btn-default btn-md menubuttons active";

                            document.getElementById("btn_metadatoinfo" + _this.id).className = "btn btn-default btn-md";

                            document.getElementById("btn_tablero" + _this.id).className = "btn btn-default btn-md";



                            _this.goMapa(indicador, event);

                            break;

                        case "btn_calc" + _this.id:

                            _this.centraTabla(false);

                            document.getElementById("r_metadatoExpl" + _this.id).style.display = "none";

                            document.getElementById("divTablaExpl" + _this.id).style.display = "none";

                            document.getElementById("divComparativoExpl" + _this.id).style.display = "none";

                            document.getElementById("divGraficaExpl" + _this.id).style.display = "none";

                            document.getElementById("divMapaExpl" + _this.id).style.display = "none";

                            document.getElementById("botonesExpl" + _this.id).style.display = "inline";

                            document.getElementById("divExportarExpl" + _this.id).style.display = "none";

                            document.getElementById("divCalcExpl" + _this.id).style.display = "inline";

                            document.getElementById("divTableroExpl" + _this.id).style.display = "none";



                            document.getElementById("btn_tabla" + _this.id).className = "btn btn-default btn-md";

                            document.getElementById("btn_grafica" + _this.id).className = "btn btn-default btn-md";

                            document.getElementById("btn_mapa" + _this.id).className = "btn btn-default btn-md menubuttons";

                            document.getElementById("btn_tablero" + _this.id).className = "btn btn-default btn-md";

                            BIINEGICalculadoraINP("#divCalcExp" + _this.id).init(indicador, 'ccc', 'ccc', '', '', '', '', 'Mensual', expl_temaPadre);

                            break;

                    }



                    document.getElementById("gralDivExpl_" + _this.id).className = "classDiv";

                    document.getElementById("divgral_" + indicador).style.display = "block";

                }

            },

            centraTabla: function(verCentrado) {

                var _this = this;

                //var centradoBoot = "col-md-offset-5 col-sm-offset-3 col-xs-offset-1";

                var centradoBoot = "center-table";

                if (document.getElementById("divT" + _this.id) !== null) {

                    var claseDiv = document.getElementById("divT" + _this.id).className;

                    if (verCentrado) {

                        if (claseDiv.indexOf(centradoBoot) === -1)

                            document.getElementById("divT" + _this.id).className = claseDiv += centradoBoot;

                    } else {

                        document.getElementById("divT" + _this.id).className = claseDiv.replace(centradoBoot, "");

                    }

                }

            },



            /// <summary>   Muestra tabla de valores por periodos. </summary>

            /// <returns>   . </returns>

            goTabla: function(indicador) {

                var _this = this;



                if (expl_selecAgeo) {

                    $("#selecAgeo_" + _this.id).show();

                }



                $("#btn_tabla" + _this.id).attr("disabled", "disabled");

                if (document.getElementById("titulo_per" + _this.id) !== null) {

                    document.getElementById("titulo_per" + _this.id).style.display = "none";

                }





                if (indicador.length > 0 && expl_ageo.length > 0) {

                    //var cobertura = _this.rellenaAgeo(expl_ageo.toString())

                    var cobertura = expl_ageo.toString();

                    var contenido = document.getElementById("divT" + _this.id).innerHTML = "";

                    var cuadro = new CuadroComponente();

                    var datos =

                        {

                            ind: indicador.toString(),

                            ag: cobertura.toString() === "0" ? "00" : cobertura.toString(),

                            tc: "8",

                            mf: "false",

                            mn: "false",

                            mu: "true",

                            ec: "2",

                            ord: "pd",

                            mse: "true",

                            lang: expl_idioma,

                            mce: "true",

                            tematica: expl_tematica,

                            callback: function() {

                                $("#btn_tabla" + _this.id).attr("disabled", false);

                            }

                        };

                    var hayPrecision = JSON.parse(document.getElementById("precision_" + _this.id).innerHTML.trim());

                    if (hayPrecision === true) {

                        datos.tc = "precision";

                        datos.eb = "true";

                        datos.idtema = 12;

                    }

                    cuadro.GeneraCuadro(datos, "divT" + _this.id);

                }

                //setTimeout(function () {

                //    //AMCR-07042020S

                //    document.getElementById("divExportarExpl" + _this.id).style.display = "block";

                //}, 4000);



                if (expl_itbl) {

                    var contenedor = document.getElementById("divT" + _this.id);

                    if (contenedor !== null) {



                        _this.registraEvento();

                        expl_itbl = false;

                    }

                }

            },



            /// <summary>   Muestra componente de grafica. </summary>

            /// <returns>   . </returns>

            goGrafica: function(indicador) {

                var _this = this;



                if (expl_selecAgeo) {

                    $("#selecAgeo_" + _this.id).show();

                }



                $("#btn_grafica" + _this.id).attr("disabled", "disabled");

                if (document.getElementById("titulo_per" + _this.id) !== null) {

                    document.getElementById("titulo_per" + _this.id).style.display = "none";

                }

                var cobertura = expl_ageo.toString();



                //var cobertura = _this.rellenaAgeo(expl_ageo.toString());

                //_this.goPinta(indicador, cobertura);

                _this.consultaFrecuencia(indicador, cobertura, false);

            },



            /// <summary>   Muestra componente de grafica con selección múltiple. </summary>

            /// <returns>   . </returns>

            goGraficaMultiple: function(indicador) {

                var _this = this;



                //Oculta combos de seleccción de área geográfica en una

                $("#selecAgeo_" + _this.id).hide();



                $("#btn_grafica" + _this.id).attr("disabled", "disabled");

                if (document.getElementById("titulo_per" + _this.id) !== null) {

                    document.getElementById("titulo_per" + _this.id).style.display = "none";

                }



                /*            _this.consultaFrecuencia(indicador, expl_ageomult,true);*/

                _this.pintaGraficaMultiple();



            },

            trataCvesMulti: function(ageo) {

                var arrai = [];

                var vec = ageo.split(",");

                var result = "";

                for (var i = 0; i < vec.length; i++) {

                    if (vec[i] !== "") {

                        if (vec[i] === "0") {

                            arrai.push("00");

                        } else {

                            arrai.push(vec[i]);

                        }

                    }

                }

                result = arrai.join(",");

                return result;

            },

            pintaGraficaMultiple: function(escalaPeriodos) {

                var _this = this;

                expl_ageomult = this.trataCvesMulti(expl_ageomult);





                var datos = {};

                datos.ind = expl_indicador;

                datos.ag = expl_ageomult;

                /*datos.ag = expl_ageo;*/

                datos.tg = "Linea.L";

                datos.mn = "false";

                datos.mf = "false";

                datos.cbs = "false";

                datos.mu = "true";

                datos.lang = expl_idioma;

                datos.dop = 1;

                datos.mfpu = "rango";



                if (expl_colorGlobal !== "") {

                    datos.cls = expl_colorGlobal;

                }

                /*datos.ix = escalaPeriodos.toString();*/







                if (_this.servicio.toUpperCase().indexOf("V1_2") !== -1 || _this.servicio.toUpperCase().indexOf("V1_3") !== -1) {

                    var tematica = (document.getElementById("help_" + _this.id).innerHTML.trim()).split("_")[1];

                    datos.tematica = tematica;

                }

                var hayPrecision = JSON.parse(document.getElementById("precision_" + _this.id).innerHTML.trim());

                if (hayPrecision === true) {

                    datos.tg = "Barra.B";

                    datos.eb = "true";

                    datos.tc = "precision";

                } else {

                    if (window.location.href.indexOf("/app/indicesdeprecios/Estructura.aspx") !== -1) {

                        datos.export = false;

                    } else {

                        datos.export = true;

                    }





                    if (expl_ageomult.split(',').length >= 2) {

                        datos.switch = false;

                    } else {

                        datos.switch = true;

                    }





                }



                datos.callback = function() {

                    $("#btn_grafica" + _this.id).attr("disabled", false);

                };



                var graficaMultiple = new GeneraGrafica();

                graficaMultiple.CargaParametros("divGraficaExpl" + _this.id, datos);



                var contenedor = document.getElementById("containerdivGraficaExpl" + _this.id);

                if (contenedor !== null) {

                    _this.registraEvento();

                }

            },



            /// <summary>   Muestra componente de mapa </summary>

            /// <returns>   . </returns>

            goMapa: function(indicador, event) {

                var _this = this;

                if (indicador.length > 0 && expl_ageo.length > 0 && expl_uanio.length > 0) {



                    //28/072023

                    //En llamada con Sergio Nieto y Claudia se comento en quitar el combo de selección múltiple

                    // de área geográficas en el mapa

                    $("#selecAgeo_" + _this.id).hide();



                    //24/04/2025

                    //Se agrega combo de mapa, ya que si existe mapa estatal por municipios

                    //$("#selecAgeo_" + _this.id).show();





                    $("#btn_mapa" + _this.id).attr("disabled", "disabled");

                    $("#componenteMapa" + this.id).contents().remove();

                    $("#componenteMapa" + this.id).html();





                    //var is_firefox = navigator.userAgent.toLowerCase().indexOf('firefox/') > -1;

                    //var is_netscape = navigator.userAgent.toLowerCase().indexOf('netscape/') > -1;



                    //if (is_firefox || is_netscape) {

                    //    event.cancelBubble = true;

                    //    event.stopImmediatePropagation();

                    //    event.stopPropagation();

                    //    if (event.cancelable) {

                    //        event.preventDefault();

                    //    }

                    //}

                    //else {

                    //    window.event.cancelBubble = true;

                    //    window.event.returnValue = false;

                    //}



                    //setTimeout(function () {

                    //    $("#btn_mapa" + _this.id).attr("disabled", false);

                    //}, 3000);



                    setSizesMapa();

                    if (document.getElementById("titulo_per" + _this.id) !== null) {

                        document.getElementById("titulo_per" + _this.id).style.display = "none";

                    }



                    //crearMapaTematico('componenteMapa' + _this.id, indicador, _this.obtieneClaveNacional("municipal"), '1');

                    //crearMapaTematico('componenteMapa' + _this.id, indicador, _this.obtieneClaveAgeo("municipal"), '2');

                    _this.nuevollamadoMapa(indicador);

                    _this.setSizeMCMapa();

                }

            },

            checaPeriodoV2: function(indicador) {

                var _this = this;

                var ultPeriodo;

                //var ageoinicial = document.getElementById("agr_" + _this.id).innerText.trim();



                //28/07/2023

                //En llamada con Claudia y Sergio Nieto se me comento que siempre se debe enviar el

                // área geográfica nacional para desplegar el mapa.



                //23/04/2025

                //Por correo Claudia me pidio agregar mapa por entidad cuando el máximo desglose del indicador sea 3 

                //y diferente del nacional



                var ageoinicial = "0";

                var url = _this.servicio.toUpperCase().indexOf("V1_2") != -1 || _this.servicio.toUpperCase().indexOf("V1_3") != -1 ? (_this.servicio + '/API.svc/MetadatoIndicador/' + expl_idioma + '/' + indicador + '/' + ageoinicial + '/null/null/null/' + expl_tematica + '/json/' + _this.tk + '?callback=?') : (_this.servicio + '/API.svc/MetadatoIndicador/' + expl_idioma + '/' + indicador + '/' + ageoinicial + '/null/null/' + expl_tematica + '/json/' + _this.tk + '?callback=?');

                var title = document.getElementById("titletablero_" + _this.id).innerText;

                $.getJSON(url, null, function(data) {

                    title = data.NOMBRE_INDICADOR + (data.NOMBRE_UNIDAD !== "" && data.NOMBRE_UNIDAD !== null ? " (" + data.NOMBRE_UNIDAD + ")" : "");

                    var listaTodasLasCifras = data.CIFRAS_ESTATUS;

                    ultPeriodo = listaTodasLasCifras.length > 0 ? listaTodasLasCifras[listaTodasLasCifras.length - 1].periodos : document.getElementById("up_" + _this.id).innerText;



                    var parametrosD3 = {};

                    var fuenteAdicional = [{
                        "nombreF": "Fuente adicional",
                        url: "https://www.inegi.org.mx"
                    }];

                    parametrosD3.id = 'componenteMapa' + _this.id;

                    parametrosD3.indica = indicador;



                    //28/07/2023

                    //En llamada con Claudia y Sergio Nieto se me comento que siempre se debe enviar el

                    // área geográfica nacional para desplegar el mapa.

                    /*parametrosD3.ageo = _this.obtieneClaveAgeo("municipal");*/

                    parametrosD3.ageo = "00";

                    parametrosD3.pf = ultPeriodo

                    parametrosD3.muv = true;

                    parametrosD3.mum = true;

                    parametrosD3.mf = true;

                    parametrosD3.mestra = true

                    parametrosD3.estra = "1";

                    parametrosD3.mpaleta = true;

                    parametrosD3.fadd = fuenteAdicional;

                    //Se agrega parámetro de temática

                    parametrosD3.tm = expl_tematica;

                    crearMapaTematicoD3(parametrosD3);

                });



            },

            takeHerramienta: function(tematica) {

                var _this = this;

                var herramienta = "6";

                switch (tematica) {

                    case "6":

                    case "0":

                        herramienta = "6";

                        break;

                    case "3":

                        herramienta = "34";

                        break;

                    case "7":

                        herramienta = "30";

                        break;

                    case "8":

                        herramienta = "28";

                        break;

                    case "9":

                        herramienta = "47";

                        break;

                }



                if (window.location.href.toLowerCase().indexOf("estructura.aspx") !== -1) {

                    herramienta = "47";

                }

                //if (window.location.href.toLowerCase().indexOf("/app/buscador") !== -1) {

                //    herramienta = "71";

                //}

                if (window.location.href.toLowerCase().indexOf("/app/areasgeograficas") !== -1) {

                    herramienta = "205";

                }



                return herramienta;

            },

            checaPeriodo: function(indicador) {

                var _this = this;

                var ultPeriodo;

                //var ageoinicial = document.getElementById("agr_" + _this.id).innerText.trim();



                //28/07/2023

                //En llamada con Claudia y Sergio Nieto se me comento que siempre se debe enviar el

                // área geográfica nacional para desplegar el mapa.

                var ageoinicial = "0";



                //23/04/2025

                //Por correo Claudia me pidio agregar mapa por entidad cuando el máximo desglose del indicador sea 3 y diferente del nacional

                //var ageoinicial = expl_desglose === "3" ? _this.obtieneClaveAgeo("municipal") : "0700";



                var url = _this.servicio.toUpperCase().indexOf("V1_2") != -1 || _this.servicio.toUpperCase().indexOf("V1_3") != -1 ? (_this.servicio + '/API.svc/MetadatoIndicador/' + expl_idioma + '/' + indicador + '/' + ageoinicial + '/null/null/null/' + expl_tematica + '/json/' + _this.tk + '?callback=?') : (_this.servicio + '/API.svc/MetadatoIndicador/' + expl_idioma + '/' + indicador + '/' + ageoinicial + '/null/null/' + expl_tematica + '/json/' + _this.tk + '?callback=?');

                var title = document.getElementById("titletablero_" + _this.id).innerText;

                $.getJSON(url, null, function(data) {

                    title = data.NOMBRE_INDICADOR + (data.NOMBRE_UNIDAD !== "" && data.NOMBRE_UNIDAD !== null ? " (" + data.NOMBRE_UNIDAD + ")" : "");

                    var listaTodasLasCifras = data.CIFRAS_ESTATUS;

                    ultPeriodo = listaTodasLasCifras.length > 0 ? listaTodasLasCifras[listaTodasLasCifras.length - 1].periodos : document.getElementById("up_" + _this.id).innerText;



                    var parametrosD3 = {};

                    var fuenteAdicional = [{
                        "nombreF": "Fuente adicional",
                        url: "https://www.inegi.org.mx"
                    }];

                    parametrosD3.id = 'componenteMapa' + _this.id;

                    parametrosD3.indica = indicador;



                    //28/07/2023

                    //En llamada con Claudia y Sergio Nieto se me comento que siempre se debe enviar el

                    //



                    if (expl_desglose === "3") {

                        //1310205

                        //parametrosD3.ageo = expl_ageo === "0" || expl_ageo==="00" ? "00" : _this.obtieneClaveAgeo("municipal");



                        parametrosD3.ageo = expl_ageo === "0" || expl_ageo === "00" ? "00" : expl_ageo.length > 2 ? expl_ageo.substring(0, 2) : expl_ageo;

                        if (parametrosD3.ageo !== "00") {

                            parametrosD3.cobertura = "mun";

                        }



                    } else {

                        //área geográfica nacional para desplegar el mapa.



                        parametrosD3.ageo = "00";

                        //parametrosD3.ageo = expl_ageo;

                    }



                    parametrosD3.tm = expl_tematica;

                    parametrosD3.herramienta = _this.takeHerramienta(expl_tematica);

                    parametrosD3.estra = "1";

                    parametrosD3.ordenEstrato = "asc";

                    parametrosD3.mup = true;

                    parametrosD3.mum = true;

                    parametrosD3.muv = true;

                    parametrosD3.mestra = true

                    parametrosD3.mpaleta = true;

                    parametrosD3.mf = true;



                    parametrosD3.pf = ultPeriodo

                    parametrosD3.fadd = fuenteAdicional;

                    //parametrosD3.mimpr = true;

                    //parametrosD3.mxls = true;

                    crearMapaTematicoD3(parametrosD3);

                });



            },

            nuevollamadoMapa: function(indicador) {

                var _this = this;

                /*var ultPeriodo = document.getElementById("up_" + _this.id).innerText.trim();*/

                /*  if (checaPerdiodoBusq === "9999") {*/

                _this.checaPeriodo(indicador);

                //}

                //else {

                //    var parametrosD3 = {};

                //    var fuenteAdicional = [{ "nombreF": "Fuente adicional", url: "https://www.inegi.org.mx" }];

                //    parametrosD3.id = 'componenteMapa' + _this.id;

                //    parametrosD3.indica = indicador;



                //    //parametrosD3.ageo = _this.obtieneClaveAgeo("municipal");



                //    //28/07/2023

                //    //En llamada con Claudia y Sergio Nieto se me comento que siempre se debe enviar el

                //    // área geográfica nacional para desplegar el mapa.



                //    parametrosD3.ageo = "00";



                //    //25052022. Se envía el ultimo periodo el de la app de indicadores

                //    if (window.location.href.toLowerCase().indexOf("/app/indicadores") !== -1) {

                //        //parametrosD3.pf = expl_uanio;

                //        parametrosD3.pf = expl_per_mapa;

                //    }

                //    else {

                //        //parametrosD3.pf = ultPeriodo;

                //        parametrosD3.pf = expl_per_mapa;

                //    }



                //    parametrosD3.muv = true;

                //    parametrosD3.mum = true;

                //    parametrosD3.mf = true;

                //    parametrosD3.fadd = fuenteAdicional;



                //    //Se agrega parámetro de temática

                //    parametrosD3.tm = expl_tematica;



                //    crearMapaTematicoD3(parametrosD3);

                //}

            },

            obtieneClaveAgeo: function(param_tipo) {

                var ageoTools = "";

                //if (expl_ageo.indexOf("0") > -1) {

                //    /*var ageoTempoSinPais = expl_ageo.substring(6, expl_ageo.length);*/

                //    if (param_tipo === "nacional_estatal") {

                //        ageoTools = expl_ageo.length === 4 ? "00" : expl_ageo.substring(6, 8);

                //    }

                //    if (param_tipo === "municipal") {

                //        //ageoGlobal.substring(6, 8); //ent

                //        //ageoGlobal.substring(9, ageoGlobal.length; //mun

                //        ageoTools = expl_ageo.length === 4 ? "00" : expl_ageo.substring(6, 8) + expl_ageo.substring(9, expl_ageo.length);

                //    }

                //}

                /*      else {*/

                if (expl_ageo === "0" || expl_ageo === "00") {

                    ageoTools = expl_ageo;

                } else {

                    if (expl_ageo.length === 2) {

                        if (param_tipo === "nacional_estatal") {

                            ageoTools = expl_ageo;

                        }

                        if (param_tipo === "municipal") {

                            ageoTools = expl_ageo;

                        }

                    } else if (expl_ageo.length === 5) {

                        if (param_tipo === "nacional_estatal") {

                            ageoTools = expl_ageo.substring(0, 2);

                        }

                        if (param_tipo === "municipal") {

                            ageoTools = expl_ageo;

                        }

                    }

                }



                /*            }*/

                return ageoTools;

            },

            obtieneClaveNacional: function(param_tipo) {

                var ageoTools = "";

                //if (expl_ageo.indexOf("0") > -1) {

                //    /*var ageoTempoSinPais = expl_ageo.substring(6, expl_ageo.length);*/

                //    if (param_tipo === "nacional_estatal") {

                //        ageoTools = expl_ageo.length === 4 ? "00" : expl_ageo.substring(6);

                //    }

                //    if (param_tipo === "municipal") {

                //        ageoTools = expl_ageo.length === 4 ? "00" : expl_ageo.substring(6, 8) + expl_ageo.substring(9, expl_ageo.length);

                //    }

                //}

                //else {

                if (expl_ageo.length === 2) {

                    if (param_tipo === "nacional_estatal") {

                        ageoTools = expl_ageo;

                    }

                    if (param_tipo === "municipal") {

                        ageoTools = expl_ageo;

                    }

                } else if (expl_ageo.length === 5) {

                    if (param_tipo === "nacional_estatal") {

                        ageoTools = expl_ageo.substring(0, 2);

                    }

                    if (param_tipo === "municipal") {

                        ageoTools = expl_ageo;

                    }

                }

                /*}*/

                return ageoTools;

            },

            /// <summary>   Consulta primero la frecuencia del indicador. </summary>

            /// <param name="indicador">    Clave de indicador. </param>

            /// <param name="cobertura">    Cobertura geografica. </param>

            /// <returns>   . </returns>

            //goPinta: function (indicador, cobertura) {

            //    var _this = this;

            //    // aqui consultar lapso

            //    _this.consultaFrecuencia(indicador, cobertura);

            //},



            /// <summary>   Obtiene frecuencia para calcular escala. </summary>

            /// <param name="indicador">    The indicador. </param>

            /// <param name="ageo">         The ageo. </param>

            /// <returns>   . </returns>

            consultaFrecuencia: function(indicador, ageo, gr) {

                var _this = this;

                //var ruta = _this.servicio + "/indicador/" + indicador + "/" + ageo + "/" + expl_idioma + "/false/json/" + _this.tk + "?callback=?";



                //03092024

                //var ageoTemp = expl_tematica === "3" ? "null" : ageo;



                var tematica = (document.getElementById("help_" + _this.id).innerHTML.trim()).split("_")[1];

                var ruta = _this.servicio.toUpperCase().indexOf("V1_2") !== -1 || _this.servicio.toUpperCase().indexOf("V1_3") !== -1 ? (_this.servicio + "/API.svc/indicador/" + indicador + "/" + ageo + "/" + expl_idioma + "/false/" + tematica + "/json/" + _this.tk + "?callback=?") : (_this.servicio + "/API.svc/indicador/" + indicador + "/" + ageo + "/" + expl_idioma + "/false/json/" + _this.tk + "?callback=?");





                /* if (ruta.length > 250) {*/

                $.getJSON(ruta, null, function(data) {

                    _this.calculaEscala(data, indicador, ageo, gr);

                });

                //} else {

                //    var param = {

                //        indicador:indicador,

                //        areaGeografica: ageo,

                //        idioma: expl_idioma,

                //        tematica: expl_tematica,

                //        formato: "json",

                //        token: _this.tk

                //    };

                //    var paramMetodo = JSON.stringify(param);



                //    $.ajax({

                //        method: "POST",

                //        url: _this.servicio + '/API.svc/Indicador',

                //        contentType: "application/json; charset=utf-8",

                //        dataType: "json",

                //        data: paramMetodo,

                //        processData: true,

                //        success: function (data) {

                //            _this.calculaEscala(data, indicador, ageo, gr);

                //        },

                //        error: function (jqXHR, textStatus, errorThrown) {

                //            console.log(textStatus, errorThrown);

                //        }

                //    });

                //}

            },



            /// <summary>   Calcula escala de periodos de acuerdo a su frecuencia. </summary>

            /// <param name="data">         Datos en formato JSON. </param>

            /// <param name="indicador">    Clave de indicador. </param>

            /// <param name="ageo">         Clave de area geografica. </param>

            /// <returns>   . </returns>

            calculaEscala: function(data, indicador, ageo, gr) {

                if (data.ErrorCode === undefined) {

                    var _this = this;

                    if (data.MetaData !== null) {

                        //titulo para exportacion:

                        var exportacion = "";

                        //if (document.location.href.indexOf("desarrollowww") !== -1) {

                        //exportacion = data.MetaData.Factor !== null ? "(" + data.MetaData.Factor + ", " + data.MetaData.Unit + ")" : "(" + data.MetaData.Unit + ") " + (data.MetaData.Region !== null ? data.MetaData.Region : "");

                        exportacion = data.MetaData.Factor !== null && data.MetaData.Factor !== "" ? "(" + data.MetaData.Factor + (expl_idioma === "es" ? " de " : " of ") + data.MetaData.Unit + ")" : "(" + data.MetaData.Unit + ") " + expl_nombre;

                        //}

                        //else {

                        //    exportacion = "(" + data.MetaData.Unit + ") " + expl_nombre;

                        //}



                        document.getElementById("exp_" + _this.id).innerText = exportacion;



                        /*  var valorFrecuencia = data.MetaData.Freq;*/

                        var tituloIndicador = data.MetaData.Name;

                        document.getElementById("nombreInd" + _this.id).innerHTML = tituloIndicador;

                        var totalPeriodos = data.Data.Serie.length;

                        var escala = 1;

                        if (totalPeriodos > 10)

                            escala = parseInt(totalPeriodos / 10);

                        if (escala < 1)

                            escala = 1;





                        expl_escala = escala;



                        if (gr) {

                            //pinta gráfica multicheck

                            _this.pintaGraficaMultiple(escala);

                        } else {

                            _this.pintaGraficaFin(indicador, ageo, escala);

                        }

                    }

                } else {

                    console.log(data);

                }

            },



            /// <summary>   Dibuja grafica segun su escala. </summary>

            /// <param name="indicador">        Clave de indicador. </param>

            /// <param name="cobertura">        Cobertura geografica. </param>

            /// <param name="escalaPeriodos">   Escala de periodos. </param>

            /// <returns>   . </returns>

            pintaGraficaFin: function(indicador, cobertura, escalaPeriodos) {

                var _this = this;

                var inicioCadena = cobertura.substring(0, 1);

                /* var dirGrafica = _this.dirGrafica;*/

                var grafica = new GeneraGrafica();

                var datos = {};

                datos.ind = indicador;

                var areaFormateada = "";

                if (inicioCadena === "*" || inicioCadena === "'")

                    areaFormateada = cobertura.substring(1, cobertura.length - 1);

                else

                    areaFormateada = cobertura;







                areaFormateada = areaFormateada === "0" ? "00" : areaFormateada;

                datos.ag = areaFormateada;

                datos.tg = _this.buscaTipoGrafica(indicador, cobertura, "Linea");

                datos.mn = "false";

                datos.mf = "false";

                datos.cbs = "false";

                datos.mu = "true";

                datos.dop = 1;

                datos.mfpu = "rango";



                if (expl_colorGlobal !== "") {

                    datos.cls = expl_colorGlobal;

                }

                datos.ix = escalaPeriodos.toString();

                datos.lang = expl_idioma;





                if (_this.servicio.toUpperCase().indexOf("V1_2") !== -1 || _this.servicio.toUpperCase().indexOf("V1_3") !== -1) {

                    var tematica = (document.getElementById("help_" + _this.id).innerHTML.trim()).split("_")[1];

                    datos.tematica = tematica;

                }

                var hayPrecision = JSON.parse(document.getElementById("precision_" + _this.id).innerHTML.trim());

                if (hayPrecision === true) {

                    datos.tg = "Barra.B";

                    datos.eb = "true";

                    datos.tc = "precision";

                } else {

                    if (window.location.href.indexOf("/app/indicesdeprecios/Estructura.aspx") !== -1) {

                        datos.export = false;

                    } else {

                        datos.export = true;

                    }

                    datos.switch = true;

                }



                datos.callback = function() {

                    $("#btn_grafica" + _this.id).attr("disabled", false);

                };



                grafica.CargaParametros("divGraficaExpl" + _this.id, datos);



                var contenedor = document.getElementById("containerdivGraficaExpl" + _this.id);

                if (contenedor !== null) {

                    //SNM 02_07_2019

                    //document.getElementById("containerdivGraficaExpl" + _this.id).style.height = "250px";

                    //document.getElementById("containerdivGraficaExpl" + _this.id).style.height = "400px";

                    _this.registraEvento();

                }

            },



            /// <summary>   Pinta grafica de comparativo por entidades. </summary>

            /// <returns>   . </returns>

            pintaGraficaComparativo: function(indicador) {

                var _this = this;



                //28/072023

                //En llamada con Sergio Nieto y Claudia se comento en quitar el combo de selección múltiple 

                $("#selecAgeo_" + _this.id).hide();



                $("#btn_comparativo" + _this.id).attr("disabled", "disabled");

                /*var dirGrafica = _this.dirGrafica;*/

                var grafica = new GeneraGrafica();

                var datos = {};

                datos.ind = indicador.toString();

                if (datos.ind.length < 10)

                    //datos.ag = "00";

                    datos.ag = "0";

                else

                    datos.ag = "entidades";





                if (expl_pais === true) {

                    if (array_pais.length > 0) {

                        datos.ag = array_pais.join(",");

                    } else {

                        datos.ag = "entidades";

                    }

                }



                datos.tg = "Barra.A";

                datos.mn = "false";

                datos.mf = "false";

                datos.cbs = "false";

                datos.mu = "true";

                datos.dop = 1;

                datos.ord = "n";

                datos.ox = "h";

                datos.o = "h";

                datos.callback = function() {

                    $("#btn_comparativo" + _this.id).attr("disabled", false);

                };



                if (expl_colorGlobal !== "") {

                    datos.cls = expl_colorGlobal;

                }

                datos.lang = expl_idioma;



                if (_this.servicio.toUpperCase().indexOf("V1_2") !== -1 || _this.servicio.toUpperCase().indexOf("V1_3") !== -1) {

                    var tematica = (document.getElementById("help_" + _this.id).innerHTML.trim()).split("_")[1];

                    datos.tematica = tematica;

                }



                grafica.CargaParametros("divGrafComp" + _this.id, datos);

                var contenedor = document.getElementById("divGrafComp" + _this.id);

                if (contenedor !== null) {

                    document.getElementById("divComparativoExpl" + _this.id).style.height = "580px";

                    document.getElementById("divGrafComp" + _this.id).style.height = "580px";

                }

            },



            /// <summary>   Pinta grafica de comparativo por entidades. </summary>

            /// <returns>   . </returns>

            pintaGraficaComparativoMunicipal: function(indicador) {

                var _this = this;

                municipios = [];

                //28/072023

                //En llamada con Sergio Nieto y Claudia se comento en quitar el combo de selección múltiple 

                $("#selecAgeo_" + _this.id).hide();



                $("#btn_comparativo" + _this.id).attr("disabled", "disabled");

                var ageoinicial = document.getElementById("agr_" + _this.id).innerText.trim();



                if (ageoinicial.length > 4) {

                    //var ageotemp = ageoinicial.substring(6, 8);

                    var ageotemp = ageoinicial;

                    var ruta = _this.servicio + '/API.svc/CatalogoAreaGeograficaV3/' + ageotemp + '/' + indicador + '/null/null/' + expl_tematica + '/1/json/' + _this.tk + '?callback=?';

                    $.getJSON(ruta, null, function(data) {



                        var Lmunicipios = data[0].AREAS_GEOGRAFICAS_DEPENDIENTES;

                        for (var ag = 0; ag < Lmunicipios.length; ag++) {

                            municipios.push(Lmunicipios[ag].AREA_GEOGRAFICA);

                        }



                        var grafica = new GeneraGrafica();

                        var datos = {};

                        datos.ind = indicador.toString();

                        datos.ag = municipios.join(",");

                        datos.tg = "Barra.A";

                        datos.mn = "false";

                        datos.mf = "false";

                        datos.cbs = "false";

                        datos.mu = "true";

                        datos.dop = 1;

                        datos.ord = "n";

                        datos.ox = "h";

                        datos.o = "h";

                        datos.pagcat = "true";

                        datos.callback = function() {

                            $("#btn_comparativo" + _this.id).attr("disabled", false);

                        };



                        if (expl_colorGlobal !== "") {

                            datos.cls = expl_colorGlobal;

                        }

                        datos.lang = expl_idioma;



                        if (_this.servicio.toUpperCase().indexOf("V1_2") !== -1 || _this.servicio.toUpperCase().indexOf("V1_3") !== -1) {

                            var tematica = (document.getElementById("help_" + _this.id).innerHTML.trim()).split("_")[1];

                            datos.tematica = tematica;

                        }



                        grafica.CargaParametros("divGrafComp" + _this.id, datos);

                        var contenedor = document.getElementById("divGrafComp" + _this.id);

                        if (contenedor !== null) {

                            document.getElementById("divComparativoExpl" + _this.id).style.height = "580px";

                            document.getElementById("divGrafComp" + _this.id).style.height = "580px";

                        }

                    });

                } else {

                    _this.pintaGraficaComparativo(indicador);

                }



            },



            /// <summary>   Determina el tipo de grafica de barra o linea a dibujar. </summary>

            /// <param name="indicador">    Clave de indicador. </param>

            /// <param name="cobertura">    Cobertura geografica. </param>

            /// <param name="tipo">         Tipo de grafica (barra o linea). </param>

            /// <returns>   . </returns>

            buscaTipoGrafica: function(indicador, cobertura, tipo) {

                var tipoGrafica = "Barra.G";

                if (tipo === "Barra") {

                    tipoGrafica = "Barra.G";

                    if (indicador.toString().indexOf(",") > 0) {

                        tipoGrafica = "Barra.F";

                    }

                }

                if (tipo === "Linea") {

                    tipoGrafica = "Linea.B";

                    if (indicador.toString().indexOf(",") > 0) {

                        tipoGrafica = "Linea.F";

                    }

                }

                return tipoGrafica;

            },



            cargaLibrerias: function() {

                var _this = this;

                var libreriasJS = [];

                //if (API_V.toUpperCase() === "V1_3") {

                if (API_V.toUpperCase().indexOf("V1_3") !== -1) {

                    libreriasJS = [

                        {
                            "url": "/componentes/mapad3v2/js/mapa-d3.js",
                            "alias": "mapa-d3.min.js"
                        },

                        {
                            "url": "/componentes/biinegi/convertidorAreasGeo.min.js",
                            "alias": "convertidorAreasGeo.min.js"
                        },

                        {
                            "url": "/componentes/biinegi/highcharts.js",
                            "alias": "highcharts.js"
                        },

                        {
                            "url": "/componentes/biinegi/generaGraficaComponente.min.js?v1.1",
                            "alias": "generaGraficaComponente.min.js"
                        },

                        {
                            "url": "/componentes/biinegi/metadatoV3_V1_3.min.js?v1.3",
                            "alias": "metadatoV3_V1_3.min.js"
                        },

                        {
                            "url": "/componentes/biinegi/calculadoraINP.min.js",
                            "alias": "calculadoraINP.min.js"
                        },

                        {
                            "url": "/componentes/biinegi/dibujaCuadros.min.js?v1.1",
                            "alias": "dibujaCuadros.min.js"
                        },

                        //{ "url": "/componentes/biinegi/pdf/jspdf.debug.js", "alias": "jspdf.debug.js" },

                        //{ "url": "/componentes/biinegi/pdf/html2pdf.js", "alias": "html2pdf.js" },

                        {
                            "url": "/componentes/biinegi/tree/SitioINEGI_TreeAgeoCheckBox.min.js",
                            "alias": "SitioINEGI_TreeAgeoCheckBox.min.js"
                        }

                        //{ "url": "https://d3js.org/d3.v4.min.js", "alias": "d3.v4.min.js" },

                        //{ "url": "https://d3js.org/topojson.v2.min.js", "alias": "topojson.v2.min.js" },

                        /*                    { "url": "https://cdnjs.cloudflare.com/ajax/libs/tinycolor/1.4.1/tinycolor.js", "alias": "tinycolor.js" },*/

                        //{ "url": "/componentes/mapad3/js/componented3.js", "alias": "componented3.js" },

                        //{ "url": "/componentes/mapad3/js/mapa-d3.js", "alias": "mapa-d3.js" },

                        //{ "url": "/componentes/mapaTematico/js/mapaimprimir.min.js", "alias": "mapaimprimir.min.js" },



                    ];

                } else {

                    libreriasJS = [

                        {
                            "url": "/componentes/mapad3v2/js/mapa-d3.js",
                            "alias": "mapa-d3.min.js"
                        },

                        {
                            "url": "/componentes/biinegi/convertidorAreasGeo.min.js",
                            "alias": "convertidorAreasGeo.min.js"
                        },

                        {
                            "url": "/componentes/biinegi/highcharts.js",
                            "alias": "highcharts.js"
                        },

                        {
                            "url": "/componentes/biinegi/generaGraficaComponente.min.js?v1.1.4",
                            "alias": "generaGraficaComponente.min.js"
                        },



                        {
                            "url": "/componentes/biinegi/metadatoV3.min.js",
                            "alias": "metadatoV3.min.js"
                        },

                        {
                            "url": "/componentes/biinegi/calculadoraINP.min.js",
                            "alias": "calculadoraINP.min.js"
                        },

                        {
                            "url": "/componentes/biinegi/dibujaCuadros.min.js",
                            "alias": "dibujaCuadros.min.js"
                        },



                        //{ "url": "/componentes/biinegi/pdf/jspdf.debug.js", "alias": "jspdf.debug.js" },

                        //{ "url": "/componentes/biinegi/pdf/html2pdf.js", "alias": "html2pdf.js" },

                        {
                            "url": "/componentes/biinegi/tree/SitioINEGI_TreeAgeoCheckBox.min.js",
                            "alias": "SitioINEGI_TreeAgeoCheckBox.min.js"
                        }



                        //{ "url": "https://d3js.org/d3.v4.min.js", "alias": "d3.v4.min.js" },

                        //{ "url": "https://d3js.org/topojson.v2.min.js", "alias": "topojson.v2.min.js" },

                        /*                    { "url": "https://cdnjs.cloudflare.com/ajax/libs/tinycolor/1.4.1/tinycolor.js", "alias": "tinycolor.js" },*/

                        //{ "url": "/componentes/mapad3/js/componented3.js", "alias": "componented3.js" },

                        //{ "url": "/componentes/mapad3/js/mapa-d3.js", "alias": "mapa-d3.js" },

                        //{ "url": "/componentes/mapaTematico/js/mapaimprimir.min.js", "alias": "mapaimprimir.min.js" },









                    ];

                }



                _this.libreriasV2(libreriasJS);



                if (document.domain === "localhost") {

                    _this.librerias("./styles/explorador.min.css", "css", "expl16", "explorador.min.css");

                    _this.librerias("http://desarrollowww.inegi.org.mx/componentes/biinegi/styles/calculadoraINP.min.css", "css", "expl17", "calculadoraINP.min.css");

                    _this.librerias("http://desarrollowww.inegi.org.mx/componentes/mapad3v2/css/style.css", "css", "expl18", "style.css");



                } else {

                    _this.librerias("/componentes/biinegi/styles/calculadoraINP.min.css", "css", "expl16", "calculadoraINP.min.css");

                    _this.librerias("/componentes/biinegi/styles/explorador.min.css", "css", "expl17", "explorador.min.css");

                    _this.librerias("/componentes/mapad3v2/css/style.css", "css", "expl18", "style.css");



                }

            },



            librerias: function(libreria, ty, id, arch) {

                var cssId = id;

                var link = "";

                if (!document.getElementById(cssId)) {

                    var head = document.getElementsByTagName('head')[0];

                    if (ty === "css") {

                        link = document.createElement('link');

                        link.rel = 'stylesheet';

                        link.type = 'text/css';

                        link.id = cssId;

                        link.href = libreria;

                        if ($('link[href="' + libreria + '"]').length === 0) {

                            head.appendChild(link);

                        }

                    } else {

                        link = document.createElement('script');

                        link.type = 'text/javascript';

                        link.id = cssId;

                        link.src = libreria;

                        if (libreria.indexOf("d3.v4") !== -1) {

                            link.charset = "utf-8";

                        }

                        if ($('script[src="' + libreria + '"]').length === 0) {

                            head.appendChild(link);

                        }

                    }

                }

            },



            libreriasV2: function(librerias, arch) {

                var jsId = "expl";
                var url_library = "";

                var temp = document.domain == "localhost" ? "http://desarrollowww.inegi.org.mx" : "";

                var head = document.getElementsByTagName('head')[0];

                var scripts = $("script[src]");

                var link = "";



                var siEsta = false;

                for (var l = 0; l < librerias.length; l++) {

                    url_library = temp + librerias[l].url;

                    siEsta = false;

                    if ($('script[src="' + url_library + '"]').length === 0) {

                        for (var s = 0; s < scripts.length; s++) {

                            if (scripts[s].src.indexOf(librerias[l].alias) !== -1) {

                                siEsta = true;

                            }

                        }

                        if (!siEsta) {

                            link = document.createElement('script');

                            link.type = 'text/javascript';

                            link.id = (jsId + l).toString();

                            link.src = temp + librerias[l].url;

                            if (librerias[l].alias.indexOf("d3.v4") !== -1) {

                                link.charset = "utf-8";

                            }

                            head.appendChild(link);

                            siEsta = false;

                        }

                    }

                }



            },

            evento: function() {

                var _this = this;
                var container = _this.container;

                var registra = "newEvento" + container;

                if (document.addEventListener) {

                    document.addEventListener(registra, onFinishExplorador, false);

                } else {

                    document.attachEvent("onclick", onFinishExplorador);

                }

            },

            findBootstrapEnvironment: function() {

                var envs = ['xs', 'sm', 'md', 'lg'];



                $el = $('<div>');

                $el.appendTo($('body'));



                for (var i = envs.length - 1; i >= 0; i--) {

                    var env = envs[i];



                    $el.addClass('hidden-' + env);

                    if ($el.is(':hidden')) {

                        $el.remove();

                        return env

                    }

                };

            },



            registraEvento: function() {

                var _this = this;

                var container = _this.container;

                var modo = _this.findBootstrapEnvironment();

                if (modo !== "xs" && modo !== "sm") {

                    $("button").tooltip({

                        'container': 'body',

                        'placement': 'top'

                    });

                } else {

                    $('[data-toggle="tooltip"]').tooltip("disable");

                }

                var registra = "newEvento" + container;

                var event = "";

                event = document.createEvent("CustomEvent");

                event.initCustomEvent(registra, false, false, {

                    'container': _this.container

                });

                document.dispatchEvent(event);

            },



            escapeRegExp: function(str) {

                return str.replace(/([.*+?^=!:${}()|\[\]\/\\])/g, "\\$1");

            },



            //replaceAll: function (str, find, replace) {

            //    return str.replace(new RegExp(this.escapeRegExp(find), 'g'), replace);

            //},

            expCsvExplorador: function(indicador) {

                var _this = this;

                //var url = C_dominioBuscador + "app/indicadores/exportacion.aspx?cveser=" + indicador + "&ag=" + expl_ageoCmb + "&bie=false&aamin=1900&aamax=9999&ordena=a&ordenaPeriodo=ap&orientacion=v&frecuencia=Todo&estadistico=false&esquema=&bdesplaza=False&FileFormat=csv&tc=indicadorVertical&subapp=&tematica=6&name=Estados%20Unidos%20Mexicanos";

                var param_tematica = expl_tematica !== "inp" ? (window.location.href.toLowerCase().indexOf("estructura.aspx") !== -1 ? "0" : expl_tematica) : expl_tematica;



                var url = C_dominioBuscador + "app/indicadores/exportacion.aspx?cveser=" + indicador + "&ag=" + expl_ageoCmb + "&bie=" + expl_bie + "&aamin=1900&aamax=9999&ordena=a&ordenaPeriodo=ap&orientacion=v&frecuencia=Todo&estadistico=false&esquema=&bdesplaza=False&FileFormat=csv&tc=indicadorVertical&subapp=&tematica=" + param_tematica + "&name=" + expl_nombre;

                //document.location.href = url;

                // _this.iframExporta(url);



                var win = window.open(url, "_parent", false);

                win.onload = function() {

                    win.close();

                };

            },



            trataExportacion: function(formato, indicador, contenedor, precision) {

                var _this = this;



                //14/12/2022

                //se realiza ajuste para ver si el cuadro tiene notas (colores, caso precision y cobertura)

                var id_ = "divReglasPrecisionExportdivT" + contenedor.replace("#", "");

                var infoExtra = document.getElementById(id_) !== undefined ? (document.getElementById(id_) !== null ? ($("#" + id_).attr("informacion_extra") === "1" ? true : false) : false) : false;



                if (formato === "pdf") {

                    _this.exportaPDF(contenedor);

                } else {

                    //if (precision === true) {

                    if (infoExtra === true) {

                        // el llamado el exportacionexcel

                        switch (formato) {

                            case "xls":

                                _this.expExcelExplorador(contenedor);

                                break;

                            case "csv":

                                _this.expCSVExplorador(contenedor);

                        }

                    } else {

                        // el llamado a la url

                        switch (formato) {

                            case "xls":

                                _this.expXlsExplorador(indicador);

                                break;

                            case "csv":

                                _this.expCsvExplorador(indicador);

                        }

                    }

                }

            },

            expXlsExplorador: function(indicador) {

                var _this = this;



                var param_tematica = expl_tematica !== "inp" ? (window.location.href.toLowerCase().indexOf("estructura.aspx") !== -1 ? "0" : expl_tematica) : expl_tematica;

                //var url = C_dominioBuscador + "app/indicadores/exportacion.aspx?cveser=" + indicador + "&ag=" + expl_ageoCmb + "&bie=false&aamin=1900&aamax=9999&ordena=a&ordenaPeriodo=ap&orientacion=v&frecuencia=Todo&estadistico=false&esquema=&bdesplaza=False&FileFormat=xls&tc=indicadorVertical&subapp=&tematica=6&name=Estados%20Unidos%20Mexicanos";

                var url = C_dominioBuscador + "app/indicadores/exportacion.aspx?cveser=" + indicador + "&ag=" + expl_ageoCmb + "&bie=" + expl_bie + "&aamin=1900&aamax=9999&ordena=a&ordenaPeriodo=ap&orientacion=v&frecuencia=Todo&estadistico=false&esquema=&bdesplaza=False&FileFormat=xls&tc=indicadorVertical&subapp=&tematica=" + param_tematica + "&name=" + expl_nombre;

                //document.location.href = url;

                //_this.iframExporta(url);



                var win = window.open(url, "_parent", false);

                win.onload = function() {

                    win.close();

                };



            },



            iframExporta: function(url) {

                var control = document.getElementById("ifExportaMC");

                if (control === null) {

                    var exportFrame = document.createElement("IFRAME");

                    exportFrame.id = "ifExporta";

                    exportFrame.src = url;

                    exportFrame.width = 0;

                    exportFrame.height = 0;

                    document.body.appendChild(exportFrame);

                } else {

                    control.src = url;

                }

            },

            exportaPDF: function(contenedor) {

                var _this = this;

                var ID = _this.id.replace("divMetadatoExpl", "");



                //a pdf

                var anchoTabla = $("#divT" + ID).width() + 50;

                var altoTabla = $("#divT" + ID).height() + 50;



                //var pdf = new jsPDF('p', 'pt', [anchoTabla, altoTabla]);

                //var canvas = pdf.canvas;

                //canvas.width = 8.5 * 72;



                var pdf = new jsPDF('p', 'pt', 'a4');

                pdf.canvas.height = altoTabla;

                pdf.canvas.width = anchoTabla;



                html2canvas($("#divT" + ID)[0], {

                    onrendered: function(canvas) {

                        document.body.appendChild(canvas);

                        var ctx = canvas.getContext('2d');

                        ctx.scale(1, 1);

                        var imgData = canvas.toDataURL("image/png", 1.0);

                        var width = canvas.width;

                        var height = canvas.clientHeight;

                        pdf.addImage(imgData, 'PNG', 20, 20, (width - 10), (height));

                    }

                });





                setTimeout(function() {

                    pdf.save('Banco de Indicadores.pdf');

                }, 2000);





            },

            expExcelExplorador: function(contenedor) {

                var _this = this;

                var ID = _this.id.replace("divMetadatoExpl", "");

                //var ID = contenedor.replace("#divMetadatoExpl", "");

                var ua = window.navigator.userAgent;

                var msie = ua.indexOf("MSIE ");

                if (msie > 0 || !!navigator.userAgent.match(/Trident.*rv\:11\./)) {

                    this.expExcelExploradorIE(contenedor);

                } else {

                    var tableToExcel = (function() {

                        var uri = 'data:application/vnd.ms-excel;base64,'

                            ,
                            template = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40"><head><!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>{worksheet}</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]--></head><body><table>{table}</table></body></html>'

                            ,
                            base64 = function(s) {

                                return window.btoa(unescape(encodeURIComponent(s)));

                            }

                            ,
                            format = function(s, c) {

                                return s.replace(/{(\w+)}/g, function(m, p) {
                                    return c[p];
                                });

                            };

                        return function(table, name) {

                            if (!table.nodeType) table = document.getElementById(table);

                            var ctx = {

                                worksheet: name || 'Worksheet',
                                table: table.innerHTML

                            };

                            var blob = new Blob([format(template, ctx)]);

                            var blobURL = window.URL.createObjectURL(blob);

                            return blobURL;

                        };

                    })();



                    var isFirefox = typeof InstallTrigger !== 'undefined';

                    var uri = 'data:application/vnd.ms-excel;base64,'

                        ,
                        template = '<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40"><meta http-equiv="content-type" content="application/vnd.ms-excel; charset=UTF-8"><head><!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>{worksheet}</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]--></head><body><table>{table}</table></body></html>'

                        ,
                        base64 = function(s) {

                            return window.btoa(unescape(encodeURIComponent(s)));

                        }

                        ,
                        format = function(s, c) {

                            return s.replace(/{(\w+)}/g,

                                function(m, p) {

                                    return c[p];

                                });

                        };



                    var table = document.getElementById('divDatosdivT' + ID);

                    var divMetadato = document.getElementById("divMetadatoExpl" + ID);

                    var tituloInegi = expl_idioma === "en" ? "National Institute of Statistics and Geography (INEGI)" : "Instituto Nacional de Estadística y Geografía (INEGI)";

                    var tituloBanco = JSON.parse(expl_bie) === true ? expl_idioma === "en" ? "Economic Information Bank (BIE)" : "Banco de Información Económica (BIE)" : expl_idioma === "en" ? "Bank Indicators" : "Banco de Indicadores";

                    var tituloFecha = (expl_idioma === "en") ? "Consult Date: " : "Fecha de consulta: ";



                    var tableName = "<table>";

                    tableName += "<tr><td colspan='2'><H4>" + tituloInegi + "</H4></td></tr>";

                    tableName += "<tr><td colspan='2'><H5>" + tituloBanco + "</H5></td></tr>";

                    tableName += "<tr><td colspan='2'>" + tituloFecha + this.getDateF() + "</td></tr>";



                    var x = document.getElementById("nombreInd" + ID) !== null ? document.getElementById("nombreInd" + ID).innerHTML : "";

                    var y = document.getElementById("titulo_ind" + ID) !== null ? document.getElementById("titulo_ind" + ID).innerHTML : "";

                    var um = document.getElementById("exp_" + ID).innerText.trim();

                    //tableName += "<tr><td colspan='2'><b>" + x + " " + y + "</b></td></tr>";

                    tableName += "<tr><td colspan='2'><b>" + x + " " + um + "</b></td></tr>";

                    tableName += "<tr><td></td></tr>";

                    tableName += "</table>";

                    //var metadatoHtml = this.replaceAll(divMetadato.innerHTML, '<div data-role="none" class="m_titulos">', '<div data-role="none" class="m_titulos"><b>');

                    //var metadatoHtml2 = this.replaceAll(metadatoHtml, '</div><div data-role="none" class=" m_textos"', '</b></div><div data-role="none" class=" m_textos"');

                    //var metadatoHtml3 = this.replaceAll(metadatoHtml2, '</div><div data-role="none" class="  m_textos"', '</b></div><div data-role="none" class=" m_textos"');

                    //var ctx = { worksheet: name || 'Worksheet', table: tableName + table.innerHTML + "<br\>" + metadatoHtml3 }



                    var htmlExportacion = metadatoControlV3("#divMetadatoExpl" + ID).getMetadatoExp();

                    //var cuadroNotas = document.getElementById("divReglasPrecisiondivT" + ID);

                    var cuadroNotas = document.getElementById("divReglasPrecisionExportdivT" + ID);



                    cuadroNotas.style.border = "1px solid #333";



                    //var ctx = { worksheet: name || 'Worksheet', table: tableName + table.innerHTML + "<br\>" + htmlExportacion + "<br\>" + cuadroNotas.innerHTML };

                    var ctx = {

                        //worksheet: "Página 1" || 'Worksheet', table: tableName + table.innerHTML + "<br\>" + htmlExportacion + "<br\>" + cuadroNotas.innerHTML

                        worksheet: "Página 1" || 'Worksheet',
                        table: tableName + table.innerHTML + "<br\>" + cuadroNotas.innerHTML + "<br\>" + htmlExportacion

                    };



                    var link = "";

                    if (isFirefox) {

                        link = document.createElement("a");

                        link.id = "clic_" + ID;

                        document.body.appendChild(link);

                        link.download = "Indicadores" + this.getDateF2() + ".xls";

                        link.href = uri + base64(format(template, ctx));

                        link.click();

                    } else {

                        link = document.createElement("a");

                        link.download = "Indicadores" + this.getDateF2() + ".xls";

                        link.href = uri + base64(format(template, ctx));

                        link.id = "clic_" + ID;

                        link.click();



                        //$("#clic_"+ID ).trigger("click");

                    }



                }



            },



            expCSVExplorador: function(contenedor) {

                var _this = this;

                var ID = _this.id.replace("divMetadatoExpl", "");

                var tablaHtml = null;





                var cuadroCifras = document.getElementById("tableCifrasdivT" + ID);

                var cifrasBodyRows = cuadroCifras.rows;



                var cuadroNotas = document.getElementById("tableReglasPrecisiondivT" + ID);

                var notasBodyRows = cuadroNotas.rows;



                var jumpLine = "\n";

                tablaHtml = document.getElementById('tableStatcontGraficadivT' + ID) || document.getElementById('tableStatdivT' + ID);

                // definicion de los elementos principales: tabla html de datos 

                var tablaHeader = tablaHtml.rows[0]

                var tablaHeaderRows = tablaHeader.children;

                var tablaBodyRows = tablaHtml.rows;

                var strContentCSV = "";

                // var strContentCSV = "data:text/csv;charset=utf-8,";



                // agregamos encabezado titulos

                strContentCSV += "Instituto Nacional de Estadística y Geografía" + jumpLine + jumpLine;

                strContentCSV += "Banco de Indicadores" + jumpLine + jumpLine;

                strContentCSV += "Fecha de consulta:" + this.getDateF() + jumpLine + jumpLine + jumpLine;



                //Extraemos los valores de la tabla html para meterlos en un string separados por coma

                //for (var r = 0; r < tablaBodyRows.length; r++) { // tr filas

                //    var aTdCols = tablaBodyRows[r].children;

                //    var aTdColsTotal = aTdCols.length;

                //    strContentCSV += jumpLine;

                //    for (var c = 0; c < aTdColsTotal; c++) { // tds columnas

                //        var nv = (aTdCols[c].innerHTML.indexOf(".") != -1) ? aTdCols[c].innerHTML.replace(/,/g, "") : aTdCols[c].innerHTML;

                //        console.log(nv)

                //        strContentCSV += nv + ","

                //    }

                //}



                //Se corrige 19072023

                for (var r = 0; r < tablaBodyRows.length; r++) { // tr filas

                    var aTdCols = tablaBodyRows[r].children;

                    var aTdColsTotal = aTdCols.length;

                    strContentCSV += jumpLine;

                    for (var c = 0; c < aTdColsTotal; c++) { // tds columnas

                        var nv = (aTdCols[c].innerText.indexOf(".") != -1) ? aTdCols[c].innerText.replace(/,/g, "") : aTdCols[c].innerText.indexOf(",") != -1 ? aTdCols[c].innerText.replace(/,/g, "") : aTdCols[c].innerText;

                        /*                    console.log(nv)*/

                        strContentCSV += nv + ","

                    }

                }



                strContentCSV += jumpLine;



                if (cifrasBodyRows.length > 0 || notasBodyRows.length > 0) {

                    strContentCSV += "Notas y Llamadas";

                }



                strContentCSV += jumpLine;



                for (var ci = 0; ci < cifrasBodyRows.length; ci++) { // tr filas

                    var aTdCols_cifras = cifrasBodyRows[ci].children;

                    var aTdColsTotal_cifras = aTdCols_cifras.length;

                    if (cifrasBodyRows[ci].innerText !== "") {

                        strContentCSV += jumpLine;

                    }

                    for (var cin = 0; cin < aTdColsTotal_cifras; cin++) { // tds columnas

                        var nvcifras = (aTdCols_cifras[cin].innerText.indexOf(",") != -1 ? aTdCols_cifras[cin].innerText.replace(/,/g, " ") : aTdCols_cifras[cin].innerText);

                        strContentCSV += nvcifras + ","

                    }

                }



                strContentCSV += jumpLine;



                for (var n = 0; n < notasBodyRows.length; n++) { // tr filas

                    var aTdCols_notas = notasBodyRows[n].children;

                    var aTdColsTotal_notas = aTdCols_notas.length;

                    if (notasBodyRows[n].innerText !== "") {

                        strContentCSV += jumpLine;

                    }

                    for (var cn = 0; cn < aTdColsTotal_notas; cn++) { // tds columnas

                        var nvnotas = (aTdCols_notas[cn].innerText.indexOf(",") != -1 ? aTdCols_notas[cn].innerText.replace(/,/g, " ") : aTdCols_notas[cn].innerText);

                        strContentCSV += nvnotas + ","

                    }

                }

                /*            strContentCSV += cuadroNotas;*/





                // Genera el enlace al vuelo para la descarga del csv

                // Añade nombre

                // Al final elimina el link del html

                var linkFile = document.createElement("a");

                var blob = new Blob(["\ufeff", strContentCSV]);

                var url = URL.createObjectURL(blob);

                linkFile.href = url;

                linkFile.download = "Indicadores" + this.getDateF2() + ".csv";;

                document.body.appendChild(linkFile);

                linkFile.click();

                document.body.removeChild(linkFile);

            },



            expExcelExploradorIE: function(componente) {

                var _this = this;

                var ID = componente.replace("#divMetadatoExpl", "");

                var ua = window.navigator.userAgent;

                var msie = ua.indexOf("MSIE ");



                if (msie > 0 || !!navigator.userAgent.match(/Trident.*rv\:11\./)) {

                    //var tab_text = "<table border='2px'><tr bgcolor='#87AFC6'>";

                    var tab_text = "<table border='2px'><tr >";

                    var textRange;
                    var j = 0;

                    var tituloInegi = expl_idioma === "en" ? "National Institute of Statistics and Geography (INEGI)" : "Instituto Nacional de Estadística y Geografía (INEGI)";

                    var tituloBanco = expl_idioma === "en" ? "Bank Indicators" : "Banco de Indicadores";

                    var tituloFecha = expl_idioma === "en" ? "Consult Date: " : "Fecha de consulta: ";



                    tab_text += "<tr><td><H4>" + tituloInegi + "</H4></td></tr>";

                    tab_text += "<tr><td><H5>" + tituloBanco + "</H5></td></tr>";

                    tab_text += "<tr><td>" + tituloFecha + this.getDateF() + "</td></tr>";



                    var x = document.getElementById("nombreInd" + ID) !== null ? document.getElementById("nombreInd" + ID).innerHTML : "";

                    var y = document.getElementById("titulo_ind" + ID) !== null ? document.getElementById("titulo_ind" + ID).innerHTML : "";



                    tab_text += "<tr><td>" + x + " " + y + "</td></tr>";



                    tab_text += "<tr><td></td></tr>";

                    tab = document.getElementById('tableStatdivT' + ID);

                    tab_text += "<tr>";

                    for (j = 0; j < tab.rows.length; j++) {

                        tab_text = tab_text + tab.rows[j].innerHTML + "</tr>";

                    }



                    tab_text = tab_text + "<tr><td>";

                    tab_text = tab_text + document.getElementById("divMetadatoExpl" + ID).innerHTML + "</td></tr>";

                    tab_text = tab_text + "</table>";

                    tab_text = tab_text.replace(/<A[^>]*>|<\/A>/g, "");

                    tab_text = tab_text.replace(/<img[^>]*>/gi, "");

                    tab_text = tab_text.replace(/<input[^>]*>|<\/input>/gi, "");



                    ua = window.navigator.userAgent;

                    msie = ua.indexOf("MSIE");

                    var w = window.open();



                    w.document.write(tab_text);

                    w.document.close();



                    sa = w.document.execCommand("SaveAs", true, "Indicadores" + this.getDateF2() + ".xls");

                    w.document.write("");

                    w.document.close();

                    return sa;

                } else {

                    this.expExcelExplorador(componente);

                    return null;

                }

            },



            getDateF: function() {

                var today = new Date();

                var dd = today.getDate();

                var mm = today.getMonth() + 1; //January is 0!

                var yyyy = today.getFullYear();

                Number.prototype.padLeft = function(base, chr) {

                    var len = (String(base || 10).length - String(this).length) + 1;

                    return len > 0 ? new Array(len).join(chr || '0') + this : this;

                };



                var hh = today.getHours().padLeft();

                var nn = today.getMinutes().padLeft();

                var ss = today.getSeconds().padLeft();



                if (dd < 10) {

                    dd = '0' + dd;

                }



                if (mm < 10) {

                    mm = '0' + mm;

                }

                var todayFormated = dd + '/' + mm + '/' + yyyy + " " + hh + ":" + nn + ":" + ss;

                return todayFormated;

            },



            getDateF2: function() {

                var today = new Date();

                var dd = today.getDate();

                var mm = today.getMonth() + 1; //January is 0!

                var yyyy = today.getFullYear();

                Number.prototype.padLeft = function(base, chr) {

                    var len = (String(base || 10).length - String(this).length) + 1;

                    return len > 0 ? new Array(len).join(chr || '0') + this : this;

                };

                var hh = today.getHours().padLeft();

                var nn = today.getMinutes().padLeft();

                var ss = today.getSeconds().padLeft();



                if (dd < 10) {

                    dd = '0' + dd;

                }

                if (mm < 10) {

                    mm = '0' + mm;

                }

                var todayFormated = dd + mm + yyyy + hh + nn + ss;

                return todayFormated;

            },



            setSizeMCMapa: function() {

                var _this = this;

                //if (document.URL.toLowerCase().indexOf("app/areasgeograficas/") != -1) {

                if (document.getElementById("divMapaExpl" + _this.id).style.display !== "none") {

                    var ancho = $(window).width();

                    if (ancho < 1000) {

                        /* var altura = parseInt($("#divGenM_componenteMapa" + _this.id).height()) + 500;*/

                        var altura = parseInt($("#divGearcomponenteMapa" + _this.id).height()) + 500;

                        var esCadena = isNaN(altura);

                        if (esCadena === false) {

                            $("#divMapaExpl" + _this.id).height(altura);

                        } else {

                            /*                        $("#divMapaExpl" + _this.id).height(700);*/

                            /* $("#divMapaExpl" + _this.id).height(790);*/

                            $("#divMapaExpl" + _this.id).height("auto");

                        }

                        document.getElementById("divMapaExpl" + _this.id).style.display = "block";

                    } else {

                        $("#divMapaExpl" + _this.id).height(500);

                        document.getElementById("divMapaExpl" + _this.id).style.display = "inline";

                    }



                    if (document.URL.toLowerCase().indexOf("app/buscador/") !== -1) {

                        if (document.getElementById("cargaMapa") !== null) {

                            document.getElementById("cargaMapa").style.display = "none";

                        }

                    }



                }

                //}

            }

        };

    if (!window.exploradorDatos) {

        window.exploradorDatos = exploradorDatos;

    }

})();



$(window).resize(function() {

    setSizesMapa();

});



function setSizesMapa() {

    if (document.URL.toLowerCase().indexOf("app/indicadores/") !== -1) {

        if (document.getElementById("FastViewContainer") !== undefined) {

            if (document.getElementById("FastViewContainer") !== null) {

                if (document.getElementById("FastViewContainer").style.display === "block") {

                    var ID = "divfastview";

                    if (document.getElementById("divMapaExpl" + ID).style.display !== "none") {

                        var ancho = $(window).width();

                        if (ancho < 1000) {

                            /* var altura = parseInt($("#divGenM_componenteMapa" + ID).height()) + 500;*/

                            var altura = parseInt($("#divGearcomponenteMapa" + ID).height()) + 500;

                            var esCadena = isNaN(altura);

                            if (esCadena === false) {

                                $("#divMapaExpl" + ID).height(altura);

                            } else {

                                $("#divMapaExpl" + ID).height(700);

                            }

                            document.getElementById("divMapaExpl" + ID).style.display = "block";

                        } else {

                            $("#divMapaExpl" + ID).height(500);

                            document.getElementById("divMapaExpl" + ID).style.display = "inline";

                        }

                    }

                }

            }

        }

    }

}



//regreso del evento para combos de áreas geográficas

function onCliCombo(e) {

    var display = exploradorDatos(e.detail.contenedor).validaComparativo();

    var hayPrecision = JSON.parse(document.getElementById("precision_" + e.detail.id).innerHTML.trim());



    if (expl_desglose === "4") {

        if (expl_vistaInicial === "grafica" && expl_selecAgeo === true) {



            if (display !== "none") {

                $("#btn_comparativo" + e.detail.id).show();

            }

            expl_ageo = e.detail.ageo;

            //12072024

            /*expl_desglose = expl_desglose === "4" ? "2" : expl_desglose;*/

            exploradorDatos(e.detail.contenedor).cargaInicial(expl_vistaInicial, e.detail.indicador);

        } else {

            if (display !== "none") {

                $("#btn_comparativo" + e.detail.id).show();

            }

            expl_ageo = e.detail.ageo;

            //12072024

            /*expl_desglose = expl_desglose === "4" ? "2" : expl_desglose;*/

            exploradorDatos(e.detail.contenedor).cargaInicial(expl_vistaInicial, e.detail.indicador);

        }

    } else {



        if (expl_vistaInicial !== "grafica" && expl_selecAgeo === true) {

            if (display !== "none") {

                $("#btn_comparativo" + e.detail.id).show();

            }

            expl_ageo = e.detail.ageo;

            expl_desglose = expl_desglose === "4" ? "2" : expl_desglose;

            exploradorDatos(e.detail.contenedor).cargaInicial(expl_vistaInicial, e.detail.indicador);

        }

        if (hayPrecision) {

            //30/06/2025

            expl_ageo = e.detail.ageo;

            expl_desglose = expl_desglose === "4" ? "2" : expl_desglose;



            exploradorDatos(e.detail.contenedor).cargaInicial(expl_vistaInicial, e.detail.indicador);

        }





        //29012026

        if (display === "none") {

            $("#btn_comparativo" + e.detail.id).hide();

        }

    }

}



function onMultiChckAgeo(e) {

    var display = exploradorDatos(e.detail.contenedor).validaComparativo();



    if (e.detail.continua === "true") {

        expl_pais = true;

        expl_selecAgeo = false;

        exploradorDatos("#" + e.detail.alterno).cargaInicial(expl_vistaInicial, e.detail.indicador);

    } else {

        if (display !== "none") {

            $("#btn_comparativo" + e.detail.alterno).show();

        }

        expl_ageomult = e.detail.ageo;



        //Lllamado de ageo para todos (metadato, tabla, grafica)

        /*    expl_ageo = expl_ageomult.length > 8 ? expl_ageomult.substring(0, 8) : expl_ageomult;*/

        if (e.detail.pais !== "true") {

            expl_ageo = exploradorDatos("#" + e.detail.alterno).traeCheck(expl_ageomult);

        }

        //



        expl_desglose = expl_desglose === "4" ? "2" : expl_desglose;

        exploradorDatos("#" + e.detail.alterno).cargaInicial(expl_vistaInicial, e.detail.indicador);



        //Trata combo área geográfica normal

        var ageo_select, trata;

        if (e.detail.pais !== "true") {

            ageo_select = document.getElementById("combo_enti_" + e.detail.alterno).value;

            //trata = expl_ageo.length > 8 ? expl_ageo.substring(0, 8) : expl_ageo;

            trata = expl_ageo;

            if (ageo_select !== trata) {

                exploradorDatos("#" + e.detail.alterno).construyeCombosAgeo(expl_ageo, e.detail.indicador);

            }

        } else {

            //Pais

            expl_pais = true;

            ageo_select = e.detail.ageo.split(",")[e.detail.ageo.split(",").length - 1];

            //trata = expl_ageo.length > 8 ? expl_ageo.substring(0, 8) : expl_ageo;

            trata = expl_ageo;

            expl_ageo = exploradorDatos("#" + e.detail.alterno).traeCheck(expl_ageomult);

            if (ageo_select !== trata) {

                exploradorDatos("#" + e.detail.alterno).construyeCombosAgeo(ageo_select, e.detail.indicador);

            }



        }

    }

}



(function() {

    var about = function() {

    }

    var areaGeo_Component = function(params) {

        return new Library(params);

    };

    var Library = function(params) {

        if (params) {

            configura(params).init();

            var selector = document.querySelectorAll(params),

                i = 0;

            this.length = selector.length;

            this.id = selector[this.length - 1].id;

            this.dominio = C_dominio;

            this.tk = C_token;

            this.servicio = C_direccionServicio_V + "_" + API_V;

            this.container = params;

            for (; i < this.length; i++) {

                this[i] = selector[i];

            }

            return this;

        } else {

            return about();

        }

    };

    areaGeo_Component.fn = Library.prototype =

        {

            init: function(ageo, ind, desglose, filtrosAdicionales, tematica, ty, content, seleccion) {

                var _this = this;

                //var coberGeo = "0700";

                //var param_desglose = coberGeo !== "null" ? "null" : desglose;

                //var param_ageo = param_desglose !== "null" ? "null" : coberGeo;



                //var param_desglose = "null";

                //var param_desglose = expl_desglose === "4" ? "3" : expl_desglose;

                var param_desglose = expl_desglose;



                //12072024

                //expl_desglose = expl_desglose === "4" ? "3" : expl_desglose;





                //var temp_ageo = desglose === "99" || desglose === "26" || desglose === "9" ? ageo : ageo;

                //var param_ageo = desglose === "99" || desglose === "26" || desglose === "9" ? ageo : (temp_ageo === "0" || temp_ageo === "00" ? temp_ageo : temp_ageo.length === 5 ? temp_ageo.substring(0, 2) : temp_ageo.substring(0, 1));

                //var param_seleccion = desglose === "99" || desglose === "26" || desglose === "9" ? seleccion : seleccion;



                var temp_ageo = desglose === "99" || desglose === "26" || desglose === "9" ? ageo : ageo;



                //

                var param_ageo = desglose === "99" || desglose === "26" || desglose === "9" ? ageo : (temp_ageo.length == 4 ? temp_ageo : "0");

                var param_seleccion = desglose === "99" || desglose === "26" || desglose === "9" ? seleccion : seleccion;





                _this.creaEvento();

                _this.generaComponente(param_desglose, ind, content, param_ageo, tematica, filtrosAdicionales, ty, param_seleccion);

            },

            creaEvento: function() {

                var registra = "newEventoCombos";

                if (document.addEventListener) {

                    document.addEventListener(registra, onCliCombo, false);

                } else {

                    document.attachEvent("onclick", onCliCombo);

                }

            },

            generaComponente: function(desglose, indicador, content, ageo, tematica, filtrosAd, ty, ageoSeleccion) {

                var _this = this;

                var contenedor = _this.container;

                var entra = false;

                var html = "";

                //if (desglose !== "1" || desglose === "null") {

                if (expl_desglose !== "1" && expl_desglose !== "99" && expl_desglose !== "26" && expl_desglose !== "9" || expl_desglose === "null") {

                    entra = true;

                    html += "<div class=\"col-xs-12 col-md-6\">";

                    html += "<div class=\"row\" style=\"padding:10px 0px 10px 0px\">";

                    if (expl_desglose === "2" || expl_desglose === "4") {

                        html += "<div class=\"col-sm-12 col-md-6\">";

                        html += "<select id=\"combo_enti_" + _this.id + "\" class=\"form-control\" onchange=\"javascript:areaGeo_Component('" + contenedor + "').goComboEnt(this.value,'" + indicador + "','" + desglose + "','" + tematica + "','" + ageoSeleccion + "');\"></select>";

                        html += " </div>";

                    }

                    if (expl_desglose === "3" || expl_desglose === "null") {

                        html += "<div class=\"col-sm-12 col-md-6\" style=\"padding-top:5px;\">";

                        html += "<select  id=\"combo_enti_" + _this.id + "\" class=\"form-control\" onchange=\"javascript:areaGeo_Component('" + contenedor + "').goComboEnt(this.value,'" + indicador + "','" + desglose + "','" + tematica + "','" + ageoSeleccion + "');\"></select>";

                        html += " </div>";



                        html += "<div class=\"col-sm-12 col-md-6\" style=\"padding-top:5px;\">";

                        html += "<select style=\"display:none;\" id=\"combo_muni_" + _this.id + "\" class=\"form-control\" onchange=\"javascript:areaGeo_Component('" + contenedor + "').goComboMun(this.value,'" + indicador + "');\"></select>";

                        html += " </div>";

                    }



                    html += "</div>"; //row

                    html += "</div>"; //col-xs-12

                } else {

                    /* if (filtrosAd === "0" && ageo === "null" && indicador === "null") {*/

                    if (desglose === "1" && tematica === "3" || desglose === "99" && tematica === "3" || desglose === "26" && tematica === "3" || desglose === "9" && tematica === "3") {

                        entra = true;

                        //para mostrar menu de categorias de áreas geográficas

                        html += "<div class=\"col-xs-12 col-md-6\">";

                        html += "<div class=\"row\" style=\"padding:10px 0px 10px 0px\">";



                        html += "<div class=\"col-sm-12 col-md-6\">";

                        html += "<select style=\"display:none;\" id=\"combo_cate_" + _this.id + "\" class=\"form-control\" onchange=\"javascript:areaGeo_Component('" + contenedor + "').goComboCat(this.value,'" + indicador + "','" + desglose + "','" + tematica + "','" + filtrosAd + "');\"></select>";

                        html += " </div>";



                        html += "<div class=\"col-sm-12\" style=\"padding-top:5px;\">";

                        html += "<select  style=\"display:none;\" id=\"combo_enti_" + _this.id + "\" class=\"form-control\" onchange=\"javascript:areaGeo_Component('" + contenedor + "').goComboEnt(this.value,'" + indicador + "','" + desglose + "','" + tematica + "','" + ageoSeleccion + "');\"></select>";

                        html += " </div>";



                        html += "<div class=\"col-sm-12\" style=\"padding-top:5px;\">";

                        html += "<select style=\"display:none;\" id=\"combo_muni_" + _this.id + "\" class=\"form-control\" onchange=\"javascript:areaGeo_Component('" + contenedor + "').goComboMun(this.value,'" + indicador + "');\"></select>";

                        html += " </div>";



                        html += "</div>"; //row

                        html += "</div>"; //col-xs-12

                    }

                }

                if (entra) {

                    document.getElementById(content).innerHTML = html;

                    _this.llamaAPI(ageo, indicador, desglose, tematica, filtrosAd, ty, ageoSeleccion, true);

                } else {

                    exploradorDatos(_this.container).cargaInicial(expl_vistaInicial, indicador);

                }



                //document.getElementById(content).innerHTML = html;

                //_this.llamaAPI(ageo, indicador, desglose, tematica, filtrosAd, ty, ageoSeleccion);

            },

            llamaAPI: function(ageo, ind, desglose, tematica, filtrosAd, ty, ageoSeleccion, inicial) {

                var _this = this;

                var busqueda = "null";

                filtrosAd = "1";

                //var tempAgeo = desglose === "4" ?"null" :  desglose === "1" && tematica === "3" ? "null" : (desglose === "99" || desglose === "26" && tematica === "3" ? "null" : desglose === "9" && tematica === "3" ? "null" : ageo);

                var tempAgeo = desglose === "4" ? "null" : desglose === "1" && tematica === "3" ? "null" : (desglose === "99" || desglose === "26" && tematica === "3" ? "null" : desglose === "9" && tematica === "3" ? "null" : ageo == "0" ? "null" : ageo);

                var ruta = _this.servicio + '/API.svc/CatalogoAreaGeograficaV3/' + tempAgeo + '/' + ind + '/' + busqueda + '/null/' + tematica + '/' + filtrosAd + '/json/' + _this.tk + '?callback=?';



                $.getJSON(ruta, null, function(data) {



                    //29012026

                    if (data[0].AREAS_GEOGRAFICAS_DEPENDIENTES.length === 1) {

                        document.getElementById("uno_" + _this.id).innerText = "true";

                    }



                    if (ty == "combos") {

                        //if (filtrosAd == "0" && ageo === "null" && ind === "null") {

                        if (desglose === "1" && tematica === "3" || desglose === "99" || desglose === "26" && tematica === "3") { //detecta si hay paises

                            var lista;

                            if (desglose === "9" || desglose === "99" || desglose === "26") {

                                lista = data[0].AREAS_GEOGRAFICAS_DEPENDIENTES.sort(_this.ordenaJsonV2("NOMBRE"));

                            } else {

                                lista = data[0].AREAS_GEOGRAFICAS_DEPENDIENTES.sort(_this.ordenaJson("UBICACION_GEOGRAFICA"));

                            }

                            //if (lista.length == 1) {

                            //    $.getJSON(ruta, null, function (datos) {

                            //        _this.pintaCombos(datos, ageo, ind, ageoSeleccion, desglose, tematica);

                            //        $("#combo_enti_" + _this.id).show();

                            //    });

                            //}

                            //else {

                            if (lista.length > 1) {

                                //para mostrar menu de categorias de áreas geográficas

                                _this.pintaCategorias(lista, ind, tematica, ageo);

                            }

                        } else {

                            _this.pintaCombos(data, ageo, ind, ageoSeleccion, desglose, tematica, inicial);

                        }

                    }

                });

            },

            ordenaJson: function(property) {

                var sortOrder = 1;

                if (property[0] === "-") {

                    sortOrder = -1;

                    property = property.substr(1);

                }

                return function(a, b) {

                    var result = (a[property] < b[property]) ? -1 : (a[property] > b[property]) ? 1 : 0;

                    return result * sortOrder;

                }

            },

            ordenaJsonV2: function(property) {

                var sortOrder = 1;

                var aA, bB;

                if (property[0] === "-") {

                    sortOrder = -1;

                    property = property.substr(1);

                }



                return function(a, b) {

                    aA = (a[property]).normalize("NFD").replace(/[\u0300-\u036f]/g, "");

                    bB = (b[property]).normalize("NFD").replace(/[\u0300-\u036f]/g, "");



                    var result = (aA < bB) ? -1 : (aA > bB) ? 1 : 0;

                    return result * sortOrder;

                }

            },

            vaciarCombo: function(nombrecombo) {

                var combo = document.getElementById(nombrecombo);

                while (combo.options.length > 0) {

                    combo.options[combo.options.length - 1] = null;

                }

            },

            goComboCat: function(ageo, indicador, desglose, tematica, filtrosAd) {

                var _this = this;

                expl_inicia = false;

                /*_this.llamaAPI(ageo, indicador, "null", tematica, "1", "combos", "null");*/

                _this.detectedBoton(ageo, indicador, "combo_cate_");

                expl_ageoCmb = ageo;

            },

            goComboEnt: function(entidad, indicador, desglose, tematica, seleccion) {

                var _this = this;

                expl_inicia = false;

                //var param_desglose = entidad.length > 8 ? "3" : desglose;





                //if (param_desglose === "3" || param_desglose == "null") {

                if (expl_desglose === "3") {

                    //12072024

                    if (desglose === "4") {

                        $("#combo_muni_" + _this.id).hide();

                        expl_esMunicipal = false;

                        _this.detectedBoton(entidad, indicador, "combo_enti_");

                    } else {

                        if (entidad !== "0" && entidad !== "00") {

                            $("#combo_muni_" + _this.id).show();

                            //_this.construyeCombosAgeo(entidad, indicador);

                            var param_entidad = seleccion.length > 8 ? entidad.substring(0, 8) : entidad;

                            _this.llamaAPI(param_entidad, indicador, expl_desglose, tematica, "1", "combos", seleccion, false);

                        } else {

                            //Nacional

                            $("#combo_muni_" + _this.id).hide();

                            expl_esMunicipal = false;

                            _this.detectedBoton(entidad, indicador, "combo_enti_");

                        }

                    }

                } else {

                    _this.detectedBoton(entidad, indicador, "combo_enti_");

                }

                expl_ageoCmb = entidad;

            },

            goComboMun: function(municipio, indicador) {

                var _this = this;

                expl_inicia = false;

                expl_esMunicipal = true;

                var areageo = (municipio).toString();

                expl_ageoCmb = areageo;

                _this.detectedBoton(areageo, indicador, "combo_muni_");

            },

            detectedBoton: function(ageo, indicador, ty) {

                var _this = this;



                var registra = "newEventoCombos";

                var event = "";

                event = document.createEvent("CustomEvent");

                event.initCustomEvent(registra, false, false, {

                    'id': _this.id,

                    'contenedor': _this.container,

                    'ageo': ageo,

                    'indicador': indicador,

                    'combo': ty

                });

                document.dispatchEvent(event);

            },

            pintaCategorias: function(data, ind, tematica, ageo) {

                var _this = this;

                array_pais = [];

                var combo = document.getElementById("combo_cate_" + _this.id);

                var posi = 0;

                var nameFinal = '';

                data = data.sort(_this.ordenaJsonV2("NOMBRE"));

                if (data.length > 1) {

                    //se pinta menú de categorización

                    for (var e = 0; e < data.length; e++) {

                        nameFinal = data[e].DESGLOSE_GEOGRAFICO !== 1 && data[e].DESGLOSE_GEOGRAFICO !== 26 ? (_this.traeClaveAgeo(data[e].AREA_GEOGRAFICA, data[e].NOMBRE)) : data[e].NOMBRE;

                        array_pais.push(data[e].AREA_GEOGRAFICA);

                        combo.options[e] = new Option();

                        //combo.options[e].text = data[e].NOMBRE;

                        //combo.options[e].innerHTML = "<span class=\"notranslate\">" + data[e].NOMBRE + "</span>";



                        combo.options[e].text = nameFinal;

                        combo.options[e].innerHTML = "<span class=\"notranslate\">" + nameFinal + "</span>";



                        //combo.options[e].title = data[e].NOMBRE;

                        combo.options[e].value = data[e].AREA_GEOGRAFICA;

                        if (data[e].AREA_GEOGRAFICA === ageo) {

                            combo.options[e].selected = true;

                        }

                    }

                    /* combo.options[posi].selected = true;*/

                    $("#combo_cate_" + _this.id).show();

                } else {

                    if (data.length === 1) {

                        $("#combo_cate_" + _this.id).hide();

                        _this.llamaAPI(data[0].AREA_GEOGRAFICA, ind, "null", tematica, "1", "combos", "null", false);

                    }

                }

            },

            //traeClaveAgeo(clave, name) {

            //    var clavetemp = '';

            //    if (clave.length == 4) {

            //        //nacional

            //        clavetemp = "00";

            //    }

            //    else if (clave.length > 8) {

            //        //municipal

            //        /* clavetemp = clave.substring(6, 8) + clave.substring(9, clave.length - 9);*/

            //        clavetemp = clave.substring(6, 8) + clave.substring(9, clave.length);

            //    }

            //    else {

            //        //estatal

            //        clavetemp = clave.substring(6, 8);



            //    }

            //    return clavetemp + " " + name;

            //},

            traeClaveAgeo(clave, name) {

                var clavetemp = '';

                if (clave === "0" || clave === "00") {

                    //nacional

                    clavetemp = "00";

                } else if (clave.length > 5) {

                    //municipal

                    clavetemp = clave;

                } else {

                    //estatal

                    clavetemp = clave;



                }

                return clavetemp + " " + name;

            },

            pintaCombos: function(lista, entidad, indicador, ageoSeleccion, desglose, tematica, inicial) {

                var _this = this;

                //var name = entidad.length <= 4 ? "combo_enti_" + _this.id : "combo_muni_" + _this.id;

                //var name = entidad === "0" || entidad === "00" || entidad.length === 4 ? "combo_enti_" + _this.id : "combo_muni_" + _this.id;

                //var name = entidad.length === 2 && ageoSeleccion.length === 5 ? "combo_enti_" + _this.id : (entidad === "0" || entidad === "00" || entidad.length === 4 ? "combo_enti_" + _this.id : "combo_muni_" + _this.id);

                var name = entidad.length === 1 ? "combo_enti_" + _this.id : "combo_muni_" + _this.id;





                var data = lista;

                var nameFinal = '';

                var value_entidad = "";

                var combo = document.getElementById(name);

                //var number_seleccion = name.indexOf("combo_enti_") !== -1 ? (ageoSeleccion.length == 4 ? ageoSeleccion : ageoSeleccion.substring(0, 8)) : ageoSeleccion;

                //var number_seleccion = name.indexOf("combo_enti_") !== -1 ? (ageoSeleccion.length == 1 || ageoSeleccion == "0" || ageoSeleccion == "00" ? ageoSeleccion : ageoSeleccion.substring(0, 2)) : ageoSeleccion;



                var number_seleccion = name.indexOf("combo_enti_") !== -1 ? (ageoSeleccion.length == 1 ? ageoSeleccion : ageoSeleccion.substring(0, 2)) : ageoSeleccion;



                var posi = 0;

                var op = 0;

                if (data.length > 1) {

                    for (var e = 0; e < data.length; e++) {

                        combo.options[e] = new Option();

                        combo.options[e].text = data[e].NOMBRE;

                        combo.options[e].innerHTML = "<span class=\"notranslate\">" + data[e].NOMBRE + "</span>";

                        //combo.options[e].title = data[e].NOMBRE;

                        combo.options[e].value = data[e].AREA_GEOGRAFICA;

                    }

                    combo.options[posi].selected = true;

                    //$("#" + name).show();

                } else {

                    if (data[0] != null) {

                        if (data[0].AREAS_GEOGRAFICAS_DEPENDIENTES !== null) {

                            var bandera = false;

                            if (name === "combo_muni_" + _this.id) {

                                _this.vaciarCombo(name);

                            }



                            //04/12/2024

                            //if (data[0].NOMBRE !== "") {

                            //    combo.options[op] = new Option();

                            //    var texto = "";

                            //    if (data[0].AREA_GEOGRAFICA != "0700") {

                            //        texto = data[0].NOMBRE_DESGLOSE_GEOGRAFICO;

                            //    }

                            //    else {

                            //        nameFinal = _this.traeClaveAgeo(data[0].AREA_GEOGRAFICA, data[0].NOMBRE);

                            //        texto = expl_idioma == "es" ? data[0].NOMBRE == "Estatal" ? "Total estatal" : nameFinal : (data[0].NOMBRE == "Estatal" ? "Total state" : nameFinal);

                            //    }

                            //    combo.options[op].text = texto;

                            //    combo.options[op].innerHTML = "<span class=\"notranslate\">" + texto + "</span>";

                            //    combo.options[op].value = data[0].AREA_GEOGRAFICA;

                            //    op++;

                            //    posi++;

                            //}



                            var listado;

                            if (desglose === "4" || desglose === "9" || desglose === "99" || desglose === "26") {

                                listado = data[0].AREAS_GEOGRAFICAS_DEPENDIENTES.sort(_this.ordenaJsonV2("NOMBRE"));

                            } else {

                                listado = data[0].AREAS_GEOGRAFICAS_DEPENDIENTES;

                            }

                            var nameFinal2 = '';

                            var pinta;

                            for (var e = 0; e < listado.length; e++) {

                                //04/12/2024

                                //pinta = listado[e].AREA_GEOGRAFICA !== entidad ? true : inicial === false  ? false : true;

                                pinta = true;

                                if (pinta) {

                                    if (desglose === "3") {

                                        if (listado[e].DESGLOSE_GEOGRAFICO < 3) {

                                            nameFinal2 = (desglose === "4" || desglose === "99" || desglose === "26" || desglose === "9") ? listado[e].NOMBRE : (_this.traeClaveAgeo(listado[e].AREA_GEOGRAFICA, listado[e].NOMBRE));

                                            combo.options[op] = new Option();

                                            combo.options[op].text = nameFinal2;

                                            combo.options[op].innerHTML = "<span class=\"notranslate\">" + nameFinal2 + "</span>";



                                            combo.options[op].value = listado[e].AREA_GEOGRAFICA;

                                            if (listado[e].AREA_GEOGRAFICA === number_seleccion) {

                                                posi = posi + e;

                                                bandera = true;

                                            }



                                            //amcr 12072024

                                            if (listado[e].DESGLOSE_GEOGRAFICO.toString() === "4") {

                                                if (e === 0) {

                                                    bandera = true;

                                                }

                                            }

                                            op++;

                                        }

                                    } else {



                                        nameFinal2 = (desglose === "4" || desglose === "99" || desglose === "26" || desglose === "9") ? listado[e].NOMBRE : (_this.traeClaveAgeo(listado[e].AREA_GEOGRAFICA, listado[e].NOMBRE));

                                        combo.options[op] = new Option();

                                        combo.options[op].text = nameFinal2;

                                        combo.options[op].innerHTML = "<span class=\"notranslate\">" + nameFinal2 + "</span>";



                                        combo.options[op].value = listado[e].AREA_GEOGRAFICA;

                                        if (listado[e].AREA_GEOGRAFICA === number_seleccion) {

                                            posi = posi + e;

                                            bandera = true;

                                        }



                                        //amcr 12072024

                                        if (listado[e].DESGLOSE_GEOGRAFICO.toString() === "4") {

                                            if (e === 0) {

                                                bandera = true;

                                            }

                                        }

                                        op++;

                                    }





                                } //fin de validación 04/12/2024

                            }

                            if (bandera) {

                                combo.options[posi].selected = true;

                            } else {

                                combo.options[0].selected = true;

                            }

                            value_entidad = combo.options[combo.selectedIndex].value;



                            //05octubre2022

                            if (bandera && expl_desglose === "3" && entidad === "0") {

                                _this.goComboEnt(value_entidad, indicador, desglose, tematica, ageoSeleccion);

                            }



                            if (expl_desglose === "3" && entidad === "null") {

                                if (value_entidad.length !== ageoSeleccion.length) {

                                    _this.goComboEnt(value_entidad, indicador, desglose, tematica, ageoSeleccion);

                                } else {

                                    _this.detectedBoton(value_entidad, indicador, "combo_muni_");

                                }

                            } else if (value_entidad.length !== ageoSeleccion.length) {

                                //05112019

                                //var tempS1 = (convertidorAreasGeo(_this.container).init(ageoSeleccion));

                                //var tempS2 = tempS1.length === 4 ? "00" : tempS1.substring(6, 8);

                                //if (value_entidad.substring(6, 8) !== tempS2) {

                                //    _this.detectedBoton(value_entidad, indicador, "combo_enti_");

                                //}

                                var tempS1 = ageoSeleccion;

                                var tempS2 = tempS1 === '00' || tempS1 === '0' ? "00" : tempS1.substring(0, 2);

                                if (value_entidad.substring(0, 2) !== tempS2) {

                                    _this.detectedBoton(value_entidad, indicador, "combo_enti_");

                                } else {

                                    _this.goComboEnt(ageoSeleccion, indicador, desglose, tematica, ageoSeleccion);

                                }

                            } else {

                                _this.detectedBoton(value_entidad, indicador, "combo_enti_");

                            }

                            $("#" + name).show();

                        } else {

                            //$("#combo_enti_" + _this.id).hide();



                            //AMCR-18092019

                            //if (name.indexOf("combo_muni_") !== -1) {

                            if (document.getElementById("combo_muni_" + _this.id).style.display !== "none") {

                                $("#combo_muni_" + _this.id).hide();

                            }

                            //}

                            expl_inicia = false;

                            value_entidad = data[0].AREA_GEOGRAFICA.length > 0 ? data[0].AREA_GEOGRAFICA : entidad;

                            _this.detectedBoton(value_entidad, indicador, "combo_enti_");

                        }

                    } else {

                        if (name === "combo_muni_" + _this.id) {

                            $("#" + name).hide();

                            _this.detectedBoton(entidad, indicador, "combo_enti_");



                        }

                    }

                }



            }

        };

    if (!window.areaGeo_Component) {

        window.areaGeo_Component = areaGeo_Component;

    }

})();







function onClicAreageografica(e) {

    onClicAreageografica

    var display = exploradorDatos("#" + alterno_).validaComparativo();

    document.getElementById("haynacional_" + alterno_).innerText = e.detail.nacional !== undefined ? e.detail.nacional : "true";

    //if (e.detail.continua === "true") {

    //    expl_pais = true;

    //    expl_selecAgeo = false;

    //    exploradorDatos("#" + e.detail.alterno).cargaInicial(expl_vistaInicial, e.detail.indicador);

    //}

    //else {

    if (display !== "none") {

        $("#btn_comparativo" + alterno_).show();

    }

    //expl_ageomult = e.detail.ageo;

    expl_ageomult = e.detail.id.toString() === "undefined" ? (expl_desglose === "1" ? "0" : (e.detail.id.toString() === "undefined" ? "0" : e.detail.id)) : e.detail.id;



    //Lllamado de ageo para todos (metadato, tabla, grafica)

    /*    expl_ageo = expl_ageomult.length > 8 ? expl_ageomult.substring(0, 8) : expl_ageomult;*/

    /*        if (e.detail.pais !== "true") {*/

    expl_ageo = exploradorDatos("#" + alterno_).traeCheck(expl_ageomult);

    /*  }*/

    //



    expl_desglose = expl_desglose === "4" ? "2" : expl_desglose;

    exploradorDatos("#" + alterno_).cargaInicial(expl_vistaInicial, expl_indicador);



    //Trata combo área geográfica normal

    var ageo_select, trata;

    /*        if (e.detail.pais !== "true") {*/

    ageo_select = document.getElementById("combo_enti_" + alterno_).value;

    /*trata = expl_ageo.length > 8 ? expl_ageo.substring(0, 8) : expl_ageo;*/

    trata = expl_ageo;

    if (ageo_select !== trata) {

        exploradorDatos("#" + alterno_).construyeCombosAgeo(expl_ageo, expl_indicador);

    }

    /*        }*/

    //else {

    //    //Pais

    //    expl_pais = true;

    //    ageo_select = e.detail.ageo.split(",")[e.detail.ageo.split(",").length - 1];

    //    trata = expl_ageo.length > 8 ? expl_ageo.substring(0, 8) : expl_ageo;

    //    expl_ageo = exploradorDatos("#" + e.detail.alterno).traeCheck(expl_ageomult);

    //    if (ageo_select !== trata) {

    //        exploradorDatos("#" + e.detail.alterno).construyeCombosAgeo(ageo_select, e.detail.indicador);

    //    }



    //}

    /*    }*/

}



function onDescAreageo(e) {



}



function onFinishAreageo(e) {}