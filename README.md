# रबी फसल सलाहकार (Rabi Crop Advisor)

Free Hindi web app for farmers growing rabi crops in Rajasthan. It gives weedicide, fertilizer, insect and disease doses for the farmer's own land size and spray tank.

**Open the app:** https://lalitrolaniya.github.io/rabi-crop-advisor/

No login, no install, no cost. Works on any phone browser.

## What it covers

| Tab | What the farmer gets |
|---|---|
| बुवाई कैलेंडर (Sowing calendar) | Sowing time, seed quantity, spacing, seed treatment; enter the sowing date to get dated reminders for sprays, urea and irrigation |
| खरपतवार (Weeds) | Herbicide, time of spray and dose for each crop, with a filter for weed type and spray timing |
| खाद-उर्वरक (Fertilizer) | N-P-K dose converted to bags and kg of urea, DAP, SSP or NPK, with split timing |
| कीट-रोग (Insects and diseases) | Insecticide and fungicide doses, with waiting period where the label gives one |
| कमी के लक्षण (Deficiency symptoms) | Leaf symptoms and correction for 8 nutrients: N, P, K, S, Zn, Fe, Mn, B |

## Helpers for the farmer

- Weed identification: photos and identification points for 28 rabi weeds, each linked to the matching herbicides (photos from the DWR Jabalpur handbook, see Sources)
- Price links: opens an online search for the chemical's price; the farmer then types the price to get the cost
- Spray weather check: wind and rain forecast for the phone's location or a chosen district (data from Open-Meteo.com)
- Full tanks and the dose for the last part-filled tank
- Cost for the field from the pack price
- Shop slip: a list of what to buy, sent by WhatsApp or copied
- Listen button that reads the dose aloud in Hindi (needs a Hindi voice on the phone)
- Large text switch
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

- Land: pakka bigha (2500 m²), kachha bigha (1000 m²), acre, hectare, or any area typed in m² or sq ft
- Spray tank: 15, 16, 20 or 500 litre
- Each chemical is shown as the total for the field, per tank and per litre of water

## Sources

- Department of Agriculture, Rajasthan: package of practices for rabi crops, Bikaner zone 1C, 2026-27
- Punjab Agricultural University, Ludhiana: Package of Practices for Crops of Punjab, Rabi 2025-26
- CIB&RC, Faridabad: Major Uses of Pesticides (approved label uses)
- Naidu, V.S.G.R. 2012. Hand Book on Weed Identification. Directorate of Weed Science Research, Jabalpur (weed photos and descriptions, copyright ICAR)
- ICAR institutes and state agricultural universities (the full list is at the bottom of the app)

Every chemical row carries a tag that tells where the dose comes from:

- **लेबल**: CIB&RC label claim for that crop
- **राज्य**: Rajasthan state recommendation, no label claim found for that crop
- **शोध**: research or other-state recommendation

Banned and discontinued pesticides are left out.

## Please note

The doses are general recommendations. Read the product label before use and take the advice of the local agriculture officer for the final decision.

## Credit

Compiled by Dr. Lalit Kumar Rolaniya.

## License

MIT, for the app code and the compiled recommendations.

The weed photographs in the `weeds/` folder are not covered by the MIT licence. They are taken from Naidu, V.S.G.R. (2012), Hand Book on Weed Identification, Directorate of Weed Science Research, Jabalpur, and are copyright Indian Council of Agricultural Research. They may not be copied or reused from this repository without permission from ICAR.
