// "ti" text is a DRAFT: have a fluent Tigrinya reader check it.
const img = (file, alt) => ({ src: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=1200`, page: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`, alt, file });
export const hero = img('ET Axum asv2018-01 img37 Stelae Park.jpg', 'Stelae park at Aksum');
const r = (name, ti, category, en, tiText, status, source, image) => ({ name, ti, category, en, tiText, status, source, image });
export const places = [
 r('Aksum','ኣኽሱም','Archaeological','Centre of the ancient Aksumite Kingdom, known for monumental stelae, royal tombs and Ge’ez inscriptions. UNESCO World Heritage Site since 1980.','ጥንታዊት ማእከል ስልጣነ ኣኽሱም።','Verified reference','https://whc.unesco.org/en/list/15',img('The North Stelae Park, Axum, Ethiopia (2812686646).jpg','North Stelae Park, Aksum')),
 r('Yeha','ይሓ','Archaeological','Ancient settlement with monumental architecture near Adwa. On UNESCO’s Tentative List (2020), not yet inscribed.','ጥንታዊ ቦታ ኣብ ጥቓ ዓድዋ።','Verified reference','https://whc.unesco.org/en/tentativelists/6477',img('Ancient Blocks With Sabaean Inscriptions, Yeha, Ethiopia (3146498586).jpg','Stone blocks with Sabaean inscriptions at Yeha')),
 r('Wakarida','ዋካሪዳ','Archaeological','Settlement in eastern Tigray overlooking the Afar Depression, with Aksumite-period buildings and pottery.','ኣብ ምብራቕ ትግራይ ዝርከብ ጥንታዊ ቦታ።','Preliminary','https://archeologie.culture.gouv.fr/en/wakarida-wolwalo'),
 r('Abuna Yemata Guh','ኣቡነ ይምኣታ ጉሕ','Religious','Rock-hewn church in Hawzen, reached on foot by a steep climb, with wall paintings. Its founding story comes from local tradition.','ኣብ ሓውዜን ዝርከብ ካብ ከውሒ ዝተወቕረ ቤተ ክርስትያን።','Preliminary','https://whc.unesco.org/en/tentativelists/6301',img('Overview of Abuna Yemata Guh monolithic church.jpg','Abuna Yemata Guh')),
 r('Debre Damo','ደብረ ዳሞ','Religious','Monastery on a flat-topped mountain, reached by rope. Traditionally only men may visit.','ኣብ ኣምባ ዝርከብ ገዳም።','Preliminary','https://whc.unesco.org/en/tentativelists/6301',img('ET Tigray asv2018-01 img12 Debre Damo Monastery.jpg','Church at Debre Damo monastery'))
];
export const communities = [
 r('Raya','ራያ','Community','Research covers oral traditions, clothing and ornaments, folk music and dance, food and customary institutions.','ባህሊ ራያ።','Community validation needed'),
 r('Enderta','እንደርታ','Community','Research covers oral history, festivals and customary reconciliation by elders (Irki Enderta).','ባህሊ እንደርታ።','Community validation needed'),
 r('Agame','ዓጋመ','Community','Research covers oral histories, genealogies, customs, clothing, food and music.','ባህሊ ዓጋመ።','Preliminary'),
 r('Irob','ኢሮብ','Community','A distinct community associated with the Saho language; Tigrinya is also widely used.','ናይ ገዛእ ርእሱ መንነት ዘለዎ ማሕበረሰብ።','Preliminary','https://etd.aau.edu.et/items/7940085c-f5a6-4214-aa63-e2d5e8ca271c'),
 r('Tembien','ተምቤን','Community','Settlement, architecture, religious heritage and festivals still need local sources.','ባህሊ ተምቤን።','Not yet researched',undefined,img('Trekking in woreda Dogu\'a Tembien.jpg','Trekking landscape in Dogu’a Tembien'))
];
export const traditions = [
 r('Ashenda','ኣሸንዳ','Festival','A festival known by several local names, including Ayni-Wari and Mariya, with song, dance and special dress.','ብደርፍን ሳዕስዒትን ዝኽበር በዓል።','Verified reference','https://ich.unesco.org/doc/src/49106-EN.pdf',img('Ashenda Girl, Mekele, Ethiopia (15280825898).jpg','Ashenda celebrant in Mekelle')),
 r('Clothing and ornaments','ክዳንን ስልማትን','Living heritage','Fabrics, jewellery, hairstyles and head coverings, with local variations.','ባህላዊ ክዳን።','Not yet researched'),
 r('Music and dance','ሙዚቃን ሳዕስዒትን','Living heritage','Instruments, singing styles and dances for weddings and festivals.','ባህላዊ ሙዚቃ።','Not yet researched'),
 r('Food and drink','መግብን መስተን','Living heritage','Dishes, ingredients and the occasions on which they are shared.','ባህላዊ መግቢ።','Not yet researched',undefined,img('Eating Traditional Tihlo, Ethiopia.jpg','People eating tihlo')),
 r('Arts and crafts','ኢደ ጥበብ','Craft','Weaving, pottery, metalwork, basketry and traditional building.','ናይ ኢድ ስራሕቲ።','Not yet researched')
];
