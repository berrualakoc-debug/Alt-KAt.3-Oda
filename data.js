var APP_DATA = {
  "scenes": [
    {
      "id": "0-banyo",
      "name": "BANYO",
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
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": -0.05963565060481457,
        "pitch": 0.3754656059802457,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.11246046248577812,
          "pitch": 0.6164739382175934,
          "rotation": 12.566370614359176,
          "target": "1-oturma-alani"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-oturma-alani",
      "name": "OTURMA ALANI",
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
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0.004027682889217843,
        "pitch": 0.22557081921206645,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.031985329840575005,
          "pitch": 0.4459450831322016,
          "rotation": 0.7853981633974483,
          "target": "2-yatak-odasi"
        },
        {
          "yaw": -3.1105034042450868,
          "pitch": 0.608339363999626,
          "rotation": 4.71238898038469,
          "target": "0-banyo"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-yatak-odasi",
      "name": "YATAK ODASI",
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
        }
      ],
      "faceSize": 1024,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0.32143911992320184,
        "fov": 1.3365071038314758
      },
      "linkHotspots": [
        {
          "yaw": -0.0429997050264852,
          "pitch": 0.9380812504739744,
          "rotation": 3.141592653589793,
          "target": "1-oturma-alani"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "Project Title",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
