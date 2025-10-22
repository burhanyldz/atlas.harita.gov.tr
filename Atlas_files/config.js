var config = {
  sqlapiUrl: "https://atlas1.harita.gov.tr",
  serviceURL: "https://atlas.harita.gov.tr/atlasservice",
  //serviceURL: "https://atlas.harita.gov.tr/service",

  //autocompleteURL: "http://84.51.36.82/geocoder/",
  // development için böyle : production için adres değişecek
  autocompleteURL: "https://atlas.harita.gov.tr/search_yeni",
  //autocompleteURL: "https://atlas.harita.gov.tr/search/",
  routeServiceURL: "https://atlas.harita.gov.tr/analiz/rota/route/v1/",
  TkgmURL: "https://cbsservis.tkgm.gov.tr",
  meteoTileUrl:
    "https://atlas.harita.gov.tr/api/Pbf/{z}/{x}/{y}.pbf?enc=DsTX5MTbGW7dp1PyxvvB8pn1dEqfV%2BbYTU2P2MQb%2FnrgUQmm6OMBy69ZcTdQVo4JjJd9jUKdk3zocn5ZfZRwhaHauH67Tzd1rsvsMqn5M2JDWv3ye3Y%2F%2FyMtb4xbVP%2F0",
  emptyStyle: "https://atlas.harita.gov.tr/style/hgm_empty.json",
  // uyduStyle: "http://harita.citysurf.com.tr/style/hgm_uydu2.json",
  connection: "",
  swipeDate: "Deprem Öncesi",
  // wmsService:
  //   "https://atlas.harita.gov.tr/api/wms/{{service}}/{{layer}}/{z}/{x}/{y}.{{format}}",
  wmsTodayService:
    "https://atlas.harita.gov.tr/webservis/ortofoto/{z}/{x}/{y}.jpg?apikey=rXKdDZxXgj2hgFspEC4BKG4HMittQ0Y6",
  wmsService:
    "https://atlas.harita.gov.tr/webservis/deprem/{z}/{x}/{y}.jpg?apikey=rXKdDZxXgj2hgFspEC4BKG4HMittQ0Y6",
    // "https://atlas.harita.gov.tr/tarihsel/raster/ecw/{z}/{x}/{y}?profile={{layer}}",
  // wmsTodayService:
  //   "http://84.51.36.82:8080/raster/ecw/{z}/{x}/{y}?profile={{layer}}",
  earthquakeService: {
    url:
      "https://atlas.harita.gov.tr/atlasservice/getEarthquake",
    andReplace: ""
  },
  mapOptions: {
    lat: 39.0,
    lng: 35.0,
    zoom: 5,
    minzoom: 1,
    maxzoom: 19,
    searchZoom: {
      region: 8,
      county: 12,
      locality: 14,
      point: 17,
    }
  },
  internal: false,
  mgrsShow: false, // mgrs ile ilgili gösterimleri açıp kapatır
  historical: false, // tarihsel ortofoto olayını açıp kapatıyor
  feedbackMenu: true, // geri bildirimi açıp kapatıyor
  coordinateConvertMenu: false, // koordinat dönüşüm kartını açıp kapatıyor
  excelMenu: true, // excel dönüşüm kartını açıp kapatıyor
  TkgmCard: false, // tkgm kartını açıp kapatıyor.
  HideTkgmDownload: true,
  coordinateBar: true,
  footer: true,
  basemaps: [
     {
      url: "https://atlas.harita.gov.tr/style/hgm_varsayilan.json",
      key: "default",
      label: "Temel",
      label_en: "Default Map",
      image: "basemap.png",
      raster: false
    },
    {
      url: "https://atlas.harita.gov.tr/style/hgm_uydu2.json",
      key: "uydu",
      label: "Uydu",
      label_en: "Uydu",
      image: "uydu.png",
      raster: false
    },
//    {
//      url: "https://atlas.harita.gov.tr/style/hgm_ortofoto_deprem.json",
//      key: "uyduDepremler",
//      label: "Uydu(Deprem)",
//      label_en: "Uydu(Deprem)",
//      image: "uydu.jpg",
//      raster: false
//    },
    {
      url: "https://atlas.harita.gov.tr/style/hgm_siyasi.json",
      key: "siyasi",
      label: "Siyasi",
      label_en: "Siyasi",
      image: "idari.png",
      raster: false
    },
    {
      url: "https://atlas.harita.gov.tr/style/hgm_dark.json",
      key: "dark",
      label: "Gece",
      label_en: "Dark Map",
      image: "night.png",
      theme: "./assets/css/dark.css",
      raster: false
    },
    {
      url: "https://atlas.harita.gov.tr/style/hgm_yukseklik.json",
      key: "default2",
      label: "Topografik",
      label_en: "Topografik",
      image: "topo.png",
      raster: false
    },
    // {
      // url: "https://atlas.harita.gov.tr/style/corona.json",
      // key: "corona",
      // label: "Korona Haritası",
      // label_en: "Korona Haritası",
      // image: "temel.jpg",
      // raster: false
    // },
    {
      url: "https://atlas.harita.gov.tr/style/atlas_raster.json",
      key: "fiziki_raster",
      label: "Fiziki (Raster)",
      label_en: "Fiziki (Raster)",
      image: "dunya_fiziki.jpg",
      settings: {
        center: false,
        minzoom: 1,
        maxzoom: 11
      },
      raster: true
    },
    {
      url: "https://atlas.harita.gov.tr/style/atlas_raster.json",
      key: "siyasi_raster",
      label: "Siyasi (Raster)",
      label_en: "Siyasi (Raster)",
      image: "dunya_siyasi.jpg",
      settings: {
        center: false,
        minzoom: 1,
        maxzoom: 11
      },
      raster: true
    },
    {
      url: "https://atlas.harita.gov.tr/style/atlas_raster.json",
      key: "topografik_raster",
      label: "Topografik (Raster)",
      label_en: "Topografik (Raster)",
      image: "topografik.jpg",
      settings: {
        center: false,
        minZoom: 9,
        maxZoom: 13
      },
      raster: true
    }
  ],
  katmanlar: [],
  helpLink: "https://atlas.harita.gov.tr/docs/#/Yardim",
  infoLink: "https://atlas.harita.gov.tr/docs/#/Bilgi",
  swipeMapStyle: {
    bgMaxZoom: 12,
    pointZoom: 18,
    source:[{
      "name": "composite",
      "tiles": [
        "https://atlas1.harita.gov.tr/CPbf/{z}/{x}/{y}.pbf?enc=eO5x%2FwDfI6MHinhGp2x0W4myARmP%2Bhvpaww9g9CLUI8%3D",
        "https://atlas2.harita.gov.tr/CPbf/{z}/{x}/{y}.pbf?enc=eO5x%2FwDfI6MHinhGp2x0W4myARmP%2Bhvpaww9g9CLUI8%3D",
        "https://atlas3.harita.gov.tr/CPbf/{z}/{x}/{y}.pbf?enc=eO5x%2FwDfI6MHinhGp2x0W4myARmP%2Bhvpaww9g9CLUI8%3D",
        "https://atlas4.harita.gov.tr/CPbf/{z}/{x}/{y}.pbf?enc=eO5x%2FwDfI6MHinhGp2x0W4myARmP%2Bhvpaww9g9CLUI8%3D"
      ],
    },
    {
      "name": "label3",
      "tiles": [
        "https://atlas1.harita.gov.tr/CPbf/{z}/{x}/{y}.pbf?enc=cpkSHipmtpCzOFRx5kmnLGHHaFydusJMyBWgMkNyZCU%3D",
        "https://atlas2.harita.gov.tr/CPbf/{z}/{x}/{y}.pbf?enc=cpkSHipmtpCzOFRx5kmnLGHHaFydusJMyBWgMkNyZCU%3D",
        "https://atlas3.harita.gov.tr/CPbf/{z}/{x}/{y}.pbf?enc=cpkSHipmtpCzOFRx5kmnLGHHaFydusJMyBWgMkNyZCU%3D",
        "https://atlas4.harita.gov.tr/CPbf/{z}/{x}/{y}.pbf?enc=cpkSHipmtpCzOFRx5kmnLGHHaFydusJMyBWgMkNyZCU%3D"
      ],
    }
  ],
    layers:[
      {
        "id": "sea_p_label0",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 4,
        "maxzoom": 21,
        "filter": [
          "all",
          [
            "==",
            "labelrank",
            0
          ],
          [
            "==",
            "tipi_cs",
            "sea_p"
          ]
        ],
        "layout": {
          "text-size": {
            "base": 1,
            "stops": [
              [
                1,
                14
              ],
              [
                4,
                14
              ],
              [
                6,
                18
              ],
              [
                7,
                25
              ]
            ]
          },
          "text-allow-overlap": false,
          "text-ignore-placement": false,
          "text-font": [
            "opensansitalic"
          ],
          "symbol-placement": "point",
          "visibility": "visible",
          "text-offset": {
            "base": 1,
            "stops": [
              [
                0,
                [
                  1,
                  0
                ]
              ],
              [
                4,
                [
                  0,
                  0
                ]
              ],
              [
                5,
                [
                  1,
                  0
                ]
              ],
              [
                22,
                [
                  1,
                  0
                ]
              ]
            ]
          },
          "text-anchor": {
            "base": 1,
            "stops": [
              [
                0,
                "center"
              ],
              [
                4,
                "center"
              ],
              [
                5,
                "center"
              ],
              [
                6,
                "bottom-left"
              ],
              [
                22,
                "center"
              ]
            ]
          },
          "text-field": "{name}",
          "text-letter-spacing": {
            "base": 1,
            "stops": [
              [
                0,
                0
              ],
              [
                6,
                0
              ],
              [
                7,
                0.3
              ],
              [
                22,
                5
              ]
            ]
          },
          "symbol-avoid-edges": true
        },
        "paint": {
          "text-color": "rgba(36,99,132,1)",
          "text-halo-color": "hsl(0, 0%, 100%)",
          "text-halo-width": 0.5,
          "text-translate": [
            0,
            0
          ]
        }
      },
      {
        "id": "sea_p_label2",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 3,
        "maxzoom": 21,
        "filter": [
          "all",
          [
            "==",
            "labelrank",
            2
          ],
          [
            "==",
            "tipi_cs",
            "sea_p"
          ]
        ],
        "layout": {
          "text-field": "{name}",
          "text-font": [
            "opensansitalic"
          ],
          "text-size": {
            "base": 1,
            "stops": [
              [
                2,
                12
              ],
              [
                4,
                20
              ],
              [
                5,
                20
              ],
              [
                6,
                25
              ]
            ]
          },
          "text-anchor": "center",
          "symbol-placement": "point",
          "visibility": "visible",
          "text-letter-spacing": {
            "base": 1,
            "stops": [
              [
                0,
                0
              ],
              [
                4,
                0.5
              ],
              [
                5,
                0.6
              ],
              [
                6,
                1
              ],
              [
                22,
                0
              ]
            ]
          },
          "text-offset": [
            -1,
            0
          ],
          "symbol-avoid-edges": true
        },
        "paint": {
          "text-color": "rgba(36,99,132,1)",
          "text-halo-color": "hsl(0, 0%, 100%)",
          "text-halo-width": 0.6,
          "text-translate": [
            0,
            5
          ]
        }
      },
      {
        "id": "sea_p_label1",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 2,
        "maxzoom": 21,
        "filter": [
          "all",
          [
            "==",
            "labelrank",
            1
          ],
          [
            "==",
            "tipi_cs",
            "sea_p"
          ]
        ],
        "layout": {
          "text-field": "{name}",
          "text-font": [
            "opensansitalic"
          ],
          "text-size": {
            "base": 1,
            "stops": [
              [
                1,
                14
              ],
              [
                4,
                30
              ]
            ]
          },
          "text-letter-spacing": 0.25,
          "text-line-height": 1.5,
          "text-max-width": 4,
          "visibility": "visible",
          "text-anchor": "top-right",
          "symbol-avoid-edges": true
        },
        "paint": {
          "text-color": "rgba(36,99,132,1)",
          "text-halo-color": "hsl(0, 0%, 100%)",
          "text-halo-width": 0.5
        }
      },
      {
        "id": "bati_seria_gazze",
        "type": "line",
        "source": "composite",
        "source-layer": "sinir_cizgileri",
        "minzoom": 3,
        "maxzoom": 21,
        "filter": [
          "all",
          [
            "==",
            "nitelik",
            5
          ],
          [
            "==",
            "tipi_cs",
            "sinirlar"
          ]
        ],
        "layout": {
          "visibility": "visible"
        },
        "paint": {
          "line-dasharray": [
            5,
            4
          ],
          "line-color": "rgba(255, 255, 255, 1)"
        }
      },
      {
        "id": "misir_siniri",
        "type": "line",
        "source": "composite",
        "source-layer": "sinir_cizgileri",
        "minzoom": 1,
        "maxzoom": 22,
        "filter": [
          "all",
          [
            "==",
            "nitelik",
            6
          ],
          [
            "==",
            "tipi_cs",
            "sinirlar"
          ]
        ],
        "layout": {
          "visibility": "visible"
        },
        "paint": {
          "line-color": "rgba(255, 255, 255, 1)",
          "line-width": {
            "stops": [
              [
                1,
                0
              ],
              [
                2,
                0.4
              ],
              [
                3,
                0.6
              ],
              [
                4,
                0.6
              ],
              [
                5,
                0.7
              ],
              [
                6,
                1.3
              ],
              [
                7,
                1.4
              ],
              [
                8,
                2
              ],
              [
                22,
                1
              ]
            ]
          },
          "line-dasharray": [
            5,
            4
          ]
        }
      },
      {
        "id": "country_borders-case",
        "type": "line",
        "source": "composite",
        "source-layer": "sinir_cizgileri",
        "minzoom": 7,
        "maxzoom": 22,
        "filter": [
          "all",
          [
            "==",
            "nitelik",
            1
          ]
        ],
        "layout": {
          "visibility": "visible"
        },
        "paint": {
          "line-color": "rgba(162, 162, 162, 1)",
          "line-width": {
            "stops": [
              [
                7,
                4
              ],
              [
                8,
                5
              ],
              [
                22,
                15
              ]
            ]
          },
          "line-opacity": 0.5
        }
      },
      {
        "id": "country_borders",
        "type": "line",
        "source": "composite",
        "source-layer": "sinir_cizgileri",
        "minzoom": 1,
        "maxzoom": 22,
        "filter": [
          "all",
          [
            "==",
            "nitelik",
            1
          ],
          [
            "==",
            "tipi_cs",
            "sinirlar"
          ]
        ],
        "layout": {
          "visibility": "visible"
        },
        "paint": {
          "line-color": "rgba(255, 255, 255, 1)",
          "line-width": {
            "stops": [
              [
                1,
                0.1
              ],
              [
                2,
                0.4
              ],
              [
                3,
                0.65
              ],
              [
                4,
                0.7
              ],
              [
                5,
                0.9
              ],
              [
                6,
                1.3
              ],
              [
                7,
                1.5
              ],
              [
                8,
                2
              ],
              [
                22,
                1
              ]
            ]
          }
        }
      },
      {
        "id": "sinir_teskil_case",
        "type": "line",
        "source": "composite",
        "source-layer": "sinir_cizgileri",
        "minzoom": 12,
        "maxzoom": 21,
        "filter": [
          "all",
          [
            "==",
            "nitelik",
            2
          ],
          [
            "==",
            "tipi_cs",
            "sinirlar"
          ]
        ],
        "paint": {
          "line-color": "rgba(162, 162, 162, 1)",
          "line-width": {
            "stops": [
              [
                7,
                4
              ],
              [
                8,
                5
              ],
              [
                22,
                15
              ]
            ]
          },
          "line-opacity": 0.5
        }
      },
      {
        "id": "sinir_teskil",
        "type": "line",
        "source": "composite",
        "source-layer": "sinir_cizgileri",
        "minzoom": 3,
        "maxzoom": 21,
        "filter": [
          "all",
          [
            "==",
            "nitelik",
            2
          ],
          [
            "==",
            "tipi_cs",
            "sinirlar"
          ]
        ],
        "paint": {
          "line-color": "rgba(7, 62, 255, 1)",
          "line-width": {
            "stops": [
              [
                3,
                1.3
              ],
              [
                4,
                1
              ],
              [
                5,
                1
              ],
              [
                6,
                1.3
              ],
              [
                7,
                2
              ],
              [
                8,
                2
              ],
              [
                9,
                2
              ]
            ]
          },
          "line-opacity": 0.5
        }
      },
      {
        "id": "deniz_labelrank_6",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 3,
        "maxzoom": 21,
        "filter": [
          "all",
          [
            "==",
            "tipi_cs",
            "deniz_isimleri"
          ],
          [
            "==",
            "labelrank",
            6
          ]
        ],
        "layout": {
          "text-size": {
            "base": 1,
            "stops": [
              [
                1,
                10
              ],
              [
                3,
                11
              ],
              [
                4,
                15
              ],
              [
                5,
                20
              ],
              [
                6,
                25
              ],
              [
                7,
                25
              ],
              [
                8,
                34
              ]
            ]
          },
          "text-allow-overlap": {
            "base": 1,
            "stops": [
              [
                3,
                true
              ],
              [
                4,
                true
              ],
              [
                5,
                true
              ],
              [
                6,
                true
              ],
              [
                7,
                true
              ],
              [
                22,
                false
              ]
            ]
          },
          "symbol-avoid-edges": true,
          "text-ignore-placement": false,
          "text-transform": "none",
          "text-font": [
            "opensansitalic"
          ],
          "visibility": "visible",
          "text-offset": [
            0,
            -0.5
          ],
          "text-rotation-alignment": "viewport",
          "text-anchor": "center",
          "text-keep-upright": true,
          "text-field": "{name}",
          "text-letter-spacing": {
            "base": 1,
            "stops": [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                4,
                0.1
              ],
              [
                6,
                0.3
              ],
              [
                7,
                0.6
              ],
              [
                8,
                1
              ],
              [
                22,
                0
              ]
            ]
          },
          "text-max-width": 0,
          "symbol-placement": "point",
          "text-rotate": 50
        },
        "paint": {
          "text-color": "rgba(255, 255, 255, 1)",
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-halo-width": 0.6,
          "text-opacity": 1
        }
      },
      {
        "id": "deniz_labelrank_5",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 3,
        "maxzoom": 21,
        "filter": [
          "all",
          [
            "==",
            "tipi_cs",
            "deniz_isimleri"
          ],
          [
            "==",
            "labelrank",
            5
          ]
        ],
        "layout": {
          "text-size": {
            "base": 1,
            "stops": [
              [
                1,
                10
              ],
              [
                3,
                13
              ],
              [
                4,
                18
              ],
              [
                5,
                20
              ],
              [
                6,
                25
              ],
              [
                7,
                25
              ],
              [
                8,
                34
              ]
            ]
          },
          "text-allow-overlap": {
            "base": 1,
            "stops": [
              [
                3,
                true
              ],
              [
                4,
                true
              ],
              [
                5,
                true
              ],
              [
                6,
                true
              ],
              [
                7,
                true
              ],
              [
                22,
                false
              ]
            ]
          },
          "symbol-avoid-edges": true,
          "text-ignore-placement": false,
          "text-transform": "none",
          "text-font": [
            "opensansitalic"
          ],
          "visibility": "visible",
          "text-offset": [
            0,
            0
          ],
          "text-rotation-alignment": "viewport",
          "text-anchor": "center",
          "text-keep-upright": true,
          "text-field": "{name}",
          "text-letter-spacing": {
            "base": 1,
            "stops": [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                4,
                0.1
              ],
              [
                6,
                0.3
              ],
              [
                7,
                0.6
              ],
              [
                8,
                1
              ],
              [
                22,
                0
              ]
            ]
          },
          "text-max-width": 0.1,
          "symbol-placement": "point",
          "text-rotate": 65
        },
        "paint": {
          "text-color": "rgba(255, 255, 255, 1)",
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-halo-width": 0.6,
          "text-opacity": 1
        }
      },
      {
        "id": "deniz_labelrank_4",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 5,
        "maxzoom": 21,
        "filter": [
          "all",
          [
            "==",
            "tipi_cs",
            "deniz_isimleri"
          ],
          [
            "==",
            "labelrank",
            4
          ]
        ],
        "layout": {
          "text-size": {
            "base": 1,
            "stops": [
              [
                4,
                12
              ],
              [
                5,
                12
              ],
              [
                6,
                15
              ],
              [
                7,
                20
              ],
              [
                8,
                28
              ]
            ]
          },
          "text-allow-overlap": {
            "base": 1,
            "stops": [
              [
                0,
                false
              ],
              [
                4,
                true
              ],
              [
                5,
                true
              ],
              [
                6,
                true
              ],
              [
                7,
                true
              ],
              [
                22,
                false
              ]
            ]
          },
          "symbol-avoid-edges": true,
          "text-ignore-placement": false,
          "text-transform": "none",
          "text-font": [
            "opensansitalic"
          ],
          "visibility": "visible",
          "text-offset": [
            0,
            0
          ],
          "text-rotation-alignment": "viewport",
          "text-anchor": "center",
          "text-keep-upright": true,
          "text-field": "{name}",
          "text-letter-spacing": {
            "base": 1,
            "stops": [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                4,
                0.1
              ],
              [
                6,
                0.3
              ],
              [
                7,
                0.5
              ],
              [
                8,
                0.8
              ],
              [
                22,
                0
              ]
            ]
          },
          "text-max-width": 0.1,
          "symbol-placement": "point"
        },
        "paint": {
          "text-color": "rgba(255, 255, 255, 1)",
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-halo-width": 0.6,
          "text-opacity": 1
        }
      },
      {
        "id": "deniz_labelrank_3",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 4,
        "maxzoom": 21,
        "filter": [
          "all",
          [
            "==",
            "tipi_cs",
            "deniz_isimleri"
          ],
          [
            "==",
            "labelrank",
            3
          ]
        ],
        "layout": {
          "text-size": {
            "base": 1,
            "stops": [
              [
                4,
                12
              ],
              [
                5,
                16
              ],
              [
                6,
                20
              ],
              [
                7,
                25
              ],
              [
                8,
                34
              ]
            ]
          },
          "text-allow-overlap": {
            "base": 1,
            "stops": [
              [
                0,
                false
              ],
              [
                4,
                true
              ],
              [
                5,
                true
              ],
              [
                6,
                false
              ],
              [
                7,
                true
              ],
              [
                22,
                false
              ]
            ]
          },
          "symbol-avoid-edges": true,
          "text-ignore-placement": false,
          "text-transform": "none",
          "text-font": [
            "opensansitalic"
          ],
          "visibility": "visible",
          "text-offset": [
            0,
            0
          ],
          "text-rotation-alignment": "viewport",
          "text-anchor": "center",
          "text-keep-upright": true,
          "text-field": "{name}",
          "text-letter-spacing": {
            "base": 1,
            "stops": [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                4,
                0.1
              ],
              [
                6,
                0.3
              ],
              [
                7,
                0.5
              ],
              [
                8,
                0.8
              ],
              [
                22,
                0
              ]
            ]
          },
          "text-max-width": 0.1,
          "symbol-placement": "point"
        },
        "paint": {
          "text-color": "rgba(255, 255, 255, 1)",
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-halo-width": 0.6,
          "text-opacity": 1
        }
      },
      {
        "id": "deniz_labelrank_2",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 1,
        "maxzoom": 21,
        "filter": [
          "all",
          [
            "==",
            "tipi_cs",
            "deniz_isimleri"
          ],
          [
            "==",
            "labelrank",
            2
          ]
        ],
        "layout": {
          "text-size": {
            "base": 1,
            "stops": [
              [
                1,
                15
              ],
              [
                3,
                20
              ],
              [
                4,
                26
              ],
              [
                5,
                34
              ],
              [
                6,
                40
              ],
              [
                7,
                45
              ],
              [
                8,
                50
              ]
            ]
          },
          "text-allow-overlap": {
            "base": 1,
            "stops": [
              [
                0,
                false
              ],
              [
                4,
                true
              ],
              [
                5,
                true
              ],
              [
                6,
                false
              ],
              [
                7,
                true
              ],
              [
                22,
                false
              ]
            ]
          },
          "symbol-avoid-edges": true,
          "text-ignore-placement": false,
          "text-transform": "none",
          "text-font": [
            "opensansitalic"
          ],
          "visibility": "visible",
          "text-offset": [
            0,
            0
          ],
          "text-rotation-alignment": "viewport",
          "text-anchor": "center",
          "text-keep-upright": true,
          "text-field": "{name}",
          "text-letter-spacing": {
            "base": 1,
            "stops": [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                4,
                0.1
              ],
              [
                6,
                0.5
              ],
              [
                7,
                0.6
              ],
              [
                8,
                1
              ],
              [
                22,
                0
              ]
            ]
          },
          "text-max-width": 0,
          "symbol-placement": "point"
        },
        "paint": {
          "text-color": "rgba(255, 255, 255, 1)",
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-halo-width": 0.6,
          "text-opacity": 1
        }
      },
      {
        "id": "deniz_labelrank_1",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 3,
        "maxzoom": 21,
        "filter": [
          "all",
          [
            "==",
            "tipi_cs",
            "deniz_isimleri"
          ],
          [
            "==",
            "labelrank",
            1
          ]
        ],
        "layout": {
          "text-size": {
            "base": 1,
            "stops": [
              [
                1,
                10
              ],
              [
                3,
                13
              ],
              [
                4,
                15
              ],
              [
                5,
                20
              ],
              [
                6,
                25
              ],
              [
                7,
                25
              ],
              [
                8,
                34
              ]
            ]
          },
          "text-allow-overlap": {
            "base": 1,
            "stops": [
              [
                0,
                false
              ],
              [
                4,
                true
              ],
              [
                5,
                true
              ],
              [
                6,
                true
              ],
              [
                7,
                true
              ],
              [
                22,
                false
              ]
            ]
          },
          "symbol-avoid-edges": true,
          "text-ignore-placement": false,
          "text-transform": "none",
          "text-font": [
            "opensansitalic"
          ],
          "visibility": "visible",
          "text-offset": [
            0,
            0
          ],
          "text-rotation-alignment": "viewport",
          "text-anchor": "center",
          "text-keep-upright": true,
          "text-field": "{name}",
          "text-letter-spacing": {
            "base": 1,
            "stops": [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                4,
                0.1
              ],
              [
                6,
                0.3
              ],
              [
                7,
                0.6
              ],
              [
                8,
                1
              ],
              [
                22,
                0
              ]
            ]
          },
          "text-max-width": 0.1,
          "symbol-placement": "point"
        },
        "paint": {
          "text-color": "rgba(255, 255, 255, 1)",
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-halo-width": 0.6,
          "text-opacity": 1
        }
      },
      {
        "id": "deniz_labelrank_0",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 3,
        "maxzoom": 21,
        "filter": [
          "all",
          [
            "==",
            "tipi_cs",
            "deniz_isimleri"
          ],
          [
            "==",
            "labelrank",
            0
          ]
        ],
        "layout": {
          "text-size": {
            "base": 1,
            "stops": [
              [
                1,
                10
              ],
              [
                3,
                13
              ],
              [
                4,
                14
              ],
              [
                5,
                17
              ],
              [
                6,
                20
              ],
              [
                7,
                25
              ],
              [
                8,
                34
              ]
            ]
          },
          "text-allow-overlap": {
            "base": 1,
            "stops": [
              [
                0,
                false
              ],
              [
                4,
                true
              ],
              [
                5,
                true
              ],
              [
                6,
                false
              ],
              [
                7,
                true
              ],
              [
                22,
                false
              ]
            ]
          },
          "symbol-avoid-edges": true,
          "text-ignore-placement": false,
          "text-transform": "none",
          "text-font": [
            "opensansitalic"
          ],
          "visibility": "visible",
          "text-offset": [
            0,
            0
          ],
          "text-rotation-alignment": "viewport",
          "text-anchor": "center",
          "text-keep-upright": true,
          "text-field": "{name}",
          "text-letter-spacing": {
            "base": 1,
            "stops": [
              [
                0,
                0
              ],
              [
                3,
                0
              ],
              [
                4,
                0.1
              ],
              [
                6,
                0.3
              ],
              [
                7,
                0.5
              ],
              [
                8,
                0.8
              ],
              [
                22,
                0
              ]
            ]
          },
          "text-max-width": 0.1,
          "symbol-placement": "point"
        },
        "paint": {
          "text-color": "rgba(255, 255, 255, 1)",
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-halo-width": 0.6,
          "text-opacity": 1
        }
      },
      {
        "id": "yerlesimetiketleri_mahalle_koy",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 8,
        "maxzoom": 18,
        "filter": [
          "all",
          [
            "in",
            "scalerank",
            5,
            6,
            7,
            8
          ],
          [
            "==",
            "tipi_cs",
            "yerlesim_etiketleri"
          ],
          [
            "!in",
            "yeradi_k",
            "Demokrasi Ve Özgürlükler Adası"
          ]
        ],
        "layout": {
          "text-size": {
            "base": 1,
            "stops": [
              [
                0,
                10.5
              ],
              [
                10,
                11
              ],
              [
                11,
                12
              ],
              [
                12,
                12
              ],
              [
                13,
                13
              ],
              [
                14,
                14
              ],
              [
                15,
                16
              ],
              [
                16,
                21
              ],
              [
                17,
                26
              ]
            ]
          },
          "text-allow-overlap": false,
          "icon-offset": [
            0,
            36
          ],
          "icon-rotation-alignment": "viewport",
          "symbol-avoid-edges": true,
          "text-ignore-placement": false,
          "text-transform": {
            "stops": [
              [
                11,
                "none"
              ],
              [
                12,
                "uppercase"
              ]
            ]
          },
          "text-font": [
            "opensansbold"
          ],
          "icon-allow-overlap": false,
          "symbol-placement": "point",
          "text-padding": {
            "stops": [
              [
                8,
                50
              ],
              [
                9,
                20
              ],
              [
                10,
                11
              ],
              [
                11,
                12
              ],
              [
                12,
                12
              ],
              [
                13,
                9
              ],
              [
                14,
                5
              ],
              [
                15,
                0
              ]
            ]
          },
          "visibility": "visible",
          "text-offset": [
            0,
            0
          ],
          "icon-optional": false,
          "text-rotation-alignment": "viewport",
          "text-anchor": "center",
          "text-field": "{yeradi_k} ",
          "icon-ignore-placement": false,
          "text-letter-spacing": {
            "stops": [
              [
                6,
                0
              ],
              [
                15,
                0.1
              ],
              [
                16,
                0.3
              ],
              [
                17,
                0.4
              ]
            ]
          },
          "text-max-width": 7
        },
        "paint": {
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-translate": [
            0,
            0
          ],
          "text-color": "rgba(255, 255, 255, 1)",
          "icon-translate": [
            0,
            0
          ],
          "text-halo-width": {
            "stops": [
              [
                6,
                1
              ],
              [
                12,
                1
              ],
              [
                13,
                1
              ],
              [
                14,
                1.1
              ],
              [
                15,
                1.2
              ]
            ]
          },
          "text-halo-blur": 0,
          "text-opacity": {
            "stops": [
              [
                15,
                1
              ],
              [
                16,
                0.7
              ],
              [
                17,
                0.5
              ]
            ]
          }
        }
      },
      {
        "id": "yerlesimetiketleri_mahalle_koy_demokrasi",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 11,
        "maxzoom": 18,
        "filter": [
          "all",
          [
            "in",
            "scalerank",
            5,
            6,
            7,
            8
          ],
          [
            "==",
            "tipi_cs",
            "yerlesim_etiketleri"
          ],
          [
            "==",
            "yeradi_k",
            "Demokrasi Ve Özgürlükler Adası"
          ]
        ],
        "layout": {
          "text-size": {
            "base": 1,
            "stops": [
              [
                0,
                10.5
              ],
              [
                10,
                11
              ],
              [
                11,
                12
              ],
              [
                12,
                13
              ],
              [
                13,
                13
              ],
              [
                14,
                13
              ],
              [
                15,
                15
              ],
              [
                16,
                17
              ],
              [
                17,
                19
              ]
            ]
          },
          "text-allow-overlap": false,
          "icon-offset": [
            0,
            36
          ],
          "icon-rotation-alignment": "viewport",
          "symbol-avoid-edges": true,
          "text-ignore-placement": false,
          "text-transform": "none",
          "text-font": [
            "opensansbold"
          ],
          "icon-allow-overlap": false,
          "symbol-placement": "point",
          "text-padding": {
            "stops": [
              [
                8,
                50
              ],
              [
                9,
                20
              ],
              [
                10,
                10
              ],
              [
                11,
                10
              ],
              [
                12,
                12
              ],
              [
                13,
                10
              ]
            ]
          },
          "visibility": "visible",
          "text-offset": [
            0,
            0
          ],
          "icon-optional": false,
          "text-rotation-alignment": "viewport",
          "text-anchor": "center",
          "text-field": "{yeradi_k}",
          "icon-ignore-placement": false,
          "text-letter-spacing": {
            "stops": [
              [
                6,
                0
              ],
              [
                15,
                0
              ],
              [
                16,
                0.3
              ],
              [
                17,
                0.5
              ]
            ]
          }
        },
        "paint": {
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-translate": [
            0,
            0
          ],
          "text-color": "rgba(255, 255, 255, 1)",
          "icon-translate": [
            0,
            0
          ],
          "text-halo-width": 1,
          "text-halo-blur": 0,
          "text-opacity": {
            "stops": [
              [
                15,
                1
              ],
              [
                16,
                0.7
              ],
              [
                17,
                0.5
              ]
            ]
          }
        }
      },
      {
        "id": "admin_borders",
        "type": "line",
        "source": "composite",
        "source-layer": "sinir_cizgileri",
        "minzoom": 4,
        "maxzoom": 9,
        "filter": [
          "all",
          [
            "==",
            "nitelik",
            3
          ],
          [
            "==",
            "tipi_cs",
            "sinirlar"
          ]
        ],
        "layout": {
          "visibility": "visible"
        },
        "paint": {
          "line-color": "rgba(255, 255, 255, 1)",
          "line-opacity": {
            "stops": [
              [
                4,
                0.45
              ],
              [
                6,
                0.6
              ]
            ]
          },
          "line-width": {
            "stops": [
              [
                4,
                0.8
              ],
              [
                5,
                0.8
              ],
              [
                6,
                0.8
              ]
            ]
          },
          "line-dasharray": {
            "base": 1,
            "stops": [
              [
                6,
                [
                  2,
                  2
                ]
              ],
              [
                7,
                [
                  2,
                  2,
                  6,
                  2
                ]
              ]
            ]
          }
        }
      },
      {
        "id": "gol_etiketleri_7",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 10,
        "maxzoom": 21,
        "filter": [
          "all",
          [
            "==",
            "tipi_cs",
            "gol_etiketleri"
          ],
          [
            "==",
            "scalerank",
            7
          ]
        ],
        "layout": {
          "text-field": "{name}",
          "text-font": [
            "opensansbold"
          ],
          "text-size": {
            "stops": [
              [
                10,
                11
              ],
              [
                11,
                12
              ],
              [
                12,
                13
              ]
            ]
          },
          "visibility": "visible",
          "text-allow-overlap": true,
          "text-padding": {
            "stops": [
              [
                8,
                25
              ],
              [
                9,
                0
              ]
            ]
          },
          "icon-allow-overlap": false,
          "symbol-avoid-edges": true
        },
        "paint": {
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-translate": [
            0,
            0
          ],
          "text-color": "rgba(255, 255, 255, 1)",
          "icon-translate": [
            0,
            0
          ],
          "text-halo-width": 1,
          "text-halo-blur": 0
        }
      },
      {
        "id": "gol_etiketleri_6",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 8,
        "maxzoom": 21,
        "filter": [
          "all",
          [
            "==",
            "tipi_cs",
            "gol_etiketleri"
          ],
          [
            "==",
            "scalerank",
            6
          ]
        ],
        "layout": {
          "text-field": "{name}",
          "text-font": [
            "opensansbold"
          ],
          "text-size": {
            "stops": [
              [
                8,
                11
              ],
              [
                9,
                13
              ],
              [
                10,
                15
              ]
            ]
          },
          "visibility": "visible",
          "text-allow-overlap": {
            "stops": [
              [
                7,
                true
              ],
              [
                8,
                true
              ],
              [
                9,
                false
              ]
            ]
          },
          "text-padding": {
            "stops": [
              [
                8,
                25
              ],
              [
                9,
                0
              ]
            ]
          },
          "symbol-avoid-edges": true
        },
        "paint": {
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-translate": [
            0,
            0
          ],
          "text-color": "rgba(255, 255, 255, 1)",
          "icon-translate": [
            0,
            0
          ],
          "text-halo-width": 0.5,
          "text-halo-blur": 0
        }
      },
      {
        "id": "gol_etiketleri_3",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 7,
        "maxzoom": 21,
        "filter": [
          "all",
          [
            "==",
            "tipi_cs",
            "gol_etiketleri"
          ],
          [
            "==",
            "scalerank",
            3
          ]
        ],
        "layout": {
          "text-field": "{name}",
          "text-font": [
            "opensansbold"
          ],
          "text-size": {
            "stops": [
              [
                6,
                10
              ],
              [
                7,
                12
              ],
              [
                8,
                13
              ],
              [
                9,
                15
              ]
            ]
          },
          "visibility": "visible",
          "text-allow-overlap": {
            "stops": [
              [
                7,
                true
              ],
              [
                8,
                true
              ],
              [
                9,
                false
              ]
            ]
          },
          "text-padding": {
            "stops": [
              [
                8,
                25
              ],
              [
                9,
                0
              ]
            ]
          },
          "symbol-avoid-edges": true
        },
        "paint": {
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-translate": [
            0,
            0
          ],
          "text-color": "rgba(255, 255, 255, 1)",
          "icon-translate": [
            0,
            0
          ],
          "text-halo-width": 0.5,
          "text-halo-blur": 0
        }
      },
      {
        "id": "korfez_burun",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 8,
        "maxzoom": 21,
        "filter": [
          "all",
          [
            "==",
            "tipi_cs",
            "korfez_burun"
          ]
        ],
        "layout": {
          "text-size": {
            "stops": [
              [
                8,
                12
              ],
              [
                9,
                13
              ],
              [
                10,
                14
              ]
            ]
          },
          "text-allow-overlap": false,
          "icon-offset": [
            0,
            50
          ],
          "icon-rotation-alignment": "viewport",
          "symbol-avoid-edges": true,
          "text-ignore-placement": true,
          "text-transform": "none",
          "text-font": [
            "opensansitalic"
          ],
          "icon-allow-overlap": false,
          "symbol-placement": "point",
          "text-padding": {
            "stops": [
              [
                8,
                40
              ],
              [
                9,
                30
              ],
              [
                10,
                20
              ],
              [
                11,
                10
              ]
            ]
          },
          "visibility": "visible",
          "text-offset": [
            0,
            0
          ],
          "icon-optional": false,
          "text-rotation-alignment": "viewport",
          "text-anchor": "center",
          "text-field": "{name_tr}",
          "icon-ignore-placement": false,
          "icon-size": 0.3,
          "icon-image": "",
          "text-max-width": 6,
          "text-max-angle": 0
        },
        "paint": {
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-translate": [
            0,
            0
          ],
          "text-color": "rgba(255, 255, 255, 1)",
          "icon-translate": [
            0,
            0
          ],
          "text-halo-width": 1,
          "text-halo-blur": 0
        }
      },
      {
        "id": "yerlesimetiketleri_ilce",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 7,
        "maxzoom": 16,
        "filter": [
          "all",
          [
            "in",
            "scalerank",
            4
          ],
          [
            "==",
            "tipi_cs",
            "yerlesim_etiketleri"
          ]
        ],
        "layout": {
          "text-size": {
            "stops": [
              [
                7,
                11
              ],
              [
                8,
                13
              ],
              [
                9,
                13.5
              ],
              [
                10,
                15
              ],
              [
                11,
                17
              ],
              [
                12,
                20
              ],
              [
                13,
                23
              ],
              [
                14,
                30
              ],
              [
                15,
                35
              ]
            ]
          },
          "text-allow-overlap": false,
          "icon-offset": {
            "stops": [
              [
                8,
                [
                  0,
                  45
                ]
              ],
              [
                9,
                [
                  0,
                  50
                ]
              ]
            ]
          },
          "icon-rotation-alignment": "viewport",
          "symbol-avoid-edges": true,
          "text-ignore-placement": false,
          "text-transform": "none",
          "text-font": [
            "opensansbold"
          ],
          "icon-allow-overlap": false,
          "symbol-placement": "point",
          "text-padding": {
            "stops": [
              [
                7,
                30
              ],
              [
                8,
                5
              ],
              [
                9,
                0
              ]
            ]
          },
          "visibility": "visible",
          "text-offset": [
            0,
            0
          ],
          "icon-optional": false,
          "text-rotation-alignment": "viewport",
          "text-anchor": "center",
          "text-field": "{yeradi_k}",
          "icon-ignore-placement": false,
          "text-letter-spacing": {
            "stops": [
              [
                13,
                0
              ],
              [
                14,
                0.12
              ],
              [
                15,
                0.2
              ]
            ]
          },
          "text-max-width": 5,
          "icon-image": {
            "stops": [
              [
                6,
                "shod_dot"
              ],
              [
                11,
                "shod_dot"
              ],
              [
                12,
                ""
              ]
            ]
          },
          "icon-size": 0.25
        },
        "paint": {
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-translate": [
            0,
            0
          ],
          "text-color": "rgba(255, 255, 255, 1)",
          "icon-translate": [
            0,
            0
          ],
          "text-halo-width": 1,
          "text-halo-blur": 0,
          "text-opacity": {
            "stops": [
              [
                13,
                1
              ],
              [
                14,
                0.5
              ],
              [
                15,
                0.3
              ]
            ]
          }
        }
      },
      {
        "id": "airport1",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 12,
        "maxzoom": 21,
        "filter": [
          "all",
          [
            "==",
            "tipi_cs",
            "airport"
          ],
          [
            "==",
            "name",
            "Hezarfen Havaalanı"
          ]
        ],
        "layout": {
          "text-field": {
            "stops": [
              [
                9,
                ""
              ],
              [
                12,
                ""
              ],
              [
                13,
                "{name}"
              ]
            ]
          },
          "text-font": [
            "opensansbold"
          ],
          "text-size": {
            "stops": [
              [
                11,
                12
              ],
              [
                12,
                13
              ]
            ]
          },
          "icon-image": "airport-11",
          "icon-offset": [
            0,
            40
          ],
          "visibility": "visible",
          "icon-allow-overlap": false,
          "symbol-avoid-edges": true
        },
        "paint": {
          "text-color": "rgba(0, 0, 0, 1)",
          "text-halo-color": "rgba(255, 255, 255, 1)",
          "text-halo-width": 1,
          "icon-translate": [
            0,
            -15
          ]
        }
      },
      {
        "id": "airport",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 9,
        "maxzoom": 21,
        "filter": [
          "all",
          [
            "==",
            "tipi_cs",
            "airport"
          ],
          [
            "!in",
            "name",
            "Hezarfen Havaalanı"
          ]
        ],
        "layout": {
          "text-field": {
            "stops": [
              [
                9,
                ""
              ],
              [
                10,
                "{name}"
              ]
            ]
          },
          "text-font": [
            "opensansbold"
          ],
          "text-size": {
            "stops": [
              [
                11,
                12
              ],
              [
                12,
                13
              ]
            ]
          },
          "icon-image": "airport-11",
          "icon-offset": [
            0,
            40
          ],
          "visibility": "visible",
          "icon-allow-overlap": false,
          "symbol-avoid-edges": true
        },
        "paint": {
          "text-color": "rgba(255, 255, 255, 1)",
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-halo-width": 1,
          "icon-translate": [
            0,
            -15
          ]
        }
      },
      {
        "id": "yerlesimetiketleri_sehirler",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 4,
        "maxzoom": 14,
        "filter": [
          "all",
          [
            "in",
            "scalerank",
            1,
            2,
            3
          ],
          [
            "==",
            "tipi_cs",
            "yerlesim_etiketleri"
          ]
        ],
        "layout": {
          "text-size": {
            "stops": [
              [
                4,
                10
              ],
              [
                5,
                11.5
              ],
              [
                6,
                14
              ],
              [
                7,
                16
              ],
              [
                8,
                19.5
              ],
              [
                9,
                23
              ],
              [
                10,
                28
              ],
              [
                11,
                27
              ],
              [
                12,
                29
              ],
              [
                13,
                29
              ],
              [
                22,
                40
              ]
            ]
          },
          "text-allow-overlap": {
            "stops": [
              [
                7,
                false
              ],
              [
                8,
                true
              ],
              [
                9,
                false
              ],
              [
                10,
                true
              ],
              [
                11,
                false
              ]
            ]
          },
          "icon-offset": {
            "stops": [
              [
                6,
                [
                  0,
                  60
                ]
              ],
              [
                7,
                [
                  0,
                  40
                ]
              ],
              [
                9,
                [
                  0,
                  65
                ]
              ],
              [
                11,
                [
                  0,
                  70
                ]
              ]
            ]
          },
          "icon-rotation-alignment": "viewport",
          "symbol-avoid-edges": true,
          "text-ignore-placement": false,
          "text-transform": "none",
          "text-font": [
            "opensansbold"
          ],
          "icon-allow-overlap": false,
          "symbol-placement": "point",
          "text-padding": {
            "stops": [
              [
                4,
                14
              ],
              [
                5,
                6.5
              ],
              [
                6,
                1
              ]
            ]
          },
          "visibility": "visible",
          "text-offset": [
            0,
            0
          ],
          "icon-optional": false,
          "text-rotation-alignment": "viewport",
          "text-anchor": "center",
          "text-field": "{yeradi_k}",
          "icon-ignore-placement": false,
          "icon-size": 0.3,
          "icon-image": {
            "stops": [
              [
                0,
                ""
              ],
              [
                6,
                ""
              ],
              [
                7,
                "shod_dot2"
              ],
              [
                9,
                ""
              ],
              [
                11,
                ""
              ]
            ]
          },
          "text-letter-spacing": {
            "stops": [
              [
                11,
                0
              ],
              [
                12,
                0.1
              ],
              [
                13,
                0.2
              ]
            ]
          },
          "text-max-width": 5
        },
        "paint": {
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-translate": [
            0,
            0
          ],
          "text-color": "rgba(255, 255, 255, 1)",
          "icon-translate": [
            0,
            0
          ],
          "text-halo-width": 1,
          "text-halo-blur": 0,
          "text-opacity": {
            "stops": [
              [
                11,
                1
              ],
              [
                12,
                0.5
              ],
              [
                13,
                0.5
              ]
            ]
          }
        }
      },
      {
        "id": "ada_etiketleri1",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 6,
        "maxzoom": 7,
        "filter": [
          "all",
          [
            "==",
            "tipi_cs",
            "ada_etiketleri"
          ],
          [
            "==",
            "labelrank",
            1
          ]
        ],
        "layout": {
          "text-size": {
            "stops": [
              [
                8,
                11
              ],
              [
                9,
                11
              ],
              [
                10,
                12
              ]
            ]
          },
          "text-allow-overlap": true,
          "icon-offset": [
            0,
            50
          ],
          "icon-rotation-alignment": "viewport",
          "symbol-avoid-edges": true,
          "text-ignore-placement": false,
          "text-transform": "none",
          "text-font": [
            "opensansitalic"
          ],
          "icon-allow-overlap": false,
          "symbol-placement": "point",
          "text-padding": {
            "stops": [
              [
                8,
                10
              ],
              [
                9,
                10
              ],
              [
                10,
                0
              ]
            ]
          },
          "visibility": "visible",
          "text-offset": [
            0,
            0
          ],
          "icon-optional": false,
          "text-rotation-alignment": "viewport",
          "text-anchor": "center",
          "text-field": "{name}",
          "icon-ignore-placement": false,
          "icon-size": 0.3,
          "icon-image": "",
          "text-max-width": 6,
          "text-max-angle": 0
        },
        "paint": {
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-translate": [
            0,
            0
          ],
          "text-color": "rgba(255, 255, 255, 1)",
          "icon-translate": [
            0,
            0
          ],
          "text-halo-width": 1,
          "text-halo-blur": 0
        }
      },
      {
        "id": "ada_etiketleri",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 7,
        "maxzoom": 21,
        "filter": [
          "all",
          [
            "==",
            "tipi_cs",
            "ada_etiketleri"
          ]
        ],
        "layout": {
          "text-size": {
            "stops": [
              [
                8,
                11
              ],
              [
                9,
                11
              ],
              [
                10,
                12
              ]
            ]
          },
          "text-allow-overlap": false,
          "icon-offset": [
            0,
            50
          ],
          "icon-rotation-alignment": "viewport",
          "symbol-avoid-edges": true,
          "text-ignore-placement": false,
          "text-transform": "none",
          "text-font": [
            "opensansitalic"
          ],
          "icon-allow-overlap": false,
          "symbol-placement": "point",
          "text-padding": {
            "stops": [
              [
                8,
                10
              ],
              [
                9,
                10
              ],
              [
                10,
                0
              ]
            ]
          },
          "visibility": "visible",
          "text-offset": [
            0,
            0
          ],
          "icon-optional": false,
          "text-rotation-alignment": "viewport",
          "text-anchor": "center",
          "text-field": "{name}",
          "icon-ignore-placement": false,
          "icon-size": 0.3,
          "icon-image": "",
          "text-max-width": 6,
          "text-max-angle": 0
        },
        "paint": {
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-translate": [
            0,
            0
          ],
          "text-color": "rgba(255, 255, 255, 1)",
          "icon-translate": [
            0,
            0
          ],
          "text-halo-width": 1,
          "text-halo-blur": 0
        }
      },
      {
        "id": "baskentler1",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 4,
        "maxzoom": 14,
        "filter": [
          "all",
          [
            "==",
            "scalerank",
            0
          ],
          [
            "==",
            "tipi_cs",
            "yerlesim_etiketleri"
          ],
          [
            "in",
            "yeradi_k",
            "Bağdat",
            "Şam",
            "Sofya",
            "Bakü",
            "Tiflis"
          ]
        ],
        "layout": {
          "text-size": {
            "stops": [
              [
                4,
                11
              ],
              [
                5,
                13
              ],
              [
                6,
                17
              ],
              [
                7,
                22
              ],
              [
                8,
                26
              ],
              [
                9,
                32
              ],
              [
                10,
                35
              ],
              [
                11,
                36
              ],
              [
                12,
                38
              ],
              [
                13,
                42
              ],
              [
                22,
                40
              ]
            ]
          },
          "text-allow-overlap": {
            "stops": [
              [
                3,
                false
              ],
              [
                4,
                true
              ],
              [
                5,
                true
              ],
              [
                6,
                false
              ]
            ]
          },
          "icon-offset": {
            "stops": [
              [
                4,
                [
                  0,
                  -5
                ]
              ],
              [
                5,
                [
                  0,
                  15
                ]
              ],
              [
                6,
                [
                  0,
                  15
                ]
              ],
              [
                7,
                [
                  0,
                  17
                ]
              ],
              [
                9,
                [
                  0,
                  20
                ]
              ]
            ]
          },
          "icon-rotation-alignment": "viewport",
          "symbol-avoid-edges": true,
          "text-ignore-placement": false,
          "text-transform": "none",
          "text-font": [
            "opensansbold"
          ],
          "icon-allow-overlap": {
            "stops": [
              [
                4,
                true
              ],
              [
                5,
                false
              ]
            ]
          },
          "symbol-placement": "point",
          "text-padding": 2,
          "visibility": "visible",
          "text-offset": {
            "stops": [
              [
                4,
                [
                  0,
                  0.5
                ]
              ],
              [
                5,
                [
                  0,
                  0
                ]
              ]
            ]
          },
          "icon-optional": false,
          "text-rotation-alignment": "auto",
          "text-anchor": "center",
          "text-field": "{yeradi_k}",
          "icon-ignore-placement": false,
          "icon-size": {
            "stops": [
              [
                4,
                0.8
              ],
              [
                5,
                1
              ]
            ]
          },
          "icon-image": {
            "stops": [
              [
                3,
                ""
              ],
              [
                4,
                "star-11"
              ],
              [
                5,
                "star-11"
              ],
              [
                12,
                ""
              ]
            ]
          },
          "text-letter-spacing": {
            "stops": [
              [
                11,
                0
              ],
              [
                12,
                0.1
              ],
              [
                13,
                0.2
              ]
            ]
          },
          "text-pitch-alignment": "auto",
          "icon-keep-upright": false
        },
        "paint": {
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-translate": [
            0,
            0
          ],
          "text-color": "rgba(255, 255, 255, 1)",
          "icon-translate": [
            0,
            0
          ],
          "text-halo-width": 1,
          "text-halo-blur": 0,
          "text-opacity": {
            "stops": [
              [
                11,
                1
              ],
              [
                12,
                0.5
              ],
              [
                13,
                0.5
              ]
            ]
          }
        }
      },
      {
        "id": "baskentler",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 4,
        "maxzoom": 14,
        "filter": [
          "all",
          [
            "==",
            "scalerank",
            0
          ],
          [
            "==",
            "tipi_cs",
            "yerlesim_etiketleri"
          ],
          [
            "!in",
            "yeradi_k",
            "Bağdat",
            "Şam",
            "Sofya",
            "Bakü",
            "Tiflis"
          ]
        ],
        "layout": {
          "text-size": {
            "stops": [
              [
                4,
                11
              ],
              [
                5,
                13
              ],
              [
                6,
                17
              ],
              [
                7,
                22
              ],
              [
                8,
                26
              ],
              [
                9,
                32
              ],
              [
                10,
                35
              ],
              [
                11,
                36
              ],
              [
                12,
                38
              ],
              [
                13,
                42
              ],
              [
                22,
                40
              ]
            ]
          },
          "text-allow-overlap": {
            "stops": [
              [
                3,
                false
              ],
              [
                4,
                false
              ],
              [
                5,
                true
              ],
              [
                6,
                false
              ]
            ]
          },
          "icon-offset": {
            "stops": [
              [
                4,
                [
                  0,
                  -15
                ]
              ],
              [
                5,
                [
                  0,
                  15
                ]
              ],
              [
                6,
                [
                  0,
                  15
                ]
              ],
              [
                7,
                [
                  0,
                  17
                ]
              ],
              [
                9,
                [
                  0,
                  20
                ]
              ]
            ]
          },
          "icon-rotation-alignment": "viewport",
          "symbol-avoid-edges": true,
          "text-ignore-placement": false,
          "text-transform": "none",
          "text-font": [
            "opensansbold"
          ],
          "icon-allow-overlap": false,
          "symbol-placement": "point",
          "text-padding": 2,
          "visibility": "visible",
          "text-offset": {
            "stops": [
              [
                4,
                [
                  0,
                  0
                ]
              ],
              [
                5,
                [
                  0,
                  0
                ]
              ]
            ]
          },
          "icon-optional": false,
          "text-rotation-alignment": "viewport",
          "text-anchor": "center",
          "text-field": "{yeradi_k}",
          "icon-ignore-placement": false,
          "icon-size": {
            "stops": [
              [
                4,
                0.8
              ],
              [
                5,
                1
              ]
            ]
          },
          "icon-image": {
            "stops": [
              [
                3,
                ""
              ],
              [
                4,
                "star-11"
              ],
              [
                5,
                "star-11"
              ],
              [
                12,
                ""
              ]
            ]
          },
          "text-letter-spacing": {
            "stops": [
              [
                11,
                0
              ],
              [
                12,
                0.1
              ],
              [
                13,
                0.2
              ]
            ]
          }
        },
        "paint": {
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-translate": [
            0,
            0
          ],
          "text-color": "rgba(255, 255, 255, 1)",
          "icon-translate": [
            0,
            0
          ],
          "text-halo-width": 1,
          "text-halo-blur": 0,
          "text-opacity": {
            "stops": [
              [
                11,
                1
              ],
              [
                12,
                0.5
              ],
              [
                13,
                0.5
              ]
            ]
          }
        }
      },
      {
        "id": "ulke_isim_1",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 3,
        "maxzoom": 9,
        "filter": [
          "all",
          [
            "==",
            "tipi_cs",
            "ulkeler"
          ],
          [
            "==",
            "labelrank",
            1
          ]
        ],
        "layout": {
          "visibility": "visible",
          "text-field": "{name_tr}",
          "text-transform": "uppercase",
          "text-font": [
            "opensansregular"
          ],
          "text-size": {
            "base": 1,
            "stops": [
              [
                1,
                25
              ],
              [
                6,
                40
              ]
            ]
          },
          "text-max-width": {
            "base": 1,
            "stops": [
              [
                0,
                5
              ],
              [
                3,
                6
              ]
            ]
          },
          "text-allow-overlap": true,
          "symbol-avoid-edges": true
        },
        "paint": {
          "text-color": "rgba(255, 255, 255, 1)",
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-halo-width": 1.25
        }
      },
      {
        "id": "ulke_isimleri_0,10,11",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 4,
        "maxzoom": 7,
        "filter": [
          "all",
          [
            "==",
            "tipi_cs",
            "ulkeler"
          ],
          [
            "in",
            "labelrank",
            10,
            11,
            0
          ]
        ],
        "layout": {
          "visibility": "visible",
          "text-field": "{name_tr}",
          "text-transform": "uppercase",
          "text-font": [
            "opensansbold"
          ],
          "text-size": {
            "base": 1,
            "stops": [
              [
                4,
                10
              ],
              [
                5,
                11
              ],
              [
                6,
                12
              ],
              [
                7,
                17
              ]
            ]
          },
          "text-max-width": 5,
          "text-anchor": "center",
          "text-allow-overlap": {
            "stops": [
              [
                6,
                false
              ],
              [
                7,
                true
              ]
            ]
          },
          "text-offset": [
            0,
            0
          ],
          "text-letter-spacing": {
            "stops": [
              [
                6,
                0
              ],
              [
                7,
                0.2
              ]
            ]
          },
          "symbol-avoid-edges": true
        },
        "paint": {
          "text-color": "rgba(255, 255, 255, 1)",
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-halo-width": 1,
          "text-opacity": {
            "stops": [
              [
                5,
                1
              ],
              [
                6,
                0.5
              ]
            ]
          }
        }
      },
      {
        "id": "ulke_isimleri_kktc",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 4,
        "maxzoom": 7,
        "filter": [
          "all",
          [
            "==",
            "tipi_cs",
            "ulkeler"
          ],
          [
            "in",
            "labelrank",
            13
          ]
        ],
        "layout": {
          "visibility": "visible",
          "text-field": "{name_tr}",
          "text-transform": "uppercase",
          "text-font": [
            "opensansbold"
          ],
          "text-size": {
            "base": 1,
            "stops": [
              [
                4,
                10
              ],
              [
                5,
                11
              ],
              [
                6,
                12
              ],
              [
                7,
                17
              ]
            ]
          },
          "text-max-width": 5,
          "text-anchor": "center",
          "text-allow-overlap": {
            "stops": [
              [
                6,
                false
              ],
              [
                7,
                true
              ]
            ]
          },
          "text-offset": [
            0,
            0
          ],
          "text-letter-spacing": {
            "stops": [
              [
                6,
                0
              ],
              [
                7,
                0.2
              ]
            ]
          },
          "symbol-avoid-edges": true
        },
        "paint": {
          "text-color": "rgba(255, 255, 255, 1)",
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-halo-width": 1,
          "text-opacity": {
            "stops": [
              [
                5,
                1
              ],
              [
                6,
                0.5
              ]
            ]
          }
        }
      },
      {
        "id": "ulke_isimleri5,6",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 4,
        "maxzoom": 7,
        "filter": [
          "all",
          [
            "==",
            "tipi_cs",
            "ulkeler"
          ],
          [
            "in",
            "labelrank",
            5,
            6
          ]
        ],
        "layout": {
          "visibility": "visible",
          "text-field": "{name_tr}",
          "text-transform": "uppercase",
          "text-font": [
            "opensansbold"
          ],
          "text-size": {
            "base": 1,
            "stops": [
              [
                1,
                5
              ],
              [
                5,
                14.5
              ],
              [
                6,
                17
              ]
            ]
          },
          "text-max-width": 5,
          "text-anchor": "center",
          "text-allow-overlap": false,
          "text-offset": [
            0,
            0
          ],
          "icon-offset": [
            0,
            0
          ],
          "text-letter-spacing": {
            "stops": [
              [
                5,
                0
              ],
              [
                6,
                0.2
              ]
            ]
          },
          "symbol-avoid-edges": true
        },
        "paint": {
          "text-color": "rgba(255, 255, 255, 1)",
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-halo-width": 1,
          "text-opacity": {
            "stops": [
              [
                5,
                1
              ],
              [
                6,
                0.5
              ]
            ]
          }
        }
      },
      {
        "id": "ulke_isimleri3,4",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 3,
        "maxzoom": 7,
        "filter": [
          "all",
          [
            "==",
            "tipi_cs",
            "ulkeler"
          ],
          [
            "in",
            "labelrank",
            3,
            4
          ]
        ],
        "layout": {
          "text-size": {
            "base": 1,
            "stops": [
              [
                1,
                5
              ],
              [
                3,
                10
              ],
              [
                6,
                16
              ]
            ]
          },
          "text-allow-overlap": {
            "stops": [
              [
                4,
                false
              ],
              [
                5,
                true
              ],
              [
                6,
                true
              ]
            ]
          },
          "text-ignore-placement": false,
          "text-transform": "uppercase",
          "text-font": [
            "opensansbold"
          ],
          "visibility": "visible",
          "text-offset": [
            0,
            0
          ],
          "text-rotation-alignment": "viewport",
          "text-anchor": "center",
          "text-field": "{name_tr}",
          "text-letter-spacing": {
            "base": 1,
            "stops": [
              [
                0,
                0
              ],
              [
                5,
                0
              ],
              [
                6,
                0.2
              ],
              [
                22,
                0
              ]
            ]
          },
          "text-max-width": 2,
          "symbol-avoid-edges": true
        },
        "paint": {
          "text-color": "rgba(255, 255, 255, 1)",
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-halo-width": 1,
          "text-opacity": {
            "base": 1,
            "stops": [
              [
                0,
                1
              ],
              [
                4,
                1
              ],
              [
                5,
                1
              ],
              [
                6,
                0.4
              ],
              [
                22,
                1
              ]
            ]
          },
          "text-translate": [
            0,
            0
          ]
        }
      },
      {
        "id": "gozlem birligi bolgesi",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 7,
        "maxzoom": 10,
        "filter": [
          "all",
          [
            "==",
            "tipi_cs",
            "ulkeler"
          ],
          [
            "==",
            "labelrank",
            12
          ]
        ],
        "layout": {
          "visibility": "visible",
          "text-field": "{name_tr}",
          "text-font": [
            "opensansbold"
          ],
          "text-size": {
            "stops": [
              [
                7,
                11
              ],
              [
                8,
                13
              ],
              [
                9,
                16
              ]
            ]
          },
          "text-pitch-alignment": "auto",
          "text-rotation-alignment": "auto",
          "text-rotate": 90,
          "symbol-avoid-edges": true
        },
        "paint": {
          "text-color": "rgba(255, 255, 255, 1)"
        }
      },
      {
        "id": "ulke_kisaltmalari",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 1,
        "maxzoom": 3,
        "filter": [
          "all",
          [
            "==",
            "tipi_cs",
            "kisaltmalar"
          ]
        ],
        "layout": {
          "text-field": "{name_tr}",
          "text-font": [
            "opensansbold"
          ],
          "text-size": {
            "stops": [
              [
                1,
                7
              ],
              [
                2,
                9
              ]
            ]
          },
          "text-offset": [
            0,
            0
          ],
          "text-transform": "uppercase",
          "text-max-width": 0,
          "text-allow-overlap": {
            "stops": [
              [
                1,
                false
              ],
              [
                2,
                false
              ]
            ]
          },
          "text-ignore-placement": {
            "stops": [
              [
                1,
                true
              ],
              [
                2,
                false
              ]
            ]
          },
          "symbol-avoid-edges": true
        },
        "paint": {
          "text-color": "rgba(255, 255, 255, 1)",
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-halo-width": 1
        }
      },
      {
        "id": "kita",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 1,
        "maxzoom": 4,
        "filter": [
          "all",
          [
            "==",
            "tipi_cs",
            "kita"
          ]
        ],
        "layout": {
          "text-size": {
            "base": 1,
            "stops": [
              [
                0,
                10
              ],
              [
                3,
                35
              ],
              [
                4,
                25
              ],
              [
                22,
                15
              ]
            ]
          },
          "text-allow-overlap": {
            "stops": [
              [
                2,
                true
              ],
              [
                3,
                true
              ]
            ]
          },
          "text-ignore-placement": false,
          "text-font": [
            "opensansbold"
          ],
          "visibility": "visible",
          "text-offset": [
            2,
            0.5
          ],
          "text-anchor": "bottom-right",
          "text-field": "{title}",
          "text-letter-spacing": {
            "base": 1,
            "stops": [
              [
                0,
                0.6
              ],
              [
                1,
                0
              ],
              [
                2,
                0.2
              ],
              [
                3,
                0.6
              ],
              [
                22,
                0.6
              ]
            ]
          },
          "text-max-width": {
            "base": 1,
            "stops": [
              [
                0,
                0.1
              ],
              [
                1,
                0.1
              ],
              [
                2,
                0.1
              ],
              [
                3,
                10
              ],
              [
                22,
                10
              ]
            ]
          },
          "symbol-avoid-edges": true
        },
        "paint": {
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-halo-width": 1,
          "text-opacity": {
            "base": 1,
            "stops": [
              [
                0,
                1
              ],
              [
                1,
                0.2
              ],
              [
                3,
                0.2
              ],
              [
                4,
                0.2
              ],
              [
                22,
                1
              ]
            ]
          }
        }
      },
      {
        "id": "ulke_isimleri2",
        "type": "symbol",
        "source": "label3",
        "source-layer": "label3",
        "minzoom": 3,
        "maxzoom": 7,
        "filter": [
          "all",
          [
            "==",
            "labelrank",
            2
          ],
          [
            "==",
            "tipi_cs",
            "ulkeler"
          ]
        ],
        "layout": {
          "text-field": "{name_tr}",
          "text-font": [
            "opensansbold"
          ],
          "text-size": {
            "stops": [
              [
                1,
                20
              ],
              [
                3,
                14
              ],
              [
                4,
                19
              ],
              [
                5,
                25.5
              ],
              [
                6,
                30
              ]
            ]
          },
          "text-pitch-alignment": "auto",
          "text-rotation-alignment": "viewport",
          "text-max-width": 5,
          "text-letter-spacing": {
            "stops": [
              [
                0,
                0.1
              ],
              [
                3,
                0
              ],
              [
                4,
                0
              ],
              [
                5,
                0.1
              ],
              [
                6,
                0.1
              ],
              [
                22,
                0.1
              ]
            ]
          },
          "text-anchor": {
            "stops": [
              [
                0,
                "center"
              ],
              [
                5,
                "center"
              ],
              [
                6,
                "bottom"
              ],
              [
                22,
                "center"
              ]
            ]
          },
          "text-transform": "uppercase",
          "visibility": "visible",
          "text-allow-overlap": {
            "stops": [
              [
                2,
                false
              ],
              [
                3,
                true
              ],
              [
                4,
                false
              ]
            ]
          },
          "text-ignore-placement": false,
          "symbol-avoid-edges": true,
          "text-rotate": 0,
          "text-offset": [
            0,
            0
          ]
        },
        "paint": {
          "text-color": "rgba(255, 255, 255, 1)",
          "text-opacity": {
            "stops": [
              [
                0,
                1
              ],
              [
                5,
                1
              ],
              [
                6,
                0.3
              ],
              [
                22,
                1
              ]
            ]
          },
          "text-halo-color": "rgba(0, 0, 0, 1)",
          "text-halo-width": 1.25
        }
      }
    ]
  }
};
