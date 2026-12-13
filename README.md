# रबी फसल सलाहकार (Rabi Crop Advisor)

Free Hindi web app for farmers growing rabi crops in Rajasthan. It gives advice from sowing to harvest for the farmer's own district: varieties, seed treatment, weeds, fertilizer, irrigation, insects and diseases, with doses worked out for his land size and spray tank.

**Open the app:** https://lalitrolaniya.github.io/rabi-crop-advisor/

No login, no install, no cost. Works on any phone browser. The app always opens on the sowing calendar tab, where the farmer first chooses the crop and then the district.

## What it covers

| Tab | What the farmer gets |
|---|---|
| बुवाई कैलेंडर (Sowing calendar) | Sowing time, seed quantity, spacing, seed treatment; enter the sowing date to get dated reminders for sprays, urea and irrigation |
| खरपतवार (Weeds) | Herbicide, time of spray and dose for each crop, with a filter for weed type and spray timing |
| खाद-उर्वरक (Fertilizer) | N-P-K dose converted to bags and kg of urea, DAP, SSP or NPK, with split timing. If the farmer drilled only DAP at sowing (केवल DAP), he enters how much, in kg or bags, per bigha or for the whole field; the nitrogen in that DAP is taken off and the urea for the later doses is worked out again. Pulses get no urea after sowing; rainfed crops get the rest of the urea only when there is moisture. On irrigated fields the tab asks how water is given; with sprinklers it also shows the amount for one sprinkler line (see below) |
| कीट-रोग (Insects and diseases) | A short list of insects and diseases with their symptoms; tapping one opens its insecticide or fungicide doses, with waiting period where the label gives one |
| कमी के लक्षण (Deficiency symptoms) | Leaf symptoms and correction for 8 nutrients: N, P, K, S, Zn, Fe, Mn, B |
| समस्या या सुझाव भेजें (Send a problem or suggestion) | The farmer writes, speaks or records the problem, adds up to 3 photos and sends it to the compilers |

## District-wise recommendations

The farmer picks the crop first and then the district. The land, tank and weather steps and the recommendations appear after that, for that crop and district. Both choices are remembered for the next visit. Each step closes to a single line once it is chosen (land and tank after "ठीक है" or a tank tap; the weather check opens with "देखें"), with a "बदलें" button to change it, so the recommendation sits right under five short lines.

| Area | Districts |
|---|---|
| Bikaner | Bikaner, Jaisalmer, western Churu (Sujangarh, Ratangarh, Sardarshahar and Bidasar tehsils) |
| Jodhpur | Barmer, Balotra, Jodhpur (western part), Phalodi |
| Sri Ganganagar | Sri Ganganagar, Hanumangarh |
| Sikar | Sikar, Jhunjhunu, Nagaur, Didwana-Kuchaman, eastern Churu (Churu, Rajgarh and Taranagar tehsils) |
| Jaipur | Jaipur, Ajmer, Tonk, Dausa, Beawar, Kotputli-Behror |
| Udaipur | Banswara, Dungarpur, Pratapgarh, Salumber, Udaipur and Chittorgarh (south-eastern part) |

- A farmer whose district is not in the list gets the Bikaner recommendation.
- If a district has no recommendation for a crop or a herbicide, the app says so with a flag and shows the recommendation of the nearest districts, naming them.
- The sowing-date picker accepts dates from 15 days before to 15 days after the recommended sowing time (wheat and barley: 1 October to 31 December).
- Every pre-emergence herbicide carries a flag that the soil surface must be moist at the time of spray.

## Recommended varieties

The "किस्में" tab lists the recommended varieties for the chosen crop and district. The sowing calendar tab has a button that opens it.

- 643 variety entries, taken from the same six state recommendations as the rest of the district-wise data: Bikaner 107, Jodhpur 95, Sri Ganganagar 68, Sikar 123, Jaipur 106, Udaipur 144.
- Each entry gives the release year, the field or sowing condition it suits, days to maturity and yield, as far as the recommendation states them.
- Yield is shown in quintal per hectare and per bigha of the farmer's district, and as a total for the land the farmer has entered, in any unit.
- Weight of 100 seeds is shown for 266 of the 643 varieties, wherever the recommendation prints a seed weight. A printed 1000-seed weight is divided by 10. Two misprints were read as follows: RRN 573 mustard (Jaipur list, printed 44 g per 1000) as 4.4 g per 1000, and Sapna lentil (Jaipur list, printed about 27 g per 100) as 27 g per 1000.
- Filters: timely sowing, late sowing, rainfed or low water, saline or alkaline, kabuli chickpea, durum wheat.
- If a district's recommendation names no variety for a crop, the card shows the list of the nearest districts and says so.
- The same variety often carries different days or yield in different recommendations (87 of the 144 varieties that appear in more than one). Each district shows its own figure.
- Corrections made after comparing the recommendations: in the Sikar list the descriptions of RGN 236 and RGN 298 mustard, and of RH 0406 and RH 0749 mustard, are printed under each other's names; the app follows the other lists. The Bikaner list prints GNG 2161 (Keshav) chickpea; the app shows GNG 2261.
- Left out as doubtful: the yield of Laxmi mustard in the Sikar and Jaipur lists (20-40 q/ha), the maturity of PBW 590 wheat in the Jodhpur list (80-85 days), and a second RF 290 fennel entry in the Bikaner list.

## Tabs

In order: बुवाई कैलेंडर, किस्में, बीज उपचार, खेत की तैयारी, खरपतवार, खाद-उर्वरक, सिंचाई, कटाई-गहाई, कीट-रोग, कमी के लक्षण, उपज का अंदाजा, समस्या या सुझाव.

- सिंचाई lists each irrigation with its stage, days after sowing, and dates once the farmer has entered a sowing date. It uses the same schedule as the sowing calendar.
- खेत की तैयारी (soil, ploughing, palewa) and कटाई-गहाई (maturity signs, cutting, drying, threshing, storage) are written in plain Hindi from the field preparation and harvesting sections of the state recommendations. So far only the Bikaner, Jodhpur and Sri Ganganagar documents are read; the Sikar, Jaipur and Udaipur documents are pending. Where a district has no text of its own, another district's text is shown with a warning naming the districts it comes from. Soil insecticide doses are not repeated in the tillage tab.
- The "सुनें" button reads a card aloud in Hindi in the app's own male voice, the same on every phone. The first time, the farmer is asked before the voice is downloaded (about 75 MB, once); it is then kept on the phone and works without internet. He can choose the phone's own Hindi voice instead, and the app falls back to it if the download fails. Symbols, abbreviations and English letters are spoken as Hindi words (for example "2-3" as "2 से 3", "EC" as "ई सी", "किलो/हे." as "किलो प्रति हेक्टेयर", "2,4-D" as "टू फोर डी").
- Voice engine: Piper voice "rohan" (hi_IN-rohan-medium) from the rhasspy/piper-voices collection on Hugging Face, run in the browser with onnxruntime-web 1.20.1 and the piper_phonemize WebAssembly build of eSpeak NG (@diffusionstudio/piper-wasm 1.0.0), all loaded from their public hosts; nothing of the voice is stored in this repository. The rohan voice is trained on the Indic TTS "Hindi Mono Male" database of IIT Madras: copyright 2016 TTS Consortium, TDIL, MeitY, represented by Hema A Murthy and S Umesh, all rights reserved; licence https://www.iitm.ac.in/donlab/indictts/downloads/license.pdf. A second male voice, "pratham" (hi_IN-pratham-medium, CC BY-NC-SA 4.0), can be chosen by changing PV_ID in the code.

## Seed treatment tab

The "बीज उपचार" tab walks the farmer through seed treatment in the order fungicide (F), insecticide (I), then Rhizobium or other culture (R).

- Five illustrated steps show the working procedure. Their wording is general practice written for the app, not taken from the state recommendations.
- The farmer picks one option in each of three dropdowns. The options and doses are read from the seed treatment text of his district's recommendation (or the product label), the same text shown in full under each choice.
- The seed quantity is pre-filled from his land and the seed rate, and the app works out the amount of each product for that seed. Culture is shown as packets for his land, with the gur and the water for the gur solution.
- Gur and water for one hectare's seed are read from the district text where it prints them: Bikaner chickpea 300 g gur in 2.5 L water; Bikaner berseem and lucerne 125 g gur; Jodhpur lucerne 250 g; Sikar and Jaipur lucerne and berseem 250-300 g; Udaipur pea and lentil 300 g. Where the district text gives no amount, the app uses figures printed in other districts' recommendations and says so: chickpea 300 g gur and 2.5 L water (Bikaner text, Udaipur table), lentil and pea 300 g gur, lucerne and berseem 250-300 g, all other cultures 200-300 g gur and 1-2 L water with 3 packets (600 g) per hectare of seed (Udaipur, "प्रयोग कैसे करें").
- The insecticide step shows the water for mixing the product: 5 L per 100 kg seed, as printed in the Bikaner, Jodhpur and Sri Ganganagar recommendations. Where a district says "जरूरत भर पानी" or gives no figure, the app uses this figure and says so.
- Culture treatment printed in the recommendations but missing earlier was added: chickpea, lentil and pea (Udaipur); lentil, pea, lucerne and berseem (Jaipur); lucerne and berseem (Sikar); lucerne (Jodhpur); berseem (Sri Ganganagar, printed per bigha as one packet and 125 g gur, written as about 4 packets and 500 g gur per hectare).
- A moving demo at the top of the tab plays the steps one after another (preparation, F, I, R, drying and sowing) as simple animated drawings, and reads each step aloud. It names the medicine the farmer picked, the amount for his seed, the water for the insecticide and the gur and water for the culture; if he has not picked one, the first recommended medicine is shown as an example. Only the steps his district recommends appear, and the demo is hidden where the recommendation has no seed treatment. It speaks in the app's own male voice; if that voice is not yet on the phone, the farmer is asked first, as with the सुनें button, and can choose the phone's voice instead. The wording of the demo is general practice written for the app.
- Three mixed doses are shown as text only, without a calculated amount: carboxin + thiram (1 g + 1 g) in barley (Sikar), carboxin and thiram in equal parts 3 g in cumin (Udaipur), carbendazim and mancozeb (1:5) 2 g in fenugreek (Jaipur).

## Spray demo on the weed tab

The "खरपतवार" tab has a moving demo after the crop introduction, with the same voice as the seed treatment demo. The farmer picks the herbicide from a list (his district's first).

- Five scenes: preparation (gloves, mask, goggles, full sleeves, flat fan or flood jet nozzle), mixing (half tank of water, measured dose, fill and stir), when to spray, spraying, and after spraying.
- The figures are the same as on the herbicide card: dose per tank, the last part-filled tank, total spray and number of tanks for his land, and the 1-litre stock solution when the dose per tank is very small.
- Herbicides sprayed after sowing show moist soil and walking backwards; herbicides sprayed in the standing crop show weeds at 2-4 leaves and the frost caution. For glyphosate the demo adds ammonium sulphate where the crop's note gives it.
- When the 500 litre (tractor) tank is chosen, the demo shows a tractor sprayer instead of the hand sprayer: checking the boom nozzles with plain water, half filling the tank, mixing the measured dose in a bucket first, filling to 500 litres and mixing with the pump, driving at an even speed with the boom at one height, and starting each strip at the edge of the last.
- The wording comes from the app's spray rules, the weather rules and the moist-soil condition.

## Tank cleaning after 2,4-D or glyphosate

Shown on every 2,4-D and glyphosate card in all crops and districts, in the rules of the weed tab, and in the last scene of the spray demo. The pest tab of broad-leaved crops carries a one-line caution with a button that opens the method in the weed tab, and the deficiency tab carries a one-line caution. The fertilizer tab does not repeat it.

- The amounts follow the tank chosen in the app. A hand sprayer is filled for each wash; a tractor tank is washed with one tenth of its volume each time (50 litres for 500 litres), with 5 g washing soda per litre and, after 2,4-D ester, 40 ml kerosene per litre. The steps below are for a 15 litre tank.
- Spray out what is left and do not keep the mix in the tank overnight; rinse twice with clean water.
- Fill with washing soda solution, 75 g in 15 L (0.5%), and run some through the nozzle. After 2,4-D leave it in the tank at least 2 hours, preferably overnight; after glyphosate it can be drained at once.
- After 2,4-D ethyl ester, add 600 ml kerosene and about 20 g washing powder to the 15 L of soda solution.
- Wash the nozzle, filter and lid separately, then rinse twice with clean water. Keep the wash water away from wells, drains and other crops.
- Keep a separate tank for 2,4-D and glyphosate if possible. If the same tank must be used on mustard, chickpea, cumin or vegetables, clean it as above and first spray plain water from it on a few plants.
- Sources: Punjab Agricultural University, Package of Practices for Rabi Crops (water then 0.5% washing soda after herbicide; separate pump if possible); NSW DPI, "Cleaning spray equipment" (2,4-D ester: 500 g washing soda, 4 L kerosene and 125 g detergent per 100 L, at least 2 hours or overnight); Cornell NRCCA (washing soda for 2,4-D salt or amine, at least 2 hours); PNW Weed Management Handbook, "Cleaning spray tanks" (triple rinse, nozzles and screens cleaned separately, test spray with water); UF/IFAS PI291 (do not leave the mix in the tank overnight); SDSU Extension, "General Cleaning Recommendations for Sprayer Equipment" (fill the tank one tenth with water and cleaning solution, run it through the boom, leave preferably overnight). The Rajasthan recommendations give no tank cleaning method.

## Fertilizer for one sprinkler line

On the "खाद-उर्वरक" tab, just above the first dose after sowing, the farmer is asked "पानी कैसे देंगे?" with three answers: फव्वारे से (sprinkler), खुला पानी (open flood water) and मावठ हुई है (winter rain has come).

- With फव्वारे से the farmer enters the number of sprinklers in one line, the pipes between two sprinklers (1 or 2) and the pipes between two lines (2, 2.5 or 3). One pipe is taken as 20 ft, so the land watered by one line is sprinklers x spacing x line distance (20 sprinklers at 40 ft, lines 50 ft apart = 3716 m²). This area is also shown in the land unit the farmer chose.
- Every dose after sowing then shows the amount for one line under the per-hectare rate, next to the amount for the whole field. The dose at sowing never shows it, because that fertilizer is drilled over the whole field. The sowing calendar, the today's work card and the shared text carry the per-line amount too.
- In the "जैविक खाद और अन्य" card, urea given after each cutting of a fodder crop shows the per-line amount, and zinc, manganese and ferrous sulphate show it as "बाद में छिड़कना हो तो" (if broadcast later). Gypsum, sulphur and potash show no per-line amount.
- With खुला पानी or मावठ हुई है only the whole-field amount is shown.
- The question is not asked for unirrigated fields (असिंचित, बारानी, पेटा काश्त) or where nothing is given after sowing. The land step is not affected.

## Yield estimate tab

The "उपज का अंदाजा" tab estimates yield from counts in the standing crop, for all 19 crops.

- Cereals: ears per square metre x grains per ear x seed weight. Pulses, oilseeds and seed spices: plants x pods (or umbels) x seeds x seed weight. Onion and garlic: plants x bulb weight. Fodder: green weight per square metre per cut x cuts.
- Counts can be entered for up to five spots and are averaged. For grain crops a second figure takes off 5 to 10% for harvest and threshing loss. The estimate is described as 10 to 20% above or below the real yield, and best close to maturity.
- Method and loss figure: Agriculture Victoria, "A brief guide to estimating crop yields"; advice not to count only large heads: DPIRD Western Australia; error range: Kosmowski et al. 2021.
- The farmer does not weigh seed. He picks his variety and says whether the grain is normal, shrivelled or bold. The 100-seed weight comes from the variety's printed weight; if none is printed, from the middle value of the district's printed weights for that crop, or the app's own figure for the crop.
- The app's own figures, not from any document: the count limits for each crop, the default seed weights, minus 15% for shrivelled grain and plus 10% for bold grain.
- The result is compared with the yields of the district's recommended varieties.

## Farmer's problem and suggestion tab

- The farmer can type the problem, tap "बोलकर लिखें" to speak it into text (Hindi), or record a voice message of up to 2 minutes.
- District and tehsil are chosen from dropdowns (the tehsil list follows the district); the village is typed.
- For a problem (not for a suggestion) the form also asks, all optional: the crops grown in this field in the last four seasons; the source of irrigation water and, for groundwater, whether it is sweet or saline with TDS or EC if tested; and the soil, either from a soil test report (texture, pH, EC) or as judged by look and feel, or in the farmer's own words. These go inside the message text, so the Google script needs no change.
- The Google script emails the owner of the sheet for every new message, with the photos attached. After replacing the script code, run `setup` once (it sends a test mail) and publish a new deployment version.
- Reply tracking: each message row has Status (starts as New), Reply given and Replied on columns for the compiler to fill.
- Usage count: once a day for each crop and district on a phone, the app sends only the crop and district name. The script adds it to a "Usage" sheet (Date, District, Crop, Opens). No name, number or location is sent. Automated test browsers are not counted.
- Own photo gallery: `setup` makes a Drive folder "Rabi app photo gallery" with the folders खरपतवार and कीट-रोग. A photo put there shows in the app under that tab, with the file name as its caption. A file named "फसल - नाम" shows only for that crop. Photos in these folders can be seen by anyone with the link.
- Once a crop is chosen, the box is headed with that crop and shows its common problems as tap buttons. Tapping a button changes the grey example inside the box to that problem; nothing is typed for the farmer. The tapped problems go with the message, and if the app has advice on that problem for the farmer's district, a "सलाह देखें" button opens it.
- Up to 3 photos can be added from the camera or the gallery. The app shrinks each photo before sending.
- "भेजें" stores the message as one row in the compilers' Google Sheet, and the photos and the recording in a Google Drive folder.
- "WhatsApp पर भेजें" opens a WhatsApp chat with the compiler with the message already written. Photos and voice are then added inside WhatsApp.
- Name, village, district and mobile number are optional. They are kept on the farmer's phone for the next message.
- The tab needs no crop or district to be chosen first.

The sheet side is a small Google Apps Script web app, in `apps-script/Code.gs`. To run your own copy: make a Google Sheet, open Extensions, then Apps Script, paste the file, run `setup` once, deploy it as a web app (execute as you, access for anyone), and put the web app address in `FB_URL` in `index.html`. `FB_WA` holds the WhatsApp number.

## Helpers for the farmer

- Price links: opens an online search for the chemical's price; the farmer then types the price to get the cost
- Today's work card: once the sowing date is entered, every crop tab shows the crop's age, the work due now and the next work with its date
- Spray weather check: one tap shows the wind and rain forecast for the chosen district; the phone's location or another district can also be used (data from Open-Meteo.com)
- Spray weather rules: a "can spray" verdict needs daylight (sunrise and sunset from the forecast), wind of 3 to 15 km/h and less than 40% chance of rain in the next 6 hours. Good hours are listed for daylight only.
- On the weed tab, a frost caution shows when the forecast falls to 4°C or below in the next 24 hours (SDSU Extension advises not to spray when severe frost is forecast; the 4°C cutoff is the app's own). There is no lower limit for day temperature. The pest tab instead reminds the farmer to spray insecticide on a flowering crop in the evening, before dark.
- Wheat fertilizer levels are shown for the farmer's own district where the state gives them district-wise (Sikar and Jaipur areas)
- Crop pictures on the crop buttons (original line drawings made for this app)
- Share button to send the app to other farmers, and the Kisan Call Centre number (1800-180-1551) with a call button
- Full tanks and the dose for the last part-filled tank
- Cost for the field from the pack price
- Notes, cautions and sources appear only in the tab and for the crop they belong to; the source list at the bottom shows the sources of the open tab
- Amounts under 1 kg are shown in grams
- Shop slip: a list of what to buy, sent by WhatsApp or copied
- Listen button that reads a card aloud in the app's own Hindi male voice (see the voice note under Tabs)
- Large text switch
- One-row tab bar: the full tab grid scrolls away with the page and a single row of tabs stays at the top; tapping a tab there opens it and jumps to its advice
- Works without internet after the first visit and can be added to the home screen

## Crops (19)

- Cereals: wheat, barley
- Pulses: chickpea, lentil, pea
- Oilseeds: mustard, taramira, linseed
- Spices: cumin, coriander, fennel, methi
- Medicinal: isabgol, suva
- Forage: lucerne, berseem, oats
- Vegetables: onion, garlic

## Dose units

- Land: bigha of the farmer's district, acre, hectare, or any area typed in m² or sq ft
- The bigha changes with the district, following the chain lengths in Appendix I of the Rajasthan Land Revenue (Land Records) Rules, 1957 (one chain x one chain = one bigha): 165 ft (2529 m²), 132 ft (1619 m²), 127.5 ft (1510 m²), 152.5 ft (2161 m²), 150 ft (2090 m²) and 110 ft (1124 m²). Where the Appendix gives more than one chain for a district, the app opens on the first and offers the others. Districts formed after 1957 use their parent district's entry. Ajmer and Beawar are not in the Appendix, so the two common sizes are offered. The Chittorgarh entry printed as 152¼ ft is taken as 152.5 ft.
- The page footer shows the bigha size of the chosen district
- Spray tank: 15, 16, 20 or 500 litre
- Each chemical is shown as the total for the field, per tank and per litre of water

## Sources

- Department of Agriculture, Rajasthan: प्रमुख रबी फसलों की उन्नत कृषि विधियाँ (package of practices for rabi crops)
  - Bikaner zone 1C, 2026-27
  - Jodhpur zone 1A, Sri Ganganagar zone 1B, Sikar zone 2A, Jaipur zone 3A and Udaipur zone 4B, rabi 2023-24
- Punjab Agricultural University, Ludhiana: Package of Practices for Crops of Punjab, Rabi 2025-26 (used for a few items where the Rajasthan document gives no recommendation)
- CIB&RC, Faridabad: Major Uses of Pesticides (approved label uses)
- ICAR institutes and state agricultural universities (the full list is at the bottom of the app)

Every chemical row carries a tag that tells where the dose comes from:

- **लेबल**: CIB&RC label claim for that crop
- **राज्य**: Rajasthan state recommendation, no label claim found for that crop
- **शोध**: research or other-state recommendation

Banned and discontinued pesticides are left out. The list was last checked on 9 December 2026 and includes the September 2026 order cancelling paraquat dichloride registrations (S.O. 5234(E)).

## Please note

The doses are general recommendations. Read the product label before use and take the advice of the local agriculture officer for the final decision.

## Credit

Compiled by Dr. Lalit Kumar Rolaniya and Dr. Ram Lal Jat.

## License

MIT, for the app code and the compiled recommendations. See the LICENSE file.

The photographs of the compilers shown in the app are not covered by the MIT licence and may not be reused.
