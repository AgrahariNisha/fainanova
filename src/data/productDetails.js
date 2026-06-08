/** Per-product detail page content — edit specs/packaging here anytime. */

import grapesTypeImage from "../assets/typesgrapes.png";
import bananaTypeImage from "../assets/BN.png";
import pomegranateTypeImage from "../assets/PGM.png";

const ALL_YEAR = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
// Edit each product's seasonal.months array to change the available months shown in the chart.

export const productDetails = {
  grapes: {
    title: "Table Grapes",
    heroCaption: null,
    heroImage: grapesTypeImage,
    showProductionSchedule: true,
    paragraphs: [
      "We offer five varieties of table grapes: Thompson White Seedless, Super Sonaka White Seedless, Flame Red Seedless, Sharad Black Seedless and Jumbo Black Seedless.",
      "Export-grade fruit with strict grading, cold-chain handling and reliable volumes for international buyers.",
    ],
   specs: [
  { heading: "Size", type: "text", text: "L, XL" },

  {
    heading: "Packaging",
    type: "lines",
    lines: [
      {
        strong: "Pouch packing:",
        text: "4.5 kg, 8.2 kg per carton.",
      },
      {
        text: '40" reefer - 20 pallets x 190 cartons + 1 pallet x 152 x 4.5 kg (TOTAL 3952 BOXES)',
      },
      {
        text: '40" reefer - 20 pallets x 114 cartons + 1 pallet x 76 x 8.2 kg (TOTAL 2356 BOXES)',
      },
      {
        strong: "Punnet packing:",
        text: "5 kg per carton.",
      },
      {
        text: '40" reefer - 20 pallets x 125 cartons + 1 pallet x 100 x 5 kg (TOTAL 2600 BOXES)',
      },
    ],
  },

  {
    heading: "Total Soluble Solids",
    type: "text",
    text: "16 – 21 °Bx.",
  },
],

seasonal: {
  months: ["Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May"],
  summary: "November to May",
},
  },

  banana: {
    title: "Cavendish Banana",
    heroCaption: "Cavendish Banana",
    heroImage: bananaTypeImage,
    paragraphs: [
      "The Company has the ability to harvest, process, and pack Indian Cavendish Banana in any required quantity and is seeking to expand its supply to international markets.",
      "In order to ensure quality, we at Faina Universal Co. help and promote farmers personally to fruit care banana for our export, assuring us of prime quality products and helping the community grow together with us.",
    ],
    specs: [
      {
        heading: "Packaging",
        type: "lines",
        lines: [
          { text: "5 KG - 3 Hands - 3710 Boxes / 40ft Reefer Container" },
          { text: "7 KG - 3–4 Hands - 2899 Boxes / 40ft Reefer Container" },
          { text: "13 KG - 4, 5 & 6 Hands / 8, 10 & CL Packing - 1562 Boxes / 40ft Reefer Container" },
          { text: "13.5 KG - 4, 5, 6 & 8 Hands - 1540 Boxes / 40ft Reefer Container" },
          { text: "14 KG - 4, 5, 6 & 8 Hands - 1540 Boxes / 40ft Reefer Container" },
          { text: "16 KG - 9, 10 & 11 Hands - 1422 Boxes / 40ft Reefer Container" },
          { text: "18 KG - 8, 9, 10 & 11 Hands - 1220 Boxes / 40ft Reefer Container" },
        ],
      },
    ],
    seasonal: {
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Sep", "Oct", "Nov", "Dec"],
      summary: "Unavailable July and August",
    },
  },

  pomegranate: {
    title: "Pomegranates",
    heroCaption: "Pomegranates",
    heroImage: pomegranateTypeImage,
    paragraphs: [
      "We specialise in the supply of exquisite Bhagwa variety pomegranates from Maharashtra State.",
      "Premium export quality with consistent grading and reliable supply for international buyers.",
    ],
    specs: [
      {
        heading: "Packaging",
        type: "placeholder",
        text: "Add pomegranate variety, packaging and specifications here.",
      },
    ],
    seasonal: { months: ALL_YEAR, summary: "All Year" },
  },

  gherkin: {
    title: "Gherkin",
    heroCaption: "Gherkin",
    paragraphs: [
      "We collect handpicked gherkins directly from farmers, cultivated organically under our supervision from seeding to harvesting, at our own hygienic processing facility.",
      "Processed and packed to meet international food safety and quality standards.",
    ],
    specs: [
      {
        heading: "Packaging",
        type: "placeholder",
        text: "Add gherkin packaging and processing details here.",
      },
    ],
    seasonal: { months: ALL_YEAR, summary: "All Year" },
  },

  rice: {
    title: "Rice",
    heroCaption: "Rice",
    paragraphs: [
      "We offer white basmati rice which is high in nutritional value, with excellent natural sweet taste and rich aroma.",
      "Export quality — free from impurities, longer shelf life, average grain length 8.3mm before cooking.",
    ],
    specs: [
      {
        heading: "Packaging",
        type: "placeholder",
        text: "Add rice variety, packaging and export specifications here.",
      },
    ],
    seasonal: { months: ALL_YEAR, summary: "All Year" },
  },

  tea: {
    title: "Tea",
    heroCaption: "Tea",
    paragraphs: [
      "We have an unrivalled commitment and passion to making great teas.",
      "We do not own tea gardens, so we are free to select the very best quality teas every time.",
    ],
    specs: [
      {
        heading: "Packaging",
        type: "placeholder",
        text: "Add tea grades, packaging and availability details here.",
      },
    ],
    seasonal: { months: ALL_YEAR, summary: "All Year" },
  },

  corn: {
    title: "Vacuum Packed Corn",
    heroCaption: "Vacuum Packed Corn",
    paragraphs: [
      "Faina Universal Co. offers boiled corn of Syngenta sugar – 75 variety in vacuum pack.",
      "Corns are carefully selected and processed in retort chambers at 121 °C to render it a shelf life of 12 month.",
    ],
    specs: [
      { heading: "Variety", type: "text", text: "Syngenta sugar – 75." },
      {
        heading: "Packaging",
        type: "text",
        text: '40" reefer: 20 pallets x 204 cartons x 5.4 kg. (Total 4080 cartons with 12 twin packs)',
      },
      { heading: "Caliber", type: "text", text: "450 g vacuum packing (twin pack)." },
      { heading: "Colour", type: "text", text: "Creamy to Yellow." },
      { heading: "Size", type: "text", text: "15 cm to 22 cm." },
      { heading: "Weight of the corn cob", type: "text", text: "180-300 grams." },
    ],
    seasonal: { months: ALL_YEAR, summary: "All Year" },
  },

  coffee: {
    title: "Coffee",
    heroCaption: "Coffee",
    paragraphs: [
      "We offer instant 100% coffee — Indian Arabica and Indian Robusta.",
      "Consistent quality and reliable supply for global beverage and food industry partners.",
    ],
    specs: [
      {
        heading: "Packaging",
        type: "placeholder",
        text: "Add coffee grades, packaging and export specifications here.",
      },
    ],
    seasonal: { months: ALL_YEAR, summary: "All Year" },
  },

  apple: {
    title: "Apple",
    heroCaption: "Apple",
    paragraphs: [
      "High-quality apples sourced and packed to international standards for import partners.",
      "Consistent grading, careful handling and dependable supply volumes.",
    ],
    specs: [
      {
        heading: "Packaging",
        type: "placeholder",
        text: "Carton and export packaging specifications available on request.",
      },
    ],
    seasonal: { months: ALL_YEAR, summary: "All Year" },
  },

  orange: {
    title: "Orange",
    heroCaption: "Orange",
    paragraphs: [
      "Fresh oranges packed with consistent sizing and grading for import markets.",
      "Delivered with quality checks and cold-chain care from source to shipment.",
    ],
    specs: [
      {
        heading: "Packaging",
        type: "placeholder",
        text: "Carton and export packaging specifications available on request.",
      },
    ],
    seasonal: { months: ALL_YEAR, summary: "All Year" },
  },
};
