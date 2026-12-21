import { CONSTANTS } from "../constants";
const { BASE_CONTENT_URL } = CONSTANTS;

export const WEB_BACKEND_DB_DATA = [
  {
    id: 6,
    updated_at: "October 14, 2025",
    cardImgUrl: "",
    title: "Theory Trivia",
    isFavorite: false,
    version: "Beta",
    description: "Learning drive theory app(Internship)",
    category: "Frontend+CMS", //key to identify the project type
    language: "JavaScript",
    framework: "React-Next.js",
    /*   linkToApp: "", */
    gitHubFrontendLink:
      "https://github.com/AlejandroSZIOSA/driver-course-wa.git",
    gitHubBackendLink:
      "https://github.com/AlejandroSZIOSA/driver-course-wa-sanity.git",
    browsers: ["Chrome"],
    deviceBrowserSettings: "",
    isNew: false,
    typeScript: "",
    css: "Module Css",
    cssLibrary: "",
    navigation: "yes",
    pagination: "",
    tests: "",
    wcag: "",
    responsiveUI: ["", ""],
    context: "yes",
    redux: "",
    localStorage: "yes",
    crud: "",
    api: "Get, Post",
    backend: "",
    db: "",
    cms: "Sanity",
    optimizationFeatures: "",

    signUpScreenShots: [
      BASE_CONTENT_URL + "/v1774280655/7_xuyvca.png",
      BASE_CONTENT_URL + "/v1774280655/8_ozdtjz.png",
      BASE_CONTENT_URL + "/v1774280655/1_c7s0m6.png",
      BASE_CONTENT_URL + "/v1774280654/6_shujzz.png",
      BASE_CONTENT_URL + "/v1774280652/5_z08a6r.png",
      BASE_CONTENT_URL + "/v1774280652/4_nwbokg.png",
      BASE_CONTENT_URL + "/v1774280651/2_j18nh7.png",
      BASE_CONTENT_URL + "/v1774280651/3_lnhuzb.png",
    ],
    logInScreenShots: [
      BASE_CONTENT_URL + "/v1774280619/5_sxp5ta.png",
      BASE_CONTENT_URL + "/v1774280618/4_rseerh.png",
      BASE_CONTENT_URL + "/v1774280617/3_kq3d1d.png",
      BASE_CONTENT_URL + "/v1774280617/2_gxddjq.png",
      BASE_CONTENT_URL + "/v1774280617/1_h32pl3.png",
      BASE_CONTENT_URL + "/v1774280616/8_hezog4.png",
      BASE_CONTENT_URL + "/v1774280615/9_r8flro.png",
      BASE_CONTENT_URL + "/v1774280615/7_td82ga.png",
      BASE_CONTENT_URL + "/v1774280615/6_obznxq.png",
    ],

    logInNoUserScreenShots: [
      BASE_CONTENT_URL + "/v1774280636/2_qw4aa9.png",
      BASE_CONTENT_URL + "/v1774280636/1_ql6fgl.png",
      BASE_CONTENT_URL + "/v1774280634/4_rqhzvn.png",
      BASE_CONTENT_URL + "/v1774280634/5_foloer.png",
      BASE_CONTENT_URL + "/v1774280633/3_vc9fz7.png",
    ],

    userScreenShots: [
      BASE_CONTENT_URL + "/v1774280667/2_kwcbs6.png",
      BASE_CONTENT_URL + "/v1774280666/5_wffnm4.png",
      BASE_CONTENT_URL + "/v1774280666/3_kbg3xt.png",
      BASE_CONTENT_URL + "/v1774280664/4_mqxp3a.png",
      BASE_CONTENT_URL + "/v1774280664/1_z031oq.png",
    ],

    backendScreenShots: [
      BASE_CONTENT_URL + "/v1774280603/1_f9vvby.png",
      BASE_CONTENT_URL + "/v1774280603/6_f7zhjd.png",
      BASE_CONTENT_URL + "/v1774280602/4_jewhft.png",
      BASE_CONTENT_URL + "/v1774280602/3_gyrbdk.png",
      BASE_CONTENT_URL + "/v1774280602/2_a8d65e.png",
      BASE_CONTENT_URL + "/v1774280602/5_f8n0fz.png",
    ],

    figmaScreenshots: [
      BASE_CONTENT_URL + "/v1774166656/1_soc2ir.png",
      BASE_CONTENT_URL + "/v1774166656/2_ad4k2y.png",
      BASE_CONTENT_URL + "/v1774166656/3_ozbjsu.png",
    ],

    detailsFigmaInfo: {
      signUp:
        "The sign-up process allows new users to create an account by providing necessary information such as username, email, and password. The system validates the input data to ensure it meets the required criteria before creating the account in the database.",
      logIn:
        "The log-in functionality enables existing users to access their accounts by entering their registered credentials, typically a username or email and password. The system verifies the provided information against stored data to authenticate the user and grant access to the app content and features.",
      user: "The user dashboard provides a interface where users get access to the main content of the application. The users answer the questions. At the end it gets a summary and then can choose to do it again. If started again, the order of the answers will change randomly.",
      backend:
        "The backend is developed with SANITY (CMS), which handles server-side logic, API requests, and interactions with the database. It ensures secure and efficient processing of data, user authentication, and overall application functionality.",
      figma:
        "The Figma design for the Driver Theory Trivia app focuses on creating an intuitive and user-friendly interface. The design includes a clean layout with clear navigation, making it easy for users to sign up, log in, and access the trivia content. The color scheme and typography are chosen to enhance readability and provide a visually appealing experience. The design also incorporates responsive elements to ensure a seamless experience across different devices, allowing users to enjoy the app on both mobile and desktop platforms.",
    },
  },
  {
    id: 90,
    updated_at: "December 21, 2026",
    cardImgUrl: "/images/web-backend-db/gato-volador/gvprev.webp",
    title: "GatoVolador",
    isFavorite: true,
    version: "1.0.5",
    description:
      "A vinyl inventory system with up to 1,000 items, allowing the owner to manage their collection and update products without touching the frontend code.",
    category: "Frontend+CMS", //key to identify the project type
    language: "JavaScript",
    framework: "React-Vite",
    gitHubFrontendLink: "",
    gitHubBackendLink: "",
    linkToApp: "https://gatovoladorv1.vercel.app/",
    browsers: ["Chrome"],
    deviceBrowserSettings: "Samsung Galaxy S8+",
    isNew: true,
    typeScript: "yes",
    css: "Module Css",
    cssLibrary: "",
    navigation: "yes",
    pagination: "yes",
    tests: "",
    wcag: "Basic",
    responsiveUI: ["Mobile", "Desktop"],
    context: "",
    redux: "",
    localStorage: "",
    crud: "",
    api: "Get/Sanity GROQ",
    backend: "",
    db: "",
    cms: "Sanity",
    optimizationFeatures: "Tanstack Query",
    figmaScreenshots: [
      BASE_CONTENT_URL + "//v1787856453/0_srw1br.png",
      BASE_CONTENT_URL + "/v1787856541/Screenshot_2026-08-27_204141_bqiod9.png",
      BASE_CONTENT_URL + "/v1787831670/3_eoos3e.png",
      BASE_CONTENT_URL + "/v1787831670/4_nva9zk.png",
      BASE_CONTENT_URL + "/v1787831670/5_riropf.png",
      BASE_CONTENT_URL + "/v1787831671/6_ae9oc9.png",
      BASE_CONTENT_URL + "/v1787831672/7_dhixdx.png",
      BASE_CONTENT_URL + "/v1787831672/8_ueddlz.png",
    ],
    detailsFigmaInfo: {
      figma:
        "This Figma design for the GatoVolador-MVP It is a quick prototype that focuses on developing a clean, functional, and accessible interface based on essential WCAG guidelines. The design combines readable typography, a balanced color scheme, and responsive layouts to provide a consistent user experience across different devices.",
    },

    backendInfo: {
      title: "Owner Inventory",
      description: `This is the owner's admin dashboard, where they can perform all CRUD operations on their vinyl record inventory.
I've implemented input validation for all fields to prevent errors and inconsistencies on the frontend.
I've also added extra features, including image uploads (up to three images per item) and an ID generator button. The owner is very satisfied with these improvements, as they previously had to generate the IDs manually, which was a time-consuming process."`,
      screenShots: [
        BASE_CONTENT_URL + "/v1792084409/1_p4sqj2.webp",
        BASE_CONTENT_URL + "/v1792084409/2_benozm.webp",
        BASE_CONTENT_URL + "/v1792084410/3_dhqu4j.webp",
        BASE_CONTENT_URL + "/v1792084412/4_kqmqrk.webp",
        BASE_CONTENT_URL + "/v1792084412/5_tdxejw.webp",
      ],
      extra: {
        title: "Export Inventory to PDF",
        description: `This implementation allows the owner to save all the information from the database and export it as a PDF file to any device.

Although it does not allow the owner to back up the Sanity dataset itself, it provides a practical way to create and maintain their own inventory records and backups. Given the relatively small scope of the project, I believe this approach effectively meets the client's needs.
The owner was also pleased with the addition of the exact date and time when the PDF was generated, as well as the structured presentation of the information in rows and columns.`,
        screenShots: [
          BASE_CONTENT_URL + "/v1792084419/1_rilmph.webp",
          BASE_CONTENT_URL + "/v1792084419/2_oykwub.webp",
        ],
      },
    },
  },
];
