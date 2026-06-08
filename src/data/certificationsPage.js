import certBlank from "../assets/cert-blank.svg";
import certApeda from "../assets/certs/apeda.png";
import certAeo from "../assets/RIHAN/CERTIFICATE/AEO.jpg";
import certAgmark from "../assets/RIHAN/CERTIFICATE/AGMARK.png";
import certBrcgs from "../assets/RIHAN/CERTIFICATE/BRCGS GLOBAL STANDARD for FOOD SAFETY.jpg";
import certGlobalgap from "../assets/RIHAN/CERTIFICATE/Global G.A.P. Global Good Agricultural Practices.png";
import certGrasp from "../assets/RIHAN/CERTIFICATE/GRASP Global G.A.P GLOBAL G.A.P Risk Assessment on Social Practice-.png";
import certSedex from "../assets/RIHAN/CERTIFICATE/Sedex SMETA Sedex Supplier Ethical Data Exchange.jpg";
import certStarExport from "../assets/RIHAN/CERTIFICATE/STAR EXPORT HOUSE.png";
import certCoconut from "../assets/RIHAN/CERTIFICATE/CD.png";
import certIec from "../assets/RIHAN/CERTIFICATE/IEC.png";
import certSpring from "../assets/RIHAN/CERTIFICATE/SPRING.png";
import certIrrigation from "../assets/RIHAN/CERTIFICATE/IFA.png";
import certFssai from "../assets/RIHAN/CERTIFICATE/FSSAI.png";

export const certificationsPageData = {
  title: "Our Certificate",
  categories: [
    {
      id: "export",
      title: "Export Certifications",
      items: [
        { name: "APEDA", image: certApeda },
        { name: "IEC", subtitle: "Importer Exporter Code", image: certIec },
        { name: "Agmark", image: certAgmark },
        { name: "AEO", subtitle: "AEO", image: certAeo },
        { name: "Star Export House", image: certStarExport },
        { name: "Coconut Development", image: certCoconut },
      ],
    },
    {
      id: "food-safety",
      title: "Food Safety Certifications",
      items: [
        {
          name: "BRCGS",
          subtitle: "BRCGS GLOBAL STANDARD for FOOD SAFETY",
          image: certBrcgs,
        },
        {
          name: "FSSAI",
          subtitle: "Food Safety and Standards Authority of India",
          image: certFssai,
        },
      ],
    },
    {
      id: "social",
      title: "Social Certifications",
      items: [
        {
          name: "GRASP Global G.A.P",
          subtitle: "GLOBALG.A.P Risk Assessment on Social Practice",
          image: certGrasp,
        },
        {
          name: "Sedex",
          subtitle: "Supplier Ethical Data Exchange",
          image: certSedex,
        },
      ],
    },
    {
      id: "field",
      title: "Field Certifications",
      items: [
        {
          name: "GLOBALG.A.P.",
          subtitle: "Global Good Agricultural Practices",
          image: certGlobalgap,
        },
        {
          name: "Integrated Farm Assurance",
          subtitle: "(IFA) SMART Plants",
          image: certIrrigation,
          isPlaceholder: true,
        },
        {
          name: "Program for Irrigation and",
          subtitle: "Groundwater Use (SPRING)",
          image: certSpring,
          isPlaceholder: true,
        },
      ],
    },
  ],
};
