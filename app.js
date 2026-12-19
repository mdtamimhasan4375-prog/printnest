/* PrintNest — print-on-demand merch store. Static front-end; all state in localStorage. */
"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const money=n=>"$"+Number(n).toFixed(2);
const esc=s=>String(s??"").replace(/[&<>\"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={
  get(k,d){try{const v=localStorage.getItem("pn_"+k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){try{localStorage.setItem("pn_"+k,JSON.stringify(v))}catch(e){}}
};
const uid=p=>p+"_"+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const stars=r=>"★★★★★".slice(0,Math.round(r))+"☆☆☆☆☆".slice(0,5-Math.round(r));
const CATS=["Apparel","Drinkware","Bags","Headwear","Paper & Posters","Tech","Accessories"];
const METHODS=["DTG Print","Embroidery","Sublimation","Screen Print","UV Print","Fine-Art Print"];
const COL=(n,c)=>({n,c});
const APPAREL_COLORS=[COL("Cream","#f3e5cf"),COL("Ink Black","#211a14"),COL("Coral","#ff5a3c"),COL("Mustard","#f5b301"),COL("Forest","#1f5c46"),COL("Denim Blue","#33526e"),COL("Blush","#f2c4b5"),COL("White","#ffffff")];
const SOFT_COLORS=[COL("Cream","#f3e5cf"),COL("White","#ffffff"),COL("Terracotta","#c96f4a"),COL("Sage","#a8bfa5"),COL("Charcoal","#33302c"),COL("Coral","#ff5a3c")];

/* ---------- catalogue: base = creator base cost, price = suggested retail ---------- */
const PRODUCTS=[
{id:"heavyweight-tee",name:"Heavyweight Classic Tee",cat:"Apparel",method:"DTG Print",base:9.80,price:24.99,rating:4.9,reviews:18420,sales:212400,prod:[2,4],img:"images/6311575.jpg",badge:"Bestseller",shape:"tee",colors:APPAREL_COLORS,sizes:["XS","S","M","L","XL","2XL","3XL"],desc:"Our signature 220gsm combed-cotton tee with a structured collar that keeps its shape wash after wash. The smooth, tightly woven surface takes DTG artwork beautifully — colours stay vivid for 50+ washes.",specs:[["Fabric","100% combed ring-spun cotton, 220gsm"],["Fit","Regular, side-seamed, pre-shrunk"],["Print area","30 × 40 cm front or back"],["Care","Machine wash cold, inside out"]]},
{id:"statement-graphic-tee",name:"Statement Graphic Tee",cat:"Apparel",method:"DTG Print",base:10.40,price:26.99,rating:4.8,reviews:11260,sales:138900,prod:[2,4],img:"images/428338.jpg",badge:"",shape:"tee",colors:APPAREL_COLORS,sizes:["XS","S","M","L","XL","2XL"],desc:"A relaxed-fit tee cut for bold chest artwork. Slightly dropped shoulders and a soft hand-feel make it the one customers reach for first — and the one creators sell most in summer.",specs:[["Fabric","60% cotton, 40% recycled polyester, 180gsm"],["Fit","Relaxed, dropped shoulder"],["Print area","32 × 42 cm front or back"],["Care","Machine wash cold, inside out"]]},
{id:"ringer-stripe-tee",name:"Retro Ringer Tee",cat:"Apparel",method:"Screen Print",base:11.20,price:27.99,rating:4.7,reviews:6930,sales:76400,prod:[3,5],img:"images/28292566.jpg",badge:"New",shape:"tee",colors:[COL("Cream / Coral","#f3e5cf"),COL("White / Ink","#ffffff"),COL("Mustard / Brown","#f5b301"),COL("Sage / Forest","#a8bfa5")],sizes:["S","M","L","XL","2XL"],desc:"Vintage ringer collar and cuffs with a modern tailored body. Screen-printed inks sit soft on the fabric, so big retro lettering feels like it was always there.",specs:[["Fabric","100% organic cotton, 200gsm"],["Fit","Slim-regular, ribbed collar and cuffs"],["Print area","28 × 36 cm front"],["Care","Machine wash warm, inside out"]]},
{id:"core-colour-tee",name:"Core Colour Tee",cat:"Apparel",method:"DTG Print",base:8.60,price:21.99,rating:4.8,reviews:24110,sales:305700,prod:[2,3],img:"images/1222271.jpg",badge:"",shape:"tee",colors:APPAREL_COLORS,sizes:["XS","S","M","L","XL","2XL","3XL","4XL"],desc:"The workhorse of every merch store: 24 colourways, sizes to 4XL, and a price that leaves healthy margin at any retail point. Tear-away label for your own branding.",specs:[["Fabric","100% cotton (heathers 90/10), 170gsm"],["Fit","Classic unisex"],["Print area","30 × 40 cm front or back"],["Care","Machine wash cold"]]},
{id:"premium-hoodie",name:"Premium Pullover Hoodie",cat:"Apparel",method:"Embroidery",base:21.50,price:49.99,rating:4.9,reviews:15840,sales:121300,prod:[3,5],img:"images/6311392.jpg",badge:"Bestseller",shape:"hoodie",colors:APPAREL_COLORS,sizes:["XS","S","M","L","XL","2XL","3XL"],desc:"A heavyweight 400gsm brushed-fleece hoodie with a double-lined hood and kangaroo pocket. Chest embroidery up to 15,000 stitches is included in the base cost.",specs:[["Fabric","80% cotton, 20% recycled polyester fleece, 400gsm"],["Fit","Regular, ribbed cuffs and hem"],["Embroidery area","Left chest 10 × 10 cm or centre 18 × 12 cm"],["Care","Machine wash cold, inside out"]]},
{id:"sunshine-hoodie",name:"Sunshine Street Hoodie",cat:"Apparel",method:"DTG Print",base:19.90,price:44.99,rating:4.7,reviews:8420,sales:68900,prod:[3,5],img:"images/1183266.jpg",badge:"",shape:"hoodie",colors:[COL("Mustard","#f5b301"),COL("Coral","#ff5a3c"),COL("Cream","#f3e5cf"),COL("Ink Black","#211a14"),COL("Teal","#0e7c6b")],sizes:["S","M","L","XL","2XL"],desc:"A street-weight hoodie in saturated colourways made for oversized back prints. The smooth face yarn keeps DTG artwork sharp across the full 32 × 42 cm print area.",specs:[["Fabric","70% cotton, 30% polyester, 330gsm"],["Fit","Oversized, dropped shoulder"],["Print area","32 × 42 cm front or back"],["Care","Machine wash cold, inside out"]]},
{id:"crewneck-sweatshirt",name:"Cloud Crewneck Sweatshirt",cat:"Apparel",method:"Embroidery",base:17.80,price:41.99,rating:4.8,reviews:9760,sales:81200,prod:[3,4],img:"images/6621604.jpg",badge:"",shape:"hoodie",colors:SOFT_COLORS,sizes:["XS","S","M","L","XL","2XL"],desc:"Garment-dyed for a lived-in softness from day one. Small left-chest embroidery or a tonal centre print both look right at home on this relaxed crewneck.",specs:[["Fabric","85% organic cotton, 15% recycled polyester, 350gsm"],["Fit","Relaxed, ribbed side gussets"],["Embroidery area","Left chest 10 × 10 cm"],["Care","Machine wash cold"]]},
{id:"relaxed-fit-tee",name:"Relaxed Fit Tee",cat:"Apparel",method:"DTG Print",base:9.40,price:23.99,rating:4.6,reviews:7540,sales:92600,prod:[2,4],img:"images/2983464.jpg",badge:"",shape:"tee",colors:APPAREL_COLORS,sizes:["XS","S","M","L","XL","2XL"],desc:"A boxy, breathable tee with a slightly cropped body that pairs with everything. Lightweight 160gsm jersey drapes instead of clinging — a summer favourite.",specs:[["Fabric","100% Airlume combed cotton, 160gsm"],["Fit","Boxy, slightly cropped"],["Print area","28 × 36 cm front or back"],["Care","Machine wash cold, inside out"]]},
{id:"denim-jacket",name:"Print-Back Denim Jacket",cat:"Apparel",method:"DTG Print",base:34.00,price:79.99,rating:4.8,reviews:3210,sales:24800,prod:[4,6],img:"images/1040945.jpg",badge:"Premium",shape:"hoodie",colors:[COL("Mid Wash","#4a6b8a"),COL("Light Wash","#9db8cc"),COL("Ink Black","#211a14")],sizes:["S","M","L","XL","2XL"],desc:"A 12oz denim trucker jacket with a flat back panel built for statement artwork. We pre-treat and print with flexible inks that move with the denim and survive the wash.",specs:[["Fabric","99% cotton denim, 1% elastane, 12oz"],["Fit","Regular trucker, metal buttons"],["Print area","Back panel 30 × 36 cm"],["Care","Machine wash cold, inside out"]]},
{id:"striped-shirt",name:"Heritage Striped Shirt",cat:"Apparel",method:"Embroidery",base:18.60,price:42.99,rating:4.5,reviews:2980,sales:19700,prod:[3,5],img:"images/3967060.jpg",badge:"",shape:"tee",colors:[COL("Burgundy Stripe","#7a3049"),COL("Navy Stripe","#2c3e5c"),COL("Forest Stripe","#1f5c46")],sizes:["S","M","L","XL","2XL"],desc:"A brushed-cotton striped shirt with mother-of-pearl-look buttons. Add a small embroidered motif on the chest pocket for a quiet, premium brand touch.",specs:[["Fabric","100% brushed cotton flannel"],["Fit","Regular, button-down collar"],["Embroidery area","Chest pocket 7 × 7 cm"],["Care","Machine wash warm"]]},
{id:"maker-apron",name:"Maker Studio Apron",cat:"Apparel",method:"Screen Print",base:13.20,price:31.99,rating:4.7,reviews:4120,sales:33100,prod:[2,4],img:"images/6461120.jpg",badge:"",shape:"tote",colors:[COL("Natural Canvas","#e8dcc4"),COL("Ink Black","#211a14"),COL("Forest","#1f5c46"),COL("Terracotta","#c96f4a")],sizes:["One Size"],desc:"Heavy canvas apron with cross-back straps, a divided tool pocket and a chest print area that turns any studio, café or workshop crew into a walking signboard.",specs:[["Fabric","12oz cotton canvas"],["Fit","One size, adjustable cross-back straps"],["Print area","Chest 24 × 18 cm"],["Care","Machine wash cold"]]},
{id:"artisan-mug",name:"Artisan Ceramic Mug 350ml",cat:"Drinkware",method:"Sublimation",base:6.90,price:17.99,rating:4.9,reviews:21340,sales:286500,prod:[2,3],img:"images/4830752.jpg",badge:"Bestseller",shape:"mug",colors:SOFT_COLORS,sizes:["350ml","450ml"],desc:"A satisfyingly weighty ceramic mug with a wraparound sublimation print that will not fade, peel or crack — dishwasher and microwave safe, tested to 3,000 cycles.",specs:[["Material","Glazed ceramic, 350ml (450ml +$2)"],["Print","Full wrap 24 × 9 cm, both sides"],["Finish","Gloss, C-handle"],["Care","Dishwasher and microwave safe"]]},
{id:"terracotta-mug",name:"Terracotta Stack Mug",cat:"Drinkware",method:"Sublimation",base:7.40,price:18.99,rating:4.7,reviews:6890,sales:57300,prod:[2,3],img:"images/6611421.jpg",badge:"",shape:"mug",colors:[COL("Terracotta","#c96f4a"),COL("Cream","#f3e5cf"),COL("Clay Pink","#e3b7a4")],sizes:["300ml","400ml"],desc:"Earthy matte outside, glossy inside, and a stackable profile that saves shelf space. Your artwork prints in a soft vintage palette that suits the clay body.",specs:[["Material","Stoneware, matte exterior"],["Print","Wrap 22 × 8 cm"],["Finish","Matte outside, gloss inside"],["Care","Dishwasher safe, hand wash recommended"]]},
{id:"studio-mug",name:"Studio Diner Mug",cat:"Drinkware",method:"Sublimation",base:6.20,price:15.99,rating:4.6,reviews:9120,sales:98400,prod:[2,3],img:"images/7375022.jpg",badge:"",shape:"mug",colors:SOFT_COLORS,sizes:["330ml"],desc:"The classic diner mug with a rolled rim and generous handle. A proven best-seller for cafés, teams and podcast merch — priced for volume.",specs:[["Material","Ceramic, 330ml"],["Print","Wrap 23 × 8.5 cm"],["Finish","High gloss"],["Care","Dishwasher and microwave safe"]]},
{id:"cafe-latte-mug",name:"Café Latte Mug 400ml",cat:"Drinkware",method:"Sublimation",base:7.10,price:18.49,rating:4.8,reviews:5430,sales:44900,prod:[2,3],img:"images/851555.jpg",badge:"New",shape:"mug",colors:[COL("White","#ffffff"),COL("Cream","#f3e5cf"),COL("Sage","#a8bfa5")],sizes:["400ml"],desc:"A wide-bowled latte mug that shows off latte art and your artwork in equal measure. The low, stable profile is a café counter staple.",specs:[["Material","Porcelain, 400ml"],["Print","Wrap 25 × 7 cm"],["Finish","Gloss"],["Care","Dishwasher and microwave safe"]]},
{id:"canvas-tote",name:"Everyday Canvas Tote",cat:"Bags",method:"Screen Print",base:7.80,price:19.99,rating:4.8,reviews:13760,sales:154200,prod:[2,4],img:"images/3735218.jpg",badge:"Bestseller",shape:"tote",colors:[COL("Natural","#e8dcc4"),COL("Ink Black","#211a14"),COL("Coral","#ff5a3c"),COL("Forest","#1f5c46")],sizes:["Standard","Large"],desc:"12oz canvas with reinforced handles and a gusseted base that swallows a laptop, a jumper and the weekly shop. Screen print on one or both sides.",specs:[["Fabric","12oz cotton canvas"],["Size","38 × 42 cm, 10 cm gusset (Large 45 × 45 cm)"],["Print area","28 × 32 cm per side"],["Care","Spot clean or cold wash"]]},
{id:"everyday-backpack",name:"Everyday Backpack",cat:"Bags",method:"Embroidery",base:24.50,price:54.99,rating:4.7,reviews:4980,sales:38600,prod:[3,5],img:"images/3731256.jpg",badge:"",shape:"generic",colors:[COL("Ink Black","#211a14"),COL("Charcoal","#33302c"),COL("Forest","#1f5c46"),COL("Sand","#d9c39a")],sizes:["18L","24L"],desc:"A water-repellent 18L commuter backpack with a padded 15-inch laptop sleeve. Your logo or motif is embroidered on the front pocket for a premium finish.",specs:[["Fabric","900D recycled polyester, water-repellent"],["Capacity","18L (24L +$6), padded 15\" laptop sleeve"],["Embroidery area","Front pocket 12 × 12 cm"],["Care","Wipe clean"]]},
{id:"heritage-satchel",name:"Heritage Satchel Bag",cat:"Bags",method:"UV Print",base:27.00,price:59.99,rating:4.6,reviews:2340,sales:15200,prod:[3,5],img:"images/1152077.jpg",badge:"Premium",shape:"generic",colors:[COL("Tan","#b07a45"),COL("Chestnut","#7a4a2b"),COL("Ink Black","#211a14")],sizes:["Standard"],desc:"A structured vegan-leather satchel with antique brass hardware. UV printing bonds artwork directly to the flap — full colour, scratch-resistant, no cracking.",specs:[["Material","Vegan leather, cotton lining"],["Size","36 × 28 × 10 cm, fits 13\" laptop"],["Print area","Flap 26 × 14 cm"],["Care","Wipe with damp cloth"]]},
{id:"forest-snapback",name:"Forest Snapback Cap",cat:"Headwear",method:"Embroidery",base:10.90,price:26.99,rating:4.8,reviews:8760,sales:91200,prod:[3,4],img:"images/1878821.jpg",badge:"",shape:"cap",colors:[COL("Ink Black","#211a14"),COL("Forest","#1f5c46"),COL("Sand","#d9c39a"),COL("Coral","#ff5a3c")],sizes:["One Size"],desc:"A structured six-panel snapback with a flat brim and raised 3D puff embroidery on the front panel. Adjustable snap closure fits most heads.",specs:[["Fabric","100% acrylic twill"],["Fit","Structured, flat brim, snap closure"],["Embroidery area","Front panel 12 × 6 cm, 3D puff available"],["Care","Spot clean"]]},
{id:"street-cap",name:"Street Dad Cap",cat:"Headwear",method:"Embroidery",base:9.60,price:23.99,rating:4.7,reviews:11230,sales:118700,prod:[3,4],img:"images/845457.jpg",badge:"Bestseller",shape:"cap",colors:APPAREL_COLORS,sizes:["One Size"],desc:"The unstructured dad cap everyone lives in: washed cotton twill, curved brim, brass slider. Small embroidered motifs look especially sharp on this one.",specs:[["Fabric","Washed cotton twill"],["Fit","Unstructured, curved brim, adjustable strap"],["Embroidery area","Front 11 × 5.5 cm"],["Care","Spot clean"]]},
{id:"spiral-notebook",name:"Studio Spiral Notebook",cat:"Paper & Posters",method:"UV Print",base:5.40,price:14.99,rating:4.7,reviews:7640,sales:88300,prod:[2,3],img:"images/733852.jpg",badge:"",shape:"notebook",colors:SOFT_COLORS,sizes:["A5","A4"],desc:"140 dotted pages of 100gsm paper that handles fountain pens without bleed, with your artwork printed edge-to-edge on a sturdy matte cover.",specs:[["Pages","140 pages, 100gsm dotted (lined available)"],["Size","A5 (A4 +$3)"],["Print","Full-bleed front and back cover"],["Binding","Twin-wire spiral, lay-flat"]]},
{id:"sketch-notebook",name:"Designer Sketchbook",cat:"Paper & Posters",method:"UV Print",base:6.80,price:16.99,rating:4.8,reviews:4920,sales:51700,prod:[2,3],img:"images/196644.jpg",badge:"",shape:"notebook",colors:[COL("Cream","#f3e5cf"),COL("Kraft","#c9a876"),COL("Ink Black","#211a14")],sizes:["A5","A4"],desc:"A lay-flat sketchbook with 120gsm cartridge paper that takes pencil, ink and light marker. Custom cover printing turns it into a portfolio piece.",specs:[["Pages","96 pages, 120gsm blank cartridge"],["Size","A5 (A4 +$3.50)"],["Print","Full-bleed cover"],["Binding","Sewn, lay-flat"]]},
{id:"abstract-poster",name:"Abstract Art Poster",cat:"Paper & Posters",method:"Fine-Art Print",base:8.90,price:22.99,rating:4.9,reviews:10280,sales:96700,prod:[2,3],img:"images/1266808.jpg",badge:"",shape:"poster",colors:[COL("Matte White","#ffffff"),COL("Warm Cream","#f6ecd9")],sizes:["A4","A3","A2","50×70cm"],desc:"Museum-grade giclée printing on 230gsm archival matte paper with pigment inks rated for 80+ years. Ships rolled in a kraft tube, frame not included.",specs:[["Paper","230gsm archival matte, FSC certified"],["Inks","12-colour pigment giclée"],["Sizes","A4 to 50 × 70 cm"],["Packaging","Rolled in protective kraft tube"]]},
{id:"milkyway-poster",name:"Night Sky Poster",cat:"Paper & Posters",method:"Fine-Art Print",base:8.90,price:22.99,rating:4.8,reviews:8940,sales:82300,prod:[2,3],img:"images/110854.jpg",badge:"",shape:"poster",colors:[COL("Matte White","#ffffff"),COL("Warm Cream","#f6ecd9")],sizes:["A4","A3","A2","50×70cm"],desc:"Deep-space blacks and star detail reproduced with a 12-colour pigment process on archival matte paper. The poster that started a thousand bedroom walls.",specs:[["Paper","230gsm archival matte, FSC certified"],["Inks","12-colour pigment giclée"],["Sizes","A4 to 50 × 70 cm"],["Packaging","Rolled in protective kraft tube"]]},
{id:"phone-case",name:"Tough Phone Case",cat:"Tech",method:"UV Print",base:9.20,price:24.99,rating:4.7,reviews:16540,sales:176800,prod:[2,3],img:"images/699122.jpg",badge:"Bestseller",shape:"phone",colors:[COL("Clear","#eef2f2"),COL("Ink Black","#211a14"),COL("Cream","#f3e5cf"),COL("Coral","#ff5a3c")],sizes:["iPhone 15","iPhone 15 Pro","iPhone 14","Galaxy S24","Galaxy S23","Pixel 8"],desc:"Dual-layer shock-absorbent case with edge-to-edge UV printing and raised bezels for screen and camera. Wireless-charging compatible.",specs:[["Material","Polycarbonate shell + TPU liner"],["Drop protection","Tested to 2.4 m"],["Print","Full back, edge to edge"],["Extras","Wireless charging compatible"]]},
{id:"embroidered-hoop",name:"Embroidered Hoop Art",cat:"Accessories",method:"Embroidery",base:14.60,price:34.99,rating:4.9,reviews:3860,sales:29400,prod:[4,6],img:"images/9480588.jpg",badge:"Handmade feel",shape:"generic",colors:[COL("Natural Linen","#efe3cb"),COL("Sage","#a8bfa5"),COL("Blush","#f2c4b5")],sizes:["15cm","20cm","25cm"],desc:"Your artwork digitised and stitched with up to 12 thread colours onto natural linen, finished in a beechwood hoop ready to hang. Pet portraits are our speciality.",specs:[["Fabric","Natural linen, beechwood hoop"],["Threads","Up to 12 colours, 40,000 stitches"],["Sizes","15 / 20 / 25 cm diameter"],["Ready to hang","Ribbon loop included"]]},
{id:"sticker-pack",name:"Artist Sticker Pack ×10",cat:"Accessories",method:"UV Print",base:3.60,price:9.99,rating:4.6,reviews:19870,sales:264100,prod:[2,3],img:"images/1646953.jpg",badge:"",shape:"generic",colors:[COL("Matte White","#ffffff"),COL("Holographic","#d9e6f2"),COL("Clear","#eef2f2")],sizes:["5cm","7.5cm","10cm"],desc:"Ten waterproof vinyl stickers with a scratch-proof matte laminate. Die-cut to your artwork's shape — laptops, bottles and notebooks beware.",specs:[["Material","Waterproof vinyl, matte laminate"],["Quantity","10 stickers per pack"],["Sizes","5 / 7.5 / 10 cm longest edge"],["Durability","Outdoor rated 3+ years"]]}
];
const byId=id=>PRODUCTS.find(p=>p.id===id);
const PROMOS={NEST15:{off:.15,label:"15% off applied"},FIRSTPRINT:{off:.20,label:"20% first-order discount applied"},CREATOR10:{off:.10,label:"10% creator discount applied"}};
const FONTS=[["Bold Display","'Archivo Black','Arial Black',sans-serif"],["Classic Serif","Georgia,'Times New Roman',serif"],["Handwritten","'Brush Script MT','Segoe Script',cursive"],["Typewriter","'Courier New',monospace"],["Rounded","'Comic Sans MS','Chalkboard SE',sans-serif"],["Clean Sans","Verdana,Geneva,sans-serif"],["Impact","Impact,'Arial Black',sans-serif"]];
const MOTIFS=["★","♥","☀","☾","⚡","✿","♪","⚓","∞","✦","❄","♞","☮","✈","♜","⚑"];
const TEXT_COLORS=["#1a140d","#ffffff","#ff5a3c","#f5b301","#0e7c6b","#33526e","#7a3049","#ff8a00"];
const REVIEW_POOL=[
["Maya R.","Ordered Tuesday, wearing it Friday. Print quality is honestly better than the big-name merch I have bought before."],
["Jordan T.","Colours came out exactly like my file. Third reorder for my shop and the consistency is why I stay."],
["Priya S.","Sizing runs true and the fabric feels premium, not thin. My customers keep leaving five-star reviews."],
["Alex M.","I sell this in my store and returns are near zero. Production updates at every step, which I appreciate."],
["Sofia L.","Washed it a dozen times already — no cracking, no fading. Already designing my next one."],
["Ben K.","Bought one to check quality before listing it in my shop. It passed easily; margins are healthy too."],
["Nadia H.","Packaging felt gift-ready and the print placement was spot on. Shipping was faster than quoted."],
["Chris D.","Great base product. My only wish is more colourways, because every colour I have tried sells."]];
const CREATOR_LISTINGS=[
{title:"Sunrise Club — Retro Sun Tee",creator:"Mara Makes",productId:"heavyweight-tee",retail:29.99,sales:4218,rating:4.9,img:"images/428338.jpg"},
{title:"Good Days Ahead Hoodie",creator:"Studio North",productId:"premium-hoodie",retail:54.99,sales:2874,rating:4.8,img:"images/6311392.jpg"},
{title:"But First, Coffee Mug",creator:"Kofi Prints",productId:"artisan-mug",retail:19.99,sales:6932,rating:4.9,img:"images/4830752.jpg"},
{title:"Carry Kindness Tote",creator:"June & Fern",productId:"canvas-tote",retail:22.99,sales:3519,rating:4.8,img:"images/3735218.jpg"},
{title:"Galaxy Season Poster",creator:"Orbit Ink",productId:"milkyway-poster",retail:26.99,sales:1986,rating:4.9,img:"images/110854.jpg"},
{title:"Tiny Star Dad Cap",creator:"Mara Makes",productId:"street-cap",retail:27.99,sales:2641,rating:4.7,img:"images/845457.jpg"}];
const FAQS=[
["How long does production take?","Most products are printed within 2–5 business days, shown on every product page. Embroidery and hoop art take a little longer because each piece is stitched to order. You will get an email the moment your order ships, with tracking."],
["Do I need to hold any inventory?","No. PrintNest is print-on-demand: nothing is made until a customer orders. You never buy stock upfront, never pack boxes, and never sit on unsold sizes."],
["How much can I earn as a creator?","You set the retail price and keep everything above the base cost. A tee with a $9.80 base cost sold at $24.99 earns you $15.19 per sale. Use the profit calculator on the Sell page to model your numbers."],
["What file should I upload for printing?","PNG with a transparent background at 300 DPI works best — 4500 × 5400 px for apparel. Our Designer Studio also lets you build artwork with text and motifs if you do not have a file ready."],
["What if a customer receives a faulty item?","Send us a photo within 30 days and we reprint and reship free of charge, or refund the order. Misprints, damage in transit and wrong items are always on us."],
["Which print method is right for my design?","DTG suits detailed full-colour artwork on cotton. Embroidery gives a premium stitched finish for logos. Sublimation is used for mugs and all-over colour. Screen print is best for bold, limited-colour graphics. Each product page lists its method."],
["Where do you ship, and what does it cost?","We ship to 180+ countries from studios in three regions, so most orders are produced close to the customer. Standard shipping is $4.99, express $12.99, and orders over $75 ship free."],
["When and how do creators get paid?","Earnings are paid monthly on the 15th via bank transfer or PayPal once your balance reaches $25. You can track every sale and your running balance in your dashboard."],
["Can I order a single item for myself?","Absolutely — there are no minimums. Many creators order one piece first to check print quality and sizing before listing it in their shop."],
["What sizes and colours are available?","Apparel runs XS–4XL depending on the product, with up to 24 colourways on core styles. Every product page shows its full size and colour range."]];

/* ---------- state ---------- */
const session=()=>store.get("session",null);
const users=()=>store.get("users",[]);
const currentUser=()=>{const s=session();return s?users().find(u=>u.email===s)||null:null};
const cart=()=>store.get("cart",[]);
const wishlist=()=>store.get("wishlist",[]);
const compare=()=>store.get("compare",[]);
async function hashPw(pw,salt){
  const data=new TextEncoder().encode(salt+"::"+pw);
  if(crypto&&crypto.subtle){const buf=await crypto.subtle.digest("SHA-256",data);
    return [...new Uint8Array(buf)].map(b=>b.toString(16).padStart(2,"0")).join("")}
  let h=0;const s=salt+pw;for(let i=0;i<s.length;i++){h=(h<<5)-h+s.charCodeAt(i);h|=0}return "x"+h;
}
function toast(msg){let w=$(".toast-wrap");if(!w){w=document.createElement("div");w.className="toast-wrap";document.body.appendChild(w)}
  const t=document.createElement("div");t.className="toast";t.textContent=msg;w.appendChild(t);
  setTimeout(()=>{t.style.opacity="0";setTimeout(()=>t.remove(),300)},3200)}
function addToCart(item){
  const c=cart();const key=item.key||uid("ci");
  const found=c.find(i=>i.key===key);
  if(found)found.qty+=item.qty||1;else c.push(Object.assign({key,qty:1},item));
  store.set("cart",c);updateCounts();
  toast("Added to cart — "+item.name);
}
function toggleWish(id){
  let w=wishlist();const on=w.includes(id);
  w=on?w.filter(x=>x!==id):[...w,id];store.set("wishlist",w);updateCounts();
  toast(on?"Removed from wishlist":"Saved to wishlist");
  return !on;
}
function updateCounts(){
  const n=cart().reduce((a,i)=>a+i.qty,0),w=wishlist().length;
  $$("[data-cart-count]").forEach(e=>{e.textContent=n;e.style.display=n?"grid":"none"});
  $$("[data-wish-count]").forEach(e=>{e.textContent=w;e.style.display=w?"grid":"none"});
}
function applyTheme(){document.documentElement.dataset.theme=store.get("theme","light")}

/* ---------- chrome ---------- */
function header(page){
  const u=currentUser();
  const link=(href,label)=>`<a href="${href}" class="${page===href.replace(".html","")?"on":""}">${label}</a>`;
  return `<div class="promo">Print sale: <b>15% off</b> everything with code <b>NEST15</b> · Free shipping over $75 · No minimums, ever</div>
  <header class="site"><div class="wrap nav">
    <a class="logo" href="index.html"><span class="mark">✦</span>Print<em>Nest</em></a>
    <nav id="mainnav">${link("catalog.html","Catalog")}${link("designer.html","Designer Studio")}${link("sell.html","Sell & Earn")}${link("about.html","About")}${link("faq.html","FAQ")}</nav>
    <div class="spacer"></div>
    <a class="iconbtn" href="catalog.html" title="Search products" aria-label="Search products">⌕</a>
    <a class="iconbtn" href="dashboard.html#wishlist" title="Wishlist" aria-label="Wishlist">♥<span class="count" data-wish-count style="display:none">0</span></a>
    <a class="iconbtn" href="cart.html" title="Cart" aria-label="Cart">🛒<span class="count" data-cart-count style="display:none">0</span></a>
    <button class="iconbtn" id="themeBtn" title="Toggle dark / light theme" aria-label="Toggle theme">${store.get("theme","light")==="dark"?"☀":"☾"}</button>
    ${u?`<a class="btn small" href="dashboard.html">${esc(u.name.split(" ")[0])}'s Studio</a>`
       :`<a class="btn small ghost" href="login.html">Log in</a><a class="btn small" href="signup.html">Start selling</a>`}
    <button class="iconbtn burger" id="burger" aria-label="Menu">☰</button>
  </div></header>`;
}
function footer(){
  return `<footer class="site"><div class="wrap">
    <div class="cols">
      <div><a class="logo" href="index.html" style="color:#fff"><span class="mark">✦</span>Print<em>Nest</em></a>
        <p style="margin:14px 0;color:#e8d5b8">Custom merch printed to order from three production studios. Design it, we print it, your customer receives it — no inventory, no minimums.</p>
        <p class="small">★ 4.8 average from 212,000+ verified reviews</p></div>
      <div><h4>Shop</h4><a href="catalog.html">All products</a><a href="catalog.html?cat=Apparel">Apparel</a><a href="catalog.html?cat=Drinkware">Drinkware</a><a href="catalog.html?cat=Bags">Bags</a><a href="designer.html">Designer Studio</a></div>
      <div><h4>Creators</h4><a href="sell.html">Sell your designs</a><a href="sell.html#calculator">Profit calculator</a><a href="dashboard.html">Creator dashboard</a><a href="faq.html">Payouts & FAQ</a></div>
      <div><h4>Stay in the loop</h4><p class="small" style="color:#e8d5b8;margin-bottom:12px">New products, print tips and creator spotlights, twice a month.</p>
        <form class="news" id="newsForm"><input type="email" id="newsEmail" aria-label="Email address"><button class="btn small gold" type="submit">Join</button></form>
        <p class="small" style="margin-top:14px;color:#c9b18c">support@printnest.example<br>Mon–Sat, 8am–10pm</p></div>
    </div>
    <div class="base"><span>© ${new Date().getFullYear()} PrintNest Studio Co. All designs belong to their creators.</span>
    <span>Visa · Mastercard · Amex · PayPal · Apple Pay</span></div>
  </div></footer>`;
}
function mount(page,html){
  applyTheme();
  $("#app").innerHTML=header(page)+"<main>"+html+"</main>"+footer();
  updateCounts();
  $("#themeBtn").onclick=()=>{const t=store.get("theme","light")==="dark"?"light":"dark";store.set("theme",t);applyTheme();$("#themeBtn").textContent=t==="dark"?"☀":"☾";toast(t==="dark"?"Dark theme on":"Light theme on")};
  $("#burger").onclick=()=>$("#mainnav").classList.toggle("open");
  $("#newsForm").onsubmit=e=>{e.preventDefault();const v=$("#newsEmail").value.trim();
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)){toast("Please enter a valid email address");return}
    const list=store.get("newsletter",[]);if(!list.includes(v))list.push(v);store.set("newsletter",list);
    $("#newsEmail").value="";toast("You're on the list — welcome to the nest!")};
}
function productCard(p,opts={}){
  const wished=wishlist().includes(p.id),inCompare=compare().includes(p.id);
  const margin=p.price-p.base;
  return `<article class="card pcard">
    <div class="ph"><a href="product.html?id=${p.id}"><img src="${p.img}" alt="${esc(p.name)}" loading="lazy"></a>
      ${p.badge?`<span class="badge">${esc(p.badge)}</span>`:""}
      <button class="heart ${wished?"on":""}" data-wish="${p.id}" aria-label="Save to wishlist">♥</button></div>
    <div class="body">
      <div class="meta"><span class="method">${esc(p.method)}</span><span class="small muted">${esc(p.cat)}</span></div>
      <h3><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3>
      <div><span class="stars">${stars(p.rating)}</span> <b>${p.rating}</b> <span class="muted small">(${p.reviews.toLocaleString()} reviews)</span></div>
      <div class="meta"><span class="price">${money(p.price)}</span><span class="small muted">base ${money(p.base)} · margin <b style="color:var(--teal)">${money(margin)}</b></span></div>
      <div class="small muted">Printed in ${p.prod[0]}–${p.prod[1]} business days · ${p.sales.toLocaleString()} sold</div>
      ${opts.compare?`<label class="compare-lbl"><input type="checkbox" data-compare="${p.id}" ${inCompare?"checked":""}> Compare</label>`:""}
      <div class="foot"><a class="btn small ghost" href="designer.html?product=${p.id}">Customize</a>
      <button class="btn small" data-quickadd="${p.id}">Add to cart</button></div>
    </div></article>`;
}
function bindCards(root=document){
  $$("[data-wish]",root).forEach(b=>b.onclick=()=>{const on=toggleWish(b.dataset.wish);b.classList.toggle("on",on)});
  $$("[data-quickadd]",root).forEach(b=>b.onclick=()=>{const p=byId(b.dataset.quickadd);
    addToCart({key:"std_"+p.id+"_"+p.colors[0].n+"_"+p.sizes[Math.min(2,p.sizes.length-1)],productId:p.id,name:p.name,img:p.img,
      color:p.colors[0].n,size:p.sizes[Math.min(2,p.sizes.length-1)],price:p.price,prod:p.prod})});
}

/* ---------- home ---------- */
function pageIndex(){
  const best=[...PRODUCTS].sort((a,b)=>b.sales-a.sales).slice(0,4);
  const catTiles=[["Apparel","images/6311575.jpg"],["Drinkware","images/4830752.jpg"],["Bags","images/3735218.jpg"],["Headwear","images/1878821.jpg"],["Paper & Posters","images/1266808.jpg"],["Tech","images/699122.jpg"]];
  mount("index",`
  <div class="hero"><div class="wrap hero-grid">
    <div><span class="eyebrow">Print-on-demand merch studio</span>
      <h1>Your design.<br>Our presses.<br><span class="hl">Zero inventory.</span></h1>
      <p class="lead" style="margin-top:18px">Create custom tees, hoodies, mugs, totes and posters in minutes. We print every order on demand and ship it straight to your customer — you keep the margin on every sale.</p>
      <div class="cta"><a class="btn" href="designer.html">Open Designer Studio →</a><a class="btn ghost" href="catalog.html">Browse 27 products</a></div>
      <div class="stats">
        <div><b>1.4M+</b><span>items printed</span></div>
        <div><b>38,000</b><span>active creators</span></div>
        <div><b>2–5 days</b><span>typical production</span></div>
        <div><b>180+</b><span>countries shipped</span></div>
      </div></div>
    <div class="hero-photo"><img src="images/996329.jpg" alt="Colourful garments hanging on wooden hangers in the PrintNest studio">
      <div class="sticker s1">★ 4.8 from 212k reviews</div>
      <div class="sticker s2">Creators earned $4.2M last year</div></div>
  </div></div>

  <section><div class="wrap">
    <span class="eyebrow">Start with a blank</span><h2>Shop by category</h2>
    <p class="lead">Every product is print-ready with published base costs, so you always know your margin before you list.</p>
    <div class="grid c3" style="margin-top:26px">
      ${catTiles.map(([c,img])=>`<a class="card cat-tile" href="catalog.html?cat=${encodeURIComponent(c)}"><img src="${img}" alt="${c} products"><span class="lbl">${c} · ${PRODUCTS.filter(p=>p.cat===c).length} products →</span></a>`).join("")}
    </div></div></section>

  <section style="background:var(--bg2);border-top:2px solid var(--line);border-bottom:2px solid var(--line)"><div class="wrap">
    <span class="eyebrow">How it works</span><h2>From idea to doorstep in three steps</h2>
    <div class="steps" style="margin-top:26px">
      <div class="card step"><div class="num">1</div><h3>Design it</h3><p class="muted">Use the Designer Studio to add text, fonts and motifs, or bring your own artwork. Preview it live on the product before you commit.</p><p style="margin-top:12px"><a href="designer.html"><b>Try the studio →</b></a></p></div>
      <div class="card step"><div class="num">2</div><h3>We print it</h3><p class="muted">DTG, embroidery, sublimation, screen and UV printing across three regional studios. Every item is quality-checked by hand before packing.</p><p style="margin-top:12px"><a href="about.html"><b>Inside our studios →</b></a></p></div>
      <div class="card step"><div class="num">3</div><h3>You earn</h3><p class="muted">Set your retail price, publish your listing, and keep everything above the base cost. Payouts land monthly, tracked live in your dashboard.</p><p style="margin-top:12px"><a href="sell.html#calculator"><b>Calculate your profit →</b></a></p></div>
    </div></div></section>

  <section><div class="wrap">
    <div style="display:flex;justify-content:space-between;align-items:end;gap:16px;flex-wrap:wrap">
      <div><span class="eyebrow">Creator favourites</span><h2>Bestselling blanks</h2></div>
      <a class="btn ghost small" href="catalog.html">See all 27 products →</a></div>
    <div class="grid c4" style="margin-top:24px">${best.map(p=>productCard(p)).join("")}</div>
  </div></section>

  <section style="padding-top:6px"><div class="wrap"><div class="card" style="overflow:hidden">
    <div class="grid c2" style="gap:0">
      <img src="images/3184291.jpg" alt="PrintNest creators planning a collection together" style="height:100%;min-height:320px;object-fit:cover;width:100%">
      <div style="padding:38px"><span class="badge coral">Creator spotlight</span>
        <h2 style="margin-top:14px">"I listed my first tee on a Sunday. By Friday it had paid my rent."</h2>
        <p class="muted">Mara Jensen started with one retro-sun design on our Heavyweight Tee. Eighteen months later her PrintNest listings bring in a steady $3,100 a month — with no stock in her flat and no boxes to pack.</p>
        <div class="stats" style="margin:20px 0"><div><b>$15.19</b><span>margin per tee</span></div><div><b>204</b><span>sales a month</span></div><div><b>$0</b><span>upfront cost</span></div></div>
        <a class="btn teal" href="sell.html">Start your store — it's free</a></div>
    </div></div></div></section>

  <section style="background:var(--bg2);border-top:2px solid var(--line)"><div class="wrap">
    <span class="eyebrow">Print methods</span><h2>The right print for every design</h2>
    <div class="grid c3" style="margin-top:24px">
      ${[["DTG Print","Water-based inks sprayed directly into cotton fibres. Photographic detail, unlimited colours, soft hand-feel. Best for detailed artwork on tees and hoodies."],
         ["Embroidery","Up to 40,000 stitches in 12 thread colours for a raised, premium finish. Best for logos, caps, hoodies and hoop art."],
         ["Sublimation","Dye bonded into the coating itself — the print becomes part of the mug. It cannot peel or crack, ever."],
         ["Screen Print","Bold inks pushed through mesh for saturated, vintage-feeling graphics. Best for limited-colour designs on totes and aprons."],
         ["UV Print","Full-colour ink cured instantly with UV light, bonding to phone cases, notebooks and satchel flaps. Scratch-resistant."],
         ["Fine-Art Print","12-colour pigment giclée on archival matte paper, rated for 80+ years. Gallery quality for posters and prints."]]
        .map(([t,d])=>`<div class="card" style="padding:24px"><span class="method">${t}</span><p class="muted" style="margin-top:12px">${d}</p>
        <p style="margin-top:10px"><a href="catalog.html?method=${encodeURIComponent(t)}"><b>See ${t} products →</b></a></p></div>`).join("")}
    </div>
    <hr class="dash">
    <h2 style="text-align:center">Loved by creators and customers</h2>
    <div class="grid c3" style="margin-top:24px">
      ${REVIEW_POOL.slice(0,3).map(([n,t],i)=>`<div class="card review"><span class="stars">★★★★★</span><p style="margin-top:10px">"${t}"</p>
        <div class="who"><span class="avatar">${n[0]}</span><div><b>${n}</b><div class="small muted">Verified creator · ${["Austin, US","Leeds, UK","Toronto, CA"][i]}</div></div></div></div>`).join("")}
    </div>
    <div style="text-align:center;margin-top:34px"><a class="btn gold" href="designer.html">Make something today — 15% off with NEST15</a></div>
  </div></section>`);
  bindCards();
}

/* ---------- catalog ---------- */
function pageCatalog(){
  const q=new URLSearchParams(location.search);
  let state={q:"",cat:q.get("cat")||"All",method:q.get("method")||"All",price:"all",rating:0,sort:"featured"};
  mount("catalog",`<section><div class="wrap">
    <span class="eyebrow">Product catalog</span><h1 style="font-size:clamp(1.9rem,4vw,2.8rem)">27 blanks, ready for your artwork</h1>
    <p class="lead">Transparent base costs on every product. Your margin is the retail price minus the base — no hidden print or handling fees.</p>
    <div class="toolbar">
      <div class="field grow" style="margin:0"><label for="q">Search products</label><input id="q" type="search" autocomplete="off"></div>
      <div class="field" style="margin:0"><label for="methodSel">Print method</label>
        <select id="methodSel"><option>All</option>${METHODS.map(m=>`<option ${state.method===m?"selected":""}>${m}</option>`).join("")}</select></div>
      <div class="field" style="margin:0"><label for="priceSel">Retail price</label>
        <select id="priceSel"><option value="all">Any price</option><option value="0-20">Under $20</option><option value="20-35">$20 – $35</option><option value="35-55">$35 – $55</option><option value="55-999">Over $55</option></select></div>
      <div class="field" style="margin:0"><label for="ratingSel">Minimum rating</label>
        <select id="ratingSel"><option value="0">Any rating</option><option value="4.7">4.7 & up</option><option value="4.8">4.8 & up</option><option value="4.9">4.9 only</option></select></div>
      <div class="field" style="margin:0"><label for="sortSel">Sort by</label>
        <select id="sortSel"><option value="featured">Featured</option><option value="sales">Best selling</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="rating">Highest rated</option><option value="margin">Highest margin</option><option value="fastest">Fastest production</option></select></div>
    </div>
    <div class="toolbar" id="catChips" style="margin-top:0">
      ${["All",...CATS].map(c=>`<button class="chip ${state.cat===c?"on":""}" data-cat="${c}">${c}</button>`).join("")}
    </div>
    <p class="muted" id="resultCount" style="margin-bottom:18px"></p>
    <div class="grid c4" id="results"></div>
    <div id="compareTray"></div>
  </div></section>`);
  function render(){
    let list=PRODUCTS.filter(p=>{
      if(state.cat!=="All"&&p.cat!==state.cat)return false;
      if(state.method!=="All"&&p.method!==state.method)return false;
      if(state.price!=="all"){const[a,b]=state.price.split("-").map(Number);if(p.price<a||p.price>b)return false}
      if(p.rating<state.rating)return false;
      if(state.q){const s=(p.name+" "+p.cat+" "+p.method+" "+p.desc).toLowerCase();if(!s.includes(state.q.toLowerCase()))return false}
      return true});
    const sorters={sales:(a,b)=>b.sales-a.sales,"price-asc":(a,b)=>a.price-b.price,"price-desc":(a,b)=>b.price-a.price,
      rating:(a,b)=>b.rating-a.rating,margin:(a,b)=>(b.price-b.base)-(a.price-a.base),fastest:(a,b)=>a.prod[0]-b.prod[0]||a.prod[1]-b.prod[1],
      featured:(a,b)=>b.sales*b.rating-a.sales*a.rating};
    list.sort(sorters[state.sort]);
    $("#resultCount").textContent=list.length+" product"+(list.length===1?"":"s")+" found"+(state.cat!=="All"?" in "+state.cat:"");
    $("#results").innerHTML=list.length?list.map(p=>productCard(p,{compare:true})).join("")
      :`<div class="card empty" style="grid-column:1/-1"><div class="big">⌕</div><h3>No products match those filters</h3>
        <p class="muted" style="margin:8px 0 16px">Try a different category or clear the search.</p>
        <button class="btn small" id="clearFilters">Clear all filters</button></div>`;
    bindCards($("#results"));
    $$("[data-compare]",$("#results")).forEach(cb=>cb.onchange=()=>{
      let c=compare();
      if(cb.checked){if(c.length>=3){cb.checked=false;toast("You can compare up to 3 products");return}c.push(cb.dataset.compare)}
      else c=c.filter(x=>x!==cb.dataset.compare);
      store.set("compare",c);renderTray()});
    const cf=$("#clearFilters");if(cf)cf.onclick=()=>{state={q:"",cat:"All",method:"All",price:"all",rating:0,sort:"featured"};
      $("#q").value="";$("#methodSel").value="All";$("#priceSel").value="all";$("#ratingSel").value="0";$("#sortSel").value="featured";
      $$("#catChips .chip").forEach(ch=>ch.classList.toggle("on",ch.dataset.cat==="All"));render()};
    renderTray();
  }
  function renderTray(){
    const c=compare(),tray=$("#compareTray");
    if(!c.length){tray.innerHTML="";return}
    tray.innerHTML=`<div class="compare-tray"><span>Comparing ${c.length} of 3</span>
      <button class="btn small" id="openCompare" ${c.length<2?"disabled":""}>Compare now</button>
      <button class="chip" id="clearCompare">Clear</button></div>`;
    $("#clearCompare").onclick=()=>{store.set("compare",[]);render()};
    const oc=$("#openCompare");if(oc)oc.onclick=()=>{
      const items=c.map(byId);
      const row=(label,fn)=>`<tr><th>${label}</th>${items.map(p=>`<td>${fn(p)}</td>`).join("")}</tr>`;
      const bg=document.createElement("div");bg.className="modal-bg";
      bg.innerHTML=`<div class="modal"><div style="display:flex;justify-content:space-between;align-items:center">
        <h2 style="margin:0">Compare products</h2><button class="iconbtn" id="closeModal">✕</button></div>
        <div style="overflow-x:auto;margin-top:18px"><table class="plain">
        <tr><th></th>${items.map(p=>`<td><img src="${p.img}" alt="${esc(p.name)}" style="width:130px;height:100px;object-fit:cover;border:2px solid var(--line);border-radius:12px"><b>${esc(p.name)}</b></td>`).join("")}</tr>
        ${row("Retail price",p=>money(p.price))}${row("Base cost",p=>money(p.base))}
        ${row("Your margin",p=>"<b style='color:var(--teal)'>"+money(p.price-p.base)+"</b>")}
        ${row("Print method",p=>esc(p.method))}${row("Production",p=>p.prod[0]+"–"+p.prod[1]+" business days")}
        ${row("Rating",p=>p.rating+" ("+p.reviews.toLocaleString()+" reviews)")}
        ${row("Sizes",p=>p.sizes.join(", "))}${row("Colours",p=>p.colors.map(x=>x.n).join(", "))}
        <tr><th></th>${items.map(p=>`<td><a class="btn small" href="designer.html?product=${p.id}">Customize</a></td>`).join("")}</tr>
        </table></div></div>`;
      document.body.appendChild(bg);
      $("#closeModal",bg).onclick=()=>bg.remove();
      bg.onclick=e=>{if(e.target===bg)bg.remove()};
    };
  }
  $("#q").oninput=e=>{state.q=e.target.value;render()};
  $("#methodSel").onchange=e=>{state.method=e.target.value;render()};
  $("#priceSel").onchange=e=>{state.price=e.target.value;render()};
  $("#ratingSel").onchange=e=>{state.rating=Number(e.target.value);render()};
  $("#sortSel").onchange=e=>{state.sort=e.target.value;render()};
  $$("#catChips .chip").forEach(ch=>ch.onclick=()=>{state.cat=ch.dataset.cat;
    $$("#catChips .chip").forEach(x=>x.classList.toggle("on",x===ch));render()});
  render();
}

/* ---------- product detail ---------- */
function pageProduct(){
  const id=new URLSearchParams(location.search).get("id");
  const p=byId(id)||PRODUCTS[0];
  let color=p.colors[0],size=p.sizes[Math.min(2,p.sizes.length-1)],qty=1;
  const idx=PRODUCTS.indexOf(p);
  const reviews=[0,1,2].map(i=>REVIEW_POOL[(idx+i*3)%REVIEW_POOL.length]);
  const mine=store.get("reviews_"+p.id,[]);
  const related=PRODUCTS.filter(x=>x.cat===p.cat&&x.id!==p.id).slice(0,4);
  mount("catalog",`<section><div class="wrap">
    <p class="small muted"><a href="index.html">Home</a> / <a href="catalog.html">Catalog</a> / <a href="catalog.html?cat=${encodeURIComponent(p.cat)}">${esc(p.cat)}</a> / <b>${esc(p.name)}</b></p>
    <div class="grid c2" style="margin-top:20px;align-items:start">
      <div><img id="mainImg" src="${p.img}" alt="${esc(p.name)}" style="width:100%;height:520px;object-fit:cover;border:2px solid var(--line);border-radius:20px;box-shadow:var(--shadow)">
        <div style="display:flex;gap:12px;margin-top:14px">
          ${[p.img,...related.slice(0,3).map(r=>r.img)].map((src,i)=>`<button class="thumb" data-src="${src}" style="border:2px solid var(--line);border-radius:12px;overflow:hidden;padding:0;background:none;${i===0?"outline:3px solid var(--coral)":""}"><img src="${src}" alt="Product view ${i+1}" style="width:86px;height:72px;object-fit:cover"></button>`).join("")}
        </div></div>
      <div>
        ${p.badge?`<span class="badge">${esc(p.badge)}</span>`:""} <span class="method">${esc(p.method)}</span>
        <h1 style="font-size:clamp(1.8rem,3.6vw,2.6rem);margin:12px 0 8px">${esc(p.name)}</h1>
        <div><span class="stars">${stars(p.rating)}</span> <b>${p.rating}</b> <span class="muted">· ${p.reviews.toLocaleString()} reviews · ${p.sales.toLocaleString()} sold</span></div>
        <p class="lead" style="margin:16px 0">${esc(p.desc)}</p>
        <div class="card" style="padding:18px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:12px;text-align:center">
          <div><div class="small muted">Retail price</div><div class="price">${money(p.price)}</div></div>
          <div><div class="small muted">Base cost</div><div class="price">${money(p.base)}</div></div>
          <div><div class="small muted">Creator margin</div><div class="price" style="color:var(--teal)">${money(p.price-p.base)}</div></div>
        </div>
        <div class="field" style="margin-top:20px"><label>Colour — <span id="colorName">${esc(color.n)}</span></label>
          <div class="swatches">${p.colors.map((c,i)=>`<button class="swatch ${i===0?"on":""}" data-color="${i}" title="${esc(c.n)}" aria-label="${esc(c.n)}" style="background:${c.c}"></button>`).join("")}</div></div>
        <div class="field"><label>Size</label>
          <div class="sizes">${p.sizes.map(s=>`<button class="sizebtn ${s===size?"on":""}" data-size="${esc(s)}">${esc(s)}</button>`).join("")}</div></div>
        <div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin:20px 0">
          <span class="qty"><button id="qMinus" aria-label="Decrease quantity">−</button><b id="qVal">1</b><button id="qPlus" aria-label="Increase quantity">+</button></span>
          <button class="btn" id="addBtn">Add to cart — <span id="addPrice">${money(p.price)}</span></button>
          <button class="btn ghost" id="wishBtn">${wishlist().includes(p.id)?"♥ Saved":"♡ Wishlist"}</button>
        </div>
        <a class="btn teal" href="designer.html?product=${p.id}" style="width:100%;justify-content:center">Customize this product in Designer Studio →</a>
        <div class="card" style="padding:16px 18px;margin-top:18px">
          <p>🖨 <b>Printed in ${p.prod[0]}–${p.prod[1]} business days</b> after you order</p>
          <p style="margin-top:6px">🚚 Standard shipping $4.99 · free over $75 · express available</p>
          <p style="margin-top:6px">↩ Faulty or misprinted? Free reprint or refund within 30 days</p>
        </div>
      </div>
    </div>

    <div class="grid c2" style="margin-top:48px;align-items:start">
      <div><h2>Specifications</h2><table class="spec">
        ${p.specs.map(([k,v])=>`<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}
        <tr><th>Print method</th><td>${esc(p.method)}</td></tr>
        <tr><th>Production time</th><td>${p.prod[0]}–${p.prod[1]} business days</td></tr>
        <tr><th>Minimum order</th><td>None — order one or one thousand</td></tr></table></div>
      <div><h2>Reviews</h2><div id="reviewList">
        ${[...mine,...reviews.map(([n,t])=>({name:n,text:t,rating:5}))].map(r=>`
          <div class="card review" style="margin-bottom:14px"><span class="stars">${stars(r.rating)}</span>
          <p style="margin-top:8px">"${esc(r.text)}"</p>
          <div class="who"><span class="avatar">${esc(r.name[0]||"P")}</span><div><b>${esc(r.name)}</b><div class="small muted">Verified purchase</div></div></div></div>`).join("")}
        </div>
        <form class="card" id="reviewForm" style="padding:20px">
          <h3 style="margin-bottom:12px">Write a review</h3>
          <div class="field"><label for="rvName">Your name</label><input id="rvName" autocomplete="name"><p class="err">Please add your name.</p></div>
          <div class="field"><label for="rvRating">Rating</label><select id="rvRating"><option value="5">★★★★★ — Excellent</option><option value="4">★★★★ — Great</option><option value="3">★★★ — Good</option><option value="2">★★ — Fair</option><option value="1">★ — Poor</option></select></div>
          <div class="field"><label for="rvText">Your review</label><textarea id="rvText" rows="3"></textarea><p class="err">Please write at least a sentence (10+ characters).</p></div>
          <button class="btn small" type="submit">Publish review</button>
        </form></div>
    </div>

    ${related.length?`<h2 style="margin-top:48px">You may also like</h2>
    <div class="grid c4" style="margin-top:20px">${related.map(r=>productCard(r)).join("")}</div>`:""}
  </div></section>`);
  bindCards();
  $$(".thumb").forEach(t=>t.onclick=()=>{$("#mainImg").src=t.dataset.src;
    $$(".thumb").forEach(x=>x.style.outline="");t.style.outline="3px solid var(--coral)"});
  $$("[data-color]").forEach(b=>b.onclick=()=>{color=p.colors[Number(b.dataset.color)];$("#colorName").textContent=color.n;
    $$("[data-color]").forEach(x=>x.classList.toggle("on",x===b))});
  $$("[data-size]").forEach(b=>b.onclick=()=>{size=b.dataset.size;
    $$("[data-size]").forEach(x=>x.classList.toggle("on",x===b))});
  const setQty=n=>{qty=Math.max(1,Math.min(99,n));$("#qVal").textContent=qty;$("#addPrice").textContent=money(p.price*qty)};
  $("#qMinus").onclick=()=>setQty(qty-1);$("#qPlus").onclick=()=>setQty(qty+1);
  $("#addBtn").onclick=()=>addToCart({key:"std_"+p.id+"_"+color.n+"_"+size,productId:p.id,name:p.name,img:p.img,color:color.n,size,price:p.price,qty,prod:p.prod});
  $("#wishBtn").onclick=e=>{const on=toggleWish(p.id);e.target.textContent=on?"♥ Saved":"♡ Wishlist"};
  $("#reviewForm").onsubmit=e=>{e.preventDefault();
    const name=$("#rvName").value.trim(),text=$("#rvText").value.trim(),rating=Number($("#rvRating").value);
    let ok=true;
    $("#rvName").closest(".field").classList.toggle("bad",!(ok=name.length>0&&ok));
    $("#rvText").closest(".field").classList.toggle("bad",!(ok=text.length>=10&&ok));
    if(!ok)return;
    const list=store.get("reviews_"+p.id,[]);list.unshift({name,text,rating});store.set("reviews_"+p.id,list);
    toast("Thanks — your review is live");pageProduct()};
}

/* ---------- designer studio ---------- */
function designPrice(d){
  const p=byId(d.productId);if(!p)return{unit:0,total:0,lines:[]};
  const lines=[["Base product ("+p.name+")",p.base]];
  let unit=p.base;
  const printFee=p.method==="Embroidery"?4.50:p.method==="Fine-Art Print"?3.00:3.80;
  lines.push([p.method+" print",printFee]);unit+=printFee;
  if(d.backPrint){lines.push(["Back print",3.20]);unit+=3.20}
  if(["2XL","3XL","4XL","A2","50×70cm","Large","24L","450ml"].includes(d.size)){lines.push(["Larger size ("+d.size+")",2.00]);unit+=2.00}
  const retail=Math.round((unit*1.9)*100)/100-0.01;
  const bulk=d.qty>=25?.25:d.qty>=10?.15:d.qty>=5?.08:0;
  const total=retail*d.qty*(1-bulk);
  return{unit,retail,bulk,total,lines,margin:retail-unit};
}
function pageDesigner(){
  const q=new URLSearchParams(location.search);
  let d={id:null,name:"",productId:q.get("product")&&byId(q.get("product"))?q.get("product"):"heavyweight-tee",
    color:null,size:null,text:"YOUR TEXT HERE",font:0,textColor:"#1a140d",textSize:34,posX:0,posY:0,
    motif:"★",motifColor:"#ff5a3c",motifSize:64,backPrint:false,qty:1};
  const savedId=q.get("design");
  if(savedId){const s=store.get("designs",[]).find(x=>x.id===savedId);if(s)d=Object.assign(d,JSON.parse(JSON.stringify(s)))}
  let p=byId(d.productId);
  if(!d.color||!p.colors.some(c=>c.n===d.color))d.color=p.colors[0].n;
  if(!d.size||!p.sizes.includes(d.size))d.size=p.sizes[Math.min(2,p.sizes.length-1)];
  const colorHex=()=> (p.colors.find(c=>c.n===d.color)||p.colors[0]).c;
  mount("designer",`<section><div class="wrap">
    <span class="eyebrow">Designer Studio</span>
    <h1 style="font-size:clamp(1.9rem,4vw,2.8rem)">Design it. See it. Sell it.</h1>
    <p class="lead">Pick a product, add your words and a motif, and watch the mockup update live. Save the design, add it to your cart, or publish it for sale.</p>
    <div class="designer-grid" style="margin-top:28px">
      <div class="stage">
        <span class="badge coral" id="stageBadge"></span>
        <div class="mock" id="mock">
          <div class="shape" id="mockShape"></div>
          <div class="print-area" id="printArea">
            <div class="motif" id="mockMotif"></div>
            <div class="ptext" id="mockText"></div>
          </div>
        </div>
        <img class="mock-photo" id="mockPhoto" alt="Base product photo">
        <p class="small muted" id="mockCaption" style="margin-top:10px"></p>
        <div style="display:flex;gap:10px;justify-content:center;margin-top:16px;flex-wrap:wrap">
          <button class="chip" id="flipBtn">View back print: off</button>
          <button class="chip" id="randomBtn">🎲 Surprise me</button>
          <button class="chip" id="resetBtn">Reset design</button>
        </div>
      </div>
      <div>
        <div class="card panel">
          <h3>1 · Product</h3>
          <div class="field"><label for="prodSel">Base product</label>
            <select id="prodSel">${PRODUCTS.map(x=>`<option value="${x.id}" ${x.id===d.productId?"selected":""}>${esc(x.name)} — base ${money(x.base)} · ${esc(x.method)}</option>`).join("")}</select></div>
          <div class="field"><label>Colour — <span id="dColorName"></span></label><div class="swatches" id="dSwatches"></div></div>
          <div class="field" style="margin-bottom:0"><label>Size</label><div class="sizes" id="dSizes"></div></div>
        </div>
        <div class="card panel" style="margin-top:18px">
          <h3>2 · Your artwork</h3>
          <div class="field"><label for="dText">Text on the product</label><input id="dText" maxlength="60" value="${esc(d.text)}"></div>
          <div class="grid c2" style="gap:14px">
            <div class="field"><label for="dFont">Font</label><select id="dFont">${FONTS.map((f,i)=>`<option value="${i}" ${i===d.font?"selected":""}>${f[0]}</option>`).join("")}</select></div>
            <div class="field"><label>Text colour</label><div style="display:flex;gap:8px;align-items:center">
              <div class="swatches" id="textSwatches">${TEXT_COLORS.map(c=>`<button class="swatch" data-tc="${c}" style="background:${c};width:30px;height:30px" aria-label="Text colour ${c}"></button>`).join("")}</div>
              <input type="color" id="textColorPick" value="${d.textColor}" aria-label="Custom text colour"></div></div>
          </div>
          <div class="field"><label for="dTextSize">Text size — <span id="textSizeVal"></span>px</label>
            <input type="range" id="dTextSize" min="14" max="64" value="${d.textSize}"></div>
          <div class="field"><label>Motif</label><div class="motifs" id="motifGrid">
            ${MOTIFS.map(m=>`<button class="motifbtn" data-motif="${m}" aria-label="Motif ${m}">${m}</button>`).join("")}
            <button class="motifbtn" data-motif="" aria-label="No motif" style="font-size:.85rem;font-weight:800">None</button></div></div>
          <div class="grid c2" style="gap:14px">
            <div class="field"><label>Motif colour</label><div style="display:flex;gap:8px;align-items:center">
              <div class="swatches" id="motifSwatches">${TEXT_COLORS.map(c=>`<button class="swatch" data-mc="${c}" style="background:${c};width:30px;height:30px" aria-label="Motif colour ${c}"></button>`).join("")}</div>
              <input type="color" id="motifColorPick" value="${d.motifColor}" aria-label="Custom motif colour"></div></div>
            <div class="field"><label for="dMotifSize">Motif size — <span id="motifSizeVal"></span>px</label>
              <input type="range" id="dMotifSize" min="24" max="120" value="${d.motifSize}"></div>
          </div>
          <div class="grid c2" style="gap:14px">
            <div class="field"><label for="dPosX">Move left / right</label><input type="range" id="dPosX" min="-60" max="60" value="${d.posX}"></div>
            <div class="field" style="margin-bottom:0"><label for="dPosY">Move up / down</label><input type="range" id="dPosY" min="-80" max="80" value="${d.posY}"></div>
          </div>
        </div>
        <div class="card panel" style="margin-top:18px">
          <h3>3 · Price & quantity</h3>
          <div id="priceBox"></div>
          <div style="display:flex;gap:14px;align-items:center;margin:16px 0;flex-wrap:wrap">
            <span class="qty"><button id="dqMinus" aria-label="Decrease quantity">−</button><b id="dqVal">1</b><button id="dqPlus" aria-label="Increase quantity">+</button></span>
            <span class="small muted">Bulk savings: 8% off 5+, 15% off 10+, 25% off 25+</span>
          </div>
          <div class="field"><label for="dName">Design name (for saving)</label><input id="dName" maxlength="60" value="${esc(d.name)}"></div>
          <div style="display:flex;gap:11px;flex-wrap:wrap">
            <button class="btn" id="dAddCart">Add to cart</button>
            <button class="btn ghost" id="dSave">Save design</button>
            <button class="btn teal" id="dPublish">Publish for sale →</button>
          </div>
          <p class="small muted" style="margin-top:12px">Printed in <span id="prodDays"></span> business days · Free reprint if we misprint · No minimum order</p>
        </div>
      </div>
    </div>
  </div></section>`);
  function render(){
    p=byId(d.productId);
    $("#stageBadge").textContent=p.method+" · "+p.cat;
    const shape=$("#mockShape");
    shape.className="shape shape-"+p.shape;shape.style.background=colorHex();
    const area=$("#printArea");
    area.style.transform=`translate(calc(-50% + ${d.posX}px), calc(-50% + ${d.posY}px))`;
    const mt=$("#mockText");mt.textContent=d.text;mt.style.fontFamily=FONTS[d.font][1];
    mt.style.color=d.textColor;mt.style.fontSize=d.textSize+"px";
    const mm=$("#mockMotif");mm.textContent=d.motif;mm.style.color=d.motifColor;mm.style.fontSize=d.motifSize+"px";
    mm.style.display=d.motif?"block":"none";
    $("#mockPhoto").src=p.img;
    $("#mockCaption").textContent=p.name+" in "+d.color+" · size "+d.size+(d.backPrint?" · with back print":"");
    $("#dColorName").textContent=d.color;
    $("#dSwatches").innerHTML=p.colors.map(c=>`<button class="swatch ${c.n===d.color?"on":""}" data-dc="${esc(c.n)}" title="${esc(c.n)}" aria-label="${esc(c.n)}" style="background:${c.c}"></button>`).join("");
    $$("#dSwatches .swatch").forEach(b=>b.onclick=()=>{d.color=b.dataset.dc;render()});
    $("#dSizes").innerHTML=p.sizes.map(s=>`<button class="sizebtn ${s===d.size?"on":""}" data-ds="${esc(s)}">${esc(s)}</button>`).join("");
    $$("#dSizes .sizebtn").forEach(b=>b.onclick=()=>{d.size=b.dataset.ds;render()});
    $$("#textSwatches .swatch").forEach(b=>b.classList.toggle("on",b.dataset.tc===d.textColor));
    $$("#motifSwatches .swatch").forEach(b=>b.classList.toggle("on",b.dataset.mc===d.motifColor));
    $$("#motifGrid .motifbtn").forEach(b=>b.classList.toggle("on",b.dataset.motif===d.motif));
    $("#textSizeVal").textContent=d.textSize;$("#motifSizeVal").textContent=d.motifSize;
    $("#flipBtn").textContent="Back print: "+(d.backPrint?"on (+$3.20)":"off");
    $("#prodDays").textContent=p.prod[0]+"–"+p.prod[1];
    const pr=designPrice(d);
    $("#priceBox").innerHTML=
      pr.lines.map(([k,v])=>`<div class="calc-row"><span class="muted">${esc(k)}</span><span>${money(v)}</span></div>`).join("")+
      `<div class="calc-row"><span class="muted">Your cost per item</span><span><b>${money(pr.unit)}</b></span></div>
       <div class="calc-row"><span class="muted">Suggested retail price</span><span><b>${money(pr.retail)}</b></span></div>
       <div class="calc-row"><span class="muted">Margin if you sell it</span><span style="color:var(--teal)"><b>${money(pr.margin)}</b> per sale</span></div>
       ${pr.bulk?`<div class="calc-row"><span class="muted">Bulk saving (${Math.round(pr.bulk*100)}%)</span><span style="color:var(--teal)">−${money(pr.retail*d.qty*pr.bulk)}</span></div>`:""}
       <div class="calc-row total"><span>Total for ${d.qty}</span><span>${money(pr.total)}</span></div>`;
    $("#dqVal").textContent=d.qty;
  }
  $("#prodSel").onchange=e=>{d.productId=e.target.value;p=byId(d.productId);
    d.color=p.colors[0].n;d.size=p.sizes[Math.min(2,p.sizes.length-1)];render()};
  $("#dText").oninput=e=>{d.text=e.target.value;render()};
  $("#dFont").onchange=e=>{d.font=Number(e.target.value);render()};
  $$("#textSwatches .swatch").forEach(b=>b.onclick=()=>{d.textColor=b.dataset.tc;$("#textColorPick").value=d.textColor;render()});
  $("#textColorPick").oninput=e=>{d.textColor=e.target.value;render()};
  $$("#motifSwatches .swatch").forEach(b=>b.onclick=()=>{d.motifColor=b.dataset.mc;$("#motifColorPick").value=d.motifColor;render()});
  $("#motifColorPick").oninput=e=>{d.motifColor=e.target.value;render()};
  $("#dTextSize").oninput=e=>{d.textSize=Number(e.target.value);render()};
  $("#dMotifSize").oninput=e=>{d.motifSize=Number(e.target.value);render()};
  $("#dPosX").oninput=e=>{d.posX=Number(e.target.value);render()};
  $("#dPosY").oninput=e=>{d.posY=Number(e.target.value);render()};
  $$("#motifGrid .motifbtn").forEach(b=>b.onclick=()=>{d.motif=b.dataset.motif;render()});
  $("#flipBtn").onclick=()=>{d.backPrint=!d.backPrint;render();toast(d.backPrint?"Back print added":"Back print removed")};
  $("#dqMinus").onclick=()=>{d.qty=Math.max(1,d.qty-1);render()};
  $("#dqPlus").onclick=()=>{d.qty=Math.min(200,d.qty+1);render()};
  const ideas=[["GOOD DAYS AHEAD","☀"],["MAKE IT HAPPEN","⚡"],["STAY WILD","✿"],["COFFEE FIRST","★"],["DREAM BIG","☾"],["LOVE MORE","♥"],["SAIL AWAY","⚓"],["MUSIC IS LIFE","♪"]];
  $("#randomBtn").onclick=()=>{const[t,m]=ideas[Math.floor(Math.random()*ideas.length)];
    d.text=t;$("#dText").value=t;d.motif=m;d.font=Math.floor(Math.random()*FONTS.length);$("#dFont").value=d.font;
    d.textColor=TEXT_COLORS[Math.floor(Math.random()*TEXT_COLORS.length)];
    d.motifColor=TEXT_COLORS[Math.floor(Math.random()*TEXT_COLORS.length)];render();toast("Fresh idea loaded — make it yours")};
  $("#resetBtn").onclick=()=>{d.text="YOUR TEXT HERE";$("#dText").value=d.text;d.motif="★";d.posX=0;d.posY=0;
    $("#dPosX").value=0;$("#dPosY").value=0;d.textSize=34;$("#dTextSize").value=34;d.motifSize=64;$("#dMotifSize").value=64;
    d.backPrint=false;render();toast("Design reset")};
  function saveDesign(silent){
    d.name=$("#dName").value.trim()||(d.text.trim()?d.text.trim().slice(0,40):"Untitled design");
    const designs=store.get("designs",[]);
    if(d.id&&designs.some(x=>x.id===d.id)){
      const i=designs.findIndex(x=>x.id===d.id);designs[i]=Object.assign({},d,{updated:Date.now()});
    }else{d.id=uid("des");designs.unshift(Object.assign({},d,{created:Date.now()}))}
    store.set("designs",designs);
    if(!silent)toast("Design saved — find it in your dashboard");
    return d.id;
  }
  $("#dSave").onclick=()=>saveDesign(false);
  $("#dAddCart").onclick=()=>{
    const pr=designPrice(d);const id=saveDesign(true);
    addToCart({key:"custom_"+id+"_"+d.color+"_"+d.size+"_"+d.backPrint,productId:p.id,
      name:"Custom "+p.name+" — \""+(d.text.trim()||d.motif||"Artwork")+"\"",img:p.img,color:d.color,size:d.size,
      price:Math.round((pr.total/d.qty)*100)/100,qty:d.qty,prod:p.prod,designId:id,
      custom:{text:d.text,motif:d.motif,font:FONTS[d.font][0],backPrint:d.backPrint}});
  };
  $("#dPublish").onclick=()=>{const id=saveDesign(true);location.href="sell.html?design="+id+"#publish"};
  render();
}

/* ---------- sell / creator ---------- */
function pageSell(){
  const q=new URLSearchParams(location.search);
  const designs=store.get("designs",[]);
  const preselect=q.get("design")||"";
  let calc={productId:"heavyweight-tee",retail:24.99,sales:120};
  mount("sell",`<section><div class="wrap">
    <div class="grid c2" style="align-items:center">
      <div><span class="eyebrow">Sell & earn</span>
        <h1 style="font-size:clamp(1.9rem,4vw,2.9rem)">Turn your artwork into income</h1>
        <p class="lead" style="margin:16px 0">Publish a design on any PrintNest product, set your price, and keep the margin on every sale. We handle printing, packing, shipping and returns.</p>
        <div class="stats"><div><b>$0</b><span>to get started</span></div><div><b>38,000</b><span>creators earning</span></div><div><b>Monthly</b><span>payouts from $25</span></div></div>
        <div style="display:flex;gap:12px;margin-top:24px;flex-wrap:wrap"><a class="btn" href="#publish">Publish a design</a><a class="btn ghost" href="#calculator">Profit calculator</a></div></div>
      <img src="images/6461155.jpg" alt="Sewing machine stitching a garment in a PrintNest studio" style="width:100%;height:400px;object-fit:cover;border:2px solid var(--line);border-radius:20px;box-shadow:var(--shadow)">
    </div>

    <div class="steps" style="margin-top:44px">
      <div class="card step"><div class="num">1</div><h3>Create</h3><p class="muted">Design in the studio or bring your own artwork. One design can go on tees, mugs, totes and posters at once.</p></div>
      <div class="card step"><div class="num">2</div><h3>Publish & price</h3><p class="muted">Choose your retail price above the base cost. The difference is yours — most creators price for a $10–$20 margin.</p></div>
      <div class="card step"><div class="num">3</div><h3>Get paid</h3><p class="muted">Every sale is tracked in your dashboard. Earnings are paid monthly by bank transfer or PayPal from a $25 balance.</p></div>
    </div>

    <div class="grid c2" style="margin-top:48px;align-items:start">
      <div class="card panel" id="calculator">
        <span class="badge teal">Profit calculator</span>
        <h2 style="margin-top:12px">What could you earn?</h2>
        <div class="field"><label for="calcProduct">Product</label>
          <select id="calcProduct">${PRODUCTS.map(p=>`<option value="${p.id}">${esc(p.name)} — base ${money(p.base)}</option>`).join("")}</select></div>
        <div class="field"><label for="calcRetail">Your retail price — <b id="calcRetailVal"></b></label>
          <input type="range" id="calcRetail" min="10" max="90" step="0.5" value="24.99">
          <div style="display:flex;justify-content:space-between" class="small muted"><span>$10</span><span>$90</span></div></div>
        <div class="field"><label for="calcSales">Sales per month — <b id="calcSalesVal"></b></label>
          <input type="range" id="calcSales" min="5" max="1000" step="5" value="120">
          <div style="display:flex;justify-content:space-between" class="small muted"><span>5</span><span>1,000</span></div></div>
        <div id="calcOut"></div>
        <div class="progress" style="margin-top:16px"><i id="calcBar" style="width:40%"></i></div>
        <p class="small muted" style="margin-top:8px" id="calcNote"></p>
      </div>

      <form class="card panel" id="publish">
        <span class="badge">Publish a listing</span>
        <h2 style="margin-top:12px">Put a design up for sale</h2>
        <div class="field"><label for="pubDesign">Saved design (optional)</label>
          <select id="pubDesign"><option value="">No saved design — describe it below</option>
          ${designs.map(d=>`<option value="${d.id}" ${d.id===preselect?"selected":""}>${esc(d.name||d.text||"Untitled")} — ${esc((byId(d.productId)||{}).name||"")}</option>`).join("")}</select>
          ${designs.length?"":`<p class="small muted" style="margin-top:6px">No saved designs yet — <a href="designer.html"><b>create one in the studio</b></a> or publish with a title and description.</p>`}</div>
        <div class="field"><label for="pubTitle">Listing title</label><input id="pubTitle" maxlength="80"><p class="err">Give your listing a title (at least 4 characters).</p></div>
        <div class="grid c2" style="gap:14px">
          <div class="field"><label for="pubProduct">Product</label>
            <select id="pubProduct">${PRODUCTS.map(p=>`<option value="${p.id}">${esc(p.name)}</option>`).join("")}</select></div>
          <div class="field"><label for="pubRetail">Retail price ($)</label><input id="pubRetail" type="number" min="5" max="200" step="0.01" value="24.99"><p class="err">Price must be above the base cost.</p></div>
        </div>
        <p class="small" id="pubMargin" style="margin:-6px 0 14px"></p>
        <div class="field"><label for="pubDesc">Description</label><textarea id="pubDesc" rows="3" maxlength="400"></textarea><p class="err">Add a short description (at least 12 characters) so buyers know the story.</p></div>
        <button class="btn" type="submit" style="width:100%;justify-content:center">Publish listing →</button>
        <p class="small muted" style="margin-top:10px">Listings appear below and in your dashboard. You can remove them at any time. Your artwork stays yours.</p>
      </form>
    </div>

    <h2 style="margin-top:52px">Fresh from PrintNest creators</h2>
    <p class="lead">Real listings from independent designers. Every purchase pays the creator their margin.</p>
    <div class="grid c3" id="listingGrid" style="margin-top:24px"></div>
  </div></section>`);
  function renderCalc(){
    const p=byId(calc.productId);
    const margin=calc.retail-p.base,monthly=margin*calc.sales,yearly=monthly*12;
    $("#calcRetailVal").textContent=money(calc.retail);
    $("#calcSalesVal").textContent=calc.sales.toLocaleString();
    $("#calcOut").innerHTML=
      `<div class="calc-row"><span class="muted">Base cost (printing + product)</span><span>${money(p.base)}</span></div>
       <div class="calc-row"><span class="muted">Your margin per sale</span><span style="color:${margin>0?"var(--teal)":"var(--coral-d)"}"><b>${money(margin)}</b> (${calc.retail?Math.round(margin/calc.retail*100):0}% of price)</span></div>
       <div class="calc-row"><span class="muted">Monthly profit at ${calc.sales} sales</span><span><b>${money(monthly)}</b></span></div>
       <div class="calc-row total"><span>Yearly profit</span><span>${money(yearly)}</span></div>`;
    $("#calcBar").style.width=Math.min(100,Math.max(2,monthly/30))+"%";
    $("#calcNote").textContent=margin<=0?"That price is below the base cost — raise the retail price to earn on each sale."
      :monthly>=1000?"That is a serious side income — top creators reinvest in new designs each month."
      :monthly>=300?"A healthy side income from a single design. Most creators run 5–20 listings."
      :"Every big store started with its first sales. Add more designs to grow the total.";
  }
  $("#calcProduct").onchange=e=>{calc.productId=e.target.value;const p=byId(calc.productId);
    calc.retail=p.price;$("#calcRetail").value=p.price;renderCalc()};
  $("#calcRetail").oninput=e=>{calc.retail=Number(e.target.value);renderCalc()};
  $("#calcSales").oninput=e=>{calc.sales=Number(e.target.value);renderCalc()};
  renderCalc();

  function pubMarginNote(){
    const p=byId($("#pubProduct").value),r=Number($("#pubRetail").value)||0;
    $("#pubMargin").innerHTML="Base cost "+money(p.base)+" · your margin <b style='color:"+(r>p.base?"var(--teal)":"var(--coral-d)")+"'>"+money(r-p.base)+" per sale</b>";
  }
  $("#pubProduct").onchange=pubMarginNote;$("#pubRetail").oninput=pubMarginNote;
  if(preselect){const d=designs.find(x=>x.id===preselect);
    if(d){$("#pubProduct").value=d.productId;$("#pubTitle").value=d.name||d.text||"";
      $("#pubRetail").value=designPrice(d).retail;
      $("#pubDesc").value="Original design created in PrintNest Designer Studio"+(d.text?": \""+d.text+"\"":"")+". Printed to order on the "+(byId(d.productId)||{}).name+"."}}
  pubMarginNote();

  function renderListings(){
    const mine=store.get("listings",[]);
    const u=currentUser();
    const cards=[
      ...mine.map(l=>{const p=byId(l.productId);return `<article class="card pcard">
        <div class="ph"><img src="${p?p.img:"images/996329.jpg"}" alt="${esc(l.title)}"><span class="badge coral">Your listing</span></div>
        <div class="body"><div class="meta"><span class="method">${p?esc(p.method):""}</span><span class="small muted">${l.sales} sales</span></div>
        <h3>${esc(l.title)}</h3><p class="small muted">${esc(l.desc)}</p>
        <div class="meta"><span class="price">${money(l.retail)}</span><span class="small muted">margin <b style="color:var(--teal)">${money(l.retail-(p?p.base:0))}</b></span></div>
        <div class="foot"><button class="btn small" data-buy-listing="${l.id}">Add to cart</button>
        <button class="btn small ghost" data-del-listing="${l.id}">Remove</button></div></div></article>`}),
      ...CREATOR_LISTINGS.map((l,i)=>{const p=byId(l.productId);return `<article class="card pcard">
        <div class="ph"><img src="${l.img}" alt="${esc(l.title)}" loading="lazy"></div>
        <div class="body"><div class="meta"><span class="method">${esc(p.method)}</span><span class="small muted">by ${esc(l.creator)}</span></div>
        <h3>${esc(l.title)}</h3>
        <div><span class="stars">${stars(l.rating)}</span> <b>${l.rating}</b> <span class="muted small">· ${l.sales.toLocaleString()} sold</span></div>
        <div class="meta"><span class="price">${money(l.retail)}</span><span class="small muted">${esc(p.name)}</span></div>
        <div class="foot"><button class="btn small" data-buy-creator="${i}">Add to cart</button>
        <a class="btn small ghost" href="product.html?id=${p.id}">View product</a></div></div></article>`})
    ];
    $("#listingGrid").innerHTML=cards.join("");
    $$("[data-buy-listing]").forEach(b=>b.onclick=()=>{
      const l=store.get("listings",[]).find(x=>x.id===b.dataset.buyListing);const p=byId(l.productId);
      addToCart({key:"listing_"+l.id,productId:p.id,name:l.title,img:p.img,color:p.colors[0].n,
        size:p.sizes[Math.min(2,p.sizes.length-1)],price:l.retail,prod:p.prod,listingId:l.id})});
    $$("[data-del-listing]").forEach(b=>b.onclick=()=>{
      store.set("listings",store.get("listings",[]).filter(x=>x.id!==b.dataset.delListing));
      toast("Listing removed");renderListings()});
    $$("[data-buy-creator]").forEach(b=>b.onclick=()=>{
      const l=CREATOR_LISTINGS[Number(b.dataset.buyCreator)];const p=byId(l.productId);
      addToCart({key:"creator_"+b.dataset.buyCreator,productId:p.id,name:l.title,img:l.img,color:p.colors[0].n,
        size:p.sizes[Math.min(2,p.sizes.length-1)],price:l.retail,prod:p.prod})});
  }
  renderListings();
  $("#publish").onsubmit=e=>{e.preventDefault();
    const title=$("#pubTitle").value.trim(),desc=$("#pubDesc").value.trim(),
      productId=$("#pubProduct").value,retail=Number($("#pubRetail").value),p=byId(productId);
    let ok=true;
    $("#pubTitle").closest(".field").classList.toggle("bad",!(ok=title.length>=4&&ok));
    $("#pubDesc").closest(".field").classList.toggle("bad",!(ok=desc.length>=12&&ok));
    $("#pubRetail").closest(".field").classList.toggle("bad",!(ok=retail>p.base&&ok));
    if(!ok){toast("Please fix the highlighted fields");return}
    const listings=store.get("listings",[]);
    listings.unshift({id:uid("lst"),title,desc,productId,retail,sales:0,designId:$("#pubDesign").value||null,
      creator:currentUser()?currentUser().name:"You",created:Date.now()});
    store.set("listings",listings);
    toast("Listing published — it is live below and in your dashboard");
    $("#pubTitle").value="";$("#pubDesc").value="";renderListings();
    $("#listingGrid").scrollIntoView({behavior:"smooth"})};
}

/* ---------- cart ---------- */
function cartTotals(promoCode,shipMethod){
  const items=cart();
  const subtotal=items.reduce((a,i)=>a+i.price*i.qty,0);
  const promo=PROMOS[(promoCode||"").toUpperCase()];
  const discount=promo?subtotal*promo.off:0;
  const afterDisc=subtotal-discount;
  let shipping=0;
  if(items.length)shipping=shipMethod==="express"?12.99:shipMethod==="priority"?8.99:(afterDisc>=75?0:4.99);
  const tax=afterDisc*0.08;
  return{subtotal,discount,shipping,tax,total:afterDisc+shipping+tax,promo:promo?promoCode.toUpperCase():null,
    count:items.reduce((a,i)=>a+i.qty,0)};
}
function pageCart(){
  mount("cart",`<section><div class="wrap">
    <span class="eyebrow">Your cart</span><h1 style="font-size:clamp(1.9rem,4vw,2.8rem)">Almost ready to print</h1>
    <div id="cartBody" style="margin-top:26px"></div>
  </div></section>`);
  function render(){
    const items=cart(),body=$("#cartBody");
    if(!items.length){
      body.innerHTML=`<div class="card empty"><div class="big">🧺</div><h2>Your cart is empty</h2>
        <p class="muted" style="margin:10px 0 20px">Design something of your own, or start from a bestselling blank.</p>
        <a class="btn" href="designer.html">Open Designer Studio</a> <a class="btn ghost" href="catalog.html">Browse catalog</a></div>`;
      return;
    }
    const promo=store.get("promo","");
    const t=cartTotals(promo,"standard");
    body.innerHTML=`<div class="split"><div>
      ${items.map(i=>`<div class="card cart-row">
        <img src="${i.img}" alt="${esc(i.name)}">
        <div><h3>${esc(i.name)}</h3>
          <p class="small muted">${esc(i.color||"")} · Size ${esc(i.size||"One Size")}${i.custom?" · Custom print"+(i.custom.backPrint?" (front + back)":""):""}</p>
          <p class="small muted">Printed in ${(i.prod||[2,4])[0]}–${(i.prod||[2,4])[1]} business days</p>
          <div style="display:flex;gap:14px;align-items:center;margin-top:10px;flex-wrap:wrap">
            <span class="qty"><button data-dec="${i.key}" aria-label="Decrease">−</button><b>${i.qty}</b><button data-inc="${i.key}" aria-label="Increase">+</button></span>
            <button class="chip" data-remove="${i.key}">Remove</button>
            ${i.designId?`<a class="chip" href="designer.html?design=${i.designId}">Edit design</a>`:""}
          </div></div>
        <div style="text-align:right"><div class="price">${money(i.price*i.qty)}</div>
          <div class="small muted">${money(i.price)} each</div></div>
      </div>`).join("")}
      <div style="display:flex;gap:12px;flex-wrap:wrap"><a class="btn ghost small" href="catalog.html">← Continue shopping</a>
      <button class="chip" id="clearCart">Clear cart</button></div>
    </div>
    <div class="card panel">
      <h3>Order summary</h3>
      <div class="field"><label for="promoInput">Promo code</label>
        <div style="display:flex;gap:9px"><input id="promoInput" value="${esc(promo)}" style="text-transform:uppercase">
        <button class="btn small" id="applyPromo" type="button">Apply</button></div>
        <p class="small muted" style="margin-top:6px" id="promoMsg">${t.promo?"✓ "+PROMOS[t.promo].label:"Try NEST15 for 15% off, or FIRSTPRINT for 20% off your first order."}</p></div>
      <div class="totals">
        <div><span class="muted">Subtotal (${t.count} item${t.count===1?"":"s"})</span><span>${money(t.subtotal)}</span></div>
        ${t.discount?`<div class="save"><span>Promo ${t.promo}</span><span>−${money(t.discount)}</span></div>`:""}
        <div><span class="muted">Shipping (standard)</span><span>${t.shipping===0?"<b style='color:var(--teal)'>Free</b>":money(t.shipping)}</span></div>
        <div><span class="muted">Estimated tax (8%)</span><span>${money(t.tax)}</span></div>
        <div class="grand"><span>Total</span><span>${money(t.total)}</span></div>
      </div>
      ${t.shipping>0?`<p class="small" style="margin:12px 0">Add <b>${money(75-(t.subtotal-t.discount))}</b> more for free standard shipping.</p>
        <div class="progress"><i style="width:${Math.min(100,(t.subtotal-t.discount)/75*100)}%"></i></div>`:`<p class="small" style="margin:12px 0;color:var(--teal)"><b>✓ Free standard shipping unlocked</b></p>`}
      <a class="btn" href="checkout.html" style="width:100%;justify-content:center;margin-top:18px">Proceed to checkout →</a>
      <p class="small muted" style="margin-top:12px;text-align:center">Secure checkout · Free reprint on any misprint</p>
    </div></div>`;
    const update=(key,fn)=>{const c=cart();const it=c.find(i=>i.key===key);if(it)fn(it);
      store.set("cart",c.filter(i=>i.qty>0));updateCounts();render()};
    $$("[data-inc]").forEach(b=>b.onclick=()=>update(b.dataset.inc,i=>i.qty=Math.min(200,i.qty+1)));
    $$("[data-dec]").forEach(b=>b.onclick=()=>update(b.dataset.dec,i=>i.qty-=1));
    $$("[data-remove]").forEach(b=>b.onclick=()=>{update(b.dataset.remove,i=>i.qty=0);toast("Removed from cart")});
    $("#clearCart").onclick=()=>{store.set("cart",[]);store.set("promo","");updateCounts();render();toast("Cart cleared")};
    $("#applyPromo").onclick=()=>{
      const code=$("#promoInput").value.trim().toUpperCase();
      if(PROMOS[code]){store.set("promo",code);toast(PROMOS[code].label);render()}
      else{$("#promoMsg").innerHTML="<span style='color:var(--coral-d)'><b>That code is not valid.</b> Try NEST15 or FIRSTPRINT.</span>"}};
  }
  render();
}

/* ---------- checkout ---------- */
function pageCheckout(){
  const items=cart();
  if(!items.length){
    mount("checkout",`<section><div class="wrap"><div class="card empty"><div class="big">🧺</div>
      <h2>Nothing to check out yet</h2><p class="muted" style="margin:10px 0 20px">Your cart is empty — add a product or design your own first.</p>
      <a class="btn" href="catalog.html">Browse catalog</a> <a class="btn ghost" href="designer.html">Designer Studio</a></div></div></section>`);
    return;
  }
  const u=currentUser();
  let ship="standard";
  mount("checkout",`<section><div class="wrap">
    <span class="eyebrow">Checkout</span><h1 style="font-size:clamp(1.9rem,4vw,2.8rem)">Where shall we send it?</h1>
    <form id="coForm" class="split" style="margin-top:26px" novalidate>
      <div>
        <div class="card panel"><h3>Contact & shipping address</h3>
          <div class="grid c2" style="gap:14px">
            <div class="field"><label for="coName">Full name</label><input id="coName" autocomplete="name" value="${u?esc(u.name):""}"><p class="err">Please enter your full name.</p></div>
            <div class="field"><label for="coEmail">Email</label><input id="coEmail" type="email" autocomplete="email" value="${u?esc(u.email):""}"><p class="err">Please enter a valid email for order updates.</p></div>
          </div>
          <div class="field"><label for="coAddr">Street address</label><input id="coAddr" autocomplete="street-address"><p class="err">Please enter your street address.</p></div>
          <div class="grid c3" style="gap:14px">
            <div class="field"><label for="coCity">City</label><input id="coCity" autocomplete="address-level2"><p class="err">City required.</p></div>
            <div class="field"><label for="coZip">Postcode / ZIP</label><input id="coZip" autocomplete="postal-code"><p class="err">Postcode required.</p></div>
            <div class="field"><label for="coCountry">Country</label><select id="coCountry">
              ${["United States","United Kingdom","Canada","Australia","Germany","France","Bangladesh","India","Netherlands","Spain","Italy","Brazil","Japan","United Arab Emirates","Other"].map(c=>`<option>${c}</option>`).join("")}</select></div>
          </div>
          <div class="field" style="margin-bottom:0"><label for="coNote">Order note (optional)</label><textarea id="coNote" rows="2"></textarea></div>
        </div>
        <div class="card panel" style="margin-top:18px"><h3>Delivery speed</h3>
          <div id="shipOptions"></div>
          <p class="small muted">Production time (2–5 business days) is included before shipping. You will receive tracking by email.</p>
        </div>
        <div class="card panel" style="margin-top:18px"><h3>Payment</h3>
          <div class="field"><label for="coCard">Card number</label><input id="coCard" inputmode="numeric" autocomplete="cc-number" maxlength="23"><p class="err">Enter a valid 16-digit card number.</p></div>
          <div class="grid c3" style="gap:14px">
            <div class="field"><label for="coExp">Expiry (MM/YY)</label><input id="coExp" autocomplete="cc-exp" maxlength="5"><p class="err">Use MM/YY, in the future.</p></div>
            <div class="field"><label for="coCvc">CVC</label><input id="coCvc" inputmode="numeric" autocomplete="cc-csc" maxlength="4"><p class="err">3–4 digits.</p></div>
            <div class="field"><label for="coCardName">Name on card</label><input id="coCardName" autocomplete="cc-name"><p class="err">Name required.</p></div>
          </div>
          <p class="small muted">🔒 Payments are processed over an encrypted connection. Card details are never stored on PrintNest servers.</p>
        </div>
      </div>
      <div class="card panel">
        <h3>Your order</h3>
        ${items.map(i=>`<div style="display:flex;gap:12px;align-items:center;padding:10px 0;border-bottom:1.5px dashed var(--soft)">
          <img src="${i.img}" alt="" style="width:54px;height:54px;object-fit:cover;border:2px solid var(--line);border-radius:10px">
          <div style="flex:1"><b class="small">${esc(i.name)}</b><div class="small muted">${esc(i.color||"")} · ${esc(i.size||"")} · ×${i.qty}</div></div>
          <b>${money(i.price*i.qty)}</b></div>`).join("")}
        <div class="totals" id="coTotals" style="margin-top:14px"></div>
        <button class="btn" type="submit" id="placeBtn" style="width:100%;justify-content:center;margin-top:18px">Place order</button>
        <p class="small muted" style="text-align:center;margin-top:12px">By ordering you agree to our print-on-demand terms.<br>Faulty items are reprinted or refunded free.</p>
      </div>
    </form>
  </div></section>`);
  function renderShip(){
    const opts=[["standard","Standard","5–8 business days after production",cartTotals(store.get("promo",""),"standard").shipping],
      ["priority","Priority","3–5 business days after production",8.99],
      ["express","Express","1–3 business days after production",12.99]];
    $("#shipOptions").innerHTML=opts.map(([v,label,desc,cost])=>`
      <label style="display:flex;gap:12px;align-items:center;border:2px solid ${ship===v?"var(--coral)":"var(--soft)"};border-radius:13px;padding:14px 16px;margin-bottom:11px;cursor:pointer;background:var(--card)">
        <input type="radio" name="ship" value="${v}" ${ship===v?"checked":""} style="accent-color:var(--coral);width:18px;height:18px">
        <span style="flex:1"><b>${label}</b><span class="small muted" style="display:block">${desc}</span></span>
        <b>${cost===0?"Free":money(cost)}</b></label>`).join("");
    $$("input[name=ship]").forEach(r=>r.onchange=()=>{ship=r.value;renderShip();renderTotals()});
  }
  function renderTotals(){
    const t=cartTotals(store.get("promo",""),ship);
    $("#coTotals").innerHTML=
      `<div><span class="muted">Subtotal</span><span>${money(t.subtotal)}</span></div>
       ${t.discount?`<div class="save"><span>Promo ${t.promo}</span><span>−${money(t.discount)}</span></div>`:""}
       <div><span class="muted">Shipping (${ship})</span><span>${t.shipping===0?"Free":money(t.shipping)}</span></div>
       <div><span class="muted">Tax (8%)</span><span>${money(t.tax)}</span></div>
       <div class="grand"><span>Total</span><span>${money(t.total)}</span></div>`;
    $("#placeBtn").textContent="Place order — "+money(t.total);
  }
  renderShip();renderTotals();
  $("#coCard").oninput=e=>{const v=e.target.value.replace(/\D/g,"").slice(0,16);
    e.target.value=v.replace(/(\d{4})(?=\d)/g,"$1 ")};
  $("#coExp").oninput=e=>{let v=e.target.value.replace(/\D/g,"").slice(0,4);
    if(v.length>2)v=v.slice(0,2)+"/"+v.slice(2);e.target.value=v};
  $("#coForm").onsubmit=e=>{
    e.preventDefault();
    const val=id=>$(id).value.trim();
    const checks=[
      ["#coName",val("#coName").length>=2],
      ["#coEmail",/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val("#coEmail"))],
      ["#coAddr",val("#coAddr").length>=6],
      ["#coCity",val("#coCity").length>=2],
      ["#coZip",val("#coZip").length>=3],
      ["#coCard",val("#coCard").replace(/\D/g,"").length===16],
      ["#coCvc",/^\d{3,4}$/.test(val("#coCvc"))],
      ["#coCardName",val("#coCardName").length>=2]];
    const exp=val("#coExp");let expOk=false;
    const m=exp.match(/^(\d{2})\/(\d{2})$/);
    if(m){const mm=Number(m[1]),yy=2000+Number(m[2]),now=new Date();
      expOk=mm>=1&&mm<=12&&(yy>now.getFullYear()||(yy===now.getFullYear()&&mm>=now.getMonth()+1))}
    checks.push(["#coExp",expOk]);
    let ok=true;
    checks.forEach(([id,good])=>{$(id).closest(".field").classList.toggle("bad",!good);if(!good)ok=false});
    if(!ok){toast("Please fix the highlighted fields");$(".field.bad input")?.focus();return}
    const t=cartTotals(store.get("promo",""),ship);
    const maxProd=Math.max(...items.map(i=>(i.prod||[2,4])[1]));
    const shipDays=ship==="express"?3:ship==="priority"?5:8;
    const eta=new Date(Date.now()+(maxProd+shipDays)*864e5);
    const order={id:"PN-"+Math.random().toString(36).slice(2,8).toUpperCase(),date:Date.now(),
      items:JSON.parse(JSON.stringify(items)),total:t.total,subtotal:t.subtotal,discount:t.discount,
      shipping:t.shipping,tax:t.tax,shipMethod:ship,promo:t.promo,status:"In production",
      name:val("#coName"),email:val("#coEmail"),city:val("#coCity"),country:$("#coCountry").value,
      eta:eta.toISOString(),cardLast4:val("#coCard").replace(/\D/g,"").slice(-4)};
    const orders=store.get("orders",[]);orders.unshift(order);store.set("orders",orders);
    // credit creator sales for own listings bought
    const listings=store.get("listings",[]);let changed=false;
    items.forEach(i=>{if(i.listingId){const l=listings.find(x=>x.id===i.listingId);if(l){l.sales+=i.qty;changed=true}}});
    if(changed)store.set("listings",listings);
    store.set("cart",[]);store.set("promo","");updateCounts();
    mount("checkout",`<section><div class="wrap"><div class="card empty" style="max-width:720px;margin:0 auto">
      <div class="big">🎉</div><span class="badge teal">Order confirmed</span>
      <h2 style="margin-top:14px">Thanks, ${esc(order.name.split(" ")[0])} — order ${order.id} is in production</h2>
      <p class="muted" style="margin:12px 0">We have emailed your receipt to <b>${esc(order.email)}</b>. Your items are being printed now and should arrive in ${esc(order.city)} by
      <b>${eta.toLocaleDateString(undefined,{weekday:"long",day:"numeric",month:"long"})}</b>.</p>
      <div class="totals" style="text-align:left;max-width:420px;margin:20px auto">
        <div><span class="muted">Items</span><span>${order.items.reduce((a,i)=>a+i.qty,0)}</span></div>
        <div><span class="muted">Delivery</span><span style="text-transform:capitalize">${order.shipMethod}</span></div>
        <div><span class="muted">Paid with card ending</span><span>•••• ${order.cardLast4}</span></div>
        <div class="grand"><span>Total paid</span><span>${money(order.total)}</span></div></div>
      <a class="btn" href="dashboard.html">Track in my dashboard</a> <a class="btn ghost" href="catalog.html">Keep shopping</a>
    </div></div></section>`);
    window.scrollTo({top:0});
  };
}

/* ---------- auth ---------- */
function authShell(page,title,sub,formHtml,footHtml){
  mount(page,`<section><div class="wrap">
    <div class="card authbox">
      <div style="text-align:center;margin-bottom:22px"><span class="badge coral">PrintNest Studio</span>
      <h1 style="font-size:2rem;margin-top:14px">${title}</h1><p class="muted" style="margin-top:8px">${sub}</p></div>
      ${formHtml}
      <hr class="dash"><p style="text-align:center" class="small">${footHtml}</p>
    </div></div></section>`);
}
function pageLogin(){
  if(currentUser()){location.href="dashboard.html";return}
  authShell("login","Welcome back","Log in to your designs, listings, orders and earnings.",`
    <form id="loginForm" novalidate>
      <div class="field"><label for="liEmail">Email</label><input id="liEmail" type="email" autocomplete="email"><p class="err">Enter the email you signed up with.</p></div>
      <div class="field"><label for="liPw">Password</label><input id="liPw" type="password" autocomplete="current-password"><p class="err">Enter your password.</p></div>
      <p id="liError" class="small" style="color:var(--coral-d);font-weight:700;margin-bottom:12px"></p>
      <button class="btn" type="submit" style="width:100%;justify-content:center">Log in</button>
      <p style="text-align:center;margin-top:14px"><a href="forgot.html"><b>Forgot your password?</b></a></p>
    </form>`,
    `New to PrintNest? <a href="signup.html"><b>Create a free account →</b></a>`);
  $("#loginForm").onsubmit=async e=>{e.preventDefault();
    const email=$("#liEmail").value.trim().toLowerCase(),pw=$("#liPw").value;
    $("#liEmail").closest(".field").classList.toggle("bad",!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email));
    $("#liPw").closest(".field").classList.toggle("bad",!pw);
    if(!email||!pw)return;
    const u=users().find(x=>x.email===email);
    if(!u||(await hashPw(pw,u.salt))!==u.hash){
      $("#liError").textContent="That email and password do not match an account. Check both and try again.";return}
    store.set("session",email);toast("Welcome back, "+u.name.split(" ")[0]+"!");
    location.href="dashboard.html"};
}
function pageSignup(){
  if(currentUser()){location.href="dashboard.html";return}
  authShell("signup","Create your account","Free forever. Save designs, publish listings and track every order.",`
    <form id="signupForm" novalidate>
      <div class="field"><label for="suName">Full name</label><input id="suName" autocomplete="name"><p class="err">Please enter your name.</p></div>
      <div class="field"><label for="suEmail">Email</label><input id="suEmail" type="email" autocomplete="email"><p class="err">Please enter a valid email address.</p></div>
      <div class="field"><label for="suPw">Password</label><input id="suPw" type="password" autocomplete="new-password">
        <p class="err">Use at least 8 characters with a letter and a number.</p>
        <div class="progress" style="margin-top:9px"><i id="pwBar" style="width:0%"></i></div>
        <p class="small muted" id="pwHint" style="margin-top:6px">Password strength</p></div>
      <div class="field"><label for="suPw2">Confirm password</label><input id="suPw2" type="password" autocomplete="new-password"><p class="err">Passwords do not match.</p></div>
      <div class="field"><label style="display:flex;gap:10px;align-items:flex-start;font-weight:600">
        <input type="checkbox" id="suTerms" style="width:18px;height:18px;margin-top:3px;accent-color:var(--coral)">
        <span>I agree to the creator terms and confirm my designs are my own original work.</span></label>
        <p class="err">Please accept the creator terms to continue.</p></div>
      <p id="suError" class="small" style="color:var(--coral-d);font-weight:700;margin-bottom:12px"></p>
      <button class="btn" type="submit" style="width:100%;justify-content:center">Create free account</button>
    </form>`,
    `Already have an account? <a href="login.html"><b>Log in →</b></a>`);
  $("#suPw").oninput=e=>{const v=e.target.value;
    let s=0;if(v.length>=8)s++;if(/[a-z]/.test(v)&&/[A-Z]/.test(v))s++;if(/\d/.test(v))s++;if(/[^A-Za-z0-9]/.test(v))s++;
    $("#pwBar").style.width=(s*25)+"%";
    $("#pwHint").textContent="Password strength: "+["too weak","weak","fair","good","strong"][s]};
  $("#signupForm").onsubmit=async e=>{e.preventDefault();
    const name=$("#suName").value.trim(),email=$("#suEmail").value.trim().toLowerCase(),
      pw=$("#suPw").value,pw2=$("#suPw2").value,terms=$("#suTerms").checked;
    let ok=true;
    const mark=(id,good)=>{$(id).closest(".field").classList.toggle("bad",!good);if(!good)ok=false};
    mark("#suName",name.length>=2);
    mark("#suEmail",/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email));
    mark("#suPw",pw.length>=8&&/[A-Za-z]/.test(pw)&&/\d/.test(pw));
    mark("#suPw2",pw2===pw&&pw2.length>0);
    mark("#suTerms",terms);
    if(!ok)return;
    const list=users();
    if(list.some(u=>u.email===email)){$("#suError").textContent="An account with that email already exists — try logging in instead.";return}
    const salt=uid("salt");
    list.push({name,email,salt,hash:await hashPw(pw,salt),created:Date.now()});
    store.set("users",list);store.set("session",email);
    toast("Account created — welcome to PrintNest, "+name.split(" ")[0]+"!");
    location.href="dashboard.html"};
}
function pageForgot(){
  authShell("forgot","Reset your password","Enter your account email and choose a new password.",`
    <form id="forgotForm" novalidate>
      <div class="field"><label for="fgEmail">Account email</label><input id="fgEmail" type="email" autocomplete="email"><p class="err">Please enter a valid email address.</p></div>
      <div class="field"><label for="fgPw">New password</label><input id="fgPw" type="password" autocomplete="new-password"><p class="err">Use at least 8 characters with a letter and a number.</p></div>
      <div class="field"><label for="fgPw2">Confirm new password</label><input id="fgPw2" type="password" autocomplete="new-password"><p class="err">Passwords do not match.</p></div>
      <p id="fgError" class="small" style="color:var(--coral-d);font-weight:700;margin-bottom:12px"></p>
      <button class="btn" type="submit" style="width:100%;justify-content:center">Set new password</button>
    </form>`,
    `Remembered it after all? <a href="login.html"><b>Back to log in →</b></a>`);
  $("#forgotForm").onsubmit=async e=>{e.preventDefault();
    const email=$("#fgEmail").value.trim().toLowerCase(),pw=$("#fgPw").value,pw2=$("#fgPw2").value;
    let ok=true;
    const mark=(id,good)=>{$(id).closest(".field").classList.toggle("bad",!good);if(!good)ok=false};
    mark("#fgEmail",/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email));
    mark("#fgPw",pw.length>=8&&/[A-Za-z]/.test(pw)&&/\d/.test(pw));
    mark("#fgPw2",pw2===pw&&pw2.length>0);
    if(!ok)return;
    const list=users(),u=list.find(x=>x.email===email);
    if(!u){$("#fgError").textContent="No account uses that email. Check the address or create a free account.";return}
    u.salt=uid("salt");u.hash=await hashPw(pw,u.salt);store.set("users",list);
    toast("Password updated — log in with your new password");
    location.href="login.html"};
}

/* ---------- dashboard ---------- */
function pageDashboard(){
  const u=currentUser();
  if(!u){
    mount("dashboard",`<section><div class="wrap"><div class="card empty" style="max-width:640px;margin:0 auto">
      <div class="big">✦</div><h2>Your studio is waiting</h2>
      <p class="muted" style="margin:10px 0 20px">Log in to see your orders, saved designs, published listings and earnings — or create a free account in under a minute.</p>
      <a class="btn" href="login.html">Log in</a> <a class="btn ghost" href="signup.html">Create free account</a>
    </div></div></section>`);
    return;
  }
  const tab=(location.hash||"#overview").slice(1);
  const orders=store.get("orders",[]),designs=store.get("designs",[]),
    listings=store.get("listings",[]),wish=wishlist().map(byId).filter(Boolean);
  const earnings=listings.reduce((a,l)=>{const p=byId(l.productId);return a+(p?(l.retail-p.base)*l.sales:0)},0);
  const potential=listings.reduce((a,l)=>{const p=byId(l.productId);return a+(p?l.retail-p.base:0)},0);
  const tabs=[["overview","Overview"],["orders","Orders"],["designs","Saved designs"],["listings","My listings"],["wishlist","Wishlist"],["settings","Settings"]];
  let body="";
  if(tab==="orders"){
    body=orders.length?orders.map(o=>{
      const stage=o.status==="Delivered"?3:o.status==="Shipped"?2:1;
      return `<div class="card panel" style="margin-bottom:18px">
      <div style="display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap">
        <div><h3>Order ${o.id}</h3><p class="small muted">Placed ${new Date(o.date).toLocaleDateString(undefined,{day:"numeric",month:"long",year:"numeric"})} · ${o.items.reduce((a,i)=>a+i.qty,0)} items · ${o.shipMethod} delivery to ${esc(o.city)}, ${esc(o.country)}</p></div>
        <div style="text-align:right"><span class="badge ${stage===3?"teal":""}">${esc(o.status)}</span><div class="price" style="margin-top:6px">${money(o.total)}</div></div></div>
      <div class="timeline">
        ${["Order placed","In production","Shipped","Delivered"].map((s,i)=>`<div class="t ${i<=stage?"done":""}">${s}</div>`).join("")}
      </div>
      <p class="small muted">Estimated arrival: <b>${new Date(o.eta).toLocaleDateString(undefined,{weekday:"long",day:"numeric",month:"long"})}</b></p>
      ${o.items.map(i=>`<div style="display:flex;gap:12px;align-items:center;padding:9px 0;border-top:1.5px dashed var(--soft)">
        <img src="${i.img}" alt="" style="width:48px;height:48px;object-fit:cover;border:2px solid var(--line);border-radius:9px">
        <span style="flex:1" class="small"><b>${esc(i.name)}</b><br><span class="muted">${esc(i.color||"")} · ${esc(i.size||"")} · ×${i.qty}</span></span>
        <b>${money(i.price*i.qty)}</b></div>`).join("")}
      ${stage<3?`<button class="chip" data-advance="${o.id}" style="margin-top:12px">Mark as ${stage===1?"shipped":"delivered"}</button>`:""}
      </div>`}).join("")
    :`<div class="card empty"><div class="big">📦</div><h3>No orders yet</h3><p class="muted" style="margin:8px 0 16px">When you order, production and delivery tracking will appear here.</p><a class="btn small" href="catalog.html">Browse products</a></div>`;
  }else if(tab==="designs"){
    body=designs.length?`<div class="grid c3">${designs.map(d=>{const p=byId(d.productId);if(!p)return"";
      const hex=(p.colors.find(c=>c.n===d.color)||p.colors[0]).c;
      return `<div class="card" style="overflow:hidden">
        <div style="background:repeating-linear-gradient(45deg,var(--bg2) 0 12px,var(--bg) 12px 24px);padding:22px;text-align:center;border-bottom:2px solid var(--line)">
          <div style="position:relative;width:170px;height:190px;margin:0 auto">
            <div class="shape shape-${p.shape}" style="position:absolute;inset:0;border:2.5px solid #1a140d;background:${hex}"></div>
            <div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:60%;text-align:center">
              <div style="color:${d.motifColor};font-size:${Math.round(d.motifSize*.55)}px;line-height:1">${esc(d.motif)}</div>
              <div style="color:${d.textColor};font-family:${FONTS[d.font][1]};font-weight:900;font-size:${Math.max(11,Math.round(d.textSize*.55))}px;line-height:1.15">${esc(d.text)}</div>
            </div></div></div>
        <div style="padding:16px"><h3>${esc(d.name||d.text||"Untitled design")}</h3>
          <p class="small muted">${esc(p.name)} · ${esc(d.color)} · ${esc(d.size)}${d.backPrint?" · front + back":""}</p>
          <p class="small muted">Retail ${money(designPrice(d).retail)} · margin <b style="color:var(--teal)">${money(designPrice(d).margin)}</b></p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">
            <a class="btn small ghost" href="designer.html?design=${d.id}">Edit</a>
            <button class="btn small" data-design-cart="${d.id}">Add to cart</button>
            <a class="btn small teal" href="sell.html?design=${d.id}#publish">Publish</a>
            <button class="chip" data-design-del="${d.id}">Delete</button>
          </div></div></div>`}).join("")}</div>`
    :`<div class="card empty"><div class="big">🎨</div><h3>No saved designs yet</h3><p class="muted" style="margin:8px 0 16px">Create your first design in the studio — it takes about a minute.</p><a class="btn small" href="designer.html">Open Designer Studio</a></div>`;
  }else if(tab==="listings"){
    body=listings.length?`<div class="card panel"><table class="plain">
      <tr><th>Listing</th><th>Product</th><th>Retail</th><th>Margin</th><th>Sales</th><th>Earned</th><th></th></tr>
      ${listings.map(l=>{const p=byId(l.productId);const m=p?l.retail-p.base:0;return `<tr>
        <td><b>${esc(l.title)}</b><div class="small muted">${esc(l.desc.slice(0,70))}${l.desc.length>70?"…":""}</div></td>
        <td>${p?esc(p.name):""}</td><td>${money(l.retail)}</td><td style="color:var(--teal)"><b>${money(m)}</b></td>
        <td>${l.sales}</td><td><b>${money(m*l.sales)}</b></td>
        <td><button class="chip" data-listing-del="${l.id}">Remove</button></td></tr>`}).join("")}
      </table>
      <p class="small muted" style="margin-top:14px">Total earned so far: <b>${money(earnings)}</b>. Payouts are made monthly once your balance reaches $25.</p>
      <a class="btn small" href="sell.html#publish" style="margin-top:12px">Publish another listing</a></div>`
    :`<div class="card empty"><div class="big">🏪</div><h3>No listings yet</h3><p class="muted" style="margin:8px 0 16px">Publish a design and earn the margin on every sale — it costs nothing to list.</p><a class="btn small" href="sell.html#publish">Publish a listing</a></div>`;
  }else if(tab==="wishlist"){
    body=wish.length?`<div class="grid c4">${wish.map(p=>productCard(p)).join("")}</div>`
    :`<div class="card empty"><div class="big">♥</div><h3>Your wishlist is empty</h3><p class="muted" style="margin:8px 0 16px">Tap the heart on any product to keep it here for later.</p><a class="btn small" href="catalog.html">Browse products</a></div>`;
  }else if(tab==="settings"){
    body=`<div class="grid c2" style="align-items:start">
      <form class="card panel" id="profileForm"><h3>Profile</h3>
        <div class="field"><label for="setName">Full name</label><input id="setName" value="${esc(u.name)}"><p class="err">Please enter your name.</p></div>
        <div class="field"><label>Email</label><input value="${esc(u.email)}" disabled>
          <p class="small muted" style="margin-top:6px">Account created ${new Date(u.created).toLocaleDateString(undefined,{day:"numeric",month:"long",year:"numeric"})}. Contact support to change your email.</p></div>
        <div class="field"><label>Theme</label>
          <div style="display:flex;gap:9px"><button type="button" class="chip ${store.get("theme","light")==="light"?"on":""}" data-set-theme="light">☀ Light</button>
          <button type="button" class="chip ${store.get("theme","light")==="dark"?"on":""}" data-set-theme="dark">☾ Dark</button></div></div>
        <button class="btn small" type="submit">Save profile</button></form>
      <div>
        <form class="card panel" id="pwForm"><h3>Change password</h3>
          <div class="field"><label for="curPw">Current password</label><input id="curPw" type="password" autocomplete="current-password"><p class="err">That is not your current password.</p></div>
          <div class="field"><label for="newPw">New password</label><input id="newPw" type="password" autocomplete="new-password"><p class="err">Use at least 8 characters with a letter and a number.</p></div>
          <button class="btn small" type="submit">Update password</button></form>
        <div class="card panel" style="margin-top:18px"><h3>Account</h3>
          <p class="muted small" style="margin-bottom:14px">Logging out keeps your designs, listings and orders saved on this device for when you return.</p>
          <button class="btn small ghost" id="logoutBtn">Log out</button>
          <button class="chip" id="deleteBtn" style="margin-left:9px;color:var(--coral-d)">Delete account</button></div>
      </div></div>`;
  }else{
    body=`<div class="grid c4">
      <div class="card dash-stat"><span class="kicker">Orders</span><b>${orders.length}</b><span class="muted small">${orders.filter(o=>o.status!=="Delivered").length} in progress</span></div>
      <div class="card dash-stat"><span class="kicker">Saved designs</span><b>${designs.length}</b><span class="muted small">ready to print or publish</span></div>
      <div class="card dash-stat"><span class="kicker">Live listings</span><b>${listings.length}</b><span class="muted small">${listings.reduce((a,l)=>a+l.sales,0)} total sales</span></div>
      <div class="card dash-stat"><span class="kicker">Earnings</span><b>${money(earnings)}</b><span class="muted small">${money(potential)} margin per full round of sales</span></div>
    </div>
    <div class="grid c2" style="margin-top:24px;align-items:start">
      <div class="card panel"><h3>Quick actions</h3>
        <div style="display:grid;gap:11px;margin-top:6px">
          <a class="btn ghost" href="designer.html" style="justify-content:flex-start">🎨 Create a new design</a>
          <a class="btn ghost" href="sell.html#publish" style="justify-content:flex-start">🏪 Publish a listing</a>
          <a class="btn ghost" href="sell.html#calculator" style="justify-content:flex-start">🧮 Profit calculator</a>
          <a class="btn ghost" href="catalog.html" style="justify-content:flex-start">🛍 Browse the catalog</a>
        </div></div>
      <div class="card panel"><h3>Latest activity</h3>
        ${orders.length||designs.length||listings.length?`<table class="plain">
          ${orders.slice(0,2).map(o=>`<tr><td>📦 Order ${o.id}</td><td>${esc(o.status)}</td><td><b>${money(o.total)}</b></td></tr>`).join("")}
          ${listings.slice(0,2).map(l=>`<tr><td>🏪 ${esc(l.title)}</td><td>${l.sales} sales</td><td><b>${money(l.retail)}</b></td></tr>`).join("")}
          ${designs.slice(0,2).map(d=>`<tr><td>🎨 ${esc(d.name||d.text||"Design")}</td><td>Saved design</td><td><a href="designer.html?design=${d.id}"><b>Edit</b></a></td></tr>`).join("")}
        </table>`:`<p class="muted">Nothing here yet — your orders, designs and listings will show up as you create them.</p>`}
        <p class="small muted" style="margin-top:14px">Tip: use code <b>NEST15</b> for 15% off your next order, or <b>FIRSTPRINT</b> for 20% off your first.</p>
      </div>
    </div>`;
  }
  mount("dashboard",`<section><div class="wrap">
    <span class="eyebrow">Creator dashboard</span>
    <h1 style="font-size:clamp(1.9rem,4vw,2.8rem)">Hello, ${esc(u.name.split(" ")[0])} 👋</h1>
    <p class="lead">Your orders, designs, listings and earnings — all in one nest.</p>
    <div class="tabs">${tabs.map(([id,label])=>`<a class="chip ${tab===id?"on":""}" href="dashboard.html#${id}">${label}</a>`).join("")}
      <span style="flex:1"></span><button class="chip" id="dashLogout">Log out</button></div>
    ${body}
  </div></section>`);
  bindCards();
  const logout=()=>{store.set("session",null);toast("Logged out — see you soon");location.href="index.html"};
  $("#dashLogout").onclick=logout;
  $$("[data-advance]").forEach(b=>b.onclick=()=>{
    const list=store.get("orders",[]);const o=list.find(x=>x.id===b.dataset.advance);
    if(o){o.status=o.status==="In production"?"Shipped":"Delivered";store.set("orders",list);
      toast("Order "+o.id+" marked as "+o.status.toLowerCase());pageDashboard()}});
  $$("[data-design-cart]").forEach(b=>b.onclick=()=>{
    const d=store.get("designs",[]).find(x=>x.id===b.dataset.designCart);const p=byId(d.productId);
    const pr=designPrice(Object.assign({},d,{qty:1}));
    addToCart({key:"custom_"+d.id+"_"+d.color+"_"+d.size+"_"+d.backPrint,productId:p.id,
      name:"Custom "+p.name+" — \""+(d.text.trim()||d.motif||"Artwork")+"\"",img:p.img,color:d.color,size:d.size,
      price:pr.retail,qty:1,prod:p.prod,designId:d.id,custom:{text:d.text,motif:d.motif,backPrint:d.backPrint}})});
  $$("[data-design-del]").forEach(b=>b.onclick=()=>{
    store.set("designs",store.get("designs",[]).filter(x=>x.id!==b.dataset.designDel));
    toast("Design deleted");pageDashboard()});
  $$("[data-listing-del]").forEach(b=>b.onclick=()=>{
    store.set("listings",store.get("listings",[]).filter(x=>x.id!==b.dataset.listingDel));
    toast("Listing removed");pageDashboard()});
  if(tab==="settings"){
    $$("[data-set-theme]").forEach(b=>b.onclick=()=>{store.set("theme",b.dataset.setTheme);applyTheme();pageDashboard()});
    $("#profileForm").onsubmit=e=>{e.preventDefault();
      const name=$("#setName").value.trim();
      $("#setName").closest(".field").classList.toggle("bad",name.length<2);
      if(name.length<2)return;
      const list=users();const me=list.find(x=>x.email===u.email);me.name=name;store.set("users",list);
      toast("Profile saved");pageDashboard()};
    $("#pwForm").onsubmit=async e=>{e.preventDefault();
      const cur=$("#curPw").value,nw=$("#newPw").value;
      const curOk=(await hashPw(cur,u.salt))===u.hash;
      const newOk=nw.length>=8&&/[A-Za-z]/.test(nw)&&/\d/.test(nw);
      $("#curPw").closest(".field").classList.toggle("bad",!curOk);
      $("#newPw").closest(".field").classList.toggle("bad",!newOk);
      if(!curOk||!newOk)return;
      const list=users();const me=list.find(x=>x.email===u.email);
      me.salt=uid("salt");me.hash=await hashPw(nw,me.salt);store.set("users",list);
      toast("Password updated");pageDashboard()};
    $("#logoutBtn").onclick=logout;
    $("#deleteBtn").onclick=()=>{
      if(!confirm("Delete your PrintNest account on this device? Your designs and listings will be removed."))return;
      store.set("users",users().filter(x=>x.email!==u.email));store.set("session",null);
      toast("Account deleted");location.href="index.html"};
  }
}
window.addEventListener("hashchange",()=>{if(document.body.dataset.page==="dashboard")pageDashboard()});

/* ---------- about / contact / faq ---------- */
function pageAbout(){
  mount("about",`<section><div class="wrap">
    <div class="grid c2" style="align-items:center">
      <div><span class="eyebrow">About PrintNest</span>
        <h1 style="font-size:clamp(1.9rem,4vw,2.9rem)">A print shop built for the internet's creators</h1>
        <p class="lead" style="margin:16px 0">PrintNest started in 2019 with one DTG printer, a borrowed studio and a simple idea: anyone with a good design should be able to sell merch without buying a warehouse of stock first.</p>
        <p class="muted">Today we run three production studios across North America, Europe and Asia, printing 1.4 million items a year for 38,000 independent creators, bands, cafés, teams and small brands. Every order is printed only after it is placed — which means no dead stock, no landfill-bound leftovers, and no upfront cost for creators.</p>
        <div class="stats" style="margin-top:24px">
          <div><b>3</b><span>production studios</span></div><div><b>240</b><span>print specialists</span></div>
          <div><b>98.6%</b><span>orders on time</span></div><div><b>4.8★</b><span>average rating</span></div></div></div>
      <img src="images/6461120.jpg" alt="PrintNest tailor preparing fabric in the studio" style="width:100%;height:440px;object-fit:cover;border:2px solid var(--line);border-radius:20px;box-shadow:var(--shadow)">
    </div>
    <div class="grid c3" style="margin-top:48px">
      ${[["Quality checked by hand","Every item passes a human quality check under daylight lamps before it is folded, packed and shipped. Misprints are reprinted free — no arguments."],
         ["Printed close to home","Orders route to the nearest studio automatically, cutting delivery times and shipping emissions by an average of 41%."],
         ["Creators keep the margin","Base costs are published on every product. No listing fees, no monthly subscription — we earn only when you do."],
         ["Better blanks","Organic and recycled fabrics wherever the print quality allows, water-based inks, and plastic-free packaging since 2023."],
         ["Honest timelines","Production estimates come from live studio capacity, not marketing. If we say 2–4 days, we mean it."],
         ["Support that prints","Our support team works inside the studios. The person answering your email has probably held your product."]]
        .map(([t,d])=>`<div class="card" style="padding:24px"><h3>${t}</h3><p class="muted" style="margin-top:9px">${d}</p></div>`).join("")}
    </div>
    <div class="card" style="margin-top:44px;padding:36px;text-align:center;background:var(--bg2)">
      <h2>Ready to make something?</h2>
      <p class="muted" style="margin:10px auto 20px;max-width:520px">Design your first product in the studio, or browse the catalog for the blank your artwork deserves.</p>
      <a class="btn" href="designer.html">Open Designer Studio</a> <a class="btn ghost" href="catalog.html">Browse catalog</a>
    </div>
  </div></section>`);
}
function pageContact(){
  mount("contact",`<section><div class="wrap">
    <span class="eyebrow">Contact us</span>
    <h1 style="font-size:clamp(1.9rem,4vw,2.8rem)">Talk to a human at the nest</h1>
    <p class="lead">Order questions, print advice or creator support — we reply within one business day, usually much faster.</p>
    <div class="split" style="margin-top:30px">
      <form class="card panel" id="contactForm" novalidate>
        <div class="grid c2" style="gap:14px">
          <div class="field"><label for="ctName">Your name</label><input id="ctName" autocomplete="name"><p class="err">Please enter your name.</p></div>
          <div class="field"><label for="ctEmail">Email</label><input id="ctEmail" type="email" autocomplete="email"><p class="err">Please enter a valid email.</p></div>
        </div>
        <div class="grid c2" style="gap:14px">
          <div class="field"><label for="ctTopic">Topic</label><select id="ctTopic">
            <option>Order status</option><option>Print quality</option><option>Selling & payouts</option>
            <option>Product advice</option><option>Returns & reprints</option><option>Something else</option></select></div>
          <div class="field"><label for="ctOrder">Order number (optional)</label><input id="ctOrder"></div>
        </div>
        <div class="field"><label for="ctMsg">Message</label><textarea id="ctMsg" rows="5"></textarea><p class="err">Please write a message of at least 15 characters.</p></div>
        <button class="btn" type="submit">Send message →</button>
        <p id="ctDone" class="small" style="margin-top:14px;color:var(--teal);font-weight:800"></p>
      </form>
      <div>
        <div class="card panel"><h3>Reach us directly</h3>
          <table class="spec">
            <tr><th>Email</th><td>support@printnest.example</td></tr>
            <tr><th>Creators</th><td>creators@printnest.example</td></tr>
            <tr><th>Phone</th><td>+1 (555) 014-2200</td></tr>
            <tr><th>Hours</th><td>Mon–Sat, 8am–10pm (studio time)</td></tr>
            <tr><th>Response</th><td>Within 1 business day</td></tr>
          </table></div>
        <div class="card panel" style="margin-top:18px"><h3>Before you write</h3>
          <p class="muted small" style="margin-bottom:12px">Most questions about production times, payouts and reprints are answered in the FAQ.</p>
          <a class="btn small ghost" href="faq.html">Read the FAQ →</a>
          <a class="btn small ghost" href="dashboard.html#orders" style="margin-left:8px">Track an order</a></div>
        <img src="images/3184291.jpg" alt="PrintNest support team working together" style="width:100%;height:220px;object-fit:cover;border:2px solid var(--line);border-radius:16px;margin-top:18px">
      </div>
    </div>
  </div></section>`);
  $("#contactForm").onsubmit=e=>{e.preventDefault();
    let ok=true;
    const mark=(id,good)=>{$(id).closest(".field").classList.toggle("bad",!good);if(!good)ok=false};
    mark("#ctName",$("#ctName").value.trim().length>=2);
    mark("#ctEmail",/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test($("#ctEmail").value.trim()));
    mark("#ctMsg",$("#ctMsg").value.trim().length>=15);
    if(!ok){toast("Please fix the highlighted fields");return}
    const msgs=store.get("messages",[]);
    msgs.unshift({name:$("#ctName").value.trim(),email:$("#ctEmail").value.trim(),topic:$("#ctTopic").value,
      order:$("#ctOrder").value.trim(),msg:$("#ctMsg").value.trim(),date:Date.now()});
    store.set("messages",msgs);
    $("#ctDone").textContent="✓ Message sent — ticket #PN-"+(4200+msgs.length)+". We will reply to "+$("#ctEmail").value.trim()+" within one business day.";
    toast("Message sent — we will be in touch soon");
    e.target.querySelectorAll("input,textarea").forEach(i=>i.value="")};
}
function pageFaq(){
  mount("faq",`<section><div class="wrap" style="max-width:860px">
    <span class="eyebrow">FAQ</span>
    <h1 style="font-size:clamp(1.9rem,4vw,2.8rem)">Questions, answered</h1>
    <p class="lead">Production, shipping, print methods, returns and creator payouts.</p>
    <div class="field" style="margin:24px 0"><label for="faqSearch">Search questions</label>
      <input id="faqSearch" type="search" autocomplete="off"></div>
    <div class="accordion" id="faqList"></div>
    <div class="card" style="padding:28px;text-align:center;margin-top:28px;background:var(--bg2)">
      <h3>Still stuck?</h3><p class="muted" style="margin:8px 0 16px">Our studio support team replies within one business day.</p>
      <a class="btn small" href="contact.html">Contact support</a></div>
  </div></section>`);
  function render(q=""){
    const list=FAQS.filter(([qq,a])=>(qq+" "+a).toLowerCase().includes(q.toLowerCase()));
    $("#faqList").innerHTML=list.length?list.map(([qq,a],i)=>`
      <div class="item ${i===0&&!q?"open":""}"><button class="q" type="button"><span>${esc(qq)}</span><span aria-hidden="true">▾</span></button>
      <div class="a">${esc(a)}</div></div>`).join("")
    :`<div class="card empty"><div class="big">⌕</div><h3>No matching questions</h3><p class="muted" style="margin-top:8px">Try different words, or contact support and ask us directly.</p></div>`;
    $$("#faqList .q").forEach(btn=>btn.onclick=()=>{
      const item=btn.parentElement,was=item.classList.contains("open");
      $$("#faqList .item").forEach(i=>i.classList.remove("open"));
      if(!was)item.classList.add("open")});
  }
  $("#faqSearch").oninput=e=>render(e.target.value.trim());
  render();
}

/* ---------- router ---------- */
const PAGES={index:pageIndex,catalog:pageCatalog,product:pageProduct,designer:pageDesigner,sell:pageSell,
  cart:pageCart,checkout:pageCheckout,login:pageLogin,signup:pageSignup,forgot:pageForgot,
  dashboard:pageDashboard,about:pageAbout,contact:pageContact,faq:pageFaq};
applyTheme();
(PAGES[document.body.dataset.page]||pageIndex)();
