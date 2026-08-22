export interface DistrictLocation {
  name: string;
  state: string;
  latitude: number;
  longitude: number;
  defaultSoil: string;
  majorCrops: string[];
}

export const INDIAN_LOCATIONS: DistrictLocation[] = [
  // Karnataka
  { name: 'Mandya', state: 'Karnataka', latitude: 12.5222, longitude: 76.8974, defaultSoil: 'Red Sandy Loam', majorCrops: ['Sugarcane', 'Rice (Paddy)'] },
  { name: 'Belagavi', state: 'Karnataka', latitude: 15.8497, longitude: 74.4977, defaultSoil: 'Black Clay Loam', majorCrops: ['Sugarcane', 'Maize (Corn)', 'Cotton'] },
  { name: 'Mysuru', state: 'Karnataka', latitude: 12.2958, longitude: 76.6394, defaultSoil: 'Red Loam', majorCrops: ['Rice (Paddy)', 'Cotton', 'Groundnut (Peanut)'] },
  { name: 'Davanagere', state: 'Karnataka', latitude: 14.4644, longitude: 75.9218, defaultSoil: 'Black Soil', majorCrops: ['Maize (Corn)', 'Rice (Paddy)'] },
  { name: 'Kolar', state: 'Karnataka', latitude: 13.1367, longitude: 78.1291, defaultSoil: 'Red Sandy Loam', majorCrops: ['Tomato', 'Potato', 'Groundnut (Peanut)'] },

  // Maharashtra
  { name: 'Nashik', state: 'Maharashtra', latitude: 19.9975, longitude: 73.7898, defaultSoil: 'Black Cotton Soil', majorCrops: ['Onion', 'Tomato', 'Sugarcane'] },
  { name: 'Kolhapur', state: 'Maharashtra', latitude: 16.7050, longitude: 74.2433, defaultSoil: 'Deep Black Soil', majorCrops: ['Sugarcane', 'Rice (Paddy)'] },
  { name: 'Pune', state: 'Maharashtra', latitude: 18.5204, longitude: 73.8567, defaultSoil: 'Medium Black Soil', majorCrops: ['Sugarcane', 'Onion', 'Tomato'] },
  { name: 'Nagpur', state: 'Maharashtra', latitude: 21.1458, longitude: 79.0882, defaultSoil: 'Black Loam', majorCrops: ['Cotton', 'Soybean', 'Wheat'] },
  { name: 'Ahmednagar', state: 'Maharashtra', latitude: 19.0948, longitude: 74.7480, defaultSoil: 'Medium Black Soil', majorCrops: ['Sugarcane', 'Cotton', 'Onion'] },

  // Punjab
  { name: 'Ludhiana', state: 'Punjab', latitude: 30.9010, longitude: 75.8573, defaultSoil: 'Alluvial Loam', majorCrops: ['Wheat', 'Rice (Paddy)', 'Potato'] },
  { name: 'Amritsar', state: 'Punjab', latitude: 31.6340, longitude: 74.8723, defaultSoil: 'Rich Alluvial', majorCrops: ['Wheat', 'Rice (Paddy)'] },
  { name: 'Bathinda', state: 'Punjab', latitude: 30.2110, longitude: 74.9455, defaultSoil: 'Sandy Alluvial', majorCrops: ['Cotton', 'Wheat'] },

  // Tamil Nadu
  { name: 'Thanjavur', state: 'Tamil Nadu', latitude: 10.7870, longitude: 79.1378, defaultSoil: 'Delta Alluvial Clay', majorCrops: ['Rice (Paddy)', 'Sugarcane'] },
  { name: 'Coimbatore', state: 'Tamil Nadu', latitude: 11.0168, longitude: 76.9558, defaultSoil: 'Red & Black Loam', majorCrops: ['Cotton', 'Maize (Corn)', 'Tomato'] },
  { name: 'Madurai', state: 'Tamil Nadu', latitude: 9.9252, longitude: 78.1198, defaultSoil: 'Red Loam', majorCrops: ['Rice (Paddy)', 'Cotton', 'Chilli'] },

  // Andhra Pradesh & Telangana
  { name: 'Guntur', state: 'Andhra Pradesh', latitude: 16.3067, longitude: 80.4365, defaultSoil: 'Black Clay Soil', majorCrops: ['Chilli', 'Cotton', 'Rice (Paddy)'] },
  { name: 'Kurnool', state: 'Andhra Pradesh', latitude: 15.8281, longitude: 78.0373, defaultSoil: 'Red Sandy Loam', majorCrops: ['Groundnut (Peanut)', 'Cotton', 'Onion'] },
  { name: 'Warangal', state: 'Telangana', latitude: 17.9689, longitude: 79.5941, defaultSoil: 'Red Earthy Loam', majorCrops: ['Cotton', 'Rice (Paddy)', 'Chilli'] },
  { name: 'Nizamabad', state: 'Telangana', latitude: 18.6725, longitude: 78.0941, defaultSoil: 'Black Cotton Soil', majorCrops: ['Sugarcane', 'Rice (Paddy)', 'Maize (Corn)'] },

  // Uttar Pradesh
  { name: 'Varanasi', state: 'Uttar Pradesh', latitude: 25.3176, longitude: 82.9739, defaultSoil: 'Gangetic Alluvial', majorCrops: ['Wheat', 'Rice (Paddy)', 'Potato'] },
  { name: 'Meerut', state: 'Uttar Pradesh', latitude: 28.9845, longitude: 77.7064, defaultSoil: 'Fertile Alluvial', majorCrops: ['Sugarcane', 'Wheat', 'Potato'] },
  { name: 'Gorakhpur', state: 'Uttar Pradesh', latitude: 26.7606, longitude: 83.3732, defaultSoil: 'Clay Alluvial', majorCrops: ['Rice (Paddy)', 'Sugarcane', 'Wheat'] },

  // Gujarat
  { name: 'Anand', state: 'Gujarat', latitude: 22.5645, longitude: 72.9289, defaultSoil: 'Goradu Sandy Loam', majorCrops: ['Tobacco', 'Potato', 'Rice (Paddy)'] },
  { name: 'Rajkot', state: 'Gujarat', latitude: 22.3039, longitude: 70.8022, defaultSoil: 'Medium Black Loam', majorCrops: ['Groundnut (Peanut)', 'Cotton'] },
  { name: 'Surat', state: 'Gujarat', latitude: 21.1702, longitude: 72.8311, defaultSoil: 'Deep Black Coastal', majorCrops: ['Sugarcane', 'Rice (Paddy)', 'Banana'] },

  // West Bengal
  { name: 'Burdwan (Purba Bardhaman)', state: 'West Bengal', latitude: 23.2324, longitude: 87.8615, defaultSoil: 'Alluvial Silt Loam', majorCrops: ['Rice (Paddy)', 'Potato', 'Mustard'] },
  { name: 'Hooghly', state: 'West Bengal', latitude: 22.9038, longitude: 88.3966, defaultSoil: 'Gangetic Delta Silt', majorCrops: ['Potato', 'Rice (Paddy)', 'Jute'] },

  // Kerala
  { name: 'Palakkad', state: 'Kerala', latitude: 10.7867, longitude: 76.6548, defaultSoil: 'Laterite & Clay Loam', majorCrops: ['Rice (Paddy)', 'Sugarcane', 'Banana'] },
  { name: 'Wayanad', state: 'Kerala', latitude: 11.6854, longitude: 76.1320, defaultSoil: 'Humus-Rich Hill Loam', majorCrops: ['Rice (Paddy)', 'Coffee', 'Pepper'] },

  // Rajasthan & Haryana
  { name: 'Karnal', state: 'Haryana', latitude: 29.6857, longitude: 76.9905, defaultSoil: 'Alluvial Loam', majorCrops: ['Wheat', 'Rice (Paddy)', 'Sugarcane'] },
  { name: 'Sri Ganganagar', state: 'Rajasthan', latitude: 29.9038, longitude: 73.8772, defaultSoil: 'Sandy Irrigated Canal', majorCrops: ['Wheat', 'Cotton', 'Mustard'] },
];

export const findLocationByName = (districtName: string): DistrictLocation => {
  const found = INDIAN_LOCATIONS.find(loc => loc.name.toLowerCase().includes(districtName.toLowerCase()));
  return found || INDIAN_LOCATIONS[0];
};
