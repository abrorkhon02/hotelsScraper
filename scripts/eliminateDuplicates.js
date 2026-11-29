const fs = require("fs");
const path = require("path");

const OUTPUT_FILE = path.join(__dirname, "..", "data", "updated_datasets.js");

const sandbox = { ...require("../data/datasets") };

// Function to remove duplicates from arrays within an object
function removeDuplicatesFromObject(obj) {
  for (const key in obj) {
    if (obj.hasOwnProperty(key)) {
      const uniqueValues = Array.from(new Set(obj[key]));
      obj[key] = uniqueValues;
    }
  }
}

// Function to remove duplicates from a flat array
function removeDuplicatesFromArray(arr) {
  return Array.from(new Set(arr));
}

// Remove duplicates in georgianTemplateHotels
removeDuplicatesFromObject(sandbox.georgianTemplateHotels);
// Remove duplicates in uaeTemplateHotels
sandbox.uaeTemplateHotels = removeDuplicatesFromArray(
  sandbox.uaeTemplateHotels
);
// Remove duplicates in onlineCentrumGeorgianHotels
removeDuplicatesFromObject(sandbox.onlineCentrumGeorgianHotels);
// Remove duplicates in onlineCentrumUAEHotels
sandbox.onlineCentrumUAEHotels = removeDuplicatesFromArray(
  sandbox.onlineCentrumUAEHotels
);

// Convert the object back to a string
const updatedData = `
const georgianTemplateHotels = ${JSON.stringify(
  sandbox.georgianTemplateHotels,
  null,
  2
)};
const uaeTemplateHotels = ${JSON.stringify(sandbox.uaeTemplateHotels, null, 2)};
const onlineCentrumGeorgianHotels = ${JSON.stringify(
  sandbox.onlineCentrumGeorgianHotels,
  null,
  2
)};
const onlineCentrumUAEHotels = ${JSON.stringify(
  sandbox.onlineCentrumUAEHotels,
  null,
  2
)};
`;

// Write the updated data back to the file
fs.writeFileSync(OUTPUT_FILE, updatedData, "utf8");

console.log(`Duplicates removed and file updated: ${OUTPUT_FILE}`);
