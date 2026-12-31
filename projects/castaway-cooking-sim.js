/* Auto-synced from portfolio-workspace/projects/castaway-cooking/scripts/cooking_simulator.py */
(function () {
  "use strict";

  const TASTES = ["sweet", "salty", "sour", "umami", "spicy", "bitter"];
  const TASTE_KO = {"sweet": "단맛", "salty": "짠맛", "sour": "신맛", "umami": "감칠맛", "spicy": "매운맛", "bitter": "쓴맛"};
  const MAIN_CATS = new Set(["fish", "meat", "insect", "fruit", "veg", "mushroom", "grain"]);
  const CAT_KO = {"fish": "어류·해산물", "meat": "육류", "insect": "곤충", "fruit": "과일", "veg": "채소·산나물", "mushroom": "버섯", "grain": "곡물·견과", "seasoning": "약초·양념"};
  const CAT_ORDER = ["all", "fish", "meat", "insect", "fruit", "veg", "mushroom", "grain", "seasoning"];
  const METHOD_KO = {"grill": "굽기", "boil": "끓이기", "braise": "조리기", "stirfry": "볶기", "steam": "찌기"};
  const METHOD_SUFFIX = {"grill": "구이", "boil": "전골", "braise": "조림", "stirfry": "볶음", "steam": "찜"};
  const TIER_KO = {"basic": "기본 요리", "mid": "복합 요리", "hard": "고급 · 어려운 요리"};

  const INGREDIENTS = [{"id": "horse_mackerel", "name": "은빛 전갱이", "cat": "fish", "tastes": {"sweet": 0, "salty": 1, "sour": 0, "umami": 3, "spicy": 0, "bitter": 0}, "aroma": "sea", "processed": false}, {"id": "red_bream", "name": "붉은 도미", "cat": "fish", "tastes": {"sweet": 1, "salty": 1, "sour": 0, "umami": 4, "spicy": 0, "bitter": 0}, "aroma": "sea", "processed": false}, {"id": "sea_crab", "name": "바닷게", "cat": "fish", "tastes": {"sweet": 2, "salty": 1, "sour": 0, "umami": 3, "spicy": 0, "bitter": 0}, "aroma": "sea", "processed": false}, {"id": "squid", "name": "오징어", "cat": "fish", "tastes": {"sweet": 1, "salty": 1, "sour": 0, "umami": 3, "spicy": 0, "bitter": 0}, "aroma": "sea", "processed": false}, {"id": "giant_clam", "name": "대왕 조개", "cat": "fish", "tastes": {"sweet": 1, "salty": 2, "sour": 0, "umami": 4, "spicy": 0, "bitter": 0}, "aroma": "sea", "processed": false}, {"id": "kelp", "name": "다시마", "cat": "fish", "tastes": {"sweet": 0, "salty": 2, "sour": 0, "umami": 3, "spicy": 0, "bitter": 0}, "aroma": "sea", "processed": false}, {"id": "river_trout", "name": "민물 송어", "cat": "fish", "tastes": {"sweet": 1, "salty": 0, "sour": 0, "umami": 3, "spicy": 0, "bitter": 0}, "aroma": "fresh", "processed": false}, {"id": "valley_shrimp", "name": "민물 새우", "cat": "fish", "tastes": {"sweet": 2, "salty": 0, "sour": 0, "umami": 3, "spicy": 0, "bitter": 0}, "aroma": "fresh", "processed": false}, {"id": "smelt", "name": "겨울 빙어", "cat": "fish", "tastes": {"sweet": 1, "salty": 0, "sour": 0, "umami": 3, "spicy": 0, "bitter": 1}, "aroma": "fresh", "processed": false}, {"id": "salted_mackerel", "name": "염장 전갱이", "cat": "fish", "tastes": {"sweet": 0, "salty": 3, "sour": 0, "umami": 4, "spicy": 0, "bitter": 0}, "aroma": "sea", "processed": true}, {"id": "boar_meat", "name": "멧돼지 살코기", "cat": "meat", "tastes": {"sweet": 0, "salty": 0, "sour": 0, "umami": 4, "spicy": 0, "bitter": 0}, "aroma": "savory", "processed": false}, {"id": "boar_rib", "name": "멧돼지 갈비", "cat": "meat", "tastes": {"sweet": 1, "salty": 0, "sour": 0, "umami": 4, "spicy": 0, "bitter": 0}, "aroma": "savory", "processed": false}, {"id": "pheasant", "name": "야생 꿩고기", "cat": "meat", "tastes": {"sweet": 1, "salty": 0, "sour": 0, "umami": 3, "spicy": 0, "bitter": 0}, "aroma": "savory", "processed": false}, {"id": "wild_bird", "name": "산새 고기", "cat": "meat", "tastes": {"sweet": 0, "salty": 0, "sour": 0, "umami": 3, "spicy": 0, "bitter": 0}, "aroma": "savory", "processed": false}, {"id": "wild_rabbit", "name": "토끼고기", "cat": "meat", "tastes": {"sweet": 1, "salty": 0, "sour": 0, "umami": 3, "spicy": 0, "bitter": 0}, "aroma": "savory", "processed": false}, {"id": "bird_egg", "name": "들새 알", "cat": "meat", "tastes": {"sweet": 1, "salty": 0, "sour": 0, "umami": 2, "spicy": 0, "bitter": 0}, "aroma": "nutty", "processed": false}, {"id": "smoked_boar", "name": "훈제 멧돼지 고기", "cat": "meat", "tastes": {"sweet": 0, "salty": 1, "sour": 0, "umami": 5, "spicy": 0, "bitter": 0}, "aroma": "smoke", "processed": true}, {"id": "salted_jerky", "name": "염장 육포", "cat": "meat", "tastes": {"sweet": 0, "salty": 3, "sour": 0, "umami": 4, "spicy": 0, "bitter": 0}, "aroma": "smoke", "processed": true}, {"id": "grasshopper", "name": "들판 메뚜기", "cat": "insect", "tastes": {"sweet": 1, "salty": 0, "sour": 0, "umami": 2, "spicy": 0, "bitter": 0}, "aroma": "nutty", "processed": false}, {"id": "palm_larva", "name": "야자 바구미 애벌레", "cat": "insect", "tastes": {"sweet": 2, "salty": 0, "sour": 0, "umami": 3, "spicy": 0, "bitter": 0}, "aroma": "nutty", "processed": false}, {"id": "beetle_grub", "name": "참나무 굼벵이", "cat": "insect", "tastes": {"sweet": 1, "salty": 0, "sour": 0, "umami": 3, "spicy": 0, "bitter": 0}, "aroma": "nutty", "processed": false}, {"id": "cricket", "name": "바위 귀뚜라미", "cat": "insect", "tastes": {"sweet": 0, "salty": 0, "sour": 0, "umami": 2, "spicy": 0, "bitter": 1}, "aroma": "nutty", "processed": false}, {"id": "honey_ant", "name": "꿀개미", "cat": "insect", "tastes": {"sweet": 3, "salty": 0, "sour": 1, "umami": 1, "spicy": 0, "bitter": 0}, "aroma": "honey", "processed": false}, {"id": "smoked_cricket", "name": "훈제 귀뚜라미", "cat": "insect", "tastes": {"sweet": 0, "salty": 1, "sour": 0, "umami": 4, "spicy": 0, "bitter": 0}, "aroma": "smoke", "processed": true}, {"id": "wild_apple", "name": "야생 사과", "cat": "fruit", "tastes": {"sweet": 3, "salty": 0, "sour": 1, "umami": 0, "spicy": 0, "bitter": 0}, "aroma": "apple", "processed": false}, {"id": "raspberry", "name": "산딸기", "cat": "fruit", "tastes": {"sweet": 3, "salty": 0, "sour": 2, "umami": 0, "spicy": 0, "bitter": 0}, "aroma": "berry", "processed": false}, {"id": "wild_citrus", "name": "야생 감귤", "cat": "fruit", "tastes": {"sweet": 2, "salty": 0, "sour": 3, "umami": 0, "spicy": 0, "bitter": 0}, "aroma": "citrus", "processed": false}, {"id": "coconut", "name": "코코넛 과육", "cat": "fruit", "tastes": {"sweet": 3, "salty": 0, "sour": 0, "umami": 1, "spicy": 0, "bitter": 0}, "aroma": "coconut", "processed": false}, {"id": "wild_fig", "name": "야생 무화과", "cat": "fruit", "tastes": {"sweet": 4, "salty": 0, "sour": 0, "umami": 0, "spicy": 0, "bitter": 0}, "aroma": "berry", "processed": false}, {"id": "wild_pear", "name": "돌배", "cat": "fruit", "tastes": {"sweet": 3, "salty": 0, "sour": 1, "umami": 0, "spicy": 0, "bitter": 0}, "aroma": "apple", "processed": false}, {"id": "tart_plum", "name": "산자두", "cat": "fruit", "tastes": {"sweet": 2, "salty": 0, "sour": 3, "umami": 0, "spicy": 0, "bitter": 0}, "aroma": "berry", "processed": false}, {"id": "wild_banana", "name": "섬 바나나", "cat": "fruit", "tastes": {"sweet": 4, "salty": 0, "sour": 0, "umami": 0, "spicy": 0, "bitter": 0}, "aroma": "coconut", "processed": false}, {"id": "citrus_vinegar", "name": "감귤식초", "cat": "fruit", "tastes": {"sweet": 2, "salty": 0, "sour": 4, "umami": 0, "spicy": 0, "bitter": 0}, "aroma": "ferment", "processed": true}, {"id": "bitter_greens", "name": "쌉쌀한 산나물", "cat": "veg", "tastes": {"sweet": 0, "salty": 0, "sour": 0, "umami": 1, "spicy": 0, "bitter": 3}, "aroma": "herb", "processed": false}, {"id": "wild_onion", "name": "야생 달래", "cat": "veg", "tastes": {"sweet": 1, "salty": 0, "sour": 0, "umami": 1, "spicy": 2, "bitter": 0}, "aroma": "garlic", "processed": false}, {"id": "cave_root", "name": "동굴 뿌리", "cat": "veg", "tastes": {"sweet": 2, "salty": 0, "sour": 0, "umami": 1, "spicy": 0, "bitter": 1}, "aroma": "earthy", "processed": false}, {"id": "fern", "name": "산 고사리", "cat": "veg", "tastes": {"sweet": 0, "salty": 0, "sour": 0, "umami": 2, "spicy": 0, "bitter": 1}, "aroma": "earthy", "processed": false}, {"id": "wild_cabbage", "name": "섬 양배추", "cat": "veg", "tastes": {"sweet": 2, "salty": 0, "sour": 0, "umami": 1, "spicy": 0, "bitter": 0}, "aroma": "fresh", "processed": false}, {"id": "wild_radish", "name": "야생 무", "cat": "veg", "tastes": {"sweet": 2, "salty": 0, "sour": 0, "umami": 0, "spicy": 1, "bitter": 0}, "aroma": "fresh", "processed": false}, {"id": "bamboo_shoot", "name": "죽순", "cat": "veg", "tastes": {"sweet": 1, "salty": 0, "sour": 0, "umami": 2, "spicy": 0, "bitter": 1}, "aroma": "fresh", "processed": false}, {"id": "sea_fennel", "name": "바닷가 갯나물", "cat": "veg", "tastes": {"sweet": 0, "salty": 1, "sour": 0, "umami": 1, "spicy": 0, "bitter": 1}, "aroma": "sea", "processed": false}, {"id": "wild_yam", "name": "야생 마", "cat": "veg", "tastes": {"sweet": 2, "salty": 0, "sour": 0, "umami": 1, "spicy": 0, "bitter": 0}, "aroma": "earthy", "processed": false}, {"id": "forest_shroom", "name": "숲 갈색버섯", "cat": "mushroom", "tastes": {"sweet": 0, "salty": 0, "sour": 0, "umami": 3, "spicy": 0, "bitter": 0}, "aroma": "mushroom", "processed": false}, {"id": "oyster_shroom", "name": "느타리버섯", "cat": "mushroom", "tastes": {"sweet": 1, "salty": 0, "sour": 0, "umami": 3, "spicy": 0, "bitter": 0}, "aroma": "mushroom", "processed": false}, {"id": "cave_black_shroom", "name": "동굴 흑버섯", "cat": "mushroom", "tastes": {"sweet": 0, "salty": 0, "sour": 0, "umami": 4, "spicy": 0, "bitter": 1}, "aroma": "mushroom", "processed": false}, {"id": "pine_shroom", "name": "소나무 송이", "cat": "mushroom", "tastes": {"sweet": 1, "salty": 0, "sour": 0, "umami": 4, "spicy": 0, "bitter": 0}, "aroma": "pine", "processed": false}, {"id": "golden_truffle", "name": "황금 송로", "cat": "mushroom", "tastes": {"sweet": 1, "salty": 0, "sour": 0, "umami": 5, "spicy": 0, "bitter": 0}, "aroma": "truffle", "processed": false}, {"id": "bitter_shroom", "name": "쓴 갓버섯", "cat": "mushroom", "tastes": {"sweet": 0, "salty": 0, "sour": 0, "umami": 2, "spicy": 0, "bitter": 3}, "aroma": "mushroom", "processed": false}, {"id": "dried_shroom", "name": "훈연 건버섯", "cat": "mushroom", "tastes": {"sweet": 0, "salty": 0, "sour": 0, "umami": 5, "spicy": 0, "bitter": 0}, "aroma": "smoke", "processed": true}, {"id": "wild_wheat", "name": "야생 밀 반죽", "cat": "grain", "tastes": {"sweet": 1, "salty": 0, "sour": 0, "umami": 1, "spicy": 0, "bitter": 0}, "aroma": "nutty", "processed": false}, {"id": "wild_rice", "name": "야생 벼", "cat": "grain", "tastes": {"sweet": 2, "salty": 0, "sour": 0, "umami": 1, "spicy": 0, "bitter": 0}, "aroma": "nutty", "processed": false}, {"id": "acorn", "name": "도토리 묵가루", "cat": "grain", "tastes": {"sweet": 0, "salty": 0, "sour": 0, "umami": 1, "spicy": 0, "bitter": 2}, "aroma": "nutty", "processed": false}, {"id": "chestnut", "name": "산밤", "cat": "grain", "tastes": {"sweet": 3, "salty": 0, "sour": 0, "umami": 1, "spicy": 0, "bitter": 0}, "aroma": "nutty", "processed": false}, {"id": "pine_nut", "name": "잣", "cat": "grain", "tastes": {"sweet": 1, "salty": 0, "sour": 0, "umami": 2, "spicy": 0, "bitter": 0}, "aroma": "pine", "processed": false}, {"id": "wild_bean", "name": "야생 콩", "cat": "grain", "tastes": {"sweet": 1, "salty": 0, "sour": 0, "umami": 2, "spicy": 0, "bitter": 0}, "aroma": "nutty", "processed": false}, {"id": "sea_salt", "name": "바닷소금", "cat": "seasoning", "tastes": {"sweet": 0, "salty": 3, "sour": 0, "umami": 0, "spicy": 0, "bitter": 0}, "aroma": "sea", "processed": false}, {"id": "rock_salt", "name": "동굴 암염", "cat": "seasoning", "tastes": {"sweet": 0, "salty": 4, "sour": 0, "umami": 1, "spicy": 0, "bitter": 0}, "aroma": "earthy", "processed": false}, {"id": "wild_honey", "name": "야생 벌꿀", "cat": "seasoning", "tastes": {"sweet": 4, "salty": 0, "sour": 0, "umami": 0, "spicy": 0, "bitter": 0}, "aroma": "honey", "processed": false}, {"id": "wild_chili", "name": "야생 고추", "cat": "seasoning", "tastes": {"sweet": 0, "salty": 0, "sour": 0, "umami": 0, "spicy": 4, "bitter": 0}, "aroma": "pepper", "processed": false}, {"id": "wild_garlic", "name": "산마늘", "cat": "seasoning", "tastes": {"sweet": 0, "salty": 0, "sour": 0, "umami": 1, "spicy": 3, "bitter": 0}, "aroma": "garlic", "processed": false}, {"id": "tea_leaf", "name": "덖은 찻잎", "cat": "seasoning", "tastes": {"sweet": 0, "salty": 0, "sour": 0, "umami": 1, "spicy": 0, "bitter": 3}, "aroma": "tea", "processed": false}, {"id": "wild_herb", "name": "야생 허브", "cat": "seasoning", "tastes": {"sweet": 0, "salty": 0, "sour": 0, "umami": 0, "spicy": 0, "bitter": 1}, "aroma": "herb", "processed": false}, {"id": "medicinal_root", "name": "섬 약초 뿌리", "cat": "seasoning", "tastes": {"sweet": 1, "salty": 0, "sour": 0, "umami": 0, "spicy": 0, "bitter": 3}, "aroma": "herb", "processed": false}, {"id": "aged_soy", "name": "간장", "cat": "seasoning", "tastes": {"sweet": 0, "salty": 2, "sour": 0, "umami": 3, "spicy": 0, "bitter": 0}, "aroma": "ferment", "processed": true}];
  const ING_BY_ID = Object.fromEntries(INGREDIENTS.map((x) => [x.id, x]));
  const PROFILES = {"savory_grill": {"tier": "basic", "core": {"umami": [5, 6, 8, 12], "salty": [2, 3, 4, 7]}, "clash": {"sweet": 4, "sour": 3, "bitter": 4}, "good_aromas": ["garlic", "pepper", "pine", "roast", "savory", "sea", "smoke"], "req_aromas": 2, "aroma_groups": []}, "crispy_insect": {"tier": "basic", "core": {"umami": [4, 5, 7, 11], "salty": [2, 3, 4, 6]}, "clash": {"sour": 3, "bitter": 4}, "good_aromas": ["garlic", "honey", "nutty", "pepper", "roast", "smoke"], "req_aromas": 2, "aroma_groups": []}, "sweet_fruit": {"tier": "basic", "core": {"sweet": [5, 7, 8, 11], "sour": [1, 2, 3, 5]}, "clash": {"salty": 2, "spicy": 2, "bitter": 3}, "good_aromas": ["apple", "berry", "citrus", "coconut", "honey"], "req_aromas": 2, "aroma_groups": []}, "grain_comfort": {"tier": "basic", "core": {"sweet": [2, 4, 5, 8], "umami": [3, 5, 7, 11]}, "clash": {"bitter": 4, "sour": 4, "spicy": 5}, "good_aromas": ["coconut", "honey", "mushroom", "nutty", "roast", "savory"], "req_aromas": 2, "aroma_groups": []}, "hearty_soup": {"tier": "mid", "core": {"umami": [6, 8, 9, 13], "salty": [2, 3, 4, 7], "sweet": [1, 2, 3, 6]}, "clash": {"bitter": 3, "sour": 4}, "good_aromas": ["ferment", "fresh", "garlic", "mushroom", "savory", "sea", "truffle"], "req_aromas": 2, "aroma_groups": []}, "spicy_stir": {"tier": "mid", "core": {"umami": [5, 7, 8, 12], "spicy": [4, 6, 7, 10], "salty": [2, 3, 4, 6]}, "clash": {"sweet": 5, "bitter": 4, "sour": 4}, "good_aromas": ["ferment", "garlic", "mushroom", "pepper", "savory", "sea", "smoke"], "req_aromas": 3, "aroma_groups": []}, "bitter_herb": {"tier": "mid", "core": {"bitter": [2, 3, 4, 6], "umami": [3, 5, 6, 9], "salty": [1, 2, 3, 5]}, "clash": {"sour": 3, "sweet": 5}, "good_aromas": ["earthy", "ferment", "fresh", "garlic", "herb", "pine"], "req_aromas": 2, "aroma_groups": []}, "gentle_steam": {"tier": "mid", "core": {"umami": [4, 6, 7, 11], "sweet": [2, 3, 4, 7], "salty": [1, 2, 3, 5]}, "clash": {"spicy": 3, "bitter": 3}, "good_aromas": ["fresh", "herb", "mushroom", "nutty", "pine", "sea", "truffle"], "req_aromas": 3, "aroma_groups": []}, "herbal_tea": {"tier": "mid", "core": {"bitter": [2, 3, 4, 6], "sweet": [2, 4, 5, 7], "umami": [1, 1, 2, 5]}, "clash": {"salty": 2, "spicy": 2}, "good_aromas": ["apple", "citrus", "herb", "honey", "tea"], "req_aromas": 2, "aroma_groups": []}, "fruit_fusion": {"tier": "hard", "core": {"umami": [7, 8, 9, 12], "sweet": [4, 5, 6, 9], "salty": [2, 3, 4, 6], "sour": [1, 2, 3, 5]}, "clash": {"bitter": 2, "spicy": 3}, "good_aromas": ["apple", "berry", "citrus", "ferment", "honey", "savory", "sea", "smoke"], "req_aromas": 3, "aroma_groups": [["apple", "berry", "citrus"], ["ferment", "smoke"]]}, "surf_turf_feast": {"tier": "hard", "core": {"umami": [12, 13, 14, 18], "salty": [2, 3, 4, 6], "sweet": [1, 2, 3, 5], "spicy": [2, 3, 4, 6]}, "clash": {"bitter": 2, "sour": 3}, "good_aromas": ["ferment", "fresh", "garlic", "roast", "savory", "sea", "smoke"], "req_aromas": 4, "aroma_groups": [["fresh", "sea"], ["savory", "smoke"], ["ferment", "garlic"]]}, "gourmet_shroom_meat": {"tier": "hard", "core": {"umami": [10, 11, 12, 16], "salty": [2, 3, 4, 6], "sweet": [0, 1, 2, 5], "bitter": [0, 1, 2, 4]}, "clash": {"sour": 3, "spicy": 4}, "good_aromas": ["ferment", "garlic", "mushroom", "pine", "savory", "sea", "smoke", "truffle"], "req_aromas": 3, "aroma_groups": [["mushroom", "pine", "truffle"], ["ferment", "garlic", "smoke"]]}, "grand_medley": {"tier": "hard", "core": {"umami": [9, 10, 11, 15], "salty": [2, 3, 4, 6], "sweet": [2, 3, 4, 7], "spicy": [1, 2, 3, 6]}, "clash": {"bitter": 3, "sour": 4}, "good_aromas": ["ferment", "fresh", "garlic", "herb", "mushroom", "pine", "roast", "savory", "sea", "smoke"], "req_aromas": 4, "aroma_groups": [["mushroom", "savory", "sea"], ["ferment", "garlic", "smoke"]]}, "apple_pie": {"tier": "hard", "core": {"sweet": [7, 8, 9, 11], "sour": [1, 2, 3, 5], "umami": [1, 1, 2, 5]}, "clash": {"salty": 2, "spicy": 1, "bitter": 2}, "good_aromas": ["apple", "berry", "citrus", "honey", "nutty", "roast"], "req_aromas": 4, "aroma_groups": [["apple"], ["nutty"], ["berry", "citrus", "honey"]]}, "coconut_porridge": {"tier": "hard", "core": {"sweet": [5, 6, 7, 10], "umami": [2, 3, 4, 7], "salty": [1, 2, 3, 4]}, "clash": {"spicy": 1, "bitter": 2, "sour": 2}, "good_aromas": ["coconut", "honey", "nutty", "pine", "sea"], "req_aromas": 3, "aroma_groups": [["coconut"], ["nutty"], ["honey", "pine", "sea"]]}, "ultimate": {"tier": "hard", "core": {"umami": [14, 16, 17, 21], "sweet": [3, 4, 5, 7], "sour": [3, 4, 5, 7], "salty": [1, 2, 3, 5]}, "clash": {"bitter": 2, "spicy": 3}, "good_aromas": ["ferment", "pine", "savory", "sea", "smoke", "truffle"], "req_aromas": 4, "aroma_groups": [["truffle"], ["smoke"], ["ferment"]]}};
  const SINGLE_TABLE = {"fish|grill": ["숯불 생선구이", "savory_grill"], "fish|boil": ["시원한 해물탕", "hearty_soup"], "fish|braise": ["간장 생선조림", "hearty_soup"], "fish|stirfry": ["매콤 해물볶음", "spicy_stir"], "fish|steam": ["담백한 생선찜", "gentle_steam"], "meat|grill": ["모닥불 고기구이", "savory_grill"], "meat|boil": ["진한 고기 스튜", "hearty_soup"], "meat|braise": ["간장 고기조림", "hearty_soup"], "meat|stirfry": ["매콤 고기볶음", "spicy_stir"], "meat|steam": ["부드러운 수육찜", "gentle_steam"], "insect|grill": ["바삭 곤충 꼬치구이", "crispy_insect"], "insect|boil": ["고소 단백질 수프", "hearty_soup"], "insect|braise": ["달짝 곤충 조림", "crispy_insect"], "insect|stirfry": ["고소 곤충 볶음", "spicy_stir"], "insect|steam": ["허브 곤충찜", "gentle_steam"], "fruit|grill": ["구운 과일 꼬치", "sweet_fruit"], "fruit|boil": ["따뜻한 과일 콤포트", "sweet_fruit"], "fruit|braise": ["새콤달콤 과일조림", "sweet_fruit"], "fruit|stirfry": ["달콤 과일볶음", "sweet_fruit"], "fruit|steam": ["촉촉한 과일찜", "sweet_fruit"], "veg|grill": ["숯불 채소구이", "savory_grill"], "veg|boil": ["맑은 야채국", "hearty_soup"], "veg|braise": ["뿌리채소 조림", "bitter_herb"], "veg|stirfry": ["향긋한 산나물 볶음", "bitter_herb"], "veg|steam": ["담백한 채소찜", "gentle_steam"], "mushroom|grill": ["향긋한 버섯구이", "savory_grill"], "mushroom|boil": ["깊은 버섯 전골", "hearty_soup"], "mushroom|braise": ["진한 버섯조림", "hearty_soup"], "mushroom|stirfry": ["불향 버섯볶음", "spicy_stir"], "mushroom|steam": ["송이 버섯찜", "gentle_steam"], "grain|grill": ["누룽지 곡물빵", "grain_comfort"], "grain|boil": ["따뜻한 곡물죽", "grain_comfort"], "grain|braise": ["달콤 견과조림", "grain_comfort"], "grain|stirfry": ["섬 볶음밥", "grain_comfort"], "grain|steam": ["포슬 곡물 찐빵", "gentle_steam"]};
  const PAIR_BASE = {"fish|meat": ["해륙 모둠", "surf_turf_feast"], "fish|insect": ["갯벌·들판 모둠", "crispy_insect"], "fish|fruit": ["과일소스 생선", "fruit_fusion"], "fish|veg": ["나물 곁들인 해물", "hearty_soup"], "fish|mushroom": ["버섯 해물", "gourmet_shroom_meat"], "fish|grain": ["해물 곡물", "grain_comfort"], "insect|meat": ["야생 고기·곤충 모둠", "crispy_insect"], "fruit|meat": ["과일소스 고기", "fruit_fusion"], "meat|veg": ["산나물 고기", "hearty_soup"], "meat|mushroom": ["버섯 고기", "gourmet_shroom_meat"], "grain|meat": ["고기 곡물", "grain_comfort"], "fruit|insect": ["달콤 바삭 과일·곤충", "fruit_fusion"], "insect|veg": ["산나물 곤충", "crispy_insect"], "insect|mushroom": ["버섯 곤충", "crispy_insect"], "grain|insect": ["고소 견과·곤충", "grain_comfort"], "fruit|veg": ["새콤 채소·과일", "fruit_fusion"], "fruit|mushroom": ["향긋 과일·버섯", "fruit_fusion"], "fruit|grain": ["과일 곡물", "sweet_fruit"], "mushroom|veg": ["산채 버섯", "bitter_herb"], "grain|veg": ["채소 곡물", "grain_comfort"], "grain|mushroom": ["버섯 곡물", "grain_comfort"]};

  const AROMA_KO = {
    sea: "바다향", fresh: "신선향", savory: "고기향", nutty: "고소향", smoke: "훈연향",
    honey: "꿀향", apple: "사과향", berry: "과실향", citrus: "감귤향", coconut: "코코넛향",
    ferment: "숙성향", herb: "허브향", garlic: "마늘향", earthy: "흙향", mushroom: "버섯향",
    pine: "솔향", truffle: "송로향", pepper: "고추향", tea: "찻잎향", roast: "불향"
  };

  const AROMA_LINES = {
    apple: "은은한 사과향이 뒤따라와서 기분 좋네요.",
    berry: "포근한 과실향이 입안에 기분 좋게 맴돌아요.",
    citrus: "상큼한 감귤향 덕분에 느끼하지 않고 깔끔해요.",
    coconut: "고소한 코코넛향이 부드럽게 감싸 주네요.",
    roast: "모닥불에서 갓 구운 불향이 식욕을 돋우네요.",
    smoke: "깊은 훈연향이 배어 있어 꽤 본격적인 맛이에요.",
    sea: "시원한 바다향이 살아 있어서 신선하게 느껴져요.",
    truffle: "송로 특유의 그윽한 향이 아주 고급스럽네요.",
    pine: "솔향이 살짝 스쳐서 산속에서 먹는 기분이에요.",
    tea: "차분한 찻잎향 덕분에 속이 편안해져요.",
    honey: "꿀향이 부드럽게 퍼져서 따뜻하게 넘어가요.",
    garlic: "알싸한 마늘향이 입맛을 확 살려 주네요.",
    pepper: "화끈한 고추향이 뒤에서 톡 쏘는 매력이 있어요.",
    nutty: "고소한 풍미가 씹을수록 진하게 올라오네요.",
    ferment: "숙성된 깊은 향이 재료들을 잘 묶어 줘요."
  };

  function applyCookingPhysics(items, method) {
    const t = {};
    for (const k of TASTES) t[k] = items.reduce((s, x) => s + x.tastes[k], 0);
    const cats = new Set(items.map((x) => x.cat));
    const aromas = new Set(items.map((x) => x.aroma).filter(Boolean));
    let clashScale = 1.0;

    const hasProteinOrShroom = ["fish", "meat", "insect", "mushroom"].some((c) => cats.has(c));
    const hasSugarPlant = ["fruit", "veg", "grain"].some((c) => cats.has(c));
    const hasTeaOrMed = items.some((x) => x.id === "tea_leaf" || x.id === "medicinal_root");

    if (method === "grill") {
      if (hasProteinOrShroom) t.umami += 2;
      if (hasSugarPlant && t.sweet >= 2) t.sweet += 1;
      t.sour = Math.max(0, t.sour - 1);
      const onlyVegSeas = [...cats].every((c) => c === "veg" || c === "seasoning");
      if (t.sweet >= 10 || (onlyVegSeas && !hasProteinOrShroom)) t.bitter += 2;
      aromas.add("roast");
    } else if (method === "boil") {
      if (hasProteinOrShroom) t.umami += 2;
      t.salty = Math.max(0, t.salty - 1);
      t.spicy = Math.max(0, t.spicy - 1);
      if (!hasTeaOrMed) t.bitter = Math.max(0, t.bitter - 1);
    } else if (method === "braise") {
      if (t.sweet >= 2) t.sweet += 2;
      if (t.salty >= 1) t.salty += 1;
      if (["fish", "meat", "mushroom"].some((c) => cats.has(c))) t.umami += 1;
      t.sour = Math.max(0, t.sour - 1);
    } else if (method === "stirfry") {
      if (t.spicy >= 1) t.spicy += 2;
      t.umami += 1;
      if (t.bitter >= 2 && !hasTeaOrMed) t.bitter = Math.max(0, t.bitter - 1);
    } else if (method === "steam") {
      t.salty = Math.max(0, t.salty - 1);
      t.spicy = Math.max(0, t.spicy - 1);
      if (!hasTeaOrMed) t.bitter = Math.max(0, t.bitter - 1);
      if (hasSugarPlant && t.sweet >= 1) t.sweet += 1;
      clashScale = 0.8;
    }
    return { t, aromas, clashScale };
  }

  function resolveDish(items, method) {
    const ids = new Set(items.map((x) => x.id));
    const mainCats = new Set(items.map((x) => x.cat).filter((c) => MAIN_CATS.has(c)));

    if (ids.has("golden_truffle") && items.length >= 3 && (mainCats.has("meat") || mainCats.has("fish"))) {
      return ["무인도 황금 코스 한 상", "ultimate"];
    }
    if (ids.has("wild_apple") && ids.has("wild_wheat") && method === "grill") {
      return ["무인도 애플파이", "apple_pie"];
    }
    if (ids.has("coconut") && ids.has("wild_rice") && method === "boil") {
      return ["코코넛 밀크죽", "coconut_porridge"];
    }
    if (mainCats.size === 0) {
      if (method === "boil" && (ids.has("tea_leaf") || ids.has("medicinal_root") || ids.has("wild_herb"))) {
        return ["은은한 야생 찻물", "herbal_tea"];
      }
      return ["양념 덩어리 (실패작)", "herbal_tea"];
    }
    if (mainCats.size >= 3) {
      return [`무인도 모둠 ${METHOD_SUFFIX[method]}`, "grand_medley"];
    }
    if (mainCats.size === 2) {
      const key = [...mainCats].sort().join("|");
      let [prefix, baseProf] = PAIR_BASE[key];
      if (method === "steam" && !["sweet_fruit", "fruit_fusion", "surf_turf_feast", "gourmet_shroom_meat"].includes(baseProf)) {
        baseProf = "gentle_steam";
      } else if (method === "stirfry" && baseProf === "hearty_soup") {
        baseProf = "spicy_stir";
      }
      return [`${prefix}${METHOD_SUFFIX[method]}`, baseProf];
    }
    const onlyCat = [...mainCats][0];
    return SINGLE_TABLE[`${onlyCat}|${method}`];
  }

  function generateReview(items, t, matchedAromas, issues, score) {
    const hasInsect = items.some((x) => x.cat === "insect");
    const overIssues = issues.filter((x) => x.startsWith("over_")).map((x) => x.slice(5));
    const clashIssues = issues.filter((x) => x.startsWith("clash_")).map((x) => x.slice(6));

    if (score <= 30) {
      if (overIssues.includes("sweet")) return "으, 단맛이 너무 강해서 한 입만 먹어도 금방 물려요.";
      if (overIssues.includes("salty") || clashIssues.includes("salty")) return "으, 너무 짜서 바닷물을 마신 기분이에요. 물이 계속 당기네요.";
      if (overIssues.includes("bitter") || clashIssues.includes("bitter")) return "어우, 쓴맛이 너무 강해서 혀가 얼얼할 정도예요.";
      if (overIssues.includes("spicy") || clashIssues.includes("spicy")) return "입안이 얼얼할 만큼 너무 매워서 다른 맛이 거의 안 느껴져요.";
      return "음... 재료들끼리 맛이 따로 놀아서 조금 오묘한 맛이 나네요.";
    }
    if (overIssues.length > 0) {
      const overMap = {
        sweet: "전체적인 조합은 나쁘지 않은데, 단맛이 조금 튀어서 살짝 물려요.",
        salty: "감칠맛은 괜찮은데 간이 조금 세게 들어간 편이에요.",
        sour: "상큼하긴 한데 신맛이 조금 강해서 눈이 찡긋해지네요.",
        bitter: "깊은 맛은 있는데 끝맛이 조금 쓰게 남아요.",
        spicy: "칼칼하니 좋긴 한데 매운맛이 살짝 앞서네요.",
        umami: "맛이 아주 진하긴 한데 조금 무겁게 느껴져요."
      };
      return overMap[overIssues[0]];
    }
    if (clashIssues.length > 0) {
      return `기본 맛은 괜찮은 편인데, ${TASTE_KO[clashIssues[0]]}이 살짝 겉돌아서 조금 어색해요.`;
    }
    if (score === 100) {
      if (hasInsect) return "처음엔 살짝 망설였는데, 간이랑 향까지 빈틈없이 완벽해서 깜짝 놀랐어요!";
      if (matchedAromas.length && AROMA_LINES[matchedAromas[0]]) {
        return `와, 이건 정말 완벽해요! ${AROMA_LINES[matchedAromas[0]]}`;
      }
      return "와, 이보다 더 완벽할 수는 없겠어요! 무인도 최고의 한 끼예요.";
    }
    if (score >= 90) {
      if (hasInsect) return "처음엔 살짝 망설였는데, 의외로 고소하고 간이 딱 맞아서 깜짝 놀랐어요!";
      const top2 = [...TASTES].sort((a, b) => t[b] - t[a]).slice(0, 2);
      const base = `${TASTE_KO[top2[0]]}과 ${TASTE_KO[top2[1]]}의 밸런스가 딱 좋아요!`;
      if (matchedAromas.length && AROMA_LINES[matchedAromas[0]]) {
        return `${base} ${AROMA_LINES[matchedAromas[0]]}`;
      }
      return `${base} 무인도에서 이런 요리를 먹게 될 줄 몰랐어요.`;
    }
    if (score >= 75) {
      const lowIssues = issues.filter((x) => x.startsWith("low_")).map((x) => x.slice(4));
      const highIssues = issues.filter((x) => x.startsWith("high_")).map((x) => x.slice(5));
      let hint = "";
      if (lowIssues.length > 0) {
        hint = ` ${TASTE_KO[lowIssues[0]]}이 살짝만 더 살면 완벽하겠어요.`;
      } else if (highIssues.length > 0) {
        hint = ` ${TASTE_KO[highIssues[0]]}만 조금 덜하면 더 깔끔하겠어요.`;
      }
      if (hasInsect) return `생각보다 고소하고 담백해서 무난하게 잘 넘어가네요.${hint}`;
      if (matchedAromas.length && AROMA_LINES[matchedAromas[0]]) {
        return `맛있게 잘 됐어요. ${AROMA_LINES[matchedAromas[0]]}${hint}`;
      }
      return `부담 없이 먹기 좋은 따뜻한 한 끼네요. 맛있게 잘 먹었습니다.${hint}`;
    }
    const lowIssues = issues.filter((x) => x.startsWith("low_")).map((x) => x.slice(4));
    const highIssues = issues.filter((x) => x.startsWith("high_")).map((x) => x.slice(5));
    if (lowIssues.length > 0) {
      return `먹을 만은 한데 ${TASTE_KO[lowIssues[0]]}이 조금 부족해서 한 끗 아쉽네요.`;
    }
    if (highIssues.length > 0) {
      return `먹을 만은 한데 ${TASTE_KO[highIssues[0]]}이 조금 센 편이라 아쉽네요.`;
    }
    return "먹을 만은 한데 맛이 조금 아쉽거나 한 끗이 부족한 느낌이에요.";
  }

  function pyRound(val) {
    // Match Python round half-to-even for exact parity
    const floor = Math.floor(val);
    const diff = val - floor;
    if (Math.abs(diff - 0.5) < 1e-9) return floor % 2 === 0 ? floor : floor + 1;
    return Math.round(val);
  }

  function scoreDish(items, method) {
    let [dishName, profKey] = resolveDish(items, method);
    const { t, aromas, clashScale } = applyCookingPhysics(items, method);
    const prof = PROFILES[profKey];
    const tier = prof.tier;

    if (dishName.endsWith("(실패작)")) {
      return {
        dish: dishName, profile: profKey, tier, score: 12, tastes: t,
        aromas: [...aromas].sort(), issues: ["양념만 투입"],
        review: "으, 양념만 잔뜩 들어가서 요리라고 하긴 어렵네요."
      };
    }

    let basePts, coreMax, aromaMax, nearRatio, edgeRatio;
    if (tier === "basic") {
      basePts = 18.0; coreMax = 66.0; aromaMax = 16.0;
      nearRatio = 0.85; edgeRatio = 0.50;
    } else if (tier === "mid") {
      basePts = 14.0; coreMax = 66.0; aromaMax = 20.0;
      nearRatio = 0.78; edgeRatio = 0.42;
    } else {
      basePts = 10.0; coreMax = 66.0; aromaMax = 24.0;
      nearRatio = 0.68; edgeRatio = 0.30;
    }

    const coreEntries = Object.entries(prof.core);
    const perCoreMax = coreMax / coreEntries.length;
    let corePts = 0.0;
    let excessPen = 0.0;
    const issues = [];

    for (const [tk, [lo, peak, hi, overAt]] of coreEntries) {
      const v = t[tk];
      if (v === peak) {
        corePts += perCoreMax;
      } else if (v >= lo && v <= hi) {
        corePts += perCoreMax * nearRatio;
        issues.push(`offpeak_${tk}`);
      } else if (v === lo - 1 || (v > hi && v < overAt)) {
        corePts += perCoreMax * edgeRatio;
        issues.push(v < lo ? `low_${tk}` : `high_${tk}`);
      } else if (v < lo - 1) {
        const gap = (lo - 1) - v;
        excessPen += gap * (tier !== "hard" ? 6.0 : 7.5);
        issues.push(`low_${tk}`);
      } else {
        excessPen += (v - overAt + 1) * (tier !== "hard" ? 13.0 : 15.0);
        issues.push(`over_${tk}`);
      }
    }

    let clashPen = 0.0;
    for (const [tk, limit] of Object.entries(prof.clash)) {
      if (t[tk] >= limit) {
        clashPen += (t[tk] - limit + 1) * (tier !== "hard" ? 12.0 : 14.0) * clashScale;
        issues.push(`clash_${tk}`);
      }
    }

    for (const tk of TASTES) {
      if (!(tk in prof.core) && !(tk in prof.clash) && t[tk] >= 7) {
        excessPen += (t[tk] - 6) * 8.0;
        issues.push(`over_${tk}`);
      }
    }

    const catsSet = new Set(items.map((x) => x.cat));
    if (catsSet.has("insect") && (catsSet.has("meat") || catsSet.has("fish")) && profKey === "crispy_insect") {
      clashPen += 8.0;
      issues.push("mixed_insect_meat");
    }

    const goodSet = new Set(prof.good_aromas);
    const matchedAromas = [...aromas].filter((a) => goodSet.has(a)).sort();
    const cntRatio = Math.min(1.0, matchedAromas.length / prof.req_aromas);
    let aromaPts;
    if (prof.aroma_groups && prof.aroma_groups.length > 0) {
      const hitGroups = prof.aroma_groups.filter((g) => g.some((a) => aromas.has(a))).length;
      const grpRatio = hitGroups / prof.aroma_groups.length;
      aromaPts = aromaMax * (0.5 * cntRatio + 0.5 * grpRatio);
      if (hitGroups < prof.aroma_groups.length) issues.push("missing_aroma_group");
    } else {
      aromaPts = aromaMax * cntRatio;
    }

    const raw = basePts + corePts + aromaPts - excessPen - clashPen;
    let finalScore = Math.max(0, Math.min(100, pyRound(raw)));

    const hasNonPeak = issues.some((x) =>
      ["offpeak_", "low_", "high_", "over_", "clash_", "missing_aroma", "mixed_"].some((p) => x.startsWith(p))
    );
    if (hasNonPeak && finalScore === 100) finalScore = 99;

    if (finalScore <= 30) {
      if (issues.includes("over_sweet")) dishName = "너무 단 덩어리 (실패작)";
      else if (issues.includes("over_bitter") || issues.includes("clash_bitter")) {
        dishName = (method === "boil" || method === "steam") ? "지나치게 쓴 요리 (실패작)" : "까맣게 탄 쓴 요리 (실패작)";
      }
      else if (issues.includes("over_salty") || issues.includes("clash_salty")) dishName = "소금 덩어리 (실패작)";
      else dishName = "정체불명의 혼합물 (실패작)";
    }

    return {
      dish: dishName,
      profile: profKey,
      tier,
      score: finalScore,
      tastes: t,
      aromas: matchedAromas,
      issues,
      review: generateReview(items, t, matchedAromas, issues, finalScore)
    };
  }

  // Export for Node parity verification
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { INGREDIENTS, ING_BY_ID, scoreDish };
    return;
  }

  // Browser UI mount
  const root = document.getElementById("cookingSimulatorApp");
  if (!root) return;

  const state = {
    cat: "all",
    slots: ["boar_rib", "wild_citrus", "aged_soy"],
    method: "braise",
    history: [],
    animId: null
  };

  const PRESETS = [
    { label: "고기 소금구이 (기본)", ids: ["boar_meat", "sea_salt"], method: "grill" },
    { label: "과일소스 고기조림 (고급)", ids: ["boar_rib", "wild_citrus", "aged_soy"], method: "braise" },
    { label: "매콤 고기볶음 · 중복 보강", ids: ["pheasant", "pheasant", "sea_salt", "wild_chili"], method: "stirfry" },
    { label: "무인도 애플파이 (특수)", ids: ["wild_apple", "wild_wheat", "raspberry"], method: "grill" },
    { label: "황금 코스 한 상 (고급)", ids: ["golden_truffle", "smoked_boar", "giant_clam", "citrus_vinegar"], method: "boil" },
    { label: "단맛 과다 실패 예시", ids: ["wild_apple", "wild_honey", "wild_honey"], method: "braise" }
  ];

  const catTabsEl = root.querySelector("#simCatTabs");
  const ingGridEl = root.querySelector("#simIngGrid");
  const slotRowEl = root.querySelector("#simSlots");
  const methodRowEl = root.querySelector("#simMethods");
  const presetRowEl = root.querySelector("#simPresets");
  const cookBtn = root.querySelector("#simCookBtn");
  const clearBtn = root.querySelector("#simClearBtn");
  const randomBtn = root.querySelector("#simRandomBtn");
  const resultBox = root.querySelector("#simResult");
  const historyList = root.querySelector("#simHistory");

  function renderTabs() {
    catTabsEl.innerHTML = "";
    for (const c of CAT_ORDER) {
      const count = c === "all" ? INGREDIENTS.length : INGREDIENTS.filter((x) => x.cat === c).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sim-cat-btn" + (state.cat === c ? " is-active" : "");
      btn.textContent = (c === "all" ? "전체" : CAT_KO[c]) + ` (${count})`;
      btn.addEventListener("click", () => {
        state.cat = c;
        renderTabs();
        renderGrid();
      });
      catTabsEl.appendChild(btn);
    }
  }

  function renderGrid() {
    const list = state.cat === "all" ? INGREDIENTS : INGREDIENTS.filter((x) => x.cat === state.cat);
    ingGridEl.innerHTML = "";
    for (const item of list) {
      const cnt = state.slots.filter((id) => id === item.id).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sim-ing-chip" + (cnt > 0 ? " is-picked" : "") + (item.processed ? " is-proc" : "");
      btn.disabled = state.slots.length >= 4;
      const tag = item.processed ? "가공" : CAT_KO[item.cat].split("·")[0];
      btn.innerHTML = `<span class="sim-ing-name">${item.name}</span><span class="sim-ing-tag">${cnt > 0 ? `×${cnt}` : tag}</span>`;
      btn.addEventListener("click", () => {
        if (state.slots.length < 4) {
          state.slots.push(item.id);
          renderSlots();
          renderGrid();
        }
      });
      ingGridEl.appendChild(btn);
    }
  }

  function renderSlots() {
    slotRowEl.innerHTML = "";
    for (let i = 0; i < 4; i++) {
      const id = state.slots[i];
      const slot = document.createElement("button");
      slot.type = "button";
      slot.className = "sim-slot" + (id ? " is-filled" : "");
      if (id) {
        const item = ING_BY_ID[id];
        slot.innerHTML = `<span class="sim-slot-idx">슬롯 ${i + 1}</span><strong>${item.name}</strong><small>${CAT_KO[item.cat]} · 클릭해 빼기</small>`;
        slot.addEventListener("click", () => {
          state.slots.splice(i, 1);
          renderSlots();
          renderGrid();
        });
      } else {
        slot.innerHTML = `<span class="sim-slot-idx">슬롯 ${i + 1}</span><strong>${i < 2 ? "필수 재료" : "선택 재료"}</strong><small>위에서 재료 선택</small>`;
        slot.disabled = true;
      }
      slotRowEl.appendChild(slot);
    }
    cookBtn.disabled = state.slots.length < 2;
    cookBtn.textContent = state.slots.length < 2
      ? "재료를 2개 이상 담아 주세요"
      : `${METHOD_KO[state.method]}로 요리해서 모구에게 먹이기`;
  }

  function renderMethods() {
    methodRowEl.innerHTML = "";
    for (const m of ["grill", "boil", "braise", "stirfry", "steam"]) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sim-method-btn" + (state.method === m ? " is-active" : "");
      btn.textContent = METHOD_KO[m];
      btn.addEventListener("click", () => {
        state.method = m;
        renderMethods();
        renderSlots();
      });
      methodRowEl.appendChild(btn);
    }
  }

  function renderPresets() {
    presetRowEl.innerHTML = "";
    for (const p of PRESETS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sim-preset-btn";
      btn.textContent = p.label;
      btn.addEventListener("click", () => {
        state.slots = [...p.ids];
        state.method = p.method;
        renderSlots();
        renderMethods();
        renderGrid();
        runCook();
      });
      presetRowEl.appendChild(btn);
    }
  }

  function moguMoodSvg(score) {
    let visorColor = "#55d6c2";
    let eyes = `<circle cx="24" cy="27" r="2.6" fill="#182026"/><circle cx="36" cy="27" r="2.6" fill="#182026"/><path d="M25 33 Q30 37 35 33" stroke="#182026" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    if (score === 100) {
      visorColor = "#ffe082";
      eyes = `<path d="M21 28 L24 24 L27 28" stroke="#182026" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M33 28 L36 24 L39 28" stroke="#182026" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M24 33 Q30 39 36 33" stroke="#182026" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
    } else if (score <= 30) {
      visorColor = "#e59a84";
      eyes = `<path d="M21 25 L26 29 M26 25 L21 29" stroke="#182026" stroke-width="2" stroke-linecap="round"/><path d="M34 25 L39 29 M39 25 L34 29" stroke="#182026" stroke-width="2" stroke-linecap="round"/><path d="M25 36 Q30 32 35 36" stroke="#182026" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    } else if (score < 75) {
      visorColor = "#8fd3c9";
      eyes = `<circle cx="24" cy="27" r="2.2" fill="#182026"/><circle cx="36" cy="27" r="2.2" fill="#182026"/><line x1="25" y1="34" x2="35" y2="34" stroke="#182026" stroke-width="2" stroke-linecap="round"/>`;
    }
    return `<svg viewBox="0 0 60 60" width="56" height="56" aria-hidden="true">
      <line x1="30" y1="7" x2="30" y2="14" stroke="#b58845" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="30" cy="7" rx="11" ry="2.6" fill="#d8a85a"/>
      <circle cx="30" cy="34" r="21" fill="#f3ebd8" stroke="#7d6a54" stroke-width="2"/>
      <rect x="16" y="20" width="28" height="20" rx="9" fill="${visorColor}" stroke="#39444c" stroke-width="1.8"/>
      ${eyes}
    </svg>`;
  }

  function renderHistory() {
    if (!state.history.length) {
      historyList.innerHTML = `<p class="sim-history-empty">아직 시식 기록이 없습니다. 재료를 골라 모구에게 먹여 보세요.</p>`;
      return;
    }
    historyList.innerHTML = state.history.map((h) => {
      const cls = h.score >= 90 ? "is-high" : (h.score <= 30 ? "is-fail" : "is-mid");
      return `<div class="sim-hist-row">
        <div><strong>${h.dish}</strong> <span>(${h.inputs} · ${h.methodKo})</span></div>
        <span class="sim-hist-score ${cls}">${h.score}점</span>
      </div>`;
    }).join("");
  }

  function runCook() {
    if (state.slots.length < 2) return;
    const items = state.slots.map((id) => ING_BY_ID[id]);
    const res = scoreDish(items, state.method);

    const scoreCls = res.score >= 90 ? "is-high" : (res.score <= 30 ? "is-fail" : "is-mid");
    const inputsText = items.map((x) => x.name).join(" + ");
    const tasteStr = TASTES.map((k) => `${TASTE_KO[k]} ${res.tastes[k]}`).join(" · ");
    const aromaStr = res.aromas.length ? res.aromas.map((a) => AROMA_KO[a] || a).join(", ") : "없음";

    resultBox.innerHTML = `
      <div class="sim-res-top">
        <div class="sim-mogu-wrap">
          ${moguMoodSvg(res.score)}
          <div>
            <div class="sim-res-meta">
              <span class="sim-tier-pill">${TIER_KO[res.tier]}</span>
              <span>${inputsText} · ${METHOD_KO[state.method]}</span>
            </div>
            <h3 class="sim-res-dish">${res.dish}</h3>
          </div>
        </div>
        <div class="sim-score-box ${scoreCls}">
          <span class="sim-score-num" id="simScoreCounter">0</span>
          <span class="sim-score-unit">점</span>
        </div>
      </div>
      <div class="sim-mogu-quote">
        <strong>모구</strong>
        <p>“${res.review}”</p>
      </div>
      <details class="sim-debug-box">
        <summary>내부 계산 로그 보기 (기획 검증용)</summary>
        <div class="sim-debug-body">
          <div><strong>조리 후 맛 합계:</strong> ${tasteStr}</div>
          <div><strong>적용된 향 시너지:</strong> ${aromaStr}</div>
          <div><strong>판정 메모:</strong> ${res.issues.length ? res.issues.join(", ") : "핵심 맛 · 향 조건 충족 (감점 없음)"}</div>
        </div>
      </details>
    `;

    // Smooth count-up animation for Mogu's score
    if (state.animId) cancelAnimationFrame(state.animId);
    const counterEl = resultBox.querySelector("#simScoreCounter");
    const target = res.score;
    const start = performance.now();
    const duration = 420;
    function tick(now) {
      const p = Math.max(0, Math.min(1, (now - start) / duration));
      const eased = 1 - Math.pow(1 - p, 3);
      counterEl.textContent = String(Math.round(target * eased));
      if (p < 1) state.animId = requestAnimationFrame(tick);
      else {
        counterEl.textContent = String(target);
        state.animId = null;
      }
    }
    state.animId = requestAnimationFrame(tick);

    state.history.unshift({
      dish: res.dish,
      score: res.score,
      inputs: inputsText,
      methodKo: METHOD_KO[state.method]
    });
    if (state.history.length > 6) state.history.pop();
    renderHistory();
  }

  cookBtn.addEventListener("click", runCook);
  clearBtn.addEventListener("click", () => {
    state.slots = [];
    renderSlots();
    renderGrid();
  });
  randomBtn.addEventListener("click", () => {
    const k = [2, 3, 4][Math.floor(Math.random() * 3)];
    state.slots = [];
    for (let i = 0; i < k; i++) {
      state.slots.push(INGREDIENTS[Math.floor(Math.random() * INGREDIENTS.length)].id);
    }
    const ms = ["grill", "boil", "braise", "stirfry", "steam"];
    state.method = ms[Math.floor(Math.random() * ms.length)];
    renderSlots();
    renderMethods();
    renderGrid();
    runCook();
  });

  renderTabs();
  renderGrid();
  renderSlots();
  renderMethods();
  renderPresets();
  renderHistory();
  runCook();
})();
