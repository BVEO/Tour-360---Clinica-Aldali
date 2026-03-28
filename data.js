var APP_DATA = {
  "scenes": [
    {
      "id": "0-recepcin",
      "name": "RECEPCIÓN",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 0.12175748708444978,
          "pitch": 0.4835458190105566,
          "rotation": 0,
          "target": "1-pasillo"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-pasillo",
      "name": "PASILLO",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -0.01868165856988213,
          "pitch": 0.34045609569017365,
          "rotation": 0,
          "target": "2-pasillo"
        },
        {
          "yaw": 2.713671071623528,
          "pitch": 0.4200660637332909,
          "rotation": 0,
          "target": "3-c1"
        },
        {
          "yaw": -1.7229134902387777,
          "pitch": 0.6011647729238501,
          "rotation": 0,
          "target": "4-c2"
        },
        {
          "yaw": 0.27722662562251443,
          "pitch": 0.2634553457018711,
          "rotation": 0,
          "target": "5-c3"
        },
        {
          "yaw": -0.32935373757062436,
          "pitch": 0.2357757760188477,
          "rotation": 0,
          "target": "6-bao"
        },
        {
          "yaw": -2.869063874952598,
          "pitch": 0.5134553920733946,
          "rotation": 0,
          "target": "0-recepcin"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-pasillo",
      "name": "PASILLO",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.7970791698858584,
          "pitch": 0.3403263860848966,
          "rotation": 0,
          "target": "5-c3"
        },
        {
          "yaw": -2.628391157915326,
          "pitch": 0.35014526840187976,
          "rotation": 0,
          "target": "6-bao"
        },
        {
          "yaw": -2.912178686251181,
          "pitch": 0.14813610372951302,
          "rotation": 0,
          "target": "4-c2"
        },
        {
          "yaw": 3.006612342628795,
          "pitch": 0.1389627487701972,
          "rotation": 0,
          "target": "3-c1"
        },
        {
          "yaw": -3.0968360333474507,
          "pitch": 0.37023832674692514,
          "rotation": 0,
          "target": "1-pasillo"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "3-c1",
      "name": "C1",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -1.669402144443211,
          "pitch": 0.5347656475390252,
          "rotation": 0,
          "target": "1-pasillo"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "4-c2",
      "name": "C2",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.484650557060206,
          "pitch": 0.8796081545064425,
          "rotation": 0,
          "target": "1-pasillo"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "5-c3",
      "name": "C3",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": -2.4684798322150474,
          "pitch": 0.5298999666626454,
          "rotation": 0,
          "target": "1-pasillo"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "6-bao",
      "name": "BAÑO",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.317376563200849,
          "pitch": 0.7871700813125582,
          "rotation": 0,
          "target": "1-pasillo"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "TOUR 360 - CLINICA ALDALI",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": false,
    "viewControlButtons": false
  }
};
