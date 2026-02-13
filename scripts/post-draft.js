#!/usr/bin/env node
const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const POSTIZ_API_KEY = process.env.POSTIZ_API_KEY;
const TIKTOK_INTEGRATION_ID = process.env.TIKTOK_INTEGRATION_ID;

if (!POSTIZ_API_KEY || !TIKTOK_INTEGRATION_ID) {
  console.error('Error: POSTIZ_API_KEY and TIKTOK_INTEGRATION_ID must be set');
  process.exit(1);
}

async function uploadImage(filePath) {
  const result = execSync(
    `curl -s -X POST "https://api.postiz.com/public/v1/upload" ` +
    `-H "Authorization: ${POSTIZ_API_KEY}" ` +
    `-F "file=@${filePath}"`
  );
  return JSON.parse(result.toString());
}

async function postDraft(images, caption) {
  const postData = {
    type: "now",
    date: new Date().toISOString(),
    posts: [{
      integration: { id: TIKTOK_INTEGRATION_ID },
      value: [{ content: caption, image: images }],
      settings: {
        __type: "tiktok",
        privacy_level: "SELF_ONLY",
        comment: true
      }
    }]
  };

  const result = execSync(
    `curl -s -X POST "https://api.postiz.com/public/v1/posts" ` +
    `-H "Authorization: ${POSTIZ_API_KEY}" ` +
    `-H "Content-Type: application/json" ` +
    `-d '${JSON.stringify(postData).replace(/'/g, "'\\''")}'`
  );
  
  return JSON.parse(result.toString());
}

console.log('📤 Post Draft Script');
console.log('   Implement your posting logic here.');
