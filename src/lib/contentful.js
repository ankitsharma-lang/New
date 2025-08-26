// src/lib/contentful.js

export async function getPosts() {
  const spaceID = "dwm3kyzrhj1w";
  const accessToken = "Ho8uehNVs_E-V1Pb5eNrPXEvuAGo5tYLSX9bJY6Wi0I";
  const url = `https://cdn.contentful.com/spaces/dwm3kyzrhj1w/environments/Ankit-2025-08-13/entries?access_token=Ho8uehNVs_E-V1Pb5eNrPXEvuAGo5tYLSX9bJY6Wi0I&content_type=3ZsgT1zy1ThqRsZA0uIvS6`;

  try {
    const response = await fetch(url);
    if (!response.ok) {
      console.error('Contentful API error:', response.status, response.statusText);
      return [];
    }
    const data = await response.json();
    return Array.isArray(data.items) ? data.items : [];
  } catch (error) {
    console.error('Contentful fetch failed:', error);
    return [];
  }
}