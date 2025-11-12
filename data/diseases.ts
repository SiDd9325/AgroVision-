import type { Disease } from '../types';

export const tomatoDiseases: Disease[] = [
  {
    name: "Bacterial Spot",
    imageUrl: "https://extension.umn.edu/sites/extension.umn.edu/files/bacterial-symptoms-pepper.jpg",
    description: "Characterized by small, water-soaked spots on leaves that enlarge and become angular. Fruit spots are slightly raised and scabby.",
    prevention: [
        "Use certified disease-free seeds and plants.",
        "Rotate crops, avoiding fields where tomatoes, peppers, or eggplants were recently grown.",
        "Mulch plants to reduce water splash from soil.",
        "Improve air circulation through proper spacing."
    ],
    treatment: [
        "Apply copper-based bactericides as a preventive measure.",
        "Remove and destroy infected plant parts promptly.",
        "Avoid working with plants when they are wet."
    ]
  },
  {
    name: "Early Blight",
    imageUrl: "https://backbonevalleynursery.com/wp-content/uploads/2021/06/tomato-leaves-early-blight-cropped.jpg",
    description: "Presents as small, dark lesions, mainly on older foliage. Spots enlarge and form 'target spot' patterns. Can cause significant defoliation.",
    prevention: [
        "Ensure proper plant nutrition, particularly nitrogen and phosphorus.",
        "Use resistant or tolerant tomato varieties.",
        "Stake or cage plants to keep them off the ground.",
        "Water at the base of the plant to keep foliage dry."
    ],
    treatment: [
        "Apply fungicides containing mancozeb, chlorothalonil, or copper.",
        "Prune lower leaves to improve air circulation.",
        "Remove and dispose of infected leaves as soon as they appear."
    ]
  },
  {
    name: "Late Blight",
    imageUrl: "https://content.peat-cloud.com/w400/tomato-late-blight-tomato-1556463954.jpg",
    description: "A devastating disease causing large, dark, water-soaked spots on leaves and stems. A white mold may grow on the underside of leaves.",
    prevention: [
        "Plant in well-drained soil with good air circulation.",
        "Monitor weather forecasts; high humidity and cool nights favor disease.",
        "Avoid overhead watering, especially late in the day.",
        "Destroy volunteer tomato and potato plants."
    ],
    treatment: [
        "Act quickly. Apply fungicides preventively or at the first sign of disease.",
        "Remove and destroy all infected plant material immediately. Do not compost.",
        "Alternate fungicides with different modes of action to prevent resistance."
    ]
  },
  {
    name: "Leaf Mold",
    imageUrl: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcT6RhTxpeUXZfonkpwMTPn3qYEpXE3qod9nb6qhuiL2EtewLCmw9CYePfsxEJtg4G9wxRcUzWqr",
    description: "Identified by pale greenish-yellow spots on the upper leaf surfaces, with olive-green to brown mold on the undersides.",
    prevention: [
        "Ensure good ventilation, especially in greenhouses.",
        "Keep relative humidity below 90%.",
        "Space plants adequately to promote air movement.",
        "Use resistant varieties if available."
    ],
    treatment: [
        "Improve ventilation and reduce humidity.",
        "Apply fungicides specifically labeled for leaf mold control.",
        "Remove lower leaves to increase airflow around the base of the plants."
    ]
  },
  {
    name: "Septoria Leaf Spot",
    imageUrl: "data:image/jpeg;base64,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",
    description: "Causes numerous small, water-soaked spots on lower leaves that develop into gray centers with dark borders. Leaves turn yellow and drop.",
     prevention: [
        "Practice good sanitation; clean up all plant debris at the end of the season.",
        "Use a 3-year crop rotation for tomatoes.",
        "Mulch heavily to prevent spores from splashing from the soil onto plants.",
        "Avoid overhead watering."
    ],
    treatment: [
        "Remove infected leaves immediately.",
        "Apply fungicides containing chlorothalonil or mancozeb.",
        "Ensure plants are well-spaced for quick drying of foliage."
    ]
  },
  {
    name: "Tomato Yellow Leaf Curl Virus",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQt1zDbZBhpVIDl51qQDJ_J4dehZVcCQ35Nng&s",
    description: "A viral disease transmitted by whiteflies. Symptoms include severe stunting of the plant, upward cupping and yellowing of leaves.",
    prevention: [
        "Control whitefly populations using insecticides or physical barriers like row covers.",
        "Remove and destroy infected plants immediately to prevent spread.",
        "Use virus-resistant tomato varieties.",
        "Manage weeds in and around the garden, as they can host whiteflies."
    ],
    treatment: [
        "There is no cure for the virus once a plant is infected.",
        "Focus on whitefly control to prevent the disease from spreading to healthy plants.",
        "Remove infected plants to reduce the source of the virus."
    ]
  }
];
