export type ResearchPaper = {
  id: string;
  title: string;
  category: string;
  status: string;
  statusType: "presented" | "verified" | "manuscript" | "in-development";
  abstract: string;
  overview: string;
  keyContributions: string[];
  technologies: string[];
  methodology: string[];
  architectureSummary: string;
  slug?: string;
};

export type ResearchFocusArea = {
  id: string;
  title: string;
  description: string;
  applications: string[];
  icon: string;
};

export const researchData = {
  headline: "Research & Applied Engineering",
  subheadline: "Investigating cloud telemetry, machine learning for environmental data, and behavioral anomaly detection for IoT networks.",
  
  focusAreas: [
    {
      id: "iot-monitoring",
      title: "IoT Monitoring Systems",
      description: "Designing fault-tolerant multi-sensor hardware arrays and edge gateways for real-time telemetry streaming.",
      applications: ["Incubator monitoring", "Industrial sensor networks", "Smart environment nodes"],
      icon: "Activity"
    },
    {
      id: "sensor-data-analysis",
      title: "Sensor Data Analysis",
      description: "Processing noisy physical telemetry, handling sampling rates, and conducting time-series data analysis.",
      applications: ["Temperature/humidity trends", "SpO₂ & heart rate monitoring", "Vibration signal analysis"],
      icon: "LineChart"
    },
    {
      id: "ml-for-iot",
      title: "Machine Learning for IoT",
      description: "Applying statistical models and supervised learning to edge & cloud sensor streams for predictive insights.",
      applications: ["Microclimate forecasting", "Pattern recognition", "Threshold optimization"],
      icon: "BrainCircuit"
    },
    {
      id: "cloud-analytics",
      title: "Cloud Analytics",
      description: "Leveraging cloud platforms like ThingSpeak and BlinkIoT for centralized data persistence, visualization, and alerting.",
      applications: ["Remote monitoring dashboards", "Cloud data channels", "Automated alert triggers"],
      icon: "CloudRain"
    },
    {
      id: "iot-cybersecurity",
      title: "Cybersecurity for IoT",
      description: "Investigating security vulnerabilities in resource-constrained IoT devices and communication channels.",
      applications: ["Device authentication", "Secure telemetry transmission", "Protocol safety"],
      icon: "ShieldAlert"
    },
    {
      id: "anomaly-detection",
      title: "Behavioral Anomaly Detection",
      description: "Modeling normal IoT network traffic patterns (bytes, packets, latency) and detecting malicious or faulty deviations.",
      applications: ["Lightweight XGBoost classifiers", "CNN traffic matrix analysis", "Deviative traffic detection"],
      icon: "ScanSearch"
    },
    {
      id: "explainable-ai",
      title: "Explainable AI for Security",
      description: "Exploring interpretable ML models that provide actionable insights into why an anomaly or threat was flagged.",
      applications: ["Feature importance analysis", "Model transparency", "Security decision audits"],
      icon: "HelpCircle"
    }
  ] as ResearchFocusArea[],

  papers: [
    {
      id: "paper-1",
      title: "Smart Infant Incubator Monitoring System Using Cloud Sync with IoT Integration",
      category: "IoT + Bio-Medical Sensing",
      status: "Presented at International Conference (2025)",
      statusType: "presented",
      slug: "smart-infant-incubator",
      abstract: "Neonatal intensive care units require accurate and uninterrupted monitoring of critical infant parameters. This research presents a connected infant incubator monitoring framework using a dual-controller architecture. An Arduino UNO collects physiological metrics (body temperature via DS18B20, heart rate/SpO₂ via MAX30100) and environmental metrics (ambient temp/humidity via DHT11, sound via LM393, vibration via SW-420, voltage level via 25V sensor). Data is transferred over UART serial link to an ESP8266 NodeMCU Wi-Fi gateway, which syncs real-time telemetry to the BlinkIoT cloud platform for remote monitoring and alerts.",
      overview: "Continuous monitoring of incubator micro-environments and physiological signals ensures immediate identification of abnormal conditions. By segregating sensor polling and cloud transmission between two dedicated microcontrollers, system stability and responsiveness are maximized.",
      keyContributions: [
        "Dual-microcontroller (Arduino + ESP8266) workload segregation for sensor polling vs wireless transmission",
        "Multi-sensor fusion integrating physiological (SpO₂, HR, Temp) and environmental metrics (Sound, Vibration, Power)",
        "Inter-chip serial data framing over UART protocol",
        "Cloud telemetry synchronization with BlinkIoT dashboard for remote clinical observation"
      ],
      technologies: ["Arduino UNO", "ESP8266 NodeMCU", "UART Protocol", "BlinkIoT", "DHT11", "DS18B20", "MAX30100", "LM393", "SW-420", "25V Sensor"],
      methodology: [
        "Sensor Array Polling: Arduino UNO reads analog and digital sensor signals at calibrated intervals.",
        "Data Serialization: Formats sensor readings into structured UART payloads.",
        "Gateway Relay: ESP8266 receives serial data, parses telemetry fields, and manages Wi-Fi reconnection logic.",
        "Cloud Sync: Transmits telemetry packets to BlinkIoT cloud servers for live data rendering and alert triggers."
      ],
      architectureSummary: "Hardware Sensor Nodes → Arduino UNO (Poll & Format) → UART Serial Link → ESP8266 (Wi-Fi Gateway) → BlinkIoT Cloud → Mobile/Web Dashboard"
    },
    {
      id: "paper-2",
      title: "IoT-Based Real-Time Microclimate Prediction System Using Machine Learning and Cloud Analytics",
      category: "IoT + Machine Learning + Cloud",
      status: "Accepted for Presentation — IEEE KALINGACONF 2026",
      statusType: "verified",
      slug: "microclimate-prediction",
      abstract: "Local microclimate conditions exhibit rapid variations that traditional macro-weather stations often fail to capture. This research project presents an end-to-end pipeline using an ESP8266 environmental sensing node to collect real-time ambient parameters, upload data streams to the ThingSpeak Cloud Analytics platform, and perform time-series predictive modeling in Python using machine learning algorithms to forecast short-term microclimate fluctuations.",
      overview: "Combining low-cost IoT edge sensing with cloud data persistence enables localized microclimate tracking. Machine learning models trained on historical cloud datasets can forecast temperature and humidity shifts, assisting agricultural and micro-environmental management.",
      keyContributions: [
        "Deploying an ESP8266-based continuous environmental data logger",
        "ThingSpeak Cloud API channel setup for real-time telemetry logging and visualization",
        "Python-based automated data extraction, cleaning, and time-series feature engineering",
        "Application of machine learning algorithms for short-term microclimate prediction"
      ],
      technologies: ["ESP8266", "ThingSpeak Cloud", "Python", "Machine Learning", "Time-Series Analysis", "RESTful Cloud APIs"],
      methodology: [
        "Edge Sensing: ESP8266 periodically samples ambient temperature and humidity data.",
        "Cloud Ingestion: Sensor data is pushed via HTTP POST requests to ThingSpeak channel feeds.",
        "Dataset Processing: Python scripts fetch historical JSON/CSV logs from ThingSpeak API for preprocessing.",
        "Predictive Modeling: ML regression algorithms learn temporal trends to output microclimate forecasts."
      ],
      architectureSummary: "ESP8266 Node → HTTP API → ThingSpeak Cloud Channels → Python Analysis Pipeline → Machine Learning Prediction Engine"
    }
  ] as ResearchPaper[],

  methodologySteps: [
    {
      step: "01",
      title: "Data Acquisition",
      description: "Sensor hardware arrays sample physical metrics (temperature, humidity, SpO₂, sound, network packets) with calibrated signal conditioning."
    },
    {
      step: "02",
      title: "Edge & Serial Processing",
      description: "Microcontrollers process raw analog/digital signals, handle UART inter-chip protocols, and package telemetry payloads."
    },
    {
      step: "03",
      title: "Cloud Sync & Persistence",
      description: "Gateways transmit data over Wi-Fi/HTTP/MQTT to cloud platforms (BlinkIoT, ThingSpeak) for storage and live monitoring."
    },
    {
      step: "04",
      title: "Machine Learning & Analytics",
      description: "Python data pipelines perform feature engineering, time-series forecasting, or network behavioral anomaly classification."
    }
  ]
};
