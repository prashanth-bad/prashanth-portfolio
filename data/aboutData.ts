export type TimelineItem = {
  period: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  category: "Education" | "Engineering" | "Research";
};

export type SkillCategory = {
  title: string;
  icon: string;
  skills: string[];
};

export type MindsetPrinciple = {
  title: string;
  description: string;
  tag: string;
};

export const aboutData = {
  headline: "Computer Science & IoT Engineer",
  subheadline: "Building at the intersection of embedded hardware, cloud telemetry, and intelligent software.",
  introduction: [
    "I am a Computer Science Engineer specializing in the Internet of Things (IoT) with a foundational diploma in Mechatronics & Smart Factory Technology. My engineering focus centers on designing reliable cyber-physical systems that connect physical sensor arrays with cloud platforms and intelligent analytical models.",
    "Through hands-on engineering projects and applied research, I have built multi-sensor IoT monitoring devices, microclimate prediction systems, lightweight network anomaly detection mechanisms, and computer vision classification workflows. I am passionate about creating end-to-end connected architectures that are scalable, maintainable, and robust."
  ],
  
education: [
  {
    degree: "B.Tech in Computer Science Engineering (Internet of Things)",
    institution: "CHRIST (Deemed to be University), Bengaluru",
    focus: "Embedded Systems, IoT Networks, Cloud Integration, AI/ML Applications, System Architecture",
    status: "Currently Pursuing",
    period: "2023–2027",
    graduation: "Expected May 2027",
    cgpa: "6.46"
  },
  {
    degree: "Diploma in Mechatronics Engineering & Smart Factory",
    institution: "NTTF",
    focus: "Industrial Automation, Sensor Integration, Actuators, PLC Systems, Robotics Foundation",
    status: "Completed",
    completionYear: "2023",
    cgpa: "7.8"
  }
],
  careerInterests: [
    {
      title: "Internet of Things (IoT)",
      description: "Designing end-to-end sensor nodes, microcontroller firmware, and wireless telemetry pipelines."
    },
    {
      title: "Industrial IoT (IIoT) & Automation",
      description: "Applying smart factory principles to monitor machine health, power levels, and environmental factors."
    },
    {
      title: "Cloud-Connected Systems",
      description: "Integrating edge hardware with cloud analytics platforms like ThingSpeak and BlinkIoT."
    },
    {
      title: "Software Engineering & Full-Stack",
      description: "Building responsive, modern dashboards and software applications using React, Next.js, and TypeScript."
    }
  ],
  mindset: [
    {
      title: "Hardware-Software Synergy",
      description: "Understanding physical sensors and electrical signals as deeply as software algorithms.",
      tag: "System Design"
    },
    {
      title: "Root-Cause Thinking",
      description: "Debugging systems by tracing data from physical pin readings up to cloud representations.",
      tag: "Problem Solving"
    },
    {
      title: "Reliability First",
      description: "Ensuring fault tolerance in sensor communication, power monitoring, and telemetry links.",
      tag: "Cyber-Physical"
    },
    {
      title: "Applied Continuous Learning",
      description: "Translating academic engineering concepts directly into working functional prototypes.",
      tag: "Growth Mindset"
    }
  ],
  skillCategories: [
    {
      title: "Hardware & Microcontrollers",
      icon: "Cpu",
      skills: ["Arduino UNO", "ESP8266 NodeMCU", "UART / Serial", "Sensor Integration", "DHT11", "DS18B20", "MAX30100", "LM393", "SW-420"]
    },
    {
      title: "Software & Web Development",
      icon: "Code",
      skills: ["Python", "C / C++", "TypeScript", "JavaScript", "React", "Next.js", "Tailwind CSS", "HTML5 / CSS3"]
    },
    {
      title: "IoT & Cloud Telemetry",
      icon: "Cloud",
      skills: ["BlinkIoT", "ThingSpeak", "Wi-Fi Telemetry", "MQTT / HTTP APIs", "Sensor Fusion", "Real-Time Monitoring"]
    },
    {
      title: "AI, ML & Security Research",
      icon: "Brain",
      skills: ["Machine Learning", "TensorFlow / MobileNetV2", "XGBoost", "CNN Architecture", "Behavioral Anomaly Detection", "Computer Vision"]
    }
  ],
  journeyTimeline: [
    {
      period: "Foundation",
      title: "Diploma in Mechatronics & Smart Factory",
      subtitle: "Physical Systems & Automation Core",
      description: "Gained comprehensive training in hardware mechanisms, sensor electronics, actuators, industrial automation concepts, and smart factory principles.",
      highlights: [
        "Hands-on work with sensors and physical hardware",
        "Introduction to industrial control loops and automation",
        "Built strong intuition for cyber-physical mechanisms"
      ],
      category: "Education"
    },
    {
      period: "Specialization",
      title: "B.Tech in Computer Science Engineering (IoT)",
      subtitle: "Computing, Networks & Connected Systems",
      description: "Expanded core computer science fundamentals with specialized coursework in IoT architectures, wireless networking, embedded C/C++, and software development.",
      highlights: [
        "Microcontroller programming and UART communication protocols",
        "Designing wireless IoT gateways and cloud data pipelines",
        "Software engineering practices and full-stack development"
      ],
      category: "Education"
    },
    {
      period: "Applied Engineering",
      title: "Multi-Sensor IoT Incubator & Telemetry Systems",
      subtitle: "End-to-End IoT Infrastructure",
      description: "Engineered a connected infant incubator monitoring system with dual controllers (Arduino UNO + ESP8266 NodeMCU), transmitting 6 critical telemetry streams to BlinkIoT.",
      highlights: [
        "Integrated physiological (SpO₂, HR, Temp) and environmental sensors",
        "Implemented serial inter-chip communication via UART",
        "Configured real-time cloud alert monitoring"
      ],
      category: "Engineering"
    },
    {
      period: "Advanced Research",
      title: "Machine Learning, Microclimate & IoT Security",
      subtitle: "Intelligence at the Edge & Cloud Analytics",
      description: "Researched microclimate prediction models using ThingSpeak & ML, and explored lightweight network anomaly detection (XGBoost/CNN) for securing IoT network traffic.",
      highlights: [
        "Time-series sensor prediction workflows in Python",
        "Lightweight behavioral anomaly classification for IoT traffic",
        "Computer vision plant disease classification using transfer learning"
      ],
      category: "Research"
    }
  ]
};
