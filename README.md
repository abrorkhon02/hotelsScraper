# hotelsScraper

Scrapes hotel names from SamoTour-based tour operator sites with Puppeteer, then matches and deduplicates them across operators for the UAE and Georgia.

## Features

- Puppeteer scraper that selects a country on the operator's search page and collects the hotel names from the hotel checklist.
- Name normalization: strips quotes and bracketed text, unifies star notation (`5*`, `***** 5`), collapses whitespace, lowercases.
- Fuzzy matching with Fuse.js of six hotel lists (a template list plus Online Centrum, Kompastour, FunSun, EasyBooking, PrestigeUZ).
- Georgia is matched city by city, the UAE as one list. Names left unmatched are used in turn as the reference for the remaining lists.
- Excel export of the matched table.
- Duplicate removal for the template and Online Centrum lists.

## Tech stack

- Node.js (CommonJS)
- [Puppeteer](https://pptr.dev/) 22
- [Fuse.js](https://www.fusejs.io/) 7
- [SheetJS (`xlsx`)](https://sheetjs.com/) 0.18

## Project structure

```
src/
  index.js                      Entry point: scrapes Georgia and UAE
  hotelScraper.js               Puppeteer scraper class
scripts/
  uae_matching_script.js        Matches the UAE lists, writes an xlsx
  georgia_matching_script.js    Matches the Georgia lists city by city, writes an xlsx
  eliminateDuplicates.js        Removes duplicates from the template and Online Centrum lists
  testNormalizer.js             Prints the normalizer output for sample names
data/
  datasets.js                   Hotel name lists (input of the scripts)
  hotel_data.json               Scraper output
  UAE_MatchedHotels.xlsx        UAE matching output
  UAE_MatchedHotels_new.xlsx    Later, smaller UAE export
  GEORGIA_MatchedHotels.xlsx    Georgia matching output
```

## Setup

```sh
npm install
```

Puppeteer downloads a Chromium build on install. Verified to load on Node 22; Puppeteer 22 fails to load on Node 26.

## Usage

| Command | What it does | Writes |
| --- | --- | --- |
| `npm start` | Opens a visible Chromium window, loads `https://online-centrum-holidays.com/search_tour`, selects Georgia, then the UAE, and reads the hotel names | `data/hotel_data.json` |
| `npm run match:uae` | Normalizes and matches the six UAE lists from `data/datasets.js` | `data/UAE_MatchedHotels.xlsx` |
| `npm run match:georgia` | Same for the Georgia lists, per city | `data/GEORGIA_MatchedHotels.xlsx` |
| `npm run dedupe` | Removes duplicates from the template and Online Centrum lists | `data/updated_datasets.js` |
| `npm run normalize:test` | Prints the normalized form of sample names | stdout |

`data/hotel_data.json` is rewritten after each country, so it holds the last country scraped, grouped by operator name and country. The scraper only knows the Online Centrum page; the other operator lists exist only in `data/datasets.js`.

The matching scripts write a worksheet named "Matched Hotels" with the columns Template Hotel, Online Centrum, Kompastour, FunSun, EasyBooking and PrestigeUZ. Divider rows ("NOW COMPARING TO ... AS REFERENCE") mark where the reference list changes. Fuzzy-match thresholds are 0.75 for the UAE and 0.85 for Georgia.

## Data files

- `data/datasets.js` holds the Georgia and UAE hotel names for the template list and for each of the five operators, exported as a module.
- `data/hotel_data.json` is the scraper output (empty object in the repository).
- `data/*_MatchedHotels*.xlsx` are outputs of earlier runs of the matching scripts. `UAE_MatchedHotels_new.xlsx` has no Template Hotel column.

## Notes

This was a 2024 project. The scraper depends on the target site's markup (the `.STATEINC_chosen` country dropdown and the `.checklistbox.HOTELS` checklist) and on the Russian country names shown there, so it breaks when the site changes. The matching is fuzzy, so its output needs manual review.
