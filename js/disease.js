const diseaseDatabase = {
  rice: {
    'Yellow leaves': {
      disease: 'Rice Yellow Dwarf',
      severity: 'High',
      cause: 'Caused by a virus spread by leafhoppers insects.',
      cure: '1. Remove and burn infected plants immediately.\n2. Spray Imidacloprid 17.8% SL @ 0.3ml per litre of water.\n3. Avoid excess nitrogen fertilizer.\n4. Flood the field for 3 days to kill insects.',
      prevention: 'Use certified disease-free seeds. Spray neem oil every 15 days as a preventive measure.',
      fertilizer: 'Apply Potash (MOP) 60kg per acre to strengthen plant immunity.',
      pesticide: 'Imidacloprid 17.8% SL — Available at Krishi Seva Kendra, Mandya'
    },
    'Brown spots': {
      disease: 'Rice Brown Spot Disease',
      severity: 'Medium',
      cause: 'Fungal infection caused by Bipolaris oryzae, common in nutrient deficient soils.',
      cure: '1. Spray Mancozeb 75% WP @ 2g per litre of water.\n2. Apply proper potash and phosphorus fertilizer.\n3. Ensure proper water drainage in field.',
      prevention: 'Treat seeds with Carbendazim before sowing. Maintain proper spacing between plants.',
      fertilizer: 'Apply NPK 20:20:20 @ 50kg per acre.',
      pesticide: 'Mancozeb 75% WP — Available at Raitha Samparka Kendra, Mandya'
    },
    'Wilting': {
      disease: 'Rice Bacterial Blight',
      severity: 'High',
      cause: 'Caused by bacteria Xanthomonas oryzae, spreads through water and wind.',
      cure: '1. Drain water from field immediately.\n2. Spray Copper Oxychloride 50% WP @ 3g per litre.\n3. Avoid overhead irrigation.\n4. Remove severely infected plants.',
      prevention: 'Use resistant varieties. Avoid excess nitrogen. Keep field clean.',
      fertilizer: 'Apply Zinc Sulphate 25kg per acre to boost immunity.',
      pesticide: 'Copper Oxychloride 50% WP — Available at Sri Lakshmi Agro Center, Mandya'
    },
    'White patches': {
      disease: 'Rice Blast Disease',
      severity: 'High',
      cause: 'Fungal disease caused by Magnaporthe oryzae, most dangerous rice disease.',
      cure: '1. Spray Tricyclazole 75% WP @ 0.6g per litre immediately.\n2. Repeat spray after 10 days.\n3. Avoid excess water in field.',
      prevention: 'Use blast resistant varieties. Do not apply excess nitrogen fertilizer.',
      fertilizer: 'Apply Silica based fertilizer to strengthen leaf walls.',
      pesticide: 'Tricyclazole 75% WP — Available at Bharath Fertilizers, Mandya'
    }
  },
  tomato: {
    'Yellow leaves': {
      disease: 'Tomato Yellow Leaf Curl Virus',
      severity: 'High',
      cause: 'Virus spread by whiteflies. Very common in Karnataka during dry season.',
      cure: '1. Remove infected plants immediately.\n2. Spray Thiamethoxam 25% WG @ 0.3g per litre.\n3. Install yellow sticky traps to catch whiteflies.\n4. Spray neem oil @ 5ml per litre every week.',
      prevention: 'Use virus resistant tomato varieties. Cover seedlings with net for first 3 weeks.',
      fertilizer: 'Apply Calcium Nitrate 1g per litre as foliar spray to boost immunity.',
      pesticide: 'Thiamethoxam 25% WG — Available at Green Gold Agro Shop, Mandya'
    },
    'Brown spots': {
      disease: 'Tomato Early Blight',
      severity: 'Medium',
      cause: 'Fungal disease caused by Alternaria solani. Spreads in warm humid conditions.',
      cure: '1. Remove infected leaves immediately.\n2. Spray Chlorothalonil 75% WP @ 2g per litre.\n3. Avoid wetting leaves while watering.\n4. Repeat spray every 7 days.',
      prevention: 'Maintain proper spacing. Mulch soil to prevent fungal spread from soil.',
      fertilizer: 'Apply NPK 19:19:19 @ 5g per litre as foliar spray.',
      pesticide: 'Chlorothalonil 75% WP — Available at Krishi Seva Kendra, Mandya'
    },
    'Wilting': {
      disease: 'Tomato Fusarium Wilt',
      severity: 'High',
      cause: 'Soil borne fungal disease caused by Fusarium oxysporum.',
      cure: '1. Remove and destroy infected plants.\n2. Drench soil with Carbendazim 50% WP @ 1g per litre.\n3. Do not plant tomato in same field for 2 seasons.',
      prevention: 'Use Fusarium resistant varieties. Treat soil with Trichoderma before planting.',
      fertilizer: 'Apply Potassium Humate 2g per litre to improve soil health.',
      pesticide: 'Carbendazim 50% WP — Available at Raitha Samparka Kendra, Mandya'
    },
    'White patches': {
      disease: 'Tomato Powdery Mildew',
      severity: 'Medium',
      cause: 'Fungal disease caused by Leveillula taurica. Common in dry weather.',
      cure: '1. Spray Sulphur 80% WP @ 2g per litre of water.\n2. Repeat every 10 days.\n3. Improve air circulation by pruning.',
      prevention: 'Avoid overcrowding plants. Spray neem oil preventively every 15 days.',
      fertilizer: 'Apply Magnesium Sulphate 2g per litre as foliar spray.',
      pesticide: 'Sulphur 80% WP — Available at Sri Lakshmi Agro Center, Mandya'
    }
  },
  wheat: {
    'Yellow leaves': {
      disease: 'Wheat Yellow Rust',
      severity: 'High',
      cause: 'Fungal disease caused by Puccinia striiformis. Spreads fast in cool weather.',
      cure: '1. Spray Propiconazole 25% EC @ 1ml per litre immediately.\n2. Repeat after 15 days.\n3. Remove severely infected plants.',
      prevention: 'Use rust resistant wheat varieties. Sow at recommended time.',
      fertilizer: 'Apply Urea 50kg per acre in splits to maintain plant health.',
      pesticide: 'Propiconazole 25% EC — Available at Bharath Fertilizers, Mandya'
    },
    'Brown spots': {
      disease: 'Wheat Leaf Blight',
      severity: 'Medium',
      cause: 'Fungal disease caused by Alternaria triticina.',
      cure: '1. Spray Mancozeb 75% WP @ 2.5g per litre.\n2. Repeat spray after 10 days.\n3. Ensure proper drainage.',
      prevention: 'Use certified seeds. Avoid excess irrigation.',
      fertilizer: 'Apply DAP 50kg per acre at sowing time.',
      pesticide: 'Mancozeb 75% WP — Available at Green Gold Agro Shop, Mandya'
    },
    'Wilting': {
      disease: 'Wheat Root Rot',
      severity: 'High',
      cause: 'Caused by Fusarium and Rhizoctonia fungi in waterlogged soils.',
      cure: '1. Improve drainage immediately.\n2. Spray Copper Oxychloride @ 3g per litre.\n3. Reduce irrigation frequency.',
      prevention: 'Treat seeds with Thiram before sowing. Avoid waterlogging.',
      fertilizer: 'Apply Zinc Sulphate 25kg per acre before sowing.',
      pesticide: 'Thiram 75% WP — Available at Krishi Seva Kendra, Mandya'
    },
    'White patches': {
      disease: 'Wheat Powdery Mildew',
      severity: 'Medium',
      cause: 'Fungal disease caused by Blumeria graminis.',
      cure: '1. Spray Hexaconazole 5% EC @ 2ml per litre.\n2. Repeat after 12 days.\n3. Remove infected tillers.',
      prevention: 'Avoid dense sowing. Use mildew resistant varieties.',
      fertilizer: 'Apply Potash MOP 30kg per acre to strengthen plants.',
      pesticide: 'Hexaconazole 5% EC — Available at Raitha Samparka Kendra, Mandya'
    }
  },
  maize: {
    'Yellow leaves': {
      disease: 'Maize Lethal Necrosis',
      severity: 'High',
      cause: 'Viral disease spread by thrips and other insects.',
      cure: '1. Remove infected plants immediately.\n2. Spray Imidacloprid 17.8% SL @ 0.5ml per litre.\n3. Control insect vectors immediately.',
      prevention: 'Plant early in season. Use certified disease free seeds.',
      fertilizer: 'Apply NPK 20:20:20 to boost plant immunity.',
      pesticide: 'Imidacloprid 17.8% SL — Available at Sri Lakshmi Agro Center, Mandya'
    },
    'Brown spots': {
      disease: 'Maize Grey Leaf Spot',
      severity: 'Medium',
      cause: 'Fungal disease caused by Cercospora zeae-maydis.',
      cure: '1. Spray Azoxystrobin 23% SC @ 1ml per litre.\n2. Remove lower infected leaves.\n3. Improve air circulation.',
      prevention: 'Rotate crops every season. Use resistant hybrid varieties.',
      fertilizer: 'Apply Urea 60kg per acre in two splits.',
      pesticide: 'Azoxystrobin 23% SC — Available at Bharath Fertilizers, Mandya'
    },
    'Wilting': {
      disease: 'Maize Stalk Rot',
      severity: 'High',
      cause: 'Caused by Fusarium and Pythium fungi in wet soils.',
      cure: '1. Improve field drainage.\n2. Spray Copper Oxychloride @ 3g per litre.\n3. Harvest early if severely infected.',
      prevention: 'Avoid waterlogging. Treat seeds before sowing.',
      fertilizer: 'Apply Potash 60kg per acre to prevent stalk weakness.',
      pesticide: 'Copper Oxychloride 50% WP — Available at Green Gold Agro Shop, Mandya'
    },
    'White patches': {
      disease: 'Maize Downy Mildew',
      severity: 'High',
      cause: 'Fungal disease caused by Peronosclerospora sorghi.',
      cure: '1. Remove infected plants immediately.\n2. Spray Metalaxyl 8% + Mancozeb 64% WP @ 2.5g per litre.\n3. Repeat every 10 days.',
      prevention: 'Treat seeds with Metalaxyl. Use resistant varieties.',
      fertilizer: 'Apply DAP 50kg per acre at sowing.',
      pesticide: 'Metalaxyl + Mancozeb WP — Available at Krishi Seva Kendra, Mandya'
    }
  },
  sugarcane: {
    'Yellow leaves': {
      disease: 'Sugarcane Yellow Leaf Disease',
      severity: 'High',
      cause: 'Caused by Sugarcane Yellow Leaf Virus spread by aphids. Very common in Mandya.',
      cure: '1. Remove and destroy infected ratoons.\n2. Spray Dimethoate 30% EC @ 2ml per litre to control aphids.\n3. Use disease free setts for planting.\n4. Avoid ratooning infected crop.',
      prevention: 'Use hot water treated setts before planting. Plant resistant varieties like Co 86032.',
      fertilizer: 'Apply NPK 250:62:125 kg per acre as recommended for Mandya sugarcane.',
      pesticide: 'Dimethoate 30% EC — Available at Mandya District Cooperative Sugar Factory Agro Center'
    },
    'Brown spots': {
      disease: 'Sugarcane Brown Spot',
      severity: 'Medium',
      cause: 'Fungal disease caused by Cercospora longipes. Common during rainy season in Mandya.',
      cure: '1. Spray Mancozeb 75% WP @ 2.5g per litre.\n2. Remove dried leaves from base.\n3. Improve drainage in waterlogged areas.',
      prevention: 'Maintain proper spacing. Remove dry leaves regularly.',
      fertilizer: 'Apply Potash MOP 60kg per acre to strengthen cane.',
      pesticide: 'Mancozeb 75% WP — Available at Raitha Samparka Kendra, Mandya'
    },
    'Wilting': {
      disease: 'Sugarcane Wilt Disease',
      severity: 'High',
      cause: 'Caused by Fusarium sacchari fungus. Spreads through infected setts and soil.',
      cure: '1. Remove wilted clumps immediately.\n2. Treat soil with Carbendazim 1g per litre.\n3. Avoid using setts from infected field.\n4. Contact Mandya Sugar Factory for resistant varieties.',
      prevention: 'Use hot water treated setts. Avoid planting in same field repeatedly.',
      fertilizer: 'Apply Zinc Sulphate 25kg per acre before planting.',
      pesticide: 'Carbendazim 50% WP — Available at Sri Lakshmi Agro Center, Mandya'
    },
    'White patches': {
      disease: 'Sugarcane Powdery Mildew',
      severity: 'Medium',
      cause: 'Fungal disease appearing during dry cool weather in Mandya region.',
      cure: '1. Spray Sulphur 80% WP @ 3g per litre.\n2. Repeat every 15 days.\n3. Remove heavily infected leaves.',
      prevention: 'Maintain proper row spacing for air circulation.',
      fertilizer: 'Apply Magnesium Sulphate 2g per litre as foliar spray.',
      pesticide: 'Sulphur 80% WP — Available at Bharath Fertilizers, Mandya'
    }
  },
  ragi: {
    'Yellow leaves': {
      disease: 'Ragi Blast Disease',
      severity: 'High',
      cause: 'Fungal disease caused by Magnaporthe grisea. Most serious disease of Ragi in Karnataka.',
      cure: '1. Spray Tricyclazole 75% WP @ 0.6g per litre immediately.\n2. Repeat after 10 days.\n3. Drain excess water from field.',
      prevention: 'Use GPU 28 or GPU 67 blast resistant varieties. Avoid excess nitrogen.',
      fertilizer: 'Apply NPK 40:20:20 kg per acre for Ragi in Mandya region.',
      pesticide: 'Tricyclazole 75% WP — Available at Krishi Seva Kendra, Mandya'
    },
    'Brown spots': {
      disease: 'Ragi Leaf Blight',
      severity: 'Medium',
      cause: 'Fungal disease caused by Helminthosporium nodulosum.',
      cure: '1. Spray Mancozeb 75% WP @ 2g per litre.\n2. Remove infected leaves.\n3. Repeat every 10 days.',
      prevention: 'Treat seeds with Thiram 3g per kg before sowing.',
      fertilizer: 'Apply Urea 40kg per acre in two splits.',
      pesticide: 'Mancozeb 75% WP — Available at Raitha Samparka Kendra, Mandya'
    },
    'Wilting': {
      disease: 'Ragi Foot Rot',
      severity: 'High',
      cause: 'Caused by Sclerotium rolfsii fungus in wet soils.',
      cure: '1. Remove infected plants.\n2. Drench soil with Carbendazim 1g per litre.\n3. Improve drainage.',
      prevention: 'Avoid waterlogging. Treat seeds before sowing.',
      fertilizer: 'Apply Zinc Sulphate 10kg per acre before sowing.',
      pesticide: 'Carbendazim 50% WP — Available at Green Gold Agro Shop, Mandya'
    },
    'White patches': {
      disease: 'Ragi Downy Mildew',
      severity: 'High',
      cause: 'Fungal disease caused by Sclerospora graminicola.',
      cure: '1. Remove infected plants immediately.\n2. Spray Metalaxyl + Mancozeb @ 2.5g per litre.\n3. Repeat every 10 days.',
      prevention: 'Treat seeds with Metalaxyl 6g per kg. Use resistant varieties.',
      fertilizer: 'Apply DAP 40kg per acre at sowing.',
      pesticide: 'Metalaxyl + Mancozeb — Available at Sri Lakshmi Agro Center, Mandya'
    }
  },
  coconut: {
    'Yellow leaves': {
      disease: 'Coconut Yellow Leaf Disease',
      severity: 'High',
      cause: 'Caused by phytoplasma spread by insects. Common in Mandya coconut gardens.',
      cure: '1. Remove and burn severely infected palms.\n2. Inject Oxytetracycline 500mg per palm through trunk.\n3. Spray Imidacloprid to control vector insects.\n4. Contact Department of Agriculture Mandya for support.',
      prevention: 'Use healthy seedlings from certified nurseries. Control insect vectors.',
      fertilizer: 'Apply NPK 500:320:200 grams per palm per year as per Karnataka recommendation.',
      pesticide: 'Imidacloprid 17.8% SL — Available at Bharath Fertilizers, Mandya'
    },
    'Brown spots': {
      disease: 'Coconut Leaf Blight',
      severity: 'Medium',
      cause: 'Fungal disease caused by Pestalotiopsis palmarum during humid weather.',
      cure: '1. Remove infected fronds.\n2. Spray Copper Oxychloride 3g per litre on crown.\n3. Repeat every 15 days.',
      prevention: 'Avoid water stagnation near palm base. Apply proper nutrition.',
      fertilizer: 'Apply Organic compost 25kg per palm yearly.',
      pesticide: 'Copper Oxychloride 50% WP — Available at Krishi Seva Kendra, Mandya'
    },
    'Wilting': {
      disease: 'Coconut Root Wilt',
      severity: 'High',
      cause: 'Caused by phytoplasma affecting roots. Serious disease in South Karnataka.',
      cure: '1. No complete cure available.\n2. Apply balanced fertilizer to delay spread.\n3. Remove and burn severely affected palms.\n4. Contact UAS Bangalore for expert advice.',
      prevention: 'Use disease free seedlings. Maintain proper drainage around palm.',
      fertilizer: 'Apply NPK + Magnesium Sulphate mixture as per soil test results.',
      pesticide: 'Contact Raitha Samparka Kendra Mandya for guidance'
    },
    'White patches': {
      disease: 'Coconut Mealy Bug Infestation',
      severity: 'Medium',
      cause: 'Caused by Maconellicoccus hirsutus mealybug insects on coconut bunches.',
      cure: '1. Spray Profenofos 50% EC @ 2ml per litre on bunches.\n2. Release Cryptolaemus beetles for biological control.\n3. Repeat spray after 15 days.',
      prevention: 'Inspect palms monthly. Remove ant colonies that protect mealybugs.',
      fertilizer: 'Apply Potash MOP 500g per palm to strengthen fruit bunches.',
      pesticide: 'Profenofos 50% EC — Available at Green Gold Agro Shop, Mandya'
    }
  },
  banana: {
    'Yellow leaves': {
      disease: 'Banana Panama Wilt',
      severity: 'High',
      cause: 'Caused by Fusarium oxysporum cubense fungus. Very destructive in Mandya banana farms.',
      cure: '1. Remove and destroy infected plants immediately.\n2. Do not plant banana in same field for 5 years.\n3. Drench soil with Carbendazim 1g per litre.\n4. Contact Horticulture Department Mandya for resistant varieties.',
      prevention: 'Use tissue culture plants. Plant resistant variety Grand Naine.',
      fertilizer: 'Apply NPK 200:60:300 grams per plant per year.',
      pesticide: 'Carbendazim 50% WP — Available at Sri Lakshmi Agro Center, Mandya'
    },
    'Brown spots': {
      disease: 'Banana Sigatoka Leaf Spot',
      severity: 'Medium',
      cause: 'Fungal disease caused by Mycosphaerella musicola. Common in Mandya humid conditions.',
      cure: '1. Remove infected leaves immediately.\n2. Spray Propiconazole 25% EC @ 1ml per litre.\n3. Repeat every 14 days.\n4. Improve air circulation by removing extra suckers.',
      prevention: 'Remove old leaves regularly. Maintain proper plant spacing of 1.8m x 1.8m.',
      fertilizer: 'Apply Potassium Sulphate 300g per plant to strengthen leaves.',
      pesticide: 'Propiconazole 25% EC — Available at Bharath Fertilizers, Mandya'
    },
    'Wilting': {
      disease: 'Banana Bacterial Wilt',
      severity: 'High',
      cause: 'Caused by Xanthomonas campestris bacteria. Spreads through infected tools and insects.',
      cure: '1. Remove and burn infected plants.\n2. Disinfect all tools with bleach after use.\n3. No chemical cure available — removal is only option.',
      prevention: 'Use clean planting material. Disinfect cutting tools regularly.',
      fertilizer: 'Apply Organic manure 10kg per plant to keep soil healthy.',
      pesticide: 'Contact Raitha Samparka Kendra Mandya immediately for support'
    },
    'White patches': {
      disease: 'Banana Mealybug Wilt',
      severity: 'Medium',
      cause: 'Caused by Pentalonia nigronervosa mealybug which also spreads Banana Bunchy Top Virus.',
      cure: '1. Spray Chlorpyrifos 20% EC @ 2.5ml per litre on pseudostem base.\n2. Remove ant colonies near plants.\n3. Repeat spray every 21 days.',
      prevention: 'Inspect plants weekly. Use yellow sticky traps around farm.',
      fertilizer: 'Apply NPK 19:19:19 foliar spray monthly.',
      pesticide: 'Chlorpyrifos 20% EC — Available at Krishi Seva Kendra, Mandya'
    }
  },
  areca: {
    'Yellow leaves': {
      disease: 'Areca Nut Yellow Leaf Disease',
      severity: 'High',
      cause: 'Caused by phytoplasma. Spreading rapidly in Hassan and Mandya areca gardens.',
      cure: '1. No complete cure — manage with nutrition.\n2. Apply balanced fertilizer immediately.\n3. Inject Oxytetracycline through trunk.\n4. Contact Department of Horticulture Mandya.',
      prevention: 'Use healthy seedlings. Control leafhopper insects that spread disease.',
      fertilizer: 'Apply NPK 100:40:140 grams per palm per year with Magnesium Sulphate 50g.',
      pesticide: 'Imidacloprid 17.8% SL — Available at Green Gold Agro Shop, Mandya'
    },
    'Brown spots': {
      disease: 'Areca Nut Leaf Spot',
      severity: 'Medium',
      cause: 'Fungal disease caused by Colletotrichum gloeosporioides during rainy season.',
      cure: '1. Spray Copper Oxychloride 3g per litre on crown and leaves.\n2. Repeat every 15 days during monsoon.\n3. Remove severely infected fronds.',
      prevention: 'Apply Bordeaux mixture 1% before monsoon every year.',
      fertilizer: 'Apply Organic compost 20kg per palm yearly.',
      pesticide: 'Copper Oxychloride 50% WP — Available at Bharath Fertilizers, Mandya'
    },
    'Wilting': {
      disease: 'Areca Nut Bud Rot',
      severity: 'High',
      cause: 'Caused by Phytophthora palmivora fungus. Very serious during heavy rains in Mandya.',
      cure: '1. Remove infected crown immediately.\n2. Apply Bordeaux paste on cut area.\n3. Spray Metalaxyl + Mancozeb @ 2.5g per litre on crown.\n4. Repeat every 15 days during rainy season.',
      prevention: 'Apply preventive Bordeaux mixture spray before monsoon. Improve drainage.',
      fertilizer: 'Apply Potash MOP 140g per palm to strengthen crown.',
      pesticide: 'Metalaxyl + Mancozeb — Available at Raitha Samparka Kendra, Mandya'
    },
    'White patches': {
      disease: 'Areca Nut Inflorescence Dieback',
      severity: 'Medium',
      cause: 'Caused by Colletotrichum and Fusarium fungi attacking flowers and young nuts.',
      cure: '1. Remove infected inflorescence.\n2. Spray Carbendazim 1g per litre on flowers.\n3. Repeat every 10 days.',
      prevention: 'Spray preventively during flowering season every year.',
      fertilizer: 'Apply Boron 0.2g per litre as foliar spray during flowering.',
      pesticide: 'Carbendazim 50% WP — Available at Sri Lakshmi Agro Center, Mandya'
    }
  },
  cotton: {
    'Yellow leaves': {
      disease: 'Cotton Yellow Mosaic Virus',
      severity: 'High',
      cause: 'Viral disease spread by whiteflies.',
      cure: '1. Remove infected plants.\n2. Spray Thiamethoxam 25% WG @ 0.3g per litre.\n3. Install yellow sticky traps.',
      prevention: 'Use Bt cotton varieties. Control whitefly population early.',
      fertilizer: 'Apply NPK 20:20:20 foliar spray weekly.',
      pesticide: 'Thiamethoxam 25% WG — Available at Raitha Samparka Kendra, Mandya'
    },
    'Brown spots': {
      disease: 'Cotton Alternaria Leaf Spot',
      severity: 'Medium',
      cause: 'Fungal disease caused by Alternaria macrospora.',
      cure: '1. Spray Mancozeb 75% WP @ 2g per litre.\n2. Remove infected leaves.\n3. Repeat every 10 days.',
      prevention: 'Avoid excess moisture. Maintain proper plant spacing.',
      fertilizer: 'Apply Calcium Nitrate 1g per litre as foliar spray.',
      pesticide: 'Mancozeb 75% WP — Available at Sri Lakshmi Agro Center, Mandya'
    },
    'Wilting': {
      disease: 'Cotton Fusarium Wilt',
      severity: 'High',
      cause: 'Soil borne fungal disease very common in Karnataka cotton fields.',
      cure: '1. Remove wilted plants.\n2. Drench soil with Carbendazim 1g per litre.\n3. Avoid replanting cotton in same field.',
      prevention: 'Use wilt resistant varieties. Treat seeds before sowing.',
      fertilizer: 'Apply Potassium Humate 2g per litre to improve soil health.',
      pesticide: 'Carbendazim 50% WP — Available at Bharath Fertilizers, Mandya'
    },
    'White patches': {
      disease: 'Cotton Powdery Mildew',
      severity: 'Medium',
      cause: 'Fungal disease caused by Leveillula taurica.',
      cure: '1. Spray Sulphur 80% WP @ 3g per litre.\n2. Repeat every 10 days.\n3. Prune dense areas for air flow.',
      prevention: 'Avoid overcrowding. Spray neem oil every 15 days.',
      fertilizer: 'Apply Magnesium Sulphate 2g per litre as foliar spray.',
      pesticide: 'Sulphur 80% WP — Available at Green Gold Agro Shop, Mandya'
    }
  }
};

function previewImage(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) {
    const img = document.getElementById('preview-img');
    img.src = e.target.result;
    img.style.display = 'block';
    showDiseaseForm();
  };
  reader.readAsDataURL(file);
}

function showDiseaseForm() {
  const uploadArea = document.getElementById('upload-area');
  const old = document.getElementById('disease-form');
  if (old) old.remove();

  const form = document.createElement('div');
  form.id = 'disease-form';
  form.style.cssText = 'margin-top:24px;';
  form.innerHTML = `
    <div class="form-group">
      <label style="font-size:0.88rem;font-weight:600;color:#3d5a3d;display:block;margin-bottom:8px;">🌾 Which crop is this?</label>
      <select class="crop-select" id="form-crop" style="margin-bottom:0;">
        <option value="">-- Select Crop --</option>
        <option value="rice">Rice (ಭತ್ತ)</option>
        <option value="sugarcane">Sugarcane (ಕಬ್ಬು)</option>
        <option value="ragi">Ragi (ರಾಗಿ)</option>
        <option value="coconut">Coconut (ತೆಂಗಿನಕಾಯಿ)</option>
        <option value="banana">Banana (ಬಾಳೆ)</option>
        <option value="areca">Areca Nut (ಅಡಿಕೆ)</option>
        <option value="tomato">Tomato (ಟೊಮೇಟೊ)</option>
        <option value="maize">Maize (ಜೋಳ)</option>
        <option value="wheat">Wheat (ಗೋಧಿ)</option>
        <option value="cotton">Cotton (ಹತ್ತಿ)</option>
      </select>
    </div>
    <div class="form-group" style="margin-top:16px;">
      <label style="font-size:0.88rem;font-weight:600;color:#3d5a3d;display:block;margin-bottom:8px;">🎨 What do you see on the plant?</label>
      <select class="crop-select" id="form-symptom" style="margin-bottom:0;">
        <option value="">-- Select Symptom --</option>
        <option value="Yellow leaves">Yellow Leaves</option>
        <option value="Brown spots">Brown Spots</option>
        <option value="Wilting">Wilting / Drooping</option>
        <option value="White patches">White Patches</option>
      </select>
    </div>
    <button class="analyze-btn visible" onclick="analyzePlant()" style="margin-top:20px;">🔬 Identify Disease</button>
  `;

  uploadArea.parentNode.appendChild(form);
}

function analyzePlant() {
  const crop = document.getElementById('form-crop').value;
  const symptom = document.getElementById('form-symptom').value;

  if (!crop || !symptom) {
    alert('Please select both crop and symptom.');
    return;
  }

  const result = diseaseDatabase[crop][symptom];

  if (!result) {
    alert('No data found for this combination. Please try another.');
    return;
  }

  document.getElementById('result-disease').textContent = result.disease;
  document.getElementById('result-cause').textContent = result.cause;
  document.getElementById('result-cure').textContent = result.cure;
  document.getElementById('result-prevention').textContent = result.prevention;
  document.getElementById('result-fertilizer').textContent = result.fertilizer + '\n\nRecommended Pesticide: ' + result.pesticide;

  const badge = document.getElementById('result-severity');
  badge.textContent = result.severity;
  badge.className = 'severity-badge';
  if (result.severity === 'High') badge.classList.add('severity-high');
  else if (result.severity === 'Medium') badge.classList.add('severity-medium');
  else badge.classList.add('severity-low');

  document.getElementById('result-card').classList.add('visible');
  document.getElementById('result-card').scrollIntoView({ behavior: 'smooth' });
}